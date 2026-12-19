import { useEffect, useRef, useState } from "react";
import { keepLocalrentCity } from "../lib/localrentCity";
import { Search } from "lucide-react";

// Mobile-resilience pattern (memory: feedback_widget_mobile_resilience.md, 2026-05-08)
// - requestIdleCallback defer (LCP/CLS budget)
// - omit `&city=` when target city is not in Localrent widget API catalog
//   (empty value → mobile picker; affiliate dashboard sample omits the key)
// - visible fallback link to www.localrent.com for Telegram WebView / Safari ITP
//   environments that block tpembd.com
// - 8s descendant-count failure detector (widget renders via <div>+<a> only,
//   so iframe/input/button/form selectors do NOT work)
// Direct Localrent partner program #18201 (2026-09-27), replacing the TravelPayouts tpembd.com embed.
const WIDGET_SRC = "https://static.localrent.com/widget/v3/app.js";
const WIDGET_DATA: Record<string, string> = { mrc: "true", affiliate: "18201", apikey: "robcross849_gmail_com", apisign: "b98376a9fcb7e1e80ecc8968be00e092", country: "133", city: "18", border: "false", lang: "en", background: "transparent", logo: "false", header: "false", marker: "ulcinj" };

const FALLBACK_URL = "https://www.localrent.com/en/montenegro/ulcinj/?marker=ulcinj&r=18201";
const FALLBACK_LABEL = "Or browse all Ulcinj rentals on Localrent →";


// GA4 funnel probe (2026-08-25) — port of the Astro fleet's AffiliateWidget.jsx
// probe (2026-08-22) to the React fleet. The widget is a THIRD-PARTY iframe from
// tpembd.com, so a click inside it is unreachable by design: same-origin policy,
// not a gap we can close. These events measure everything around it.
// Sent via window.gtag when it exists, falling back to a raw dataLayer push —
// a build that renames the global still records the event. No-ops entirely when
// GA4 is absent, so an untagged site is unaffected.
function track(name: string, params?: Record<string, unknown>) {
  try {
    if (typeof window === "undefined") return;
    const w = window as Window & {
      gtag?: (...args: unknown[]) => void;
      dataLayer?: unknown[];
    };
    const payload = { ...(params || {}), page_path: window.location.pathname };
    if (typeof w.gtag === "function") {
      w.gtag("event", name, payload);
      return;
    }
    if (Array.isArray(w.dataLayer)) w.dataLayer.push(["event", name, payload]);
  } catch {
    /* analytics must never break the page */
  }
}

const AffiliateWidget = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scriptFailed, setScriptFailed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const node = containerRef.current;
    if (!node) return;
    if (node.querySelector("script")) return;

    const load = () => {
      if (!containerRef.current) return;
      // `trigger` marks how this page view reached the load. The Astro fleet gates
      // the same probe behind an IntersectionObserver, so its widget_view means
      // "reached the viewport"; here it means "load started". Keeping the React
      // behaviour untouched and labelling the event is honest; silently reusing
      // the name across two different meanings is not.
      track("widget_view", { trigger: "idle-no-observer" });
      const script = document.createElement("script");
      script.async = true;
      script.src = WIDGET_SRC;
      Object.assign(script.dataset, WIDGET_DATA);
      script.charset = "utf-8";
      script.onerror = () => {
        setScriptFailed(true);
        track("widget_failed", { reason: "script_onerror" });
      };
      containerRef.current.appendChild(script);
      keepLocalrentCity(containerRef.current, WIDGET_DATA);
      // widget_abandoned (2026-08-31) closes the silent bucket. The detector
      // below speaks only at t+8s and only while the container is still
      // mounted, so a visitor who left earlier produced NO event at all:
      // `widget_view -> widget_loaded` was really measuring "stayed 8 seconds",
      // not "the widget rendered". Measured on the 25-30.08 window: 120 of 220
      // Astro views (54.5%) and 47 of 126 React views (37.3%) ended in silence.
      // `pagehide`, not `visibilitychange`, on purpose: clicking into the
      // tpembd iframe does not unload the page, so this can never collide with
      // widget_exit. GA4 ships the hit via sendBeacon, which survives unload.
      // Every widget_view now resolves into exactly one of loaded / failed /
      // abandoned.
      let settled = false;
      const startedAt = Date.now();
      const onLeave = () => {
        if (settled) return;
        settled = true;
        track("widget_abandoned", { ms: Date.now() - startedAt, reason: "pagehide" });
      };
      window.addEventListener("pagehide", onLeave);
      window.setTimeout(() => {
        window.removeEventListener("pagehide", onLeave);
        if (settled) return;
        settled = true;
        if (!containerRef.current) {
          track("widget_abandoned", { ms: Date.now() - startedAt, reason: "unmounted" });
          return;
        }
        // Node count, not the Astro selector list: this widget renders via
        // <div>+<a> only, so iframe/form/input/button never match here.
        // The Localrent widget renders inside the open shadow root of <mrc-widget>;
        // querySelectorAll("*") does not enter it, so count shadow nodes too
        // (memory feedback_localrent_widget_shadow_dom_false_fallback_2026_10_07).
        const all = Array.from(containerRef.current.querySelectorAll("*"));
        const nodes = all.length + all.reduce((n, el) => n + (el.shadowRoot ? el.shadowRoot.querySelectorAll("*").length : 0), 0);
        if (nodes < 6) {
          setScriptFailed(true);
          track("widget_failed", { nodes });
        } else {
          track("widget_loaded", { nodes });
        }
      }, 8000);
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (typeof w.requestIdleCallback === "function") {
      w.requestIdleCallback(load, { timeout: 2000 });
    } else {
      window.setTimeout(load, 1500);
    }
  }, []);

  // widget_exit — fires at most once per page view. Mirrors the Astro probe.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let over = false;
    let sent = false;
    const enter = () => { over = true; };
    const leave = () => { over = false; };
    const onBlur = () => {
      if (!over || sent) return;
      sent = true;
      track("widget_exit");
    };
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    el.addEventListener("touchstart", enter, { passive: true });
    window.addEventListener("blur", onBlur);
    return () => {
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
      el.removeEventListener("touchstart", enter);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  return (
    <section className="py-8 scroll-mt-20" id="compare-cars">
      <div className="container max-w-3xl mx-auto">
        <div className="bg-background rounded-lg p-6 text-center border border-border shadow-sm">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Search className="text-primary" size={24} />
            <h3 className="text-lg font-bold m-0">Search &amp; Compare Ulcinj Car Rentals</h3>
          </div>
          <div
            ref={containerRef}
            className="my-4 rounded-lg max-w-3xl mx-auto overflow-visible"
          />
          {scriptFailed && (
            <p className="text-muted-foreground text-sm mb-2">
              Widget couldn't load. Use the direct link below.
            </p>
          )}
          <p className="text-muted-foreground text-xs italic mt-3">
            Free cancellation on most vehicles
          </p>
          <p className="text-sm mt-3">
            <a
              href={FALLBACK_URL}
              target="_blank"
              rel="noopener nofollow sponsored"
              onClick={() => track("widget_fallback_click")}
              className="text-primary underline underline-offset-2 hover:no-underline"
            >
              {FALLBACK_LABEL}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default AffiliateWidget;
