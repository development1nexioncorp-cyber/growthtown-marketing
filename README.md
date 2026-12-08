# GrowthTown Marketing — Homepage (Phase 03 build)

Concept: **"Marked for Growth"**. A navy line-work town plan on a white survey grid, with lime spray marks that stake out where the work is.
Built from `GrowthTown_Phase02_Homepage_Blueprint.md`.

---

## 1. What's delivered

| File | What it is |
|---|---|
| `index.html` | The full homepage: 12 sections, all approved copy, inline SVG sprite and three generated town-plan SVGs. Works without JavaScript. |
| `style.css` | Mobile-first stylesheet. Everything is scoped under `.gtm-root`, with no global element styling. |
| `script.js` | Vanilla JS in one IIFE: interactions, form, and GSAP/Lenis motion. Exposes only `window.GTM`. |
| `tools/` | Optional build helpers: the map generator, the HTML assembler and template, and a tiny static server. You don't need them to use or edit the page. |
| `.claude/launch.json` | Local preview config used during testing. |

**Section order:** header → hero → proof strip and marquees → 01 Opportunity → 02 Services (8) → 03 Industries (8) → 04 Results → 05 Why GrowthTown → 06 Process → 07 Testimonials → 08 Growth Plan form → footer. A mobile action bar and a scroll-progress line sit outside the flow.

---

## 2. Dependencies

All loaded from CDNs with `defer`. Nothing to install.

| Library | Version | Used for |
|---|---|---|
| GSAP core | 3.15.1 (jsDelivr) | Every animation |
| ScrollTrigger | 3.15.1 | Scroll reveals, pinned process, scrubbed rails |
| SplitText | 3.15.1 | Masked line reveals on headings |
| DrawSVGPlugin | 3.15.1 | Line drawing for map streets, spray loops and diagram lines |
| MotionPathPlugin | 3.15.1 | "Calls" travelling along streets to the shop |
| Lenis | 1.3.30 (jsDelivr) | Smooth scroll on desktop with a fine pointer only |
| Google Fonts | Archivo (wdth/wght variable), Instrument Sans, JetBrains Mono 500 | Display, body and label type |

- **GSAP licensing:** since v3.13, GSAP and all its plugins (including SplitText, DrawSVG and MotionPath) are free under GSAP's standard license. Read the current license terms before launch.
- **Not used, on purpose:** Three.js/WebGL, Lottie, Rive, Swiper, jQuery, any framework. The 2-D line-work concept doesn't need 3-D, and leaving it out keeps the page light (see the Phase 01/02 reasoning).
- **Fallbacks:**
  - Without GSAP, all content stays visible, and the accordion, form, tabs and menus still work.
  - Without DrawSVG, line drawing degrades to a fade.
  - Without Lenis, native scroll is used.

---

## 3. Run it locally

The page needs to be served over `http://`, not opened as `file://`, so the fonts, CDN scripts and `fetch` behave normally.

Option A, the included Node server (Node 18+):

```powershell
node tools/serve.mjs . 5173
```

Then open http://localhost:5173.

Option B is any static server, for example the VS Code Live Server extension.

**Regenerating maps or HTML (optional).** `index.html` is generated from `tools/index.tpl.html` plus `tools/maps.json`. Small text edits can go straight into `index.html`. To change the map geometry, labels or trade data:

```powershell
node tools/gen-maps.mjs tools/maps.json
```

```powershell
node tools/assemble.mjs tools/index.tpl.html tools/maps.json index.html
```

The assembler refuses to write if any `{{token}}` is left unreplaced.

---

## 4. Going live checklist

1. **Contact details:** at the top of `script.js`, fill in `GTM_CONFIG`:

   ```js
   phoneDisplay: '(555) 555-0100',  // shown in header, menu, form, footer
   phoneE164:    '+15555550100',    // becomes tel: links
   email:        'hello@…',
   formEndpoint: 'https://…',       // receives a JSON POST
   ```

   While these are empty, the page never shows invented details. Phone and email show as marked placeholders and their links go to the Growth Plan form.

2. **Form:**
   - With `formEndpoint` empty, the form runs in **preview mode**. It validates, shows the success state with a visible "Preview mode: no data was sent" note, and logs the payload to the console.
   - When live, it POSTs JSON: trade, area, radius, goals, name, business, phone, email, website, page URL, and any UTM or `gclid` parameters.
   - Spam protection: a hidden honeypot field plus a 3-second minimum fill time. Add server-side validation and spam protection too.

