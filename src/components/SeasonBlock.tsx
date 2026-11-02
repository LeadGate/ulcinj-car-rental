// SeasonBlock — «когда ехать»: погода × цены проката по месяцам (конвейер блоков, мастер-копия
// D:\CLAUDE\mentat\scripts\blocks\react_season\SeasonBlock.tsx; данные src/data/season.json пишет
// scripts/blocks/season_react.py). Ту же разметку для статики главной рисует scripts/season_static.mjs —
// правишь текст здесь, правь и там.
// Рисует только содержимое: обёртку (Section шаблона) ставит главная.
import season from "@/data/season.json";

type Month = { m: number; hi?: number; lo?: number; rain?: number; price: number | null };

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September",
  "October", "November", "December"];

const SeasonBlock = ({ headingClassName = "text-2xl md:text-3xl font-bold text-foreground mb-4" }: { headingClassName?: string }) => {
  const b = season as { city: string; glyph: string; prices_checked: string; climate_source?: string;
    climate?: boolean; verdicts: string[]; months: Month[] };
  const clim = b.climate !== false;
  const th = "border border-border px-2 py-2 text-left";
  const td = "border border-border px-2 py-2";
  return (
    <div data-block="season">
      <h2 className={headingClassName}>
        Best time to visit {b.city} with a car: {clim ? "weather and rental prices" : "rental prices"} by month
      </h2>
      {b.verdicts.length > 0 && (
        <ul className="list-disc pl-6 text-foreground mb-4">
          {b.verdicts.map((v) => <li key={v} className="mb-1">{v}</li>)}
        </ul>
      )}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-secondary">
              <th className={th}>Month</th>
              {clim && <><th className={th}>Day / night</th><th className={th}>Rain, mm</th></>}
              <th className={th}>Car, per day</th>
            </tr>
          </thead>
          <tbody>
            {b.months.map((m, i) => (
              <tr key={m.m} className={i % 2 === 0 ? "bg-background" : "bg-secondary/40"}>
                <td className={`${td} font-semibold`}>{MONTHS[m.m - 1].slice(0, 3)}</td>
                {clim && <>
                  <td className={`${td} whitespace-nowrap`}>{Math.round(m.hi ?? 0)}° / {Math.round(m.lo ?? 0)}°</td>
                  <td className={td}>{Math.round(m.rain ?? 0)}</td>
                </>}
                <td className={`${td} font-semibold`}>{m.price ? `${b.glyph}${Math.round(m.price).toLocaleString("en-US")}` : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-muted-foreground mt-3">
        {clim && b.climate_source ? `Weather: ${b.climate_source} (°C, rain per month). ` : ""}
        Car prices: median daily rate on Localrent for a 7-day hire from the 15th, checked {b.prices_checked};
        "—" means suppliers have not loaded that month yet.
      </p>
      <p className="mt-3 text-foreground">
        <a href="#compare-cars" className="font-semibold text-primary underline">Compare cars for your dates</a> — prices change daily.
      </p>
    </div>
  );
};

export default SeasonBlock;
