// Generates the GrowthTown town-plan SVG snippets (deterministic) → maps.json
import { writeFileSync } from 'node:fs';

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const r1 = (n) => Math.round(n * 10) / 10;

const W = 1000, H = 800;
const XS = [0, 140, 330, 520, 700, 860, 1000];
const YS = [170, 300, 430, 580, 700, 800];
const MAIN_Y = 430;

function streets() {
  const out = [];
  // horizontal
  for (const y of YS.slice(0, -1)) {
    out.push(`<path class="gtm-map__street${y === MAIN_Y ? ' gtm-map__street--main' : ''}" d="M0 ${y}H${W}"/>`);
  }
  // vertical (top band stops at river)
  for (const x of XS.slice(1, -1)) out.push(`<path class="gtm-map__street" d="M${x} ${x === 520 ? 40 : 120}V${H}"/>`);
  // parkway curve
  out.push(`<path class="gtm-map__street gtm-map__street--park" d="M0 742C210 742 260 640 330 580"/>`);
  return out.join('');
}

function river() {
  return `<path class="gtm-map__river" d="M0 72C150 110 260 40 420 78S700 132 830 82 960 60 1000 70"/><path class="gtm-map__river" d="M0 96C150 134 260 64 420 102S700 156 830 106 960 84 1000 94"/>`;
}

const parkCell = { x0: 860, y0: 580, x1: 1000, y1: 700 };
const shopCell = { x0: 520, y0: 430, x1: 700, y1: 580 };

function cells() {
  const list = [];
  for (let i = 0; i < XS.length - 1; i++) {
    for (let j = 0; j < YS.length - 1; j++) {
      list.push({ x0: XS[i], x1: XS[i + 1], y0: YS[j], y1: YS[j + 1], i, j });
    }
  }
  // top band between river and first street
  for (let i = 0; i < XS.length - 1; i++) list.push({ x0: XS[i], x1: XS[i + 1], y0: 120, y1: 170, i, j: -1, thin: true });
  return list;
}

function parcels() {
  const P = [], B = [], T = [];
  let shop = null;
  for (const c of cells()) {
    const inset = 9;
    const x0 = c.x0 + inset, y0 = c.y0 + inset, x1 = c.x1 - inset, y1 = c.y1 - inset;
    if (c.x0 === parkCell.x0 && c.y0 === parkCell.y0) {
      P.push(`<rect class="gtm-map__parcel gtm-map__parcel--park" x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/>`);
      for (let k = 0; k < 9; k++) {
        const tx = r1(x0 + 16 + (k % 3) * ((x1 - x0 - 32) / 2) + (rnd() - .5) * 10);
        const ty = r1(y0 + 16 + Math.floor(k / 3) * ((y1 - y0 - 32) / 2) + (rnd() - .5) * 8);
        T.push(`<circle class="gtm-map__tree" cx="${tx}" cy="${ty}" r="${r1(6 + rnd() * 4)}"/>`);
      }
      continue;
    }
    if (c.thin) {
      const n = 2;
      const w = (x1 - x0) / n;
      for (let k = 0; k < n; k++) P.push(`<rect class="gtm-map__parcel" x="${r1(x0 + k * w)}" y="${y0}" width="${r1(w - 4)}" height="${y1 - y0}"/>`);
      continue;
    }
    if (c.x0 === shopCell.x0 && c.y0 === shopCell.y0) {
      P.push(`<rect class="gtm-map__parcel gtm-map__parcel--shop" x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/>`);
      shop = { x: x0 + 26, y: y0 + 22, w: x1 - x0 - 52, h: y1 - y0 - 44 };
      continue;
    }
    const w = x1 - x0, h = y1 - y0;
    const vertical = w > h;
    const n = Math.max(2, Math.round((vertical ? w : h) / 62));
    for (let k = 0; k < n; k++) {
      let px, py, pw, ph;
      if (vertical) { pw = w / n; ph = h; px = x0 + k * pw; py = y0; }
      else { pw = w; ph = h / n; px = x0; py = y0 + k * ph; }
      P.push(`<rect class="gtm-map__parcel" x="${r1(px)}" y="${r1(py)}" width="${r1(pw - 3)}" height="${r1(ph - 3)}"/>`);
      if (rnd() > 0.28) {
        const bw = r1(Math.max(14, (pw - 3) * (0.42 + rnd() * 0.3)));
        const bh = r1(Math.max(12, (ph - 3) * (0.38 + rnd() * 0.3)));
        const bx = r1(px + ((pw - 3) - bw) * (0.25 + rnd() * 0.5));
        const by = r1(py + ((ph - 3) - bh) * (0.25 + rnd() * 0.5));
        B.push({ x: bx, y: by, w: bw, h: bh });
      }
    }
  }
  return { P, B, T, shop };
}