3. **Placeholders:**
   - Every unconfirmed fact is wrapped in `<span class="gtm-ph">[…]</span>`, styled as a dashed mono tag, so it can't be mistaken for real content.
   - The console prints how many remain (**59** at the last test, including the config-bound phone and email fields).
   - Full list:
     - **Results (×3 cases):** client name, trade, city, metric, before/after numbers (blank, so the ledger shows "—" and an "Awaiting approval" stamp), date range, data source, services, the change, client quote.
     - **Testimonials (×3):** quote, name, role, company, trade, city; Google rating and review count; profile URL.
     - **Proof strip:** region; client logos and verified ratings (empty until approved).
     - **Process:** timelines for each of the 4 chapters.
     - **Why:** role of the dedicated contact, contract terms, About page link.
     - **CTA/form:** delivery format and turnaround, next-step promise, hours, privacy/consent text (legal).
     - **Services:** two "[confirm offered]" items (Local Services Ads, speed-to-lead follow-up).
     - **Industries:** "other local service businesses" list.
     - **Footer:** phone, email, address or service area, hours, cities served, social links, privacy/terms URLs.
     - **JSON-LD:** a `LocalBusiness` block is left as an HTML comment until the name, address, phone and area are confirmed.
   - **Logo:** the wordmark is a typographic placeholder (crosshair icon plus "GROWTHTOWN / MARKETING"). Swap in the real logo SVG.

