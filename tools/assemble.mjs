import { readFileSync, writeFileSync } from 'node:fs';
const [, , tplPath, mapsPath, outPath] = process.argv;
let html = readFileSync(tplPath, 'utf8');
const maps = JSON.parse(readFileSync(mapsPath, 'utf8'));

const PHOTOS = {
  plumbing: 'https://images.unsplash.com/photo-1676210134050-6f12c6898395',
  hvac: 'https://images.unsplash.com/photo-1792799888905-8696bd32a11a',
  roofing: 'https://images.unsplash.com/photo-1635424709845-3a85ad5e1f5e',
  electrical: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e',
  gc: 'https://images.unsplash.com/photo-1772442198624-4fc4d7281e89',
  remodel: 'https://images.unsplash.com/photo-1771372125074-5c7c4332095f',
  landscaping: 'https://images.unsplash.com/photo-1779636489748-c66b48a94c39',
  pest: 'https://images.unsplash.com/photo-1670989292166-8b20b9530438',
  website: 'https://images.unsplash.com/photo-1653762379954-8943c787e78b',
  reputation: 'https://images.unsplash.com/photo-1646640381839-02748ae8ddf0',
  team: 'https://images.unsplash.com/photo-1532622785990-d2c36a76f5a6',
};
const srcset = (id, rw, rh, widths = [480, 800, 1200, 1600]) =>
  widths.map(w => `${PHOTOS[id]}?auto=format&amp;fit=crop&amp;w=${w}&amp;h=${Math.round(w * rh / rw)}&amp;q=70 ${w}w`).join(', ');

const TRADES = [
  { id: 'plumbing', name: 'Plumbing', line: 'Be the first call when the water won’t stop.', s: ['Emergency plumber near me', 'Water heater replacement', 'Drain cleaning'], alt: 'A plumber in red work gloves repairing a bathroom fixture', shape: 'tall', r: [4, 5], pos: '50% 40%' },
  { id: 'hvac', name: 'HVAC', line: 'Own your market in every season.', s: ['AC repair near me', 'Furnace installation', 'HVAC maintenance plan'], alt: 'An HVAC technician servicing an outdoor air conditioning unit with a pressure gauge', shape: 'sq', r: [1, 1], pos: '50% 35%' },
  { id: 'roofing', name: 'Roofing', line: 'Be the roofer they find the morning after the storm.', s: ['Roof repair near me', 'Roof replacement cost', 'Storm damage roofer'], alt: 'Two roofers wearing safety lines working on a shingle roof', shape: 'sq', r: [1, 1], pos: '55% 50%' },
  { id: 'electrical', name: 'Electrical', line: 'Panels, chargers, generators. The jobs worth winning.', s: ['Electrician near me', 'Panel upgrade', 'EV charger installation'], alt: 'An electrician in a yellow hard hat installing wiring', shape: 'sq', r: [1, 1], pos: '35% 40%' },
  { id: 'gc', name: 'General Contractors', line: 'Win the projects, not just the leads.', s: ['General contractor near me', 'Home addition contractor', 'Custom home builder'], alt: 'A contractor reviewing blueprints at a construction site', shape: 'sq', r: [1, 1], pos: '50% 35%' },
  { id: 'remodel', name: 'Home Remodeling', line: 'Fill your calendar with the projects you want.', s: ['Kitchen remodel', 'Bathroom remodeling near me', 'Basement finishing'], alt: 'A newly remodeled kitchen with an island and bar stools', shape: 'wide', r: [3, 2], pos: '50% 55%' },
  { id: 'landscaping', name: 'Landscaping', line: 'Book the season before it starts.', s: ['Landscaping company near me', 'Lawn care service', 'Patio installers'], alt: 'A landscaper trimming along a sunny residential sidewalk', shape: 'wide', r: [3, 2], pos: '50% 50%' },
  { id: 'pest', name: 'Pest Control', line: 'Be the trusted name they call twice a year.', s: ['Pest control near me', 'Termite inspection', 'Routine pest service'], alt: 'A pest control technician treating the perimeter of a house', shape: 'wide', r: [3, 2], pos: '50% 50%' },
];

const sizes = { tall: '(min-width:1280px) 40vw, (min-width:768px) 46vw, 80vw', sq: '(min-width:1280px) 28vw, (min-width:768px) 46vw, 80vw', wide: '(min-width:1280px) 32vw, (min-width:768px) 46vw, 80vw' };

const tiles = TRADES.map((t, i) => {
  const [rw, rh] = t.r;
  const w = 1200, h = Math.round(1200 * rh / rw);
  return `<li class="gtm-tile gtm-tile--${t.shape}" data-trade="${t.id}" data-slot="${i + 1}" style="--pos:${t.pos}">
            <a class="gtm-tile__link" href="#growth-plan" data-gtm-pick-trade="${t.id}" aria-label="${t.name}: get a Growth Plan for your ${t.name.toLowerCase()} business">
              <span class="gtm-tile__img" data-gtm-img>
                <img src="${PHOTOS[t.id]}?auto=format&amp;fit=crop&amp;w=${w}&amp;h=${h}&amp;q=70" srcset="${srcset(t.id, rw, rh)}" sizes="${sizes[t.shape]}" width="${w}" height="${h}" alt="${t.alt}" loading="lazy" decoding="async">
              </span>
              <span class="gtm-tile__tag gtm-label">Trade ${String(i + 1).padStart(2, '0')}</span>
              <svg class="gtm-tile__stake" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg>
              <span class="gtm-tile__body">
                <svg class="gtm-tile__icon" aria-hidden="true"><use href="#gtm-t-${t.id}"/></svg>
                <span class="gtm-tile__name">${t.name}</span>
                <span class="gtm-tile__line">${t.line}</span>
                <span class="gtm-tile__more">
                  <span class="gtm-label gtm-tile__mhead">Searches we target (examples)</span>
                  <span class="gtm-tile__searches gtm-label">${t.s.map(x => `<span>${x}</span>`).join('')}</span>
                  <span class="gtm-tile__cta">Get a plan for ${t.name.toLowerCase()} <svg aria-hidden="true"><use href="#gtm-i-arrow"/></svg></span>
                </span>
              </span>
            </a>
          </li>`;
}).join('\n          ');