const base = parcels();

function bldgs(list, cls = 'gtm-map__bldg') {
  return list.map(b => `<rect class="${cls}" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}"/>`).join('');
}

// hand-sprayed loop: wobbly ellipse
function sprayLoop(cx, cy, rx, ry, turns = 1.06, wob = 0.035, s = 3) {
  seed = s * 9973;
  const pts = [];
  const N = 64;
  for (let k = 0; k <= N * turns; k++) {
    const t = (k / N) * Math.PI * 2 - 0.6;
    const n = 1 + (rnd() - 0.5) * wob * 2;
    pts.push([r1(cx + Math.cos(t) * rx * n), r1(cy + Math.sin(t) * ry * n)]);
  }
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let k = 1; k < pts.length - 1; k += 2) d += `Q${pts[k][0]} ${pts[k][1]} ${pts[k + 1][0]} ${pts[k + 1][1]}`;
  return d;
}

function stake(x, y, s = 16) {
  // outer group positions, inner group animates (GSAP x/y on SVG are absolute)
  return `<g transform="translate(${x} ${y})"><g class="gtm-map__stake"><path d="M${-s} ${-s}L${s} ${s}M${s} ${-s}L${-s} ${s}"/></g></g>`;
}

const STAKES = [
  { x: 236, y: 236 }, { x: 610, y: 236 }, { x: 420, y: 365 }, { x: 785, y: 505 }, { x: 236, y: 505 }, { x: 610, y: 640 },
];

// labels positions (percent) for hero overlay — matched to stakes
const heroMarks = () =>
  `<path class="gtm-map__loop" d="${sprayLoop(520, 440, 395, 300, 1.08, 0.04, 3)}"/>` +
  `<path class="gtm-map__loop gtm-map__loop--spray" d="${sprayLoop(520, 440, 395, 300, 1.08, 0.04, 3)}"/>` +
  STAKES.slice(0, 5).map(s => stake(s.x, s.y)).join('') +
  `<g class="gtm-map__dots">${[[560, 480], [590, 470], [575, 505], [640, 500], [615, 530]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>`;

const BASE = (extra = '') =>
  `<g class="gtm-map__base">` +
  `<g class="gtm-map__parcels">${base.P.join('')}</g>` +
  `<g class="gtm-map__trees">${base.T.join('')}</g>` +
  `<g class="gtm-map__streets">${streets()}</g>` +
  `<g class="gtm-map__water">${river()}</g>` +
  `<g class="gtm-map__bldgs">${bldgs(base.B)}</g>` +
  `<rect class="gtm-map__shop" x="${base.shop.x}" y="${base.shop.y}" width="${base.shop.w}" height="${base.shop.h}"/>` +
  `</g>` + extra;

