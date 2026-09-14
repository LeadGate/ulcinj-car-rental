import type { ReactNode } from "react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import HeroSection from "@/components/HeroSection";
import AffiliateWidget from "@/components/AffiliateWidget";
import Breadcrumbs from "@/components/Breadcrumbs";
import Section from "@/components/Section";
import ImageDivider from "@/components/ImageDivider";
import DataTable from "@/components/DataTable";
import CompanyCard from "@/components/CompanyCard";
import { InfoBox, WarningBox } from "@/components/InfoBox";

const LINK = "text-primary underline decoration-1 underline-offset-2 hover:decoration-2";

type OfficeRow = { label: string; value: ReactNode };

const OfficeCard = ({ name, href, base, rows, note }: { name: string; href: string; base: string; rows: OfficeRow[]; note?: ReactNode }) => (
  <div className="rounded-xl bg-card border border-border shadow-sm p-6 flex flex-col">
    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
      <h3 className="text-xl font-bold">
        <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>{name}</a>
      </h3>
      <span className="text-xs font-semibold uppercase tracking-wide rounded-full bg-secondary px-3 py-1">{base}</span>
    </div>
    <dl className="space-y-3 text-sm">
      {rows.map((r) => (
        <div key={r.label} className="grid grid-cols-1 gap-1 sm:grid-cols-[7rem_1fr] sm:gap-3">
          <dt className="font-semibold text-muted-foreground">{r.label}</dt>
          <dd className="text-gray-700 leading-relaxed">{r.value}</dd>
        </div>
      ))}
    </dl>
    {note && <p className="text-sm text-gray-700 leading-relaxed mt-4 pt-4 border-t border-border">{note}</p>}
  </div>
);

const StatCard = ({ value, label }: { value: string; label: string }) => (
  <div className="rounded-xl bg-card border border-border shadow-sm p-5 text-center">
    <div className="text-3xl font-bold text-primary mb-1">{value}</div>
    <div className="text-sm text-gray-700 leading-snug">{label}</div>
  </div>
);