const chips = TRADES.map(t => `<button class="gtm-chip gtm-chip--sm" type="button" data-gtm-jump="${t.id}">${t.name}</button>`).join('');

const formTrades = TRADES.map(t => `<label class="gtm-choice gtm-choice--trade"><input type="radio" name="trade" value="${t.id}" required><span><svg aria-hidden="true"><use href="#gtm-t-${t.id}"/></svg>${t.name}</span></label>`).join('\n                ')
  + `\n                <label class="gtm-choice gtm-choice--trade"><input type="radio" name="trade" value="other"><span><svg aria-hidden="true"><use href="#gtm-i-plus"/></svg>Other</span></label>`;

const LEDGER = [
  { n: '01', trade: 'hvac', metric: 'Inbound calls / month' },
  { n: '02', trade: 'roofing', metric: 'Booked jobs / month' },
  { n: '03', trade: 'plumbing', metric: 'Cost per lead' },
];
const ledger = LEDGER.map(c => `<li class="gtm-case" data-gtm-case>
            <div class="gtm-case__photo" aria-hidden="true">
              <svg class="gtm-case__ph" viewBox="0 0 160 200"><rect x="1" y="1" width="158" height="198"/><path d="M1 1l158 198M159 1L1 199"/></svg>
              <svg class="gtm-case__icon"><use href="#gtm-t-${c.trade}"/></svg>
              <span class="gtm-label">Client photo<br>pending</span>
            </div>
            <div class="gtm-case__meta">
              <p class="gtm-label">Case ${c.n}</p>
              <h3 class="gtm-h4"><span class="gtm-ph">[Client name]</span></h3>
              <p class="gtm-label"><span class="gtm-ph">[Trade]</span> · <span class="gtm-ph">[City, ST]</span></p>
            </div>
            <div class="gtm-case__stats" data-gtm-before="" data-gtm-after="" data-gtm-format="number">
              <p class="gtm-label gtm-case__metric"><span class="gtm-ph">[Metric, e.g. ${c.metric}]</span></p>
              <div class="gtm-case__row">
                <div class="gtm-case__val gtm-case__val--before"><span class="gtm-label">Before</span><b data-gtm-val="before">—</b></div>
                <svg class="gtm-case__arrow" viewBox="0 0 80 20" aria-hidden="true"><path d="M2 10h74M68 3l8 7-8 7M2 4v12"/></svg>
                <div class="gtm-case__val gtm-case__val--after"><span class="gtm-label">After</span><b data-gtm-val="after">—</b>
                  <svg class="gtm-case__circle" viewBox="0 0 200 110" preserveAspectRatio="none" aria-hidden="true"><path d="M170 18C130 2 40 4 16 34-6 62 30 100 104 104c70 4 96-24 90-52-4-18-26-30-56-36"/></svg>
                </div>
              </div>
              <p class="gtm-label gtm-case__period"><span class="gtm-ph">[Month YYYY → Month YYYY]</span> · Source: <span class="gtm-ph">[GA4 / call tracking / CRM]</span></p>
              <div class="gtm-seg" role="group" aria-label="Show before or after">
                <button type="button" class="gtm-seg__btn" aria-pressed="false" data-gtm-seg="before">Before</button>
                <button type="button" class="gtm-seg__btn" aria-pressed="true" data-gtm-seg="after">After</button>
              </div>
            </div>
            <div class="gtm-case__work">
              <p class="gtm-label">Services used</p>
              <p class="gtm-case__tags"><span class="gtm-tag gtm-tag--ph">[Service]</span><span class="gtm-tag gtm-tag--ph">[Service]</span></p>
              <p class="gtm-case__why"><span class="gtm-ph">[One sentence: what moved the needle]</span></p>
            </div>
            <blockquote class="gtm-case__quote">
              <p><span class="gtm-ph">[Short client quote]</span></p>
              <footer class="gtm-label"><span class="gtm-ph">[Name, role]</span></footer>
            </blockquote>
          </li>`).join('\n          ');

html = html
  .replace('{{MAP_HERO}}', maps.hero)
  .replace('{{MAP_PROCESS}}', maps.process)
  .replace('{{MAP_CTA}}', maps.cta)
  .replace('{{TRADE_TILES}}', tiles)
  .replace('{{TRADE_CHIPS}}', chips)
  .replace('{{FORM_TRADES}}', formTrades)
  .replace('{{LEDGER_ROWS}}', ledger)
  .replace(/\{\{U:(\w+)\}\}/g, (_, id) => PHOTOS[id])
  .replace(/\{\{SRCSET:(\w+):(\d+):(\d+)\}\}/g, (_, id, a, b) => srcset(id, +a, +b));

const left = html.match(/\{\{[^}]+\}\}/g);
if (left) { console.error('UNREPLACED', left); process.exit(1); }
writeFileSync(outPath, html);
console.log('written', html.length);