// ---------- Process map extras ----------
const competitors = [[180, 640], [400, 210], [780, 230], [930, 470], [300, 470], [760, 650]];
const compG = `<g class="gtm-pmap__competitors">${competitors.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g>`;
const surveyLoop = `<path class="gtm-pmap__survey" d="${sprayLoop(520, 440, 420, 320, 1.08, 0.035, 5)}"/>`;
const stakesG = `<g class="gtm-pmap__stakes">${STAKES.map(s => stake(s.x, s.y, 14)).join('')}</g>`;
const dims = [[0, 2], [2, 1], [2, 4], [1, 3], [4, 5], [5, 3]];
const dimG = `<g class="gtm-pmap__dims">${dims.map(([a, b]) => `<path d="M${STAKES[a].x} ${STAKES[a].y}L${STAKES[b].x} ${STAKES[b].y}"/>`).join('')}</g>`;
const stakeLabels = [
  { s: 0, t: 'HIGH-TICKET · REPLACEMENTS' },
  { s: 1, t: 'EMERGENCY · 24/7 SEARCHES' },
  { s: 3, t: 'MAINTENANCE PLANS' },
  { s: 4, t: 'NEW NEIGHBORHOOD' },
  { s: 5, t: 'COMMERCIAL ACCOUNTS' },
];
const labelG = `<g class="gtm-pmap__labels">${stakeLabels.map(({ s, t }) => {
  const st = STAKES[s]; const w = t.length * 8.9 + 18; // 13.5px mono + .06em tracking
  const lx = st.x + 22 + w > 985 ? st.x - 22 - w : st.x + 22; // flip left near the sheet edge
  return `<g transform="translate(${r1(lx)} ${st.y - 30})"><rect width="${r1(w)}" height="24"/><text x="9" y="16">${t}</text></g>`;
}).join('')}</g>`;
// build: extrusions for subset of buildings
const ext = base.B.filter((_, k) => k % 2 === 0);
const extG = `<g class="gtm-pmap__extrude">${ext.map(b => `<path d="M${b.x} ${b.y}l8 -8h${b.w}v${b.h}l-8 8z"/>`).join('')}</g>`;
const roofG = `<g class="gtm-pmap__roofs">${bldgs(ext, 'gtm-pmap__roof')}</g>`;
// utility lines between nodes
const nodes = [
  { x: 610, y: 505, k: 'shop' }, { x: 236, y: 236, k: 'web' }, { x: 785, y: 236, k: 'gbp' }, { x: 236, y: 640, k: 'ads' }, { x: 860, y: 640, k: 'rev' },
];
const util = `<g class="gtm-pmap__utility">${nodes.slice(1).map(n => `<path d="M${nodes[0].x} ${nodes[0].y}H${n.x}V${n.y}"/>`).join('')}</g>`;
const svcTags = [
  { x: 236, y: 236, t: 'WEBSITE' }, { x: 785, y: 236, t: 'GOOGLE PROFILE' }, { x: 236, y: 640, t: 'ADS' }, { x: 860, y: 640, t: 'REVIEWS' },
];
const svcG = `<g class="gtm-pmap__svc">${svcTags.map(({ x, y, t }) => {
  const w = t.length * 8.9 + 34;
  return `<g transform="translate(${r1(x - w / 2)} ${y - 12})"><g class="gtm-pmap__tag"><rect width="${r1(w)}" height="24"/><circle cx="12" cy="12" r="4"/><text x="22" y="16">${t}</text></g></g>`;
}).join('')}</g>`;
// call paths along streets to shop door (610, 430)
const callPaths = [
  'M0 170H330V430H600',
  'M1000 300H860V430H620',
  'M140 800V580H520V450',
  'M1000 700H700V560',
  'M520 40V430',
  'M0 430H560',
];
const callG = `<g class="gtm-pmap__routes">${callPaths.map((d, k) => `<path id="gtm-route-${k}" d="${d}"/>`).join('')}</g><g class="gtm-pmap__calls">${callPaths.map((_, k) => `<circle r="7" data-route="${k}" cx="-20" cy="-20"/>`).join('')}</g>`;
const finalLoop = `<path class="gtm-pmap__final" d="${sprayLoop(610, 505, 120, 92, 1.1, 0.05, 11)}"/>`;
const shopLabel = `<g class="gtm-pmap__shoplabel" transform="translate(${base.shop.x + base.shop.w / 2} ${base.shop.y + base.shop.h / 2 + 5})"><text text-anchor="middle">YOUR SHOP</text></g>`;

const processExtra =
  `<g class="gtm-pmap__layer" data-layer="survey">${surveyLoop}${compG}</g>` +
  `<g class="gtm-pmap__layer" data-layer="stake">${dimG}${stakesG}${labelG}</g>` +
  `<g class="gtm-pmap__layer" data-layer="build">${extG}${roofG}${util}${svcG}</g>` +
  `<g class="gtm-pmap__layer" data-layer="open">${callG}${finalLoop}</g>` + shopLabel;

const ctaMarks =
  `<path class="gtm-map__loop" d="${sprayLoop(520, 440, 410, 310, 1.08, 0.04, 8)}"/>` +
  STAKES.map(s => stake(s.x, s.y, 14)).join('') + extG + roofG + util +
  `<path class="gtm-map__loop gtm-map__loop--target" data-gtm-cta-target d="${sprayLoop(610, 505, 120, 92, 1.1, 0.05, 11)}"/>`;

const out = {
  hero: BASE(`<g class="gtm-map__marks">${heroMarks()}</g>`),
  process: BASE(processExtra),
  cta: BASE(`<g class="gtm-map__marks">${ctaMarks}</g>`),
  stakesPct: STAKES.map(s => ({ x: r1(s.x / 10), y: r1(s.y / 8) })),
  counts: { parcels: base.P.length, bldgs: base.B.length },
};
writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
console.log('ok', out.counts, out.stakesPct, out.hero.length, out.process.length, out.cta.length);
