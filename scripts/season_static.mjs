// @ts-nocheck
// season_static.mjs — блок «когда ехать» в СТАТИКЕ главной (dist/index.html) для движков без JS.
//
// Мастер-копия: D:\CLAUDE\mentat\scripts\blocks\react_season\season_static.mjs (конвейер блоков).
// Данные: src/data/season.json (пишет mentat scripts/blocks/season_react.py). Разметка повторяет
// src/components/SeasonBlock.tsx — React при монтировании (createRoot) заменяет статику своей.
//
// Куда: внутрь <div id="root">. Пустой корень — блок становится его содержимым. Корень со снимком
// (prerender_body_inject.mjs) — блок встаёт перед <footer, а без него — перед закрытием корня.
// Идемпотентно: если data-block="season" уже есть, файл не трогается. Последний шаг сборки.
import fs from 'node:fs';
import path from 'node:path';

const HOME = path.join('dist', 'index.html');
const DATA = path.join('src', 'data', 'season.json');
if (!fs.existsSync(DATA) || !fs.existsSync(HOME)) {
  console.log('[season-static] no season.json or dist/index.html, skipping');
  process.exit(0);
}
const b = JSON.parse(fs.readFileSync(DATA, 'utf-8'));
let html = fs.readFileSync(HOME, 'utf-8');
if (html.includes('data-block="season"')) {
  console.log('[season-static] already present, skipping');
  process.exit(0);
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September',
  'October', 'November', 'December'];
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clim = b.climate !== false;
const th = 'class="border border-border px-2 py-2 text-left"';
const td = 'border border-border px-2 py-2';
const rows = b.months.map((m, i) =>
  `<tr class="${i % 2 === 0 ? 'bg-background' : 'bg-secondary/40'}"><td class="${td} font-semibold">${MONTHS[m.m - 1].slice(0, 3)}</td>`
  + (clim ? `<td class="${td} whitespace-nowrap">${Math.round(m.hi)}° / ${Math.round(m.lo)}°</td><td class="${td}">${Math.round(m.rain)}</td>` : '')
  + `<td class="${td} font-semibold">${m.price ? e(b.glyph) + Math.round(m.price).toLocaleString('en-US') : '—'}</td></tr>`).join('');
const lis = (b.verdicts || []).map((v) => `<li class="mb-1">${e(v)}</li>`).join('');
const block = '<section class="py-12"><div class="max-w-3xl mx-auto px-4" data-block="season">'
  + `<h2 class="text-2xl md:text-3xl font-bold text-foreground mb-4">Best time to visit ${e(b.city)} with a car: `
  + `${clim ? 'weather and rental prices' : 'rental prices'} by month</h2>`
  + (lis ? `<ul class="list-disc pl-6 text-foreground mb-4">${lis}</ul>` : '')
  + `<div class="overflow-x-auto"><table class="w-full border-collapse text-sm"><thead><tr class="bg-secondary"><th ${th}>Month</th>`
  + (clim ? `<th ${th}>Day / night</th><th ${th}>Rain, mm</th>` : '') + `<th ${th}>Car, per day</th></tr></thead><tbody>${rows}</tbody></table></div>`
  + `<p class="text-sm text-muted-foreground mt-3">${clim && b.climate_source ? `Weather: ${e(b.climate_source)} (°C, rain per month). ` : ''}`
  + `Car prices: median daily rate on Localrent for a 7-day hire from the 15th, checked ${e(b.prices_checked)}; "—" means suppliers have not loaded that month yet.</p>`
  + '<p class="mt-3 text-foreground"><a href="#compare-cars" class="font-semibold text-primary underline">Compare cars for your dates</a> — prices change daily.</p>'
  + '</div></section>';

const EMPTY = '<div id="root"></div>';
if (html.includes(EMPTY)) {
  html = html.replace(EMPTY, `<div id="root">${block}</div>`);
} else {
  const start = html.indexOf('<div id="root">');
  const end = html.lastIndexOf('</div>', html.indexOf('</body>'));
  if (start < 0 || end < start) {
    console.error('[season-static] no <div id="root"> in dist/index.html');
    process.exit(1);
  }
  const foot = html.indexOf('<footer', start);
  const at = foot > start && foot < end ? foot : end;
  html = html.slice(0, at) + block + html.slice(at);
}
fs.writeFileSync(HOME, html);
console.log('[season-static] season block injected into dist/index.html');
