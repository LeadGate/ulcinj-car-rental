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
        subtitle={<p>Daily rates, deposits, cash or card, Albania rules and airport delivery — read on each company's own site: five offices on 24 December 2026, Silvercar and Tim Rent on 14 September 2026.</p>}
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
            <p className="text-sm text-gray-700 leading-relaxed">Elezović (cash only) and Prego (VW Polo from €30/day). Elezović attaches no season to its prices; Prego says its final price depends on dates and season.</p>
          </div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">Delivered from other towns</p>
            <p className="text-2xl font-bold mb-2">€15–65 / day</p>
            <p className="text-sm text-gray-700 leading-relaxed">Silvercar €35–65/day with insurance, GO Rent a Car from €33/day, MTL Rent a Car "from" €15/€25/€30 per day; MontenegroCar quotes only "base" rates for weekly rentals, and Tim Rent lists €45–70 for three models.</p>
          </div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">Driving to Albania</p>
            <p className="text-2xl font-bold mb-2">€50 at 2 offices</p>
            <p className="text-sm text-gray-700 leading-relaxed">Silvercar (€50 one-time) and MTL (€50 per country, plus written permission). Cash-only Elezović cannot go into Albania at all.</p>
          </div>
        </div>
        <InfoBox><p>Prices and terms last verified on each office's own website: <strong>24 December 2026</strong> for Elezović, Prego, GO Rent a Car, MontenegroCar and MTL; 14 September 2026 for Silvercar and Tim Rent. Offices change rates by season — confirm the quote in writing before paying.</p></InfoBox>
      </Section>

      <Section title="Ulcinj Car Rental Prices Compared: 7 Offices" alt>
        <p className="text-gray-700 mb-4 leading-relaxed max-w-4xl">Every office below publishes its own terms, and where to find them differs: a dedicated Ulcinj page, a rental-conditions page, an FAQ or the site footer. This table pulls the numbers together directly from each company's own site: Elezović, Prego, GO Rent a Car, MontenegroCar and MTL checked 24 December 2026, Silvercar and Tim Rent 14 September 2026.</p>
        <p className="text-sm text-muted-foreground mb-2 md:hidden">Swipe sideways for all 7 columns →</p>
        <DataTable headers={["Office", "Office in", "Daily price", "Deposit", "Payment", "Albania", "Airport delivery"]} rows={[["**Elezović Rent**", "Ulcinj", "€30–50 (5 models)", "not published", "cash only", "not allowed", "not published"], ["**Prego Rent a Car**", "Ulcinj", "VW Polo from €30; others on request", "not published", "cash or credit card (Sept 2026 terms)", "written permission (Sept 2026 terms)", "TGD/TIV pick-up; ask about the fee"], ["**Silvercar**", "Budva — delivers", "€35–65 with insurance", "€100–200; €0 with Full Coverage", "cash, debit or credit", "€50 one-time, prior notice", "TGD/TIV service; fee not published"], ["**GO Rent a Car**", "Podgorica — delivers", "from €33", "€100 in cash", "cash or card", "written permission + Green Card", "TGD/TIV, by price list; amount not published"], ["**MontenegroCar**", "Podgorica", "weekly base rate from €7.87; SUVs €40+", "credit card only", "cash, card or transfer", "written approval, else insurance void", "not published"], ["**MTL Rent a Car**", "Podgorica", "from €15 / €25 / €30", "= excess, credit card; none with full insurance", "cash, credit; debit with medium or full insurance", "written permission + €50 per country", "free meet & greet at TGD/TIV"], ["**Tim Rent**", "Bar", "€45–70 (3 models)", "€100–500, cash or card", "not published", "only if in the contract", "free for 3+ days"]]} />
        <p className="text-sm text-muted-foreground mb-4">Prices per day as published on each company's own site: Elezović, Prego, GO Rent a Car, MontenegroCar and MTL checked 24 December 2026, Silvercar and Tim Rent 14 September 2026. Full terms for every office are in the cards below.</p>
        <InfoBox><p>💡 <strong>How to read it:</strong> check the "Office in" column before the price. An office based in Podgorica or Bar can still suit a beach stay on Velika Plaža or Ada Bojana if it actually delivers there — but it changes what "free delivery" and "Albania" mean for your trip.</p></InfoBox>
      </Section>

      <ImageDivider src="/ulcinj-rental-cash-handover.webp" alt="Car keys and a rental contract handed over with euro cash at a rental desk" />

      <Section title="Offices in Ulcinj Itself: Elezović and Prego">
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
            <CompanyCard>
              <h3 className="text-lg font-bold mb-2"><a href="https://elezovic.rent/" target="_blank" rel="noopener noreferrer" className={LINK}>Elezović Rent</a> — Ulcinjsko polje bb</h3>
              <p className="text-gray-700 mb-3 leading-relaxed">Takes cash only — no card option at all. Published fleet: Skoda Fabia <strong>€30/day</strong>, VW Polo <strong>€40</strong>, Hyundai i20 and Opel Corsa <strong>€45</strong>, VW Passat <strong>€50</strong> — from the company's own site, checked 24 December 2026, with no season attached.</p>
              <p className="text-gray-700 leading-relaxed">No deposit amount, airport delivery fee or excess breakdown is published. Suits travellers who want a cash-only car rental at a physical office in Ulcinj.</p>
            </CompanyCard>
            <CompanyCard>
              <h3 className="text-lg font-bold mb-2">Prego Rent a Car — Ulcinj</h3>
              <p className="text-gray-700 mb-3 leading-relaxed">Volkswagen Polo automatic <strong>from €30/day</strong>, checked 24 December 2026; the final price depends on rental dates and season. The other nine vehicles on its site, from a Golf 8 to a Mercedes Vito, are priced on request; no deposit figure is published.</p>
              <p className="text-gray-700 mb-3 leading-relaxed">Pick-up points include Ulcinj town, Velika Plaža, Donji Stoj, Ada Bojana and both Tivat and Podgorica airports; ask whether a delivery or collection fee applies. In September 2026 Prego's conditions listed cash or credit card (Visa, Mastercard, Amex, Diners), written permission for Albania and a flat <strong>€500</strong> for lost keys or car documents. That page is no longer online, so confirm all three.</p>
              <p className="text-gray-700 leading-relaxed">Pick-up points: Prego's <a href="https://ulcinjrentacar-prego.com/prego-locations/" target="_blank" rel="noopener noreferrer" className={LINK}>locations page</a>.</p>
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
              { label: "Insurance", value: "CDW €5/day, SCDW €10/day (liability €300 in its FAQ, €500 in its rental conditions), Full Coverage €15/day (liability €0, no deposit)" },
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
              { label: "Price", value: <>From <strong>€33/day</strong> (Citroën C-Élysée) — checked 24 December 2026</> },
              { label: "Deposit", value: <><strong>€100</strong> on the cars listed for Ulcinj, taken in cash at pickup and returned in full if the car comes back undamaged</> },
              { label: "Albania", value: "Prior written permission plus a Green Card; fee not published. Without permission the insurance does not apply" },
              { label: "Delivery", value: "To addresses in Ulcinj and to Tivat and Podgorica airports, charged by its delivery price list; no amount published" },
            ]}
          />
          <OfficeCard
            name="MontenegroCar"
            href="https://montenegrocar.me/en/terms-and-conditions/"
            base="Podgorica"
            rows={[
              { label: "Price", value: "Ulcinj page quotes a €7.87/day \"base rate\" for Mini/Economy cars and €40+/day for SUVs on weekly rentals, with exact rates on request; markets an \"Ulcinj office\" with no address published" },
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
              { label: "Price", value: <>"From" <strong>€15 / €25 / €30</strong> per day (Skoda Citigo / Hyundai i10 automatic / Hyundai i30 automatic, or similar)</> },
              { label: "Deposit", value: "Equals the insurance excess, by credit card; none with full insurance (credit or debit card number held as guarantee); refunds may take up to 30 days, depending on the bank" },
              { label: "Payment", value: "Cash, credit or debit card — debit only with medium or full insurance" },
              { label: "Albania", value: <>Written permission + <strong>€50 per country</strong></> },
            ]}
            note={<>What a Green Card covers: our <a href="/cross-border-car-rental-montenegro/" className={LINK}>cross-border car rental guide</a>.</>}
          />
          <OfficeCard
            name="Tim Rent"
            href="https://timrent.me/en/car-rental-montenegro/"
            base="Bar"
            rows={[
              { label: "Price", value: "Peugeot 208 €45/day, Peugeot 2008 automatic €70/day, VW Eos convertible €65/day in its Bar listing (December 2026, no dates or season stated)" },
              { label: "Deposit", value: <><strong>€100–500</strong>, cash or card</> },
              { label: "Albania", value: "Only if written into the rental contract" },
              { label: "Delivery", value: "Free to airports and seaside towns for rentals of 3 days or longer" },
            ]}
          />
          <div className="rounded-xl border-2 border-dashed border-primary/40 bg-background p-6">
            <h3 className="text-xl font-bold mb-3">How to tell where an office really is</h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">The office's real location often needs checking on the contact page, footer or delivery information. Where we found it:</p>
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
        <p className="text-gray-700 mb-6 leading-relaxed max-w-4xl">One Localrent search for Ulcinj — window 3–13 January 2027 (10 days), checked 24 December 2026. A snapshot, not a price law.</p>
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4 mb-6">
          <StatCard value="575" label="cars listed for Ulcinj" />
          <StatCard value="120" label="with no deposit at all" />
          <StatCard value="138" label="with a deposit of €100 or less" />
          <StatCard value="€11.44" label="cheapest listed car, per day" />
        </div>
        <DataTable headers={["Location searched", "3–13 January 2027: median of all cars, per day", "24 September–4 October 2026: median of the first cards, per day"]} rows={[["Ulcinj", "€38", "€45"], ["Podgorica", "€40", "€34.80"], ["Tivat", "€40", "€34.92"]]} />
        <InfoBox><p>For the January dates, the three locations came out almost level. For the September–October dates, Podgorica and Tivat were cheaper per day than Ulcinj, but that check covered only the first cards of each list. Neither search shows whether airport pickup beats delivery to Ulcinj — weigh it against getting from TGD or TIV to town in our <a href="/airport-transfers/" className={LINK}>airport transfers guide</a>.</p></InfoBox>
      </Section>

      <Section title="Deposit, Cash and Albania: The Three Questions to Ask Before You Book" alt>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-card border border-border shadow-sm p-6">
            <p className="text-3xl font-bold text-primary mb-2">1</p>
            <h3 className="text-lg font-bold mb-3">Cash or credit card?</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 leading-relaxed">
              <li>Elezović — cash only.</li>
              <li>Prego — cash or credit card (September 2026 terms).</li>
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
              <li>MTL — written permission + €50 per country.</li>
              <li>GO Rent a Car — written permission + Green Card.</li>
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
              <li>GO Rent a Car — returned in full if the car comes back undamaged.</li>
              <li>Others — no refund timeline published; ask directly.</li>
            </ul>
          </div>
        </div>
        <WarningBox><p>⚠️ <strong>Settle Albania in writing before you pay.</strong> MontenegroCar and GO Rent a Car both state that leaving Montenegro without prior written permission leaves you uninsured; confirm the consequences with any other office.</p></WarningBox>
        <p className="text-gray-700 leading-relaxed">Once you've got the keys, our <a href="/driving-parking-guide/" className={LINK}>driving and parking guide</a> covers where to leave the car in Ulcinj town and on Velika Plaža.</p>
      </Section>

      <ImageDivider src="/ulcinj-airport-car-delivery.webp" alt="Rental car delivered to a traveller at a Montenegro airport kerb" />

      <Section title="Frequently Asked Questions">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-card border border-border shadow-sm p-6"><h3 className="font-semibold text-lg mb-2">How much does it cost to rent a car in Ulcinj per day?</h3><p className="text-sm text-gray-700 leading-relaxed">From about €30/day for the lowest model-specific in-town rate (Elezović's Skoda Fabia) up to roughly €65/day (Silvercar's Golf 8/A3 class, insurance included). Prego, also in town, lists a Volkswagen Polo automatic from €30/day, with the final price depending on dates and season. GO Rent a Car's cheapest listed car was €33/day when checked on 24 December 2026. MTL in Podgorica starts from €15/day. Elezović states no season for its prices, and Silvercar's figures were checked on 14 September 2026 — treat them as current published rates rather than a guaranteed year-round floor.</p></div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6"><h3 className="font-semibold text-lg mb-2">Can I rent a car in Ulcinj with cash?</h3><p className="text-sm text-gray-700 leading-relaxed">Yes, at Elezović — cash is the only payment method it accepts. Silvercar and MTL take cash alongside card options, GO Rent a Car takes cash or card at pickup, and Prego listed cash or credit card in its September 2026 terms. MontenegroCar is the exception: cash works for the rental fee itself, but the deposit must go on a credit card in the booker's name, with no cash alternative.</p></div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6"><h3 className="font-semibold text-lg mb-2">Which Ulcinj rental offices allow driving to Albania?</h3><p className="text-sm text-gray-700 leading-relaxed">Only with permission arranged in advance, and Elezović not at all. Prego and MontenegroCar both require written permission, with MontenegroCar's insurance voided without it. MTL requires written permission plus €50 per country. Silvercar charges a one-time €50 fee with prior notice. GO Rent a Car needs prior written permission plus a Green Card, fee not published. Tim Rent allows it only if it's written into the contract. Confirm this in writing with whichever office you book. MontenegroCar and GO Rent a Car both state that leaving Montenegro without prior written permission leaves you uninsured; confirm the consequences with any other office.</p></div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6"><h3 className="font-semibold text-lg mb-2">Do I need a credit card for the deposit?</h3><p className="text-sm text-gray-700 leading-relaxed">It depends on the office, not a blanket rule. MontenegroCar requires a credit card in the booker's own name for the deposit, no exceptions. MTL's deposit is also taken by credit card, equal to the insurance excess — but there's no deposit at all with full insurance, where a credit or debit card number is held as guarantee instead, and refunds may take up to 30 days, depending on the bank. Tim Rent takes a €100–500 deposit in cash or by credit card. Silvercar's deposit is €100–200 depending on vehicle class, explicitly "no credit card required for deposit," and drops to zero under Full Coverage. GO Rent a Car takes its deposit in cash: €100 on the cars it lists for Ulcinj. Prego and Elezović don't publish a deposit amount or method at all.</p></div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6"><h3 className="font-semibold text-lg mb-2">Are car rental prices lower in Podgorica or Tivat than in Ulcinj?</h3><p className="text-sm text-gray-700 leading-relaxed">It depends on the dates. For 3–13 January 2027, checked on Localrent on 24 December 2026, the median across all listed cars was €38/day in Ulcinj and €40/day in both Podgorica and Tivat. For 24 September–4 October 2026, checked on 14 September 2026, the first cards shown had a median of €34.80 in Podgorica, €34.92 in Tivat and €45 in Ulcinj. This does not show whether picking a car up at the airport is cheaper than having one delivered to Ulcinj — that's a different comparison. Treat these as two searches, not a fixed rule; run your own dates before deciding.</p></div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6"><h3 className="font-semibold text-lg mb-2">Is there free delivery to the airport?</h3><p className="text-sm text-gray-700 leading-relaxed">Yes, from some offices, but the terms differ. Tim Rent delivers free to airports and seaside towns for rentals of 3 or more days. MTL offers free meet and greet at Podgorica and Tivat airports. GO Rent a Car delivers to both airports under its delivery price list, but no amount is published. Prego lists both airports as pick-up points and asks you to confirm whether a delivery or collection fee applies. Silvercar separately lists five Ulcinj delivery points (City Delivery, Donji Stoj, Ada Bojana, Hotel Albatros, Velika Plaža) and service at Tivat and Podgorica airports; no airport fee is published.</p></div>
          <div className="rounded-xl bg-card border border-border shadow-sm p-6"><h3 className="font-semibold text-lg mb-2">Which offices are actually based in Ulcinj?</h3><p className="text-sm text-gray-700 leading-relaxed">Only two of the seven: Elezović (Ulcinjsko polje bb) and Prego. Silvercar is registered in Budva, GO Rent a Car and MTL in Podgorica, MontenegroCar is a Podgorica-registered company marketing an "Ulcinj office" with no address published, and Tim Rent is based in Bar. Several other Ulcinj-named car hire pages exist online but publish no prices at all, so they're left out of this comparison entirely.</p></div>
        </div>
      </Section>
    </Layout>
  );
};

export default CarRentalPrices;