4. **Photography:**
   - The 8 industry tiles plus the "website", "reputation" and "team / strategy" images are **interim Unsplash stock**, hotlinked from `images.unsplash.com`. Each is labelled as illustrative where it could be read as GrowthTown's own work.
   - Replace them with real client or team photography (the brief's art direction is in Phase 02 §9), and self-host them as WebP/AVIF.

5. **Counter:** the "Calls → your shop" counter in the process section counts to 24 and is labelled **(illustrative)**. Keep the label, or remove the counter.

---

## 5. Elementor integration

The page was built to sit inside Elementor without colliding with the theme. Every class is `.gtm-*`, every JS hook is `data-gtm-*`, design tokens live on `.gtm-root` rather than `:root`, and the reset is scoped with `:where(.gtm-root …)`. Nothing styles `html`, `body` or bare elements.

**Recommended setup (one page, one HTML widget):**

1. Create the page, then choose **Page Layout → Elementor Canvas**. The homepage brings its own header and footer, so the theme's must be off.
2. **Load the assets.** A child theme is best:

   ```php
   add_action('wp_enqueue_scripts', function () {
     if (!is_front_page()) return;                       // or is_page( ID )
     $v = '1.0.0'; $dir = get_stylesheet_directory_uri() . '/growthtown';
     wp_enqueue_style('gtm-fonts', 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,600..900&family=Instrument+Sans:wdth,wght@75..100,400..600&family=JetBrains+Mono:wght@500&display=swap', [], null);
     wp_enqueue_style('gtm', "$dir/style.css", ['gtm-fonts'], $v);
     $g = 'https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/';
     wp_enqueue_script('gsap', $g . 'gsap.min.js', [], null, ['strategy' => 'defer']);
     foreach (['ScrollTrigger','SplitText','DrawSVGPlugin','MotionPathPlugin'] as $p)
       wp_enqueue_script("gsap-$p", $g . "$p.min.js", ['gsap'], null, ['strategy' => 'defer']);
     wp_enqueue_script('lenis', 'https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.min.js', [], null, ['strategy' => 'defer']);
     wp_enqueue_script('gtm', "$dir/script.js", ['gsap-ScrollTrigger','gsap-SplitText','gsap-DrawSVGPlugin','gsap-MotionPathPlugin','lenis'], $v, ['strategy' => 'defer']);
   });
   ```

   Alternatively, use Elementor Pro's **Custom Code**: the CSS link in `<head>`, the scripts at the end of `<body>`, in the same order as above.

3. Add one **HTML widget** to a full-width container with zero padding. Paste everything in `index.html` from `<div class="gtm-root" id="gtm-root" …>` through its matching closing `</div>`. That range includes the SVG sprite and the small inline guard `<script>` directly under the opening tag.
   - **Don't paste** the `<head>` content, the CDN `<script>` tags at the bottom, or the `<style>body{margin:0}</style>` line. That line exists only for the standalone preview.
4. **Assets:** upload `style.css` and `script.js` to the child-theme folder referenced in step 2 (`/growthtown/`).

**Behaviour inside the Elementor editor:**
- The script detects `elementorFrontend.isEditMode()`. In the editor it skips Lenis and the pinned process sequence, so the canvas scrolls normally.
- It initializes once per page (guarded by `data-gtm-ready`).
- Each module boots inside its own try/catch, so a section removed in the editor can't break the others. If the reveal module ever fails, it un-hides everything it touched.
- After you change layout from outside, call `window.GTM.refresh()` to recalculate scroll positions. A ResizeObserver also refreshes them when the page height changes.

**Known constraint:** the script expects a **single** `#gtm-root`. Splitting the 12 sections across separate Elementor widgets or containers isn't supported in this version: the shared header, scroll spy, trade state and form all live under one root. To split it, wrap each section in its own `.gtm-root` and adapt `script.js` to loop over roots. That's a scoped follow-up, not done here.

**Fixed-position elements, and why they're needed:**
- the header (condenses on scroll, hides on scroll-down, returns on scroll-up)
- the mobile menu overlay
- the mobile action bar (Call / Get My Plan), which hides at the form and appears after the hero
- the desktop scroll-progress line, ≥1280px only

The pinned process section uses ScrollTrigger's pin spacer, not a CSS fixed element.

---

## 6. Responsive and functional testing — what was actually done

**Tooling, honestly stated:**
- Playwright is **not installed** in this environment, so it wasn't used.
- All testing ran in the **Chromium-based built-in browser of the Claude desktop app**: viewport emulation, DOM and console inspection, real wheel scrolling, clicks, typing and keyboard input.
- Pages were served by `tools/serve.mjs` on `localhost:5173`.
- Not tested: Safari, Firefox, real iOS or Android devices, screen readers, Lighthouse/Core Web Vitals, and throttled networks.
- For part of the session the browser pane was hidden, which throttles `requestAnimationFrame` (measured at about 3 fps). Animation *smoothness* therefore wasn't assessed. End states were verified by inspecting the DOM.

**Widths checked:**

| Width | Depth of check |
|---|---|
| **1440** | Full pass: every section screenshotted, plus the interactions below |
| **390** (touch emulation) | Full pass: every section screenshotted, plus the burger menu |
| 375, 430, 768, 1024, 1280, 1920 | No horizontal overflow, display headlines fit their column (measured), process mode correct; screenshots at 768, 1024 and 1920 |

**Interactions verified working:**
- Services mega menu: click, Escape closes, focus returns to the trigger.
- Mobile menu: opens, focus is trapped, Escape closes and restores focus.
- Hero trade chips: switch the map labels, the industries lead tile and the form's preselected trade; the choice persists for the session.
- Mega-menu deep link (e.g. *Google Business Profile*) scrolls to and opens that service row.
- Service accordion; the sticky diagram highlights the card in view.
- Results Before/After toggle.
- Testimonial tabs and autoplay.
- Pinned process at 1440:
  - The pin starts exactly at the section top.
  - Real wheel scrolling advances chapters 1 → 4.
  - Snap lands on chapter ends.
  - Released correctly into Testimonials.
- Mobile "street walk" with a mini plan per chapter.
- Growth Plan form:
  - required-field validation on each step
  - Enter advances a step
  - phone needs 10 digits
  - invalid email is flagged
  - successful preview-mode submit with the success state, preview notice and CTA map pin set to the entered city
- "Reduce motion" (footer toggle, stored in localStorage) disables Lenis, pinning and the marquees, and leaves nothing hidden.
- Links: 85 links, every internal `#anchor` resolves to an element; no external links yet (they're placeholders).
- Images: all 11 load after a full scroll; all are `loading="lazy"` and have `alt` text.
- Console: final loads at 1440 and 390 show no errors or warnings. The only message is the info line counting placeholders.

**Bugs found during testing and fixed:**
1. The hero headline stuck off-screen. A CSS pre-paint offset was parsed by GSAP as pixels, so the tweens now zero `y` explicitly.
2. A headline line wrapped, and "MARK YOUR TERRITORY." clipped at some widths. Display titles are now capped to their column with container-query units (`cqi`), with a fallback size.
3. The pinned process started about 850px late because layout shifted after the first measurement. A debounced ResizeObserver now calls `ScrollTrigger.refresh()`.
4. Map stakes and service tags collapsed to the top edge, because GSAP `y` on SVG groups is absolute. Positioning and animation now use separate nested groups.
5. Map labels clipped at the sheet edge. Text widths are re-measured, and labels near the edge flip left.
6. Hero job labels collided at phone and small-laptop widths. Chips now stack, and three labels show in narrow sheets.
7. Assorted smaller fixes:
   - marquee separators missing at the clone seam
   - service-tab number typo ("2" instead of "3")
   - the services diagram didn't follow the scrolled card
   - the mega deep-link didn't always open its row
   - an invalid `pattern` regex on the phone field (validation now lives in JS)
   - the industries rail re-snapped to the wrong tile
   - content peeked above the sticky layer tabs when the header hid
   - the reduce-motion toggle didn't stop the marquee
   - 8px body margin in the standalone preview
8. Module isolation was added after one bad selector stopped every later module from booting.

One warning seen once during testing wasn't reproduced. `initReveals` threw inside `ScrollTrigger.refresh` on a reload immediately after a viewport change; four later fresh loads at 390, 768, 1024 and 1440 were clean. The fail handler above now guarantees content stays visible if it ever recurs.

---

## 7. Performance considerations

- **Zero framework, zero 3-D.** Gzipped sizes, measured with `gzip -c | wc -c` on the exact CDN files:
  - GSAP core 28.4 KB, ScrollTrigger 18.0 KB, MotionPath 9.7 KB, SplitText 3.6 KB, DrawSVG 2.2 KB, for about **62 KB** in total.
  - Lenis 6.3 KB.
  - Own files: `index.html` 27 KB (158 KB raw, mostly inline SVG maps), `style.css` 16 KB, `script.js` 17 KB. These are unminified; minify for production.
- **Images:**
  - `srcset` widths of 480/800/1200/1600 with `sizes`, `loading="lazy"` and `decoding="async"`, plus explicit aspect ratios, so there's no layout shift.
  - Unsplash's CDN serves AVIF/WebP via `auto=format`. When you self-host replacements, keep the same pattern.
- **Fonts:** three families with `display=swap` and preconnect. For production, consider self-hosting, subsetting, and `preload` for Archivo.
- **Motion:**
  - All animation uses transform and opacity, plus SVG stroke drawing.
  - Every animation lives in `gsap.matchMedia()` contexts that revert on breakpoint or reduced-motion changes.
  - Marquees and the testimonial autoplay pause offscreen (IntersectionObserver) and on hover or focus.
  - The ambient hero status cycle runs at most 4 times, only while visible.
  - Pointer parallax is desktop with a fine pointer only.
- **Progressive enhancement:**
  - With no JS the page is complete: the process map shows its final state and every service row is expanded.
  - The pre-paint guard hides the hero only while JS is pending. A CSS failsafe reveals everything after 2.5 s if the script never runs.
- **Reduced motion:** both `prefers-reduced-motion` and the footer toggle get a static, fully readable page.

---

## 8. Known limitations

- **Placeholders everywhere a fact is unconfirmed.** By design, no statistics, reviews, case studies, awards or contact details were invented. The page isn't launch-ready until those are supplied and approved (§4).
- **Interim stock photography.** It's hotlinked from Unsplash, which isn't a production hosting choice. Replace it with real photography.
- **Placeholder logo.** Typographic only.
- **Form backend not connected.** Preview mode until `formEndpoint` is set. No CRM or email integration, and no server-side validation, is included.
- **Single-root Elementor assumption** (§5).
- **Browser coverage.** Verified only in Chromium (§6). Container-query units need Safari 16+, Chrome 105+ or Firefox 110+; older browsers fall back to the token size. Check Safari's handling of the pinned section and the variable-font `wdth` axis before launch.
- **Scroll snap in the pinned process** is tuned for wheel and trackpad. On touch devices the section uses the non-pinned "street walk" layout instead, so snap doesn't apply there.
- **Process map labels on phones** are decorative at that size. The chapter text carries the meaning, and the maps are `aria-hidden`.
- **No analytics or consent tooling.** UTM parameters are captured into the form payload only.