const CarRentalPrices = () => {
  return (
    <Layout>
      <SEOHead
        title="Ulcinj Car Rental Prices 2026: What 7 Offices Actually Charge"
        description="Ulcinj car rental prices checked 14 Sep 2026: Elezović €30–50/day cash only, Prego i10 €49/day, Silvercar €35–65 with insurance, deposits, Albania rules and airport delivery."
        canonical="https://ulcinj-car-rental.com/ulcinj-car-rental-prices/"
        ogImage="/ulcinj-car-rental-prices-hero.webp"
      />

      <Breadcrumbs items={[{ label: "Car Rental Prices" }]} />

      <HeroSection
        title="Car Rental Prices in Ulcinj: Seven Offices Compared"
        subtitle={<p>Daily rates, deposits, cash or card, Albania rules and airport delivery — checked on each company's own site on 14 September 2026.</p>}
        image="/ulcinj-car-rental-prices-hero.webp"
        imageAlt="Rental car parked below the walls of Ulcinj Old Town"
      />

      <AffiliateWidget />

      <Section className="intro-section">
        <div className="max-w-4xl">
          <p className="text-lg text-gray-700 mb-4 leading-relaxed">If you're comparing car hire in Ulcinj, the company pages reviewed each present their own rates and conditions in different places. This page merges what each office states on its own site so you can compare rent a car Ulcinj options on the terms that actually matter: where the car comes from, what the deposit locks up, and whether <a href="/cross-border-car-rental-montenegro/" className={LINK}>Albania</a> is even on the table.</p>
          <p className="text-gray-700 mb-6 leading-relaxed">The biggest trap in this niche isn't the daily rate — it's discovering after you've paid that the office you picked may actually be in Podgorica. Deposit method and refund timing are separate from the daily price.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-card border border-border shadow-sm p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">Offices in Ulcinj</p>
            <p className="text-2xl font-bold mb-2">€30–50 / day</p>
            <p className="text-sm text-gray-700 leading-relaxed">Elezović and Prego — cash for Elezović, cash or credit card for Prego. Elezović attaches no season to its prices.</p>
          </div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">Delivered from other towns</p>
            <p className="text-2xl font-bold mb-2">€15–65 / day</p>
            <p className="text-sm text-gray-700 leading-relaxed">Silvercar €35–65/day with insurance, GO Rent a Car from €40/day, MTL Rent a Car "from" €15/€25/€30 per day; no confirmed daily rate is publishable for MontenegroCar or Tim Rent.</p>
          </div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">Driving to Albania</p>
            <p className="text-2xl font-bold mb-2">€50 at 2 offices</p>
            <p className="text-sm text-gray-700 leading-relaxed">Silvercar (€50 one-time) and MTL (€50 flat, plus written permission). Cash-only Elezović cannot go into Albania at all.</p>
          </div>
        </div>
        <InfoBox><p>Prices and terms last verified: <strong>14 September 2026</strong>, on each office's own website. Offices change rates by season — confirm the quote in writing before paying.</p></InfoBox>
      </Section>

      <Section title="Ulcinj Car Rental Prices Compared: 7 Offices" alt>
        <p className="text-gray-700 mb-4 leading-relaxed max-w-4xl">Every office below publishes its own terms, and where to find them differs: a dedicated Ulcinj page, a rental-conditions page, an FAQ or the site footer. This table pulls the numbers together, checked 14 September 2026 directly on each company's own site.</p>
        <p className="text-sm text-muted-foreground mb-2 md:hidden">Swipe sideways for all 7 columns →</p>
        <DataTable headers={["Office", "Office in", "Daily price", "Deposit", "Payment", "Albania", "Airport delivery"]} rows={[["**Elezović Rent**", "Ulcinj", "€30–50 (5 models)", "not published", "cash only", "not allowed", "not published"], ["**Prego Rent a Car**", "Ulcinj", "i10 €49 (1–5 days), €45 (5–10 days)", "not published", "cash or credit card", "written permission", "free city delivery; airport not stated"], ["**Silvercar**", "Budva — delivers", "€35–65 with insurance", "€100–200; €0 with Full Coverage", "cash, debit or credit", "€50 one-time, prior notice", "TGD/TIV service; fee not published"], ["**GO Rent a Car**", "Podgorica — delivers", "from €40 (€200 / 5 days)", "in cash; amount not published", "not published", "permission + Green Card", "yes; extras shown before booking"], ["**MontenegroCar**", "Podgorica", "not published", "credit card only", "cash, card or transfer", "written approval, else insurance void", "not published"], ["**MTL Rent a Car**", "Podgorica", "from €15 / €25 / €30", "= excess, credit card; none with full insurance", "cash, credit; debit with medium or full insurance", "written permission + €50 flat", "not published"], ["**Tim Rent**", "Bar", "not published", "€100–500, cash or card", "not published", "only if in the contract", "free for 3+ days"]]} />
        <p className="text-sm text-muted-foreground mb-4">Prices per day as published on each company's own site, checked 14 September 2026. Full terms for every office are in the cards below.</p>
        <InfoBox><p>💡 <strong>How to read it:</strong> check the "Office in" column before the price. An office based in Podgorica or Bar can still suit a beach stay on Velika Plaža or Ada Bojana if it actually delivers there — but it changes what "free delivery" and "Albania" mean for your trip.</p></InfoBox>
      </Section>

      <ImageDivider src="/ulcinj-rental-cash-handover.webp" alt="Car keys and a rental contract handed over with euro cash at a rental desk" />

      <Section title="Offices in Ulcinj Itself: Elezović and Prego">
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
            <CompanyCard>
              <h3 className="text-lg font-bold mb-2"><a href="https://elezovic.rent/" target="_blank" rel="noopener noreferrer" className={LINK}>Elezović Rent</a> — Ulcinjsko polje bb</h3>
              <p className="text-gray-700 mb-3 leading-relaxed">Takes cash only — no card option at all. Published fleet: Skoda Fabia <strong>€30/day</strong>, VW Polo <strong>€40</strong>, Hyundai i20 and Opel Corsa <strong>€45</strong>, VW Passat <strong>€50</strong> — from the company's own car pages, checked 14 September 2026, with no season attached.</p>
              <p className="text-gray-700 leading-relaxed">No deposit amount, airport delivery fee or excess breakdown is published. Suits travellers who want a cash-only car rental at a physical office in Ulcinj.</p>
            </CompanyCard>
            <CompanyCard>
              <h3 className="text-lg font-bold mb-2">Prego Rent a Car — Ulcinj</h3>
              <p className="text-gray-700 mb-3 leading-relaxed">Hyundai i10 at <strong>€49/day for 1–5 days</strong> and <strong>€45/day for 5–10 days</strong>, 10+ days by separate agreement. The homepage headline "from €20, depending on season" does not identify a car or season; no deposit figure is published.</p>
              <p className="text-gray-700 mb-3 leading-relaxed">Cash or credit card (Visa, Mastercard, Amex, Diners). Free delivery to Tivat, Budva, Podgorica "or any other cities" — the site doesn't say whether that covers the airport. Albania needs Prego's written permission, fee not published. Lost keys or car documents cost a flat <strong>€500</strong>.</p>
              <p className="text-gray-700 leading-relaxed">Full terms: Prego's <a href="https://ulcinjrentacar-prego.com/rental-conditions/" target="_blank" rel="noopener noreferrer" className={LINK}>rental conditions page</a>.</p>
            </CompanyCard>
        </div>
        <WarningBox><p>⚠️ Elezović states its cars "may not be driven outside Montenegro" — a <a href="/cross-border-car-rental-montenegro/" className={LINK}>cross-border day trip to Albania</a> is off the table here regardless of what you're willing to pay.</p></WarningBox>
      </Section>

      <Section title="Offices Based in Podgorica, Budva and Bar" alt>
        <p className="text-gray-700 mb-6 leading-relaxed max-w-4xl">Several of the names that surface for "car hire Ulcinj" are not Ulcinj businesses at all — they're operators based in Podgorica, Budva or Bar, with differing or unconfirmed Ulcinj delivery arrangements.</p>
        <div className="grid gap-6 md:grid-cols-2">
          <OfficeCard
            name="Silvercar"
            href="https://silvercar.me/rent-a-car-ulcinj"
            base="Budva"
            rows={[
              { label: "Price", value: <>With insurance: <strong>€35/day</strong> (Citroën C3, Fabia, i20, Yaris), €40 (Polo, Clio), up to <strong>€65/day</strong> (Golf 8, Mercedes B-Class, Audi A3)</> },
              { label: "Insurance", value: "CDW €5/day, SCDW €10/day (liability €300), Full Coverage €15/day (liability €0, no deposit)" },
              { label: "Deposit", value: "€100–200 by vehicle category; no credit card required for the deposit" },
              { label: "Albania", value: <><strong>€50 one-time</strong> fee, prior notice</> },
              { label: "Delivery", value: "Ulcinj points: City Delivery, Donji Stoj, Ada Bojana, Hotel Albatros, Velika Plaža; service at Tivat and Podgorica airports, no airport fee published" },
            ]}
            note="Silvercar's own page states two different numbers for the CDW liability cap, so that figure isn't printed here — ask the office if you're choosing CDW over SCDW."
          />
          <OfficeCard
            name="GO Rent a Car"
            href="https://gorentcars.me/me/grad/ulcinj"
            base="Podgorica"
            rows={[
              { label: "Price", value: <>From <strong>€40/day</strong> (€200 total for 5 days) — checked 14 September 2026</> },
              { label: "Deposit", value: "Labelled \"low\" (Nizak depozit), taken in cash at pickup; amount and refund terms not published" },
              { label: "Albania", value: "Company permission plus a Green Card; fee not published" },
              { label: "Delivery", value: "To addresses in Ulcinj and to the airport; any applicable extras are shown before confirmation, no amount published" },
            ]}
          />
          <OfficeCard
            name="MontenegroCar"
            href="https://montenegrocar.me/en/terms-and-conditions/"
            base="Podgorica"
            rows={[
              { label: "Price", value: "No daily rate published on its Ulcinj page; markets an \"Ulcinj office\" with no address published" },
              { label: "Deposit", value: <>Set by vehicle category, <strong>credit card only</strong>, in the booker's own name; the rental fee itself can be paid in cash, card or bank transfer</> },
              { label: "Fees", value: <>Pickup outside working hours €50 per action (<a href="https://montenegrocar.me/en/pick-up/" target="_blank" rel="noopener noreferrer" className={LINK}>pick-up policy</a>); age 22+, surcharge for 22–25, €10/day over 65</> },
              { label: "Albania", value: "Prior written approval; under 4 days with a border crossing, 1,000 km cap, €0.20/km over" },
            ]}
            note={<strong>Taking the car out of Montenegro without prior written approval voids the insurance entirely.</strong>}
          />
          <OfficeCard
            name="MTL Rent a Car"
            href="https://mtlrentacar.com/faq"
            base="Podgorica"
            rows={[
              { label: "Price", value: <>"From" <strong>€15 / €25 / €30</strong> per day (not tied to models on the current site)</> },
              { label: "Deposit", value: "Equals the insurance excess, by credit card; none with full insurance (credit or debit card number held as guarantee); refunds may take up to 30 days, depending on the bank" },
              { label: "Payment", value: "Cash, credit or debit card — debit only with medium or full insurance" },
              { label: "Albania", value: <>Written permission + <strong>€50 flat</strong> for unlimited crossings during the rental</> },
            ]}
            note={<>What a Green Card covers: our <a href="/cross-border-car-rental-montenegro/" className={LINK}>cross-border car rental guide</a>.</>}
          />
          <OfficeCard
            name="Tim Rent"
            href="https://timrent.me/en/car-rental-montenegro/"
            base="Bar"
            rows={[
              { label: "Price", value: "Per-model prices could not be confirmed on the current site" },
              { label: "Deposit", value: <><strong>€100–500</strong>, cash or card</> },
              { label: "Albania", value: "Only if written into the rental contract" },
              { label: "Delivery", value: "Free to airports and seaside towns for rentals of 3 days or longer" },
            ]}
          />
          <div className="rounded-xl border-2 border-dashed border-primary/40 bg-background p-6">
            <h3 className="text-xl font-bold mb-3">How to tell where an office really is</h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">The office's real location often needs checking on the contact page, footer or delivery information. Where we found it on 14 September 2026:</p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 leading-relaxed">
              <li><strong>Silvercar</strong> — footer: Budva, Mediteranska 15.</li>
              <li><strong>GO Rent a Car</strong> — FAQ: pickup at its office, Ul. Slobode 10, Podgorica.</li>
              <li><strong>MontenegroCar</strong> — footer: a Podgorica-registered company.</li>
              <li><strong>MTL Rent a Car</strong> — contact page: Donja Gorica bb, Podgorica.</li>
            </ul>
          </div>
        </div>
      </Section>

      <ImageDivider src="/ulcinj-velika-plaza-drive.webp" alt="Small rental car driving the Velika Plaža beach road near Ulcinj" />

      <Section title="What Aggregators Show for Ulcinj Right Now">
        <p className="text-gray-700 mb-6 leading-relaxed max-w-4xl">One Localrent search for Ulcinj — window 24 September–4 October 2026 (10 days), checked 14 September 2026. A snapshot, not a price law.</p>
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4 mb-6">
          <StatCard value="348" label="cars listed for Ulcinj" />
          <StatCard value="74" label="with no deposit at all" />
          <StatCard value="166" label="with a deposit under €100" />
          <StatCard value="€29.10" label="cheapest of the first 12 cards, per day" />
        </div>
        <DataTable headers={["Location searched", "Median of the first cards, per day"]} rows={[["Ulcinj (first 12 cards, not all 348)", "€45"], ["Podgorica", "€34.80"], ["Tivat", "€34.92"]]} />
        <InfoBox><p>In this one search, the Podgorica and Tivat location searches came back cheaper per day than Ulcinj. It does not show whether airport pickup beats delivery to Ulcinj — weigh it against getting from TGD or TIV to town in our <a href="/airport-transfers/" className={LINK}>airport transfers guide</a>.</p></InfoBox>
      </Section>

      <Section title="Deposit, Cash and Albania: The Three Questions to Ask Before You Book" alt>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-card border border-border shadow-sm p-6">
            <p className="text-3xl font-bold text-primary mb-2">1</p>
            <h3 className="text-lg font-bold mb-3">Cash or credit card?</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 leading-relaxed">
              <li>Elezović — cash only.</li>
              <li>Prego — cash or credit card.</li>
              <li>MTL — cash, credit or debit (debit with medium or full insurance).</li>
              <li>Silvercar — cash, debit or credit.</li>
              <li>MontenegroCar — rental fee in cash, card or transfer; deposit on a credit card in the booker's name.</li>
            </ul>
          </div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6">
            <p className="text-3xl font-bold text-primary mb-2">2</p>
            <h3 className="text-lg font-bold mb-3">Can I drive into Albania?</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 leading-relaxed">
              <li>Elezović — no.</li>
              <li>Prego, MontenegroCar — written permission first.</li>
              <li>Silvercar — €50 one-time, prior notice.</li>
              <li>MTL — written permission + €50 flat.</li>
              <li>GO Rent a Car — permission + Green Card.</li>
              <li>Tim Rent — only if in the contract.</li>
            </ul>
          </div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6">
            <p className="text-3xl font-bold text-primary mb-2">3</p>
            <h3 className="text-lg font-bold mb-3">When does the deposit come back?</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 leading-relaxed">
              <li>MTL — refunds may take up to 30 days, depending on the bank; none with full insurance.</li>
              <li>Silvercar — €0 deposit with Full Coverage.</li>
              <li>MontenegroCar — card-only deposit.</li>
              <li>Others — no refund timeline published; ask directly.</li>
            </ul>
          </div>
        </div>
        <WarningBox><p>⚠️ <strong>Settle Albania in writing before you pay.</strong> MontenegroCar states that leaving Montenegro without prior written approval voids all insurance coverage; confirm the consequences with any other office.</p></WarningBox>
        <p className="text-gray-700 leading-relaxed">Once you've got the keys, our <a href="/driving-parking-guide/" className={LINK}>driving and parking guide</a> covers where to leave the car in Ulcinj town and on Velika Plaža.</p>
      </Section>

      <ImageDivider src="/ulcinj-airport-car-delivery.webp" alt="Rental car delivered to a traveller at a Montenegro airport kerb" />

      <Section title="Frequently Asked Questions">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-card border border-border shadow-sm p-6"><h3 className="font-semibold text-lg mb-2">How much does it cost to rent a car in Ulcinj per day?</h3><p className="text-sm text-gray-700 leading-relaxed">From about €30/day for the lowest model-specific in-town rate (Elezović's Skoda Fabia) up to roughly €65/day (Silvercar's Golf 8/A3 class, insurance included). Separately, Prego's own homepage headline reads "from €20, depending on season," though it doesn't name which car that price applies to — Prego's confirmed model, the Hyundai i10, is priced at €49/day for 1–5 days and €45/day for 5–10 days. GO Rent a Car's cheapest listed car was €40/day for a 5-day rental when checked on 14 September 2026. Elezović states no season for its prices, and the other figures are listings checked on 14 September 2026 — treat them as current published rates rather than a guaranteed year-round floor.</p></div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6"><h3 className="font-semibold text-lg mb-2">Can I rent a car in Ulcinj with cash?</h3><p className="text-sm text-gray-700 leading-relaxed">Yes, at Elezović — cash is the only payment method it accepts. Prego, Silvercar and MTL all take cash alongside card options. MontenegroCar is the exception: cash works for the rental fee itself, but the deposit must go on a credit card in the booker's name, with no cash alternative.</p></div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6"><h3 className="font-semibold text-lg mb-2">Which Ulcinj rental offices allow driving to Albania?</h3><p className="text-sm text-gray-700 leading-relaxed">Only with permission arranged in advance, and Elezović not at all. Prego and MontenegroCar both require written permission, with MontenegroCar's insurance voided without it. MTL requires written permission plus a flat €50 fee for unlimited crossings. Silvercar charges a one-time €50 fee with prior notice. GO Rent a Car needs company permission plus a Green Card, fee not published. Tim Rent allows it only if it's written into the contract. Confirm this in writing with whichever office you book. MontenegroCar states that leaving Montenegro without prior written approval voids all insurance coverage; confirm the consequences with any other office.</p></div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6"><h3 className="font-semibold text-lg mb-2">Do I need a credit card for the deposit?</h3><p className="text-sm text-gray-700 leading-relaxed">It depends on the office, not a blanket rule. MontenegroCar requires a credit card in the booker's own name for the deposit, no exceptions. MTL's deposit is also taken by credit card, equal to the insurance excess — but there's no deposit at all with full insurance, where a credit or debit card number is held as guarantee instead, and refunds may take up to 30 days, depending on the bank. Tim Rent takes a €100–500 deposit in cash or by credit card. Silvercar's deposit is €100–200 depending on vehicle class, explicitly "no credit card required for deposit," and drops to zero under Full Coverage. Prego and Elezović don't publish a deposit amount or method at all.</p></div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6"><h3 className="font-semibold text-lg mb-2">Are car rental prices lower in Podgorica or Tivat than in Ulcinj?</h3><p className="text-sm text-gray-700 leading-relaxed">In one Localrent location search — window 24 September–4 October 2026, checked 14 September 2026 — the displayed Podgorica (€34.80/day) and Tivat (€34.92/day) medians were lower than the median of Ulcinj's first 12 cards (€45/day, not all 348 results). This does not show whether picking a car up at the airport is cheaper than having one delivered to Ulcinj — that's a different comparison. Treat this as one search on one date for those three locations, not a fixed rule; run your own dates before deciding.</p></div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6"><h3 className="font-semibold text-lg mb-2">Is there free delivery to the airport?</h3><p className="text-sm text-gray-700 leading-relaxed">Yes, from some offices, but the terms differ. Tim Rent delivers free to airports and seaside towns for rentals of 3 or more days. GO Rent a Car delivers to the airport; any applicable extras are shown before you confirm the booking, but no amount is published. Prego offers free delivery to Tivat, Budva, Podgorica and other cities as city delivery, though it doesn't state this specifically as an airport service. Silvercar separately lists five Ulcinj delivery points (City Delivery, Donji Stoj, Ada Bojana, Hotel Albatros, Velika Plaža) and service at Tivat and Podgorica airports; no airport fee is published.</p></div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6"><h3 className="font-semibold text-lg mb-2">Which offices are actually based in Ulcinj?</h3><p className="text-sm text-gray-700 leading-relaxed">Only two of the seven: Elezović (Ulcinjsko polje bb) and Prego. Silvercar is registered in Budva, GO Rent a Car and MTL in Podgorica, MontenegroCar is a Podgorica-registered company marketing an "Ulcinj office" with no address published, and Tim Rent is based in Bar. Several other Ulcinj-named car hire pages exist online but publish no prices at all, so they're left out of this comparison entirely.</p></div>
        </div>
      </Section>
    </Layout>
  );
};

export default CarRentalPrices;
