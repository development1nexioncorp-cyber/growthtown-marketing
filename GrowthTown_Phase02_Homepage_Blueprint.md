# GrowthTown Marketing — Phase 02
## Homepage Design Architecture & Implementation Specification

Prepared 8 December 2026 · Builds on the Phase 01 creative direction, **"Marked for Growth"**
Status: **Blueprint only. Nothing has been implemented.**

---

## How to read this document

- **`[[PLACEHOLDER: …]]`** marks information GrowthTown must supply. Results, reviews, client names, stats, awards, phone numbers, addresses, team details, pricing and turnaround promises all fall into this category. **Nothing in this document is an invented fact about GrowthTown.**
- **"Illustrative"** marks example content, such as the job labels on the hero map. The live page must label it as an example too, unless it is replaced with real, consented client data.
- **Assumptions I made, since the Phase 01 questions are still open:**
  1. **Platform:** WordPress + Elementor. This follows from your `.gtm-` namespace requirement. The three files also run as a standalone page for review.
  2. **Fonts:** the free set (Archivo, Instrument Sans, JetBrains Mono). It can be upgraded to licensed faces later by changing three tokens.
  3. **Form handling:** the front end is fully specified. The submit endpoint is a placeholder until you choose a CRM, Elementor Forms or a webhook.

---

## PART 1 — APPROVED CREATIVE DIRECTION (summary)

**"Marked for Growth."** Before anything is built, a crew walks the ground and sprays hi-vis marks where the work will happen. GrowthTown does the same for a contractor's market.

- **Canvas:** white drafting paper with a faint survey grid.
- **Line-work:** precise navy (`#06044B`) for streets, parcels and dimension lines.
- **The Mark:** electric lime (`#CCFF33`) spray marks (circles, X-stakes, arrows, paint-dashes) that show where GrowthTown is working and where results land.
- **Signature experience:** a town plan that goes from **Survey → Stake → Build → Open for Business** as you scroll (homepage §9).
- **Principles:**
  1. Usable before animated. The headline and CTA are visible in under 1.5 s on mid-range 4G, with no preloader.
  2. Lime never carries text on white.
  3. Real people and real proof only.
  4. Motion either explains or rewards; it never decorates.
  5. Mobile is composed separately, not shrunk from desktop.

---

## PART 2 — BRAND DESIGN SYSTEM

### 2.1 Color

| Token | Hex | Role | Contrast notes |
|---|---|---|---|
| `--gtm-white` | `#FFFFFF` | Dominant canvas, about 65% of the page | — |
| `--gtm-paper` | `#F8F9F6` | Alternate light section ("drafting paper"), about 10% | — |
| `--gtm-mist` | `#F1F2F0` | Cards, form fields, image letterbox | — |
| `--gtm-rule` | `#E5E7E3` | Dividers, card borders, grid lines (light sections) | Non-text |
| `--gtm-navy` | `#06044B` | Headlines, line-work, primary buttons, dark sections, about 18% | 18.6:1 on white |
| `--gtm-ink` | `#171923` | Body copy on light backgrounds | about 17:1 on white |
| `--gtm-slate` | `#686B76` | Secondary text, captions, mono labels | about 5.3:1 on white, 4.7:1 on `#F1F2F0` (AA) |
| `--gtm-lime` | `#CCFF33` | Marks, CTA fills on navy, focus rings on navy, about 5% | 15.7:1 on navy; **1.2:1 on white: never text or icons on light** |

**Derived values (not new colors):**
- `--gtm-navy-90: rgb(6 4 75 / .9)` for overlays.
- `--gtm-navy-line: rgb(6 4 75 / .14)` for map minor lines.
- `--gtm-grid: rgb(6 4 75 / .045)` for the survey grid.
- `--gtm-lime-glow: rgb(204 255 51 / .35)` for focus and halo, used on navy only.

**Distribution by section:** White (Hero, Problem, Services, Results, Testimonials) · Paper (Credibility strip, Industries, Process) · Navy (Why GrowthTown, Final CTA, Footer). The page rhythm is **light, light, light, then dark**, and it ends dark so the lime CTA lands at full strength.

**Lime usage rules:**
1. As a *mark*: an SVG stroke laid over anything (photos, navy, white).
2. As a *fill* only on navy or dark imagery.
3. As a small "status dot", 8 px or larger, on white, only next to navy text that carries the meaning. The dot is never the only signal.
4. Never in gradients, never as a section background, never as body text.

### 2.2 Typography

| Role | Family (free) | Licensed upgrade | Source |
|---|---|---|---|
| Display | **Archivo** (variable, `wdth` 62–125, `wght` 100–900) | ABC Monument Grotesk Wide | Google Fonts |
| Text / UI | **Instrument Sans** (variable, `wdth` 75–100, `wght` 400–700) | Söhne | Google Fonts |
| Utility / Data | **JetBrains Mono** (400, 500) | ABC Diatype Mono | Google Fonts |

**Weights used** (keep the set small for performance):
- Archivo: 700 and 800 at `wdth` 112–125. Load the variable font restricted to the `wdth` 100–125 and `wght` 600–900 ranges.
- Instrument Sans: 400, 500, 600.
- JetBrains Mono: 500.

**Type scale.** Fluid via `clamp()`; the min applies at 375 px and the max at 1440 px.

| Token | Use | Family / settings | Size | Line height | Tracking | Case |
|---|---|---|---|---|---|---|
| `--gtm-fs-display` | Hero headline | Archivo 800, `wdth` 118 | clamp(46px, 8.4vw, 148px) | 0.90 | −0.035em | UPPER |
| `--gtm-fs-h1` | Section feature heads (§9, §11) | Archivo 800, `wdth` 115 | clamp(40px, 6vw, 104px) | 0.92 | −0.03em | UPPER |
| `--gtm-fs-h2` | Section headlines | Archivo 700, `wdth` 112 | clamp(32px, 4.2vw, 68px) | 0.98 | −0.025em | Sentence |
| `--gtm-fs-h3` | Sub-heads, service names | Archivo 700, `wdth` 105 | clamp(22px, 2vw, 32px) | 1.08 | −0.015em | Sentence |
| `--gtm-fs-h4` | Card titles | Instrument Sans 600 | clamp(18px, 1.3vw, 21px) | 1.25 | −0.005em | Sentence |
| `--gtm-fs-lead` | Intro paragraphs | Instrument Sans 400 | clamp(18px, 1.45vw, 22px) | 1.45 | −0.005em | Sentence |
| `--gtm-fs-body` | Body | Instrument Sans 400 | clamp(16px, 1.1vw, 18px) | 1.6 | 0 | Sentence |
| `--gtm-fs-small` | Supporting UI | Instrument Sans 500 | 14px | 1.45 | 0.005em | Sentence |
| `--gtm-fs-label` | Eyebrows, survey labels, stats captions | JetBrains Mono 500 | clamp(11px, 0.8vw, 13px) | 1.3 | 0.08em | UPPER |
| `--gtm-fs-stat` | Big numbers | Archivo 800, `wdth` 125 | clamp(48px, 6vw, 96px) | 0.9 | −0.03em | — |

**Rules:**
- **Line length:** keep body measure at 60–72ch.
- **Headline breaks:** never orphan a word. Use `text-wrap: balance` on h2–h3 and manual `<br class="gtm-br-desk">` breaks on the display headline (see §4).
- **Eyebrow format:** `◉ 01 — SECTION NAME` in mono. The ◉ is an SVG survey target, navy on light and lime on navy.
- **Emphasis inside headlines:** wrap the key word in `<span class="gtm-mark">`, which receives the lime spray-circle or underline SVG. It is never a color change, so the text stays fully legible.

### 2.3 Buttons

| Variant | Use | Light background | Dark (navy) background | Size |
|---|---|---|---|---|
| **Primary** `.gtm-btn--primary` | "Get My Growth Plan" | Navy fill, **lime** label and arrow, 0 radius | Lime fill, navy label | Height 56px (desktop) / 52px (mobile); padding 0 28px |
| **Secondary** `.gtm-btn--secondary` | "See How It Works" | 1.5px navy outline, navy label | 1.5px white/30% outline, white label | Same |
| **Text link** `.gtm-link` | Inline and tertiary | Navy, 1px underline offset 4px | White, underline | — |
| **Phone** `.gtm-btn--phone` | Click-to-call | Mono label `CALL [[PHONE]]`, handset icon | Same, inverted | 44px (header) |

**Anatomy:** label set in Instrument Sans 600, 16px, tracking 0.01em, followed by an arrow glyph (custom SVG, 14px) and 12px of space.

**States:**
- **Hover (pointer):** the arrow moves 4px to the right (transform) and a lime spray-underline draws under the label in 280ms. On light primary, the label is already lime, so the underline appears in white at 30%.
- **Focus-visible:** a 3px outline offset 3px. Navy outline on light; lime outline on navy.
- **Active:** `scale(.98)`.
- **Disabled:** 40% opacity.
- **Loading:** the label swaps to `SENDING…` in mono, with a 3-dot paint-dash animation.

**Magnetic effect:** primary CTAs in the Hero and Final CTA only, desktop pointer devices only, at most 6px of travel.

**Radius:** buttons are **square (0)** for a crisp, engineered feel. See §2.7.

### 2.4 Spacing system (8-point base)

| Token | px | Common use |
|---|---|---|
| `--gtm-s-1` | 4 | Icon gaps |
| `--gtm-s-2` | 8 | Label stacks |
| `--gtm-s-3` | 12 | — |
| `--gtm-s-4` | 16 | Paragraph spacing |
| `--gtm-s-5` | 24 | Card padding (mobile), grid gutter (mobile) |
| `--gtm-s-6` | 32 | Card padding (desktop), grid gutter (desktop) |
| `--gtm-s-7` | 48 | Heading-to-content gap |
| `--gtm-s-8` | 64 | — |
| `--gtm-s-9` | 96 | — |
| `--gtm-s-10` | 128 | — |
| `--gtm-section-y` | clamp(88px, 11vw, 176px) | Section vertical padding |

### 2.5 Grid system

| Breakpoint band | Columns | Gutter | Outer margin | Max content width |
|---|---|---|---|---|
| ≥1440 | 12 | 32px | clamp(48px, 5vw, 96px) | 1600px (edge-bleed visuals allowed) |
| 1024–1439 | 12 | 24px | 40px | — |
| 768–1023 | 8 | 24px | 32px | — |
| <768 | 4 | 16px | 20px | — |

**The survey grid** (`.gtm-gridpaper`) is a background pattern of 1px lines every 24px at `--gtm-grid` opacity. Every fifth line is slightly stronger (`rgb(6 4 75 / .07)`), like engineering paper.

- **Where it appears:** behind the Hero, the Process section and the Final CTA (as a navy variant at `rgb(255 255 255 / .05)`).
- **How it is built:** two `repeating-linear-gradient`s, with no image request.

**Layout anchoring:** content aligns to grid columns. Section labels (eyebrows) always sit in **column 1** on desktop, creating a consistent left "margin rail". The scroll-progress paint-dash (§6) runs in the outer left margin.

### 2.6 Background treatments

1. **White:** plain.
2. **Paper `#F8F9F6`:** for alternating sections.
3. **Grid paper:** white or paper with the survey grid.
4. **Navy:** solid `#06044B` with an optional grid at 5% white. On sections taller than 100vh, add a faint town-plan line-art at 6% white, anchored to the bottom right.
5. **Photo panels:** used only inside components, never as full-section hero backgrounds with text overlaid.

There are **no gradients anywhere,** except a single navy-to-transparent scrim (navy 0% → 70%) inside photo cards to protect labels.

### 2.7 Border radius

| Element | Radius |
|---|---|
| Buttons, inputs, tags | 0 (square, engineered) |
| Cards, photos, panels | 2px. Almost square; this only softens anti-aliasing. |
| Status dots, avatar crops | 50% |
| Form step chips | 0 |

This deliberately avoids the soft, rounded, template look.

### 2.8 Image treatments

- **Grade:** natural color, clean whites and slightly cool shadows (a lift toward navy in the shadows). Never desaturated, duotoned or tinted with lime.
- **Frame:** a 1px `--gtm-rule` border on light backgrounds. Photos sit on the grid like pinned field photos.
- **Field caption** (`.gtm-figcap`): mono label below or overlaid bottom-left, for example `FIELD 03 · [[CLIENT NAME]] · [[TRADE]] · [[CITY, ST]]`. On illustrative stock photos, the caption names the trade only, never a fake client.
- **Mark overlay:** an optional lime SVG annotation over a photo (circle around a truck, arrow toward a doorway). It draws on reveal. Use it at most once per viewport.
- **Reveal:** a clip-path wipe upward (inset 100% → 0) over 900ms, with the image scaling 1.08 → 1. See the motion map.
- **Loading:** `loading="lazy"` and `decoding="async"` on everything below the fold, `fetchpriority="high"` on the hero LCP asset, and `srcset` from AVIF/WebP.

### 2.9 Iconography and graphic vocabulary
- **No generic icon set.** Use custom **plan symbols**: 24px grid, 1.5px navy stroke, square caps. One per service and per trade (specified in §5 and §6).
- **Mark set (SVG):** `circle`, `x-stake`, `arrow`, `underline`, `dash-line`, `dot-cluster`, `bracket`. Each is a path with a slight hand-drawn wobble and a separate "overspray" path: same shape, 6px blur filter, 25% opacity. That rule is used **only** on navy or photo backgrounds, because it costs more to render.
- **Survey target ◉:** the eyebrow bullet and form progress marker.

### 2.10 Core component styling (summary)

| Component | Key styling |
|---|---|
| `.gtm-card` | White, 1px `--gtm-rule` border, 2px radius, padding 32/24. Hover lifts with a navy border and moves the arrow 4px. No drop shadows. |
| `.gtm-tag` | Mono label, 1px navy border, height 28px, padding 0 10px |
| `.gtm-chip` (selectable) | 44px tall, 1px navy/20% border. When selected: navy fill, white text, lime ◉ |
| `.gtm-input` | Height 56px, `--gtm-mist` fill, 0 radius, 1.5px bottom border navy. Focus: 2px navy outline. Error: a marking-orange message (token `--gtm-alert: #E5531A`, error text only), with an icon and text so error is never conveyed by color alone. |
| `.gtm-stat` | Big Archivo number, a mono caption beneath, and a lime underline mark when the number is verified |
| `.gtm-figure` | A photo with a field caption |
| Divider | 1px `--gtm-rule`, or a navy dimension line with end ticks (│——│) used as a section divider in the Process section |

---

## PART 3 — HOMEPAGE WIREFRAME (desktop, 1440px)

```
┌───────────────────────────────────────────────────────────────────────┐
│ [GT logo]     Services  Industries  Results  Process  About   [CALL]  │  1  HEADER (sticky, condenses)
│                                                   [Get My Growth Plan]│
├───────────────────────────────────────────────────────────────────────┤
│ ◉ MARKETING FOR CONTRACTORS & HOME SERVICES      ┌───────────────────┐│
│ WE MARK                                          │  TOWN PLAN (SVG)  ││  2  HERO
│ THE GROUND.                                      │  ⊗ lime stakes    ││     cols 1–7 text
│ YOU GET (THE CALLS).  ← lime spray circle        │  job labels       ││     cols 7–12 map
│ Supporting copy…                                 │  [trade chips]    ││     (bleeds right)
│ [Get My Growth Plan →]  [See How It Works]       └───────────────────┘│
│ CALL [[PHONE]] · ◉ Free · No obligation                               │
│ ─── TRADES: Plumbing · HVAC · Roofing · Electrical · … ─────── (proof)│
├───────────────────────────────────────────────────────────────────────┤
│ [[CLIENT/PARTNER LOGOS]] ·  LOCAL SEO · GBP · WEB · ADS · REVIEWS ·   │  3  CREDIBILITY STRIP
├───────────────────────────────────────────────────────────────────────┤
│ ◉ 01 THE OPPORTUNITY                                                  │
│ In an emergency, homeowners       │ A  "They search."    (map pack)   │  4  PROBLEM / OPPORTUNITY
│ don't shop around. They call      │ B  "They compare."   (reviews)    │     2-col: statement + 3 moments
│ the first company they trust.     │ C  "They call."      (phone)      │
├───────────────────────────────────────────────────────────────────────┤
│ ◉ 02 SERVICES — The growth system                                     │
│ [GET FOUND] [GET CHOSEN] [GET CALLED]  ← layer tabs                   │  5  SERVICES
│ ┌ sticky utility-network diagram ┐  01 Local SEO ─────────── →        │     diagram + index list
│ │  nodes light up as rows hover  │  02 Google Business Profile ── →   │
│ └────────────────────────────────┘  … 08 AI Search Optimization →     │
├───────────────────────────────────────────────────────────────────────┤
│ ◉ 03 INDUSTRIES — Built only for the trades                           │
│ ┌──────PLUMBING 4:5──┐┌HVAC 1:1─┐┌ROOFING 1:1┐                         │  6  INDUSTRIES
│ │                    │├ELECTRIC─┤├GEN. CONTR.┤   asymmetric mosaic     │     (paper bg)
│ └────────────────────┘└─────────┘└───────────┘                         │
│ ┌REMODEL 3:2──────┐┌LANDSCAPING 3:2──┐┌PEST CONTROL 3:2──┐            │
├───────────────────────────────────────────────────────────────────────┤
│ ◉ 04 RESULTS — The Proof Ledger                                       │
│ [Case 1: photo │ before → after │ services │ quote]  ← ledger rows    │  7  RESULTS
│ [Case 2] [Case 3]                                   [All case studies]│
├───────────────────────────────────────────────────────────────────────┤
│ ███ NAVY ███  ◉ 05 WHY GROWTHTOWN                                     │
│ "Marketing built by people who       │ 4 commitments (numbered)       │  8  WHY (navy, "Night Shift")
│  pick up the phone."                 │ team photo strip               │
├───────────────────────────────────────────────────────────────────────┤
│ ◉ 06 PROCESS   SURVEY → STAKE → BUILD → OPEN FOR BUSINESS             │  9  PROCESS (pinned signature)
│ [ town plan draws & builds across 4 chapters while copy changes ]     │     grid-paper bg
├───────────────────────────────────────────────────────────────────────┤
│ ◉ 07 TESTIMONIALS   big quote │ name · trade · city │ ◀ ▶ │ [[RATING]] │ 10 TESTIMONIALS
├───────────────────────────────────────────────────────────────────────┤
│ ███ NAVY ███  MARK YOUR TERRITORY.   │ Growth Plan form (4 steps)     │ 11 FINAL CTA
│ built town plan glowing in lime      │ [Trade][Area][Goal][Contact]   │
├───────────────────────────────────────────────────────────────────────┤
│ ███ NAVY ███ logo · nav columns · service areas · contact · legal     │ 12 FOOTER
└───────────────────────────────────────────────────────────────────────┘
```

---

## PART 4 — SECTION-BY-SECTION BLUEPRINT & FINAL COPY

> Copy below is **final draft copy** for approval. Anything in `[[ ]]` must be supplied or confirmed by GrowthTown.

### §1 Navigation / Header — `.gtm-header`

| Item | Spec |
|---|---|
| **Purpose** | Orient, show the two conversion paths (call and plan) at all times, and stay out of the way. |
| **Content** | Logo `[[GrowthTown logo SVG: navy and white versions]]`. Nav: **Services · Industries · Results · Process · About**. Right side: `CALL [[PHONE]]` (mono text link with handset icon), then primary button **Get My Growth Plan**. |
| **Layout** | Full width, height 88px at the top of the page. Logo at cols 1–2, nav centered in cols 5–8, actions in cols 10–12. |
| **Background** | Transparent over the white hero. Once the page scrolls past 80px it **condenses** to 68px with a white 92% background, `backdrop-filter: blur(12px)` and a 1px `--gtm-rule` bottom border. Over navy sections it inverts automatically: navy 92% background, white text, lime-on-navy primary button. |
| **Typography** | Nav in Instrument Sans 500 at 15px; phone in mono label at 13px. |
| **Interactive** | Nav hover draws a lime-on-light substitute: a **navy 2px paint-dash underline**, since lime fails contrast on white. The active section is shown by a small navy ◉ before the link (scroll-spy). Services and Industries open **mega-panels** on hover/focus (desktop). The Services panel lists the 8 services in their 3 layers with plan symbols. The Industries panel shows 8 trades with 1:1 thumbnails. |
| **Animation** | On load, items fade and rise 8px, staggered 40ms after the hero headline starts. The header hides on scroll down and shows on scroll up (translateY, 300ms), but **never hides while a mega-panel or the mobile menu is open.** |
| **Responsive** | **≤1023:** logo, `CALL` icon button and hamburger. The menu opens as a full-screen navy sheet with large Archivo links (40px), a lime primary CTA, the phone number and a service-area line. **≤767:** the header primary CTA is hidden, because the sticky bottom bar takes over (§4.13). |
| **CTA** | Get My Growth Plan → scrolls to §11 and focuses step 1. Call → `tel:[[PHONE_E164]]`. |
| **A11y** | Skip link "Skip to content", `<nav aria-label="Primary">`, mega-panels as disclosure buttons (`aria-expanded`), focus trapped in the mobile sheet, Esc closes. |

### §2 Hero — see **PART 5** for the full composition. Summary copy:

- **Eyebrow:** `◉ MARKETING FOR CONTRACTORS & HOME SERVICE COMPANIES`
- **Headline:** **WE MARK / THE GROUND. / YOU GET / THE CALLS.**
- **Supporting:** "GrowthTown Marketing builds the local search, website and lead systems that put your business in front of homeowners the moment they need you, and turns those searches into booked jobs."
- **Primary CTA:** Get My Growth Plan →
- **Secondary CTA:** See How It Works
- **Micro-line:** `CALL [[PHONE]]  ·  FREE PLAN · NO OBLIGATION · [[TURNAROUND, e.g. "WITHIN 2 BUSINESS DAYS"]]`

### §3 Credibility / Services Strip — `.gtm-proof`

| Item | Spec |
|---|---|
| **Purpose** | Turn the hero's promise into evidence within one scroll. Show who trusts GrowthTown and what it covers. |
| **Headline** | Visually hidden h2 "Trusted by local service businesses". The visible label is `◉ TRUSTED BY [[NUMBER]] LOCAL SERVICE BUSINESSES`. **If no verified count exists, use `◉ TRUSTED BY CONTRACTORS ACROSS [[REGION]]`.** |
| **Supporting copy** | None. The strip is scanned, not read. |
| **Layout** | Two thin rows, about 180px total height. **Row A:** client or partner logos `[[6–10 CLIENT LOGOS, grayscale-navy, with permission]]` plus up to 3 credential badges `[[e.g., Google Partner — ONLY if held]]` and `[[GOOGLE RATING ★ X.X · N REVIEWS — ONLY if verified, linked to the profile]]`. **Row B:** a mono service ticker, `LOCAL SEO ⊗ GOOGLE BUSINESS PROFILE ⊗ WEBSITES ⊗ SEO & CONTENT ⊗ GOOGLE ADS ⊗ LEAD GENERATION ⊗ REPUTATION ⊗ AI SEARCH`, with a navy ⊗ X-stake glyph as the separator. |
| **Background** | `--gtm-paper` with 1px `--gtm-rule` rules top and bottom. |
| **Typography** | Ticker in mono label at 13px, `--gtm-navy`. |
| **Imagery** | Logos only, as SVG, recolored to a single navy at 70%. Full color appears on hover (desktop). |
| **Interactive** | Logos link to case studies where one exists. The ticker pauses on hover or focus. |
| **Animation** | Row B scrolls continuously (CSS `@keyframes` translateX, 40s linear infinite) and **stops completely under reduced motion** (the list wraps statically). Row A fades in with a 60ms stagger. |
| **Responsive** | **≤767:** Row A becomes a 2-row auto-scrolling logo marquee (or a static 3×2 grid if there are 6 or fewer logos). Row B keeps scrolling with a smaller font. |
| **CTA** | None. Do not dilute the hero CTA. |
| **Fallback while there are no logos** | Hide Row A entirely. Show Row B plus a single verified credential. **Never use placeholder logos on the live site.** |

### §4 Problem / Opportunity — `.gtm-opportunity`

| Item | Spec |
|---|---|
| **Purpose** | Name the contractor's real situation (jobs go to whoever is visible and trusted first) and frame GrowthTown as the fix, without fear-mongering statistics. |
| **Eyebrow** | `◉ 01 — THE OPPORTUNITY` |
| **Headline (h2)** | **When a pipe bursts, nobody compares ten companies. They call the first one they trust.** |
| **Supporting copy** | "Your next customer is already searching. 'Emergency plumber near me.' 'AC not cooling.' 'Roof leak repair.' The jobs go to the companies that show up first, look the most trustworthy, and make it easiest to call. Great work alone doesn't decide it anymore. Visibility does. That's the opportunity we build for you." |
| **Layout** | Desktop: the headline spans cols 1–7 and the body sits in cols 1–6. On the right (cols 8–12), a vertical **"three moments" sequence** joined by a navy dimension line with ticks. |
| **The three moments** | **A · They search.** "Homeowners look on Google, Maps and increasingly AI assistants. If you're not there, you're not an option." **B · They compare.** "Reviews, photos and your website decide who looks reliable in about the time it takes to scroll." **C · They call.** "One tap to call or book. Every extra step sends them to the next company on the list." Each moment carries a plan-symbol micro-illustration (map pin parcel / star stakes / handset). |
| **Closing line** | Archivo h3 in navy: "We make sure that first call is to you." The words **"to you"** get a lime spray underline. |
| **Background** | White. |
| **Imagery** | None. This section is pure typography and line-work, giving the eye a rest between the visual hero and the image-rich sections that follow. |
| **Interactive** | None beyond the reveals. Keep it calm. |
| **Animation** | The headline reveals line by line (SplitText lines, masked, y 100% → 0, 900ms, expo.out, 80ms stagger). As the section scrolls, the dimension line **draws downward** (DrawSVG, scrubbed to scroll), and moments A, B and C activate in turn as the line reaches them: the symbol draws, then the text fades up. The lime underline draws when the closing line enters the viewport (500ms). |
| **Responsive** | **≤1023:** single column. The moments stack under the body text, and the dimension line runs down the left edge at 16px. **≤430:** headline at about 34px. Keep the explicit break after "ten companies." only above 768px. |
| **CTA** | Text link: "See how we get you found →" (jumps to §5). |

### §5 Services — see **PART 6** for the full architecture.

- **Eyebrow:** `◉ 02 — SERVICES`
- **Headline:** **One growth system. Eight ways we build it.**
- **Supporting:** "Most contractors get marketing in pieces: an SEO vendor here, an ads guy there, a website nobody updates. We build it as one connected system, so every piece pushes in the same direction: more calls, more booked jobs."

### §6 Industries — see **PART 7** for the full architecture.

- **Eyebrow:** `◉ 03 — INDUSTRIES`
- **Headline:** **Built for the trades. Not for everyone.**
- **Supporting:** "Your customers don't search like a law firm's or a restaurant's. Seasons, emergencies, service areas and ticket sizes all work differently in the trades, so our strategies do too."

### §7 Results / Case Studies — `.gtm-results` ("The Proof Ledger")

| Item | Spec |
|---|---|
| **Purpose** | Prove it, with named, dated, measurable outcomes in business terms (calls, booked jobs, revenue), not rankings alone. This is the category's biggest gap. |
| **Eyebrow** | `◉ 04 — RESULTS` |
| **Headline** | **Results you can check. Not just rankings you can screenshot.** |
| **Supporting** | "Every result below comes from a real client, with the dates, the starting point, and what we did to get there." *(Publish this line only when it is true for every case shown.)* |
| **Layout** | Three **ledger rows**, each full width (cols 1–12), separated by 1px navy rules. Each row has 4 zones: **(a)** a 4:5 photo, 3 cols, with field caption `[[CLIENT]] · [[TRADE]] · [[CITY, ST]]`; **(b)** the **before → after** block, 4 cols: two `.gtm-stat` blocks joined by an arrow dimension line, for example `[[METRIC: e.g., Inbound calls / month]]  [[BEFORE]] → [[AFTER]]` and a mono period `[[MONTH YYYY → MONTH YYYY]]`; **(c)** services used as `.gtm-tag`s plus a one-sentence "what moved the needle", 3 cols; **(d)** a short client quote with name and role, 2 cols. |
| **Placeholder content** | Case 1: `[[CLIENT NAME]] — [[TRADE]] — [[PRIMARY METRIC + BEFORE/AFTER + DATES]]` · Case 2 and Case 3: same fields. **Choose 3 cases from 3 different trades.** |
| **Background** | White. |
| **Typography** | Stats in `--gtm-fs-stat` navy; metric names in mono label slate. |
| **Imagery** | A real client photo (owner, crew or truck), 4:5. See PART 10. |
| **Visual elements** | A lime spray **circle around the "after" number** (lime over white is allowed here because the circle is a non-text mark; the number itself stays navy). Small mono `VERIFIED · SOURCE: [[GA4 / CALL TRACKING / CRM]]` line under each after-stat. |
| **Interactive** | Each row has a **Before / After toggle** (segmented control). It flips the photo caption context and counts the number between states. The whole row links to the full case study (`/case-studies/[[slug]]`). |
| **Animation** | Rows reveal with the image clip-wipe and the stats fading up. The "after" number counts from the before value to the after value (1.4s, power2.out) **once,** the first time the row enters, then the lime circle draws (600ms). |
| **Responsive** | **1024–1279:** photo 3 cols, stats 5, tags and quote stacked 4. **≤1023:** each case becomes a stacked card: photo 4:5 (or 3:2 at 768), then stats, tags and quote. **≤767:** cases sit in a horizontal snap rail (88vw cards) with a mono counter `01 / 03`. |
| **CTA** | Secondary button "See all case studies" plus an inline text link per case, "Read the full story →". |
| **Fallback (pre-launch, no approved cases)** | Swap the Proof Ledger for **"How we measure success"**: the three metrics GrowthTown reports on (calls, booked jobs, cost per lead), shown with labeled empty ledger rows reading "Your results go here." **Never show invented numbers.** |

### §8 Why GrowthTown Marketing — `.gtm-why` ("Night Shift")

| Item | Spec |
|---|---|
| **Purpose** | Communicate dedication, professionalism and the people behind the work, and differentiate from solo operators and generalist agencies. |
| **Eyebrow** | `◉ 05 — WHY GROWTHTOWN` (lime ◉) |
| **Headline (h2)** | **Marketing built by people who actually pick up the phone.** |
| **Supporting** | "You're busy running crews, quoting jobs and keeping customers happy. You don't have time to chase an agency for answers. With GrowthTown, you get a dedicated team that knows the trades, explains everything in plain English, and treats your growth like it's our own business on the line." |
| **Four commitments** (numbered list, Archivo h3 + body) | **01 Trades-focused.** "We work with contractors and local service businesses. Your strategy starts from how your customers actually search and buy." **02 A real team, by name.** "You'll know exactly who's working on your account: `[[ROLE: e.g., a dedicated strategist]]`, plus the specialists behind them." **03 Reports in jobs, not jargon.** "Calls, leads, booked jobs and cost per lead, every month, in a report you can read in five minutes." **04 Straight terms.** "`[[CONTRACT TERMS, e.g., 'Month-to-month. No long-term contracts.']]` Your accounts, website and data stay yours." *(Confirm each claim is true before launch.)* |
| **Layout** | Desktop: the headline sits at cols 1–6, top. Commitments form a 2×2 grid at cols 7–12. Below, a full-width **team strip**: 4–6 portraits (3:4) in a row with mono captions `[[NAME]] · [[ROLE]]`. |
| **Background** | Navy `#06044B` with the survey grid at 5% white. A faint line-art town at the bottom right, 6%. |
| **Typography** | White headlines. Body in white at 78% (contrast about 12:1). Numbers `01–04` in lime mono. |
| **Imagery** | Real GrowthTown team portraits `[[TEAM PHOTOS]]`, in a consistent style: environmental, natural light, at desks or whiteboards, **not** studio cutouts. **If no team photos exist yet, hide the strip** and show a single office or workspace photo, or nothing. |
| **Visual elements** | The lime ◉ eyebrow, lime numbers, and a lime **X-stake** mark that draws beside each commitment as it enters. |
| **Interactive** | Team portraits show a short mono bio line on hover or focus, `[[TRADES SPECIALTY / YEARS — real data only]]`. |
| **Animation** | **"Lights out" transition** into the section: a white-to-navy wipe tied to scroll (clip-path on the navy section, the top edge sweeps up over 30% of the viewport). The lime marks then appear with a brief overspray bloom (opacity 0 → 1, blur 8px → 0, 500ms). The commitments stagger in (120ms). |
| **Responsive** | **≤1023:** headline, then commitments in a single column, then a team rail (horizontal snap, 64vw cards). **≤430:** commitments lose their body text below the fold behind a "+" disclosure only if the section exceeds 2.2 screen heights; otherwise show everything. |
| **CTA** | Primary (lime on navy) **Get My Growth Plan**, secondary text link "Meet the team →" `[[/about]]`. |
| **Optional block** | **"After-hours lead coverage"** callout. Include **only if GrowthTown offers it** `[[CONFIRM]]`. Copy: "Your phone rings at 2 AM. We built for that." |

### §9 Our Process — `.gtm-process` (the signature experience)

| Item | Spec |
|---|---|
| **Purpose** | Make the method tangible and memorable, and show strategic thinking. This is the moment people remember the site by. |
| **Eyebrow** | `◉ 06 — HOW WE WORK` |
| **Headline (h1-size)** | **SURVEY. STAKE. BUILD. OPEN FOR BUSINESS.** |
| **Intro** | "Every market is different. Here's how we map yours, and build the system that brings the work to you." |
| **Chapters** (copy changes as the plan builds) | **01 · SURVEY: We walk your market.** "We audit your website, Google Business Profile, reviews and competitors, and map where your customers search, service area by service area." · **02 · STAKE: We mark where the money is.** "Together we decide which services, neighborhoods and job types to go after first: high-value work, not vanity traffic. You get a clear, written Growth Plan." · **03 · BUILD: We build the system.** "Website, local SEO, Google Business Profile, ads and reviews, set up to work together and tracked from the first call." · **04 · OPEN FOR BUSINESS: Your phone starts ringing.** "We track every call and form, report what's working in plain English, and keep improving it month after month." |
| **Timing labels** (mono, under each chapter) | `[[e.g., WEEK 1–2]]`, `[[WEEK 2–3]]`, `[[MONTH 1–3]]`, `[[ONGOING]]`. GrowthTown must confirm the real timeline or these are removed. |
| **Layout (desktop)** | The section **pins** for 4 chapters (scroll length ≈ 400vh). The left column (cols 1–4) holds the chapter text stack, one visible at a time, with a vertical progress rail (4 ◉ markers joined by a navy line, the active one lime-filled on a navy chip). The right area (cols 5–12, bleeding to the right edge) holds the **town-plan SVG**, about 80vh tall. |
| **Town-plan behavior** | **Survey:** the streets and river draw; a lime spray circle encloses the service area; competitor dots appear as navy ○. **Stake:** 5 lime X-stakes drop onto parcels with mono labels (`HIGH-TICKET · REPLACEMENTS`, `EMERGENCY · 24/7 SEARCHES`, `MAINTENANCE PLANS` — illustrative); dimension lines connect them. **Build:** parcels fill with `--gtm-mist`, building footprints extrude into flat 2.5D (offset navy shadow polygons scale 0 → 1), utility lines draw between buildings, and service plan-symbols appear on the buildings (Website, GBP, Ads, Reviews). **Open:** lime call-dots travel along the streets toward the client's shop (motion path), and a mono counter labeled `CALLS → YOUR SHOP (ILLUSTRATIVE)` ticks. Then the whole map settles with lime marks everywhere. |
| **Background** | `--gtm-paper` with the survey grid. |
| **Imagery** | None. Pure SVG. |
| **Interactive** | The progress rail markers are buttons that scroll to their chapter (keyboard accessible). Map parcels in the final state are hoverable and show the related service name. |
| **Animation** | GSAP timeline, ScrollTrigger pin with `scrub: 0.6`, 4 labeled segments plus snapping to chapter labels (`snap: {snapTo: "labels", duration: .4, ease: "power1.inOut"}`). Details in PART 8. |
| **Responsive** | **≤1023:** **no pin.** The plan becomes a vertical **"street walk"**: a single street SVG running down the page, with the 4 chapters as blocks along it. Each block's mini-map plays its own short (1.2s) non-scrubbed animation on enter. **Reduced motion:** 4 static final-state frames. |
| **CTA** | After chapter 4: primary **Start with a free Growth Plan →** plus a small sample link "See a sample Growth Plan" `[[PDF or page, once created]]`. |

### §10 Testimonials — `.gtm-testimonials`

| Item | Spec |
|---|---|
| **Purpose** | Social proof in the clients' own voice, placed right before the final ask. |
| **Eyebrow** | `◉ 07 — IN THEIR WORDS` |
| **Headline** | **Hear it from the people answering the phones.** |
| **Content** | 3–6 testimonials `[[VERBATIM QUOTE · FULL NAME · ROLE · COMPANY · TRADE · CITY]]`. Use **real reviews only,** with written permission. Prefer quotes that mention a concrete change (more calls, a busier schedule, better communication). |
| **Rating module** | `[[★ X.X ON GOOGLE · N REVIEWS]]`, linked to the Google profile. **Show only if verified,** ideally pulled live via the Google Places API or an embed, rather than typed in by hand. |
| **Layout** | Desktop: one **large featured quote** (Archivo h2-size at about 44px, cols 1–9) with attribution below (40px circular avatar or a small 1:1 company truck/logo photo, then name, role, company, trade and city in mono). Right side (cols 10–12): the rating module and a vertical list of the other testimonials' names, acting as tabs. |
| **Background** | White. A giant navy " glyph at 6% opacity at the top left (Archivo, 320px). |
| **Interactive** | Tabs or prev/next buttons switch the featured quote. Optional autoplay at 8s, which **pauses on hover or focus and is disabled under reduced motion.** `aria-live="polite"` on the quote region. |
| **Animation** | Quote swap: the outgoing quote's lines mask down (300ms), the incoming quote's lines mask up (600ms, staggered 60ms). A lime underline draws under the most specific phrase, marked in the CMS with `<span class="gtm-mark">`. |
| **Video variant (optional)** | If client video testimonials exist: a 16:9 poster with a play button opens a lightweight modal player, YouTube `nocookie` or self-hosted, loaded only on click. |
| **Responsive** | **≤767:** horizontal snap cards (88vw), quote at about 22px, with the rating module above the cards. |
| **CTA** | Text link "Read more reviews on Google →" `[[URL]]`. |
| **Fallback** | If there are fewer than 3 real testimonials, show a single one in the featured layout, or omit the section. **Never fabricate.** |

### §11 Final CTA — `.gtm-cta` ("Mark Your Territory")

| Item | Spec |
|---|---|
| **Purpose** | Convert. One clear offer and a low-friction, trade-first form. |
| **Eyebrow** | `◉ 08 — YOUR GROWTH PLAN` (lime) |
| **Headline (h1-size, white)** | **MARK YOUR TERRITORY.** |
| **Supporting** | "Tell us about your business and we'll put together a free Growth Plan: where you stand today, where the opportunities are in your area, and exactly what we'd do first. `[[DELIVERY FORMAT + TURNAROUND, e.g., 'A one-page plan and a short video walkthrough, within 2 business days.']]` No obligation. No hard sell." |
| **What you'll get** (3 mono bullets with lime ◉) | `YOUR VISIBILITY SNAPSHOT` · `YOUR TOP 3 OPPORTUNITIES` · `A CLEAR FIRST-90-DAYS PLAN`. Confirm these match the real deliverable. |
| **Layout** | Desktop: left cols 1–6 hold the headline, copy, bullets and a **built town-plan SVG** (the final state of §9, with lime marks glowing). Right cols 7–12 hold the **form card** (white, 2px radius, 40px padding) floating on navy. |
| **Form (progressive, 4 steps)** | **Step 1 "What's your trade?"** 8 trade chips plus "Other" (text). Pre-selected if the user chose a trade in the hero or Industries. **Step 2 "Where do you work?"** City/ZIP input plus a service-radius chip row (`10 MI · 25 MI · 50 MI · MULTIPLE LOCATIONS`). **Step 3 "What do you want more of?"** Multi-select chips: Emergency calls / Bigger-ticket jobs / Maintenance plans / Commercial work / Better reviews / A new website. **Step 4 "Where should we send your plan?"** Name*, Business name*, Phone*, Email*, Website (optional), consent text `[[PRIVACY/TCPA CONSENT LANGUAGE — legal to confirm]]`, then submit **Send My Growth Plan →**. |
| **Progress** | 4 survey stakes ◉ joined by a dashed line at the top. The completed stakes turn lime (on a navy chip, so contrast passes). Mono label `STEP 2 OF 4`. |
| **Success state** | The town plan gets a final lime circle around a parcel labeled with the user's city (from step 2). Copy: "**You're on the map.** We've got your details. `[[NEXT STEP, e.g., 'Expect a call or email from our team within 1 business day.']]` Need us sooner? Call `[[PHONE]]`." |
| **Background** | Navy with the survey grid at 5% white. |
| **Interactive** | Back and next controls, Enter key advances, validation on blur, steps announced to screen readers (`aria-live`). Answers persist in `sessionStorage` until submitted. Hidden fields record the UTM source, landing page and chosen trade. |
| **Animation** | Step transitions slide horizontally 24px with a crossfade (350ms, power2.out). Reduced motion: an instant swap. The headline reveals in masked lines. The town plan's marks pulse once on section enter. |
| **Responsive** | **≤1023:** stacked. Headline and copy (no plan graphic) come first, then the form full width. **≤430:** the form card goes edge to edge, chips form a 2-column grid, inputs are 56px tall, and the submit button is full width. The sticky bottom bar hides while the form is in view. |
| **Secondary CTA** | "Prefer to talk? Call `[[PHONE]]` · `[[HOURS]]`" |

### §12 Footer — `.gtm-footer`

| Item | Spec |
|---|---|
| **Purpose** | Navigation, local SEO signals, trust and contact. |
| **Layout** | Navy, continuing from §11, separated by a 1px white/12% rule. **Row 1:** the logo (white) and a one-line positioning statement in Archivo h3, "Marketing that gets contractors found, chosen and called." **Row 2:** 4 columns. **Services:** the 8 service links. **Industries:** the 8 trade links. **Company:** About, Results, Process, Careers `[[if applicable]]`, Contact. **Contact:** `[[PHONE]]`, `[[EMAIL]]`, `[[ADDRESS / SERVICE AREA]]`, `[[HOURS]]`. **Row 3:** service-areas line `[[CITIES/REGIONS SERVED]]`, social icons `[[LINKEDIN / FACEBOOK / INSTAGRAM / YOUTUBE: only active profiles]]`. **Row 4:** `© [[YEAR]] GrowthTown Marketing · Privacy Policy · Terms · Accessibility` in mono. |
| **Visual** | A giant **"GROWTHTOWN"** wordmark in Archivo 800 `wdth` 125, white at 6%, spanning the full width at the bottom and cropped by the edge. Optionally, the town-plan line-art drifts slowly behind it. |
| **Animation** | The wordmark rises 40px into place as the footer enters (scrubbed, desktop only). Links: navy-to-lime underline on hover (lime passes on navy). |
| **Responsive** | **≤1023:** 2×2 columns. **≤767:** accordions for Services and Industries; Contact stays open; the wordmark scales to 100vw. |
| **Schema** | `LocalBusiness`/`ProfessionalService` JSON-LD `[[NAP data]]` in the page head (or via the SEO plugin). |

### §4.13 Global: mobile sticky action bar — `.gtm-actionbar`
- **Shown at ≤767px** after the user scrolls past the hero CTA. It hides when the §11 form is in view or the menu is open.
- **Layout:** two buttons at 50/50. **[☎ Call]**, outlined navy on white, and **[Get My Plan →]**, navy with a lime label.
- **Size:** 64px tall plus `env(safe-area-inset-bottom)`. White background at 96% with a top rule.

### §4.14 Global: scroll-progress paint-dash
- **What it is:** a 2px dashed navy line in the left outer margin. It fills (solid) as you scroll, with ◉ markers at each section. Over navy sections it switches to lime.
- **Where:** desktop ≥1280 only. Decorative, `aria-hidden`.

---

## PART 5 — HERO DESIGN (exact composition)

### 5.1 Concept: "Your Service Area, Marked"
The hero visual is an **interactive plan-view town map**: an original line drawing, not a screenshot. GrowthTown's lime marks stake out where calls are coming from. It replaces the category's laptop mockups and fake dashboards with something a contractor instantly reads as *their territory*.

### 5.2 Desktop composition (1440 × 900 viewport)

```
 0px ─────────────────────────────────────────────────────────────── 1440
     │HEADER 88px                                                   │
 ~140│◉ MARKETING FOR CONTRACTORS & HOME SERVICE COMPANIES          │
     │                                        ╔══════════════════════╗
     │WE MARK                                 ║  .   ╱ river          ║
     │THE GROUND.                             ║ ┌─┐ ┌──┐  ⊗ AC REPAIR ║
     │YOU GET                                 ║ └─┘ └──┘   · CALL     ║
     │(THE CALLS.)  ← lime spray circle       ║ ══ main st ═════════  ║
     │                                        ║  ⊗ ROOF LEAK · BOOKED ║
     │GrowthTown builds the local search…     ║   ◯ (service area)    ║
     │                                        ║ [Plumbing][HVAC][Roof]║
     │[Get My Growth Plan →] [See How It Works]╚══════════════════════╝
     │CALL [[PHONE]] · FREE PLAN · NO OBLIGATION      ILLUSTRATIVE MAP │
 ~860│── WE GROW: PLUMBERS · HVAC · ROOFERS · ELECTRICIANS · … ──────── │
```

- **Height:** `min-height: 100svh`, capped at 1000px. The content block is vertically centered with a +24px bias downward.
- **Text block:** cols 1–7 (left edge on grid margin).
  - **Eyebrow:** mono label in slate, with a 32px gap below.
  - **Headline:** `--gtm-fs-display` (148px at 1440), navy, four lines (5.3). Line 4 ends with **"THE CALLS."** wrapped in `.gtm-mark`, which receives the lime spray ellipse. The ellipse SVG overflows the text box by about 10% and sits **behind** the letters (z-index −1), so the navy type stays fully legible over the lime stroke.
  - **Supporting:** `--gtm-fs-lead`, ink color, max-width 34ch (about 520px), 32px below the headline.
  - **CTAs:** a row, 40px below. Primary, then 12px gap, then secondary.
  - **Micro-line:** mono label at 12px, slate, 20px below the CTAs.
- **Map block:** begins at col 7 (overlapping the text block's last column by one gutter, *behind* it) and bleeds 6vw past the right edge. Height 78vh. Rotated −4° like a sheet on a drafting table, with a 1px navy/14% frame and mono corner labels (`SHEET 01 · SERVICE AREA PLAN`, `SCALE 1:[[ ]]`) as decoration.
  - **Map layers** (all inline SVG):
    1. Survey grid.
    2. Parcels (navy/14% hairline).
    3. Streets (navy 1.5px, the main street 3px).
    4. River (a navy/30% double line).
    5. Building footprints (`--gtm-mist` fill).
    6. **Lime layer:** a large service-area spray loop, 4–6 X-stakes and a dot cluster.
    7. **Label layer:** mono job tags with a navy background chip and white text, so they remain legible.
- **Trade chips:** under the map, left-aligned to the map frame. `[Plumbing] [HVAC] [Roofing] [Electrical] [More ▾]`. Selecting a chip **swaps the job labels on the map** to that trade (illustrative):
  - Plumbing: `BURST PIPE · CALL`, `WATER HEATER · BOOKED`, `DRAIN CLEANING · QUOTE SENT`, `REPIPE · BOOKED`.
  - HVAC: `AC NOT COOLING · CALL`, `FURNACE TUNE-UP · BOOKED`, `NEW SYSTEM · QUOTE SENT`.
  - Roofing: `STORM DAMAGE · CALL`, `ROOF REPLACEMENT · BOOKED`, `LEAK REPAIR · INSPECTION`.
  - Electrical: `PANEL UPGRADE · QUOTE SENT`, `EV CHARGER · BOOKED`, `OUTAGE · CALL`.
  - "More" holds General Contractors, Remodeling, Landscaping and Pest Control.
  - The selection is stored and pre-fills form step 1.
- **Illustrative disclosure:** a mono 11px caption under the map, `ILLUSTRATIVE EXAMPLE · YOUR GROWTH PLAN MAPS YOUR REAL SERVICE AREA`. This keeps the visual honest and doubles as a hook for the offer.
- **Bottom proof line:** a full-width mono ticker of trades served, `WE GROW: PLUMBERS ⊗ HVAC COMPANIES ⊗ ROOFERS ⊗ ELECTRICIANS ⊗ GENERAL CONTRACTORS ⊗ REMODELERS ⊗ LANDSCAPERS ⊗ PEST CONTROL`. It is static on load and starts drifting after 3s.

### 5.3 Headline line breaks (locked)

| Viewport | Breaks |
|---|---|
| ≥1024 | `WE MARK` / `THE GROUND.` / `YOU GET` / `THE CALLS.` |
| 768–1023 | `WE MARK THE` / `GROUND.` / `YOU GET` / `THE CALLS.` |
| ≤767 | `WE MARK` / `THE GROUND.` / `YOU GET` / `THE CALLS.` (font about 46–52px) |

Implement with explicit `<span class="gtm-line">` per line (needed for the SplitText mask anyway) and responsive `display` on the alternate break spans. The `<h1>` text content remains the plain sentence for screen readers and SEO: *"We mark the ground. You get the calls."*, with the visually split spans `aria-hidden` and a visually hidden full string.

**SEO note:** the h1 is a brand line, so the eyebrow and supporting copy carry the keywords ("marketing for contractors", "home service companies", "local search"). An alternative, more keyword-forward h1 is available on request: *"Contractor marketing that makes the phone ring."*

### 5.4 Hero animation sequence (desktop; total about 2.4s, CTA usable at 0ms)

| t (ms) | Event | Spec |
|---|---|---|
| 0 | Paint | All text is **visible in the HTML/CSS initial state** (no FOUC hiding). JS adds `.gtm-js` first, then the animation sets its from-states in the same frame, so nothing flashes. If JS fails, everything is static and visible. |
| 0–700 | Headline lines | SplitText lines, mask reveal y 105% → 0, 700ms, `expo.out`, 90ms stagger |
| 150–650 | Eyebrow, map frame | The eyebrow fades in. The map sheet slides 24px and rotates −6° → −4°, 900ms, `power3.out` |
| 300–1300 | Map line-work | Streets draw (DrawSVG 0 → 100%), 1000ms, `power2.inOut`. Parcels fade in at 0 → 1 opacity |
| 700–1400 | Lime ellipse | DrawSVG on the spray path around "THE CALLS.", 700ms, `power2.out`, then the overspray layer fades to 25% |
| 900–1500 | Supporting copy, CTAs | Fade and rise 12px, 500ms, 60ms stagger |
| 1200–2400 | Map marks | The service-area loop draws (800ms). X-stakes "drop" (y −12 → 0, scale .6 → 1, `back.out(2)`), 120ms stagger. Each label chip types in (clip-path reveal, 300ms) |
| 3000+ | Ambient | Every 4–6s one job label cycles to its next state (`CALL → BOOKED`), a dot pulses, and the trade ticker drifts. **This stops after 4 cycles or once the hero leaves the viewport** (no infinite loops burning CPU). |

**Pointer parallax (desktop, fine pointer only):** the map sheet translates by up to 10px against mouse position (`quickTo`, 0.6s). The lime layer moves 1.4× for depth. Disabled under reduced motion.

### 5.5 Mobile hero (390 × 844)

```
┌──────────────────────────┐
│[GT]            [☎] [≡]   │ 64px header
│◉ MARKETING FOR           │
│  CONTRACTORS & HOME SVCS │
│WE MARK                   │
│THE GROUND.               │  48px display
│YOU GET                   │
│(THE CALLS.) ← lime loop  │
│GrowthTown builds the…    │  17px lead (3–4 lines)
│[ Get My Growth Plan →  ] │  full width, 56px
│[ See How It Works      ] │  full width, outline
│CALL [[PHONE]] · FREE     │
│┌────────────────────────┐│
││ map card 4:3, not      ││  map BELOW the CTAs (not behind text)
││ rotated, 3 labels      ││  trade chips = h-scroll row
│└────────────────────────┘│
└──────────────────────────┘
```

- **Above the fold at 390×844:** the eyebrow, headline, lead and both CTAs. The map starts at about 92% of the viewport height so it peeks into view and invites a scroll.
- **Map:** simplified SVG with about 40% fewer paths, 3 labels, and **no parallax**. The streets draw in 700ms on enter.
- **≤375:** display text 44px; the eyebrow collapses to `◉ CONTRACTOR MARKETING`.

---

## PART 6 — SERVICES ARCHITECTURE: "The Growth System"

### 6.1 Concept
Instead of eight identical cards, the services are presented as **one connected system** drawn like **utility lines on a site plan.** Each service is a node, and the nodes are grouped into three layers that follow the customer journey from §4:

| Layer | Customer moment | Services |
|---|---|---|
| **GET FOUND** | They search | 01 Local SEO · 02 Google Business Profile Optimization · 03 SEO & Content Marketing · 04 AI Search Optimization |
| **GET CHOSEN** | They compare | 05 Website Design & Development · 06 Reputation Management |
| **GET CALLED** | They call | 07 Google Ads & Paid Advertising · 08 Lead Generation & Conversion Optimization |

This grouping helps the buyer and connects back to the opportunity narrative. It also means three visibly different compositions instead of one repeated card.

### 6.2 Desktop layout (≥1280)
- **Header:** eyebrow, headline and supporting copy (from §5) at cols 1–7. Layer tabs on the right: `[GET FOUND (4)] [GET CHOSEN (2)] [GET CALLED (2)]`, which act as anchors and filters.
- **Body: a two-part split.**
  - **Left (cols 1–5), sticky:** the **System Diagram**, an SVG roughly 560×640. The 8 nodes are placed on a site plan: a "shop" parcel at the center labeled `YOUR BUSINESS`, with lines running to each node, color-coded by line style rather than color. GET FOUND uses solid lines, GET CHOSEN dashed, GET CALLED dot-dash. A legend in mono sits at the bottom.
  - **Right (cols 7–12): the Service Index.** 8 rows, each roughly 120px collapsed, with layer headings in between.
- **Row anatomy (collapsed):** `01` mono number · plan symbol (32px) · service name (Archivo h3) · one-line benefit (body, slate) · `TRACKED: [KPI]` mono tag · `+` expand icon.
- **Row (expanded, an accordion with one open at a time):** a 2-column inner layout. **Left:** "What we do" with 3–4 bullets. **Right:** a **unique micro-visual** per service (see 6.4) and a link to "Explore [service] →".
- **Hover or focus on a row** lights the matching **node and line** in the diagram: the line redraws in lime on a navy halo chip, and the node fills navy. With no hover, the diagram shows all lines at rest.
- **Visual differences across the three layers** (so this is never "eight identical cards"):
  - **GET FOUND rows** use the standard index row.
  - **GET CHOSEN** shows as **two wider side-by-side panels** (each 3 cols) with a 3:2 photo of a real client website or a review-request moment `[[CLIENT WEBSITE SCREENSHOT with permission]]`.
  - **GET CALLED** is **one full-width navy band** containing both services and a lime "calls" counter motif.

### 6.3 Service content (final copy)

| # | Service | One-line benefit | What we do (expanded) | KPI tag | Plan symbol |
|---|---|---|---|---|---|
| 01 | **Local SEO** | Show up when homeowners in your service area search for what you do. | Location and service pages built for how people search in your area · on-page and technical SEO · citations and local listings · local link building | `TRACKED: MAP & LOCAL RANKINGS → CALLS` | Map pin on a parcel |
| 02 | **Google Business Profile Optimization** | Turn your Google profile into your best-performing sales page. | Full profile build-out and category strategy · photos, services and products · posts and Q&A · review responses · ongoing monitoring for edits and spam | `TRACKED: PROFILE CALLS, DIRECTIONS, WEBSITE CLICKS` | Storefront with a flag |
| 03 | **SEO & Content Marketing** | Answer your customers' questions before your competitors do. | Keyword and topic research by trade and season · service and cost-guide content · project pages and before/afters · content refreshes | `TRACKED: ORGANIC LEADS` | Stacked pages with a ruler |
| 04 | **AI Search Optimization** | Be the business AI assistants recommend. | Structured data and entity consistency · clear, citable service information · review and mention signals · monitoring how AI tools describe your business | `TRACKED: AI MENTIONS & REFERRALS` | A node network with a target |
| 05 | **Website Design & Development** | A fast, trustworthy website built to make the phone ring. | Conversion-first design for contractors · mobile speed · click-to-call and online booking · service-area pages · built on a platform you own | `TRACKED: CONVERSION RATE` | Building elevation |
| 06 | **Reputation Management** | More 5-star reviews, handled professionally. | Automated review requests after each job · review monitoring and response · handling negative reviews · showcasing reviews on your site | `TRACKED: REVIEW COUNT & RATING` | Star-shaped survey stake |
| 07 | **Google Ads & Paid Advertising** | Get calls this week while SEO builds for the long term. | Google Search Ads · Local Services Ads setup and management `[[confirm LSA offered]]` · Meta ads for seasonal promos · call-only campaigns · budget and bid management | `TRACKED: COST PER LEAD / PER BOOKED JOB` | Billboard on a post |
| 08 | **Lead Generation & Conversion Optimization** | Turn more of your existing traffic into booked jobs. | Call tracking and recording · form and booking optimization · speed-to-lead follow-up `[[confirm]]` · landing pages · A/B testing | `TRACKED: LEADS → BOOKED JOBS` | Funnel drawn as a drainage plan |

*All deliverables listed must be confirmed by GrowthTown as services actually offered.*

### 6.4 Unique micro-visuals in the expanded rows (SVG and CSS only, no fake dashboards)

| Service | Micro-visual |
|---|---|
| 01 Local SEO | A mini street grid where lime dots spread outward from the shop, ring by ring (service-area growth) |
| 02 GBP | A line-drawn storefront whose awning "flips open" with three mono action chips: `CALL`, `DIRECTIONS`, `WEBSITE` |
| 03 Content | Pages stacking with a mono table of contents typing in (`COST OF WATER HEATER REPLACEMENT IN [[CITY]]`) |
| 04 AI Search | A chat-shaped outline box (no brand UI) whose answer line contains "[Your Business]" and gets a lime circle |
| 05 Website | A building elevation whose windows light row by row as "page speed" loads, plus a phone-icon door |
| 06 Reputation | Five star-stakes hammered in one at a time |
| 07 Ads | A billboard whose message flips between two ad headlines; a lime "CALL" stamp |
| 08 CRO | A drainage-plan funnel where dots flow from many inlets to one outlet labeled `BOOKED` |

Each runs **once** on expand (≤1.5s) and replays on hover of the visual. Under reduced motion they show their end state.

### 6.5 Responsive (Services)
- **1024–1279:** the diagram shrinks to cols 1–4 and the index to cols 5–12.
- **768–1023:** **no sticky diagram.** It moves to the top as a compact horizontal version (3 layer bands), and the index sits below it.
- **≤767:** the layer tabs become a **sticky segmented control** at the top of the section (`FOUND · CHOSEN · CALLED`). Each layer shows its services as accordions. GET CHOSEN's photos appear inside the expanded state. The navy GET CALLED band stays full bleed. The diagram becomes a small inline SVG per layer heading.
- **CTA at the end of the section:** primary **Get My Growth Plan** plus a text link "Not sure what you need? We'll tell you →".

---

## PART 7 — INDUSTRIES ARCHITECTURE: "Field Sheets"

### 7.1 Concept
Each trade is presented as a **field sheet**: a real photograph of that trade at work, with a plan symbol, a trade-specific line of copy and the typical high-value searches that GrowthTown targets. It reads like a portfolio of the trades GrowthTown knows, not a list of logos.

### 7.2 Desktop layout (1440, `--gtm-paper` background)
An asymmetric mosaic on the 12-column grid:

```
Row 1:  [ PLUMBING  cols 1–5, 4:5 (tall) ] [ HVAC cols 6–8, 1:1 ] [ ROOFING cols 9–12, 1:1 ]
                                           [ ELECTRICAL cols 6–8, 1:1 ] [ GENERAL CONTRACTORS cols 9–12, 1:1 ]
Row 2:  [ HOME REMODELING cols 1–4, 3:2 ] [ LANDSCAPING cols 5–8, 3:2 ] [ PEST CONTROL cols 9–12, 3:2 ]
```

The tall Plumbing tile balances four 1:1 tiles. Row 2's 3:2 tiles give a calmer landscape cadence. The **lead tile rotates by visitor:** if the user chose a trade in the hero, that trade takes the large slot, and the layout keeps the same ratios.

### 7.3 Tile anatomy (`.gtm-trade`)
- **Photo:** fills the tile, 2px radius, with a navy scrim (0 → 70%) in the bottom 45%.
- **Top-left:** a mono tag on a white chip, `TRADE 01`.
- **Bottom-left (white on scrim):** plan symbol (24px, white stroke), then the trade name (Archivo h3), then the trade line (body, white at 85%, 1–2 lines).
- **Hover or focus (desktop):** the photo scales 1.00 → 1.04 (800ms, power2.out). The scrim deepens and reveals a **"Searches we target"** list in mono (3 items) plus "Explore [trade] marketing →". A lime X-stake draws in the top-right corner.
- **Whole tile is a link** to `/industries/[[trade]]`.

### 7.4 Trade content & photography brief

| Trade | Trade line (copy) | Searches we target (illustrative, shown as examples) | Photograph: subject & composition | Ratio (desktop / mobile) |
|---|---|---|---|---|
| **Plumbing** | "Be the first call when the water won't stop." | `EMERGENCY PLUMBER NEAR ME` · `WATER HEATER REPLACEMENT` · `DRAIN CLEANING` | A plumber kneeling at an open under-sink cabinet or water heater, tools laid out, side light from a window. Vertical composition with the subject in the upper two-thirds and negative space below for text. | 4:5 / 4:5 |
| **HVAC** | "Own your market in every season." | `AC REPAIR NEAR ME` · `FURNACE INSTALLATION` · `HVAC MAINTENANCE PLAN` | A technician at an outdoor condenser with gauges on the unit, late-afternoon sun, house siding behind. The subject is left of center. | 1:1 / 4:5 |
| **Roofing** | "Be the roofer they find the morning after the storm." | `ROOF REPAIR NEAR ME` · `ROOF REPLACEMENT COST` · `STORM DAMAGE ROOFER` | A crew on a pitched roof laying shingles, shot from a low angle against the sky, harnesses visible (safety compliant). | 1:1 / 4:5 |
| **Electrical** | "Panels, chargers, generators. The jobs worth winning." | `ELECTRICIAN NEAR ME` · `PANEL UPGRADE` · `EV CHARGER INSTALLATION` | An electrician working at an open residential panel, in a tight crop on hands and the panel with the face partly visible, cool fill light. | 1:1 / 4:5 |
| **General Contractors** | "Win the projects, not just the leads." | `GENERAL CONTRACTOR NEAR ME` · `HOME ADDITION CONTRACTOR` · `CUSTOM HOME BUILDER` | A GC reviewing plans on a tailgate or sawhorse at a framed-out house, golden hour. **The plans echo the brand concept.** | 1:1 / 4:5 |
| **Home Remodeling** | "Fill your calendar with the projects you want." | `KITCHEN REMODEL` · `BATHROOM REMODELING NEAR ME` · `BASEMENT FINISHING` | A finished modern kitchen or a craftsperson installing cabinetry, bright and clean, horizontal composition with the craftsperson at the right third. | 3:2 / 4:5 |
| **Landscaping** | "Book the season before it starts." | `LANDSCAPING COMPANY NEAR ME` · `LAWN CARE SERVICE` · `HARDSCAPE / PATIO INSTALLERS` | A crew laying pavers or edging beds, a wide shot of a residential yard, morning light. | 3:2 / 4:5 |
| **Pest Control** | "Be the trusted name they call twice a year." | `PEST CONTROL NEAR ME` · `TERMITE INSPECTION` · `ROUTINE PEST SERVICE` | A uniformed technician speaking with a homeowner at a front door or treating a home's perimeter. Friendly and professional, **no insects or chemicals in close-up.** | 3:2 / 4:5 |

**Below the mosaic:** a line "Don't see your trade? We work with `[[OTHER LOCAL SERVICE BUSINESSES — confirm list]]`.", then a text link "Talk to us about your business →".

### 7.5 Responsive (Industries)
- **1024–1279:** Row 1 becomes Plumbing (cols 1–6, 4:5) with HVAC, Roofing, Electrical and GC as 1:1 tiles in a 2×2 (cols 7–12). Row 2 is three 3:2 tiles.
- **768–1023:** a 2-column grid of 4:5 tiles, 8 tiles in 4 rows. The "Searches we target" list shows by default (no hover on touch).
- **≤767:** a **horizontal snap rail** of 4:5 cards at 78vw, with an 8px peek of the next card and a mono counter `03 / 08`. A "View all industries" link follows. Below the rail, a 2-column **chip list** of all 8 trades gives quick jumps.
- **375:** the cards are 82vw, the trade line clamps to 2 lines, and the "searches" list is hidden. Tapping the card leads to the trade page.

---

## PART 8 — MOTION & ANIMATION ARCHITECTURE

### 8.1 Technology assignments

| Technology | Used? | Where |
|---|---|---|
| **GSAP 3 (core)** | ✅ | Every JS-driven animation |
| **ScrollTrigger** | ✅ | Section reveals, the §4 dimension line, §8 lights-out, the §9 pin and scrub, the footer wordmark, header state |
| **SplitText** (GSAP) | ✅ | Headline line masks (Hero, h2s, §9 chapters, §11, testimonials) |
| **DrawSVGPlugin** | ✅ | Map line-work, lime marks, dimension lines, the services diagram |
| **MotionPathPlugin** | ✅ | §9 "Open for Business" call-dots moving along streets |
| **Lenis** | ✅ desktop only | Smooth scroll on fine-pointer devices ≥1024 without reduced motion. Synced with the `gsap.ticker` |
| **SVG** | ✅ core | Every graphic: town plans, marks, plan symbols, micro-visuals |
| **CSS animations and transitions** | ✅ | Ticker marquees, button hovers, focus rings, header condense, accordions, image hover zoom |
| **Canvas 2D** | ❌ v1 | (A possible v2 enhancement for spray "mist" particles) |
| **Three.js / WebGL** | ❌ | The concept is deliberately 2D plan-view; 3D adds weight without improving meaning |
| **Lottie** | ❌ | Redundant with SVG and GSAP |
| **Rive** | ❌ v1 | (A possible v2 interactive Growth Plan builder) |

### 8.2 Animation map

Legend: **Mob** = runs on mobile (≤767) · **RM** = behavior under `prefers-reduced-motion: reduce`

| # | Section | What animates | How | Trigger | Duration / easing | Mob | Perf | RM fallback |
|---|---|---|---|---|---|---|---|---|
| M1 | Header | Items enter | Fade, y 8 → 0 | Load (after the hero headline starts) | 500ms, power2.out, 40ms stagger | ✅ | Trivial (transform/opacity) | Instant |
| M2 | Header | Condense / hide / show | CSS transition on class change | ScrollTrigger `onUpdate` direction | 300ms, cubic-bezier(.2,.7,.2,1) | ✅ | Trivial | Condense only, no hide |
| M3 | Hero | Headline lines | SplitText lines, masked y 105% → 0 | Load | 700ms, expo.out, 90ms stagger | ✅ | SplitText runs once, then reverts | Static text |
| M4 | Hero | Map sheet enter | x 24 → 0, rotate −6 → −4, fade | Load +150ms | 900ms, power3.out | ✅ (no rotate) | Single layer | Static |
| M5 | Hero | Streets and parcels draw | DrawSVG 0 → 100% | Load +300ms | 1000ms, power2.inOut | ✅ (simplified SVG) | About 60 paths desktop / 25 mobile | End state |
| M6 | Hero | Lime ellipse on "THE CALLS." | DrawSVG plus overspray fade | Load +700ms | 700ms, power2.out | ✅ | One path | Drawn |
| M7 | Hero | Copy and CTAs | Fade, y 12 → 0 | Load +900ms | 500ms, power2.out | ✅ | Trivial | Instant |
| M8 | Hero | X-stakes and labels | y −12 → 0, scale .6 → 1, back.out(2); label clip reveal | Load +1200ms | 120ms stagger, 300ms each | ✅ (3 labels) | Trivial | Static |
| M9 | Hero | Ambient label cycle | Text swap with a crossfade, dot pulse (CSS) | Timer every 5s, max 4 cycles, paused offscreen | 400ms | ✅ | Paused via IntersectionObserver | Off |
| M10 | Hero | Pointer parallax | `gsap.quickTo` x/y | Pointer move | 600ms, power3 | ❌ | rAF-throttled, transform only | Off |
| M11 | Hero | Trade chip swap | Labels out (y 6, fade), in (stagger) | Click / keyboard | 250ms + 350ms | ✅ | Trivial | Instant swap |
| M12 | Proof strip | Ticker | CSS `@keyframes` translateX | Always (paused on hover/focus and offscreen via `animation-play-state`) | 40s linear infinite | ✅ | GPU transform | Static wrapped list |
| M13 | All sections | h2 reveals | SplitText lines, masked | ScrollTrigger `start: "top 80%"`, once | 800ms, expo.out, 70ms stagger | ✅ | Batch with `ScrollTrigger.batch` | Static |
| M14 | All sections | Body and cards | Fade, y 24 → 0 | `ScrollTrigger.batch`, start 85% | 600ms, power2.out, 80ms stagger | ✅ | Batched | Static |
| M15 | §4 Opportunity | Dimension line | DrawSVG scrubbed | Scroll through the section (top 70% → bottom 60%) | scrub .5 | ✅ (vertical left line) | One path | Drawn |
| M16 | §4 | Moments A/B/C | Symbol draw, then text fade | When the line progress passes each node | 500ms | ✅ | Trivial | Static |
| M17 | §4 | "to you" lime underline | DrawSVG | Enter at 80% | 500ms, power2.out | ✅ | Trivial | Drawn |
| M18 | §5 Services | Diagram lines highlight | DrawSVG redraw plus stroke swap | Row hover / focus / expand | 450ms, power2.out | ✅ (inline per layer) | ≤3 paths per state | Instant state swap |
| M19 | §5 | Accordion expand | Height via `grid-template-rows: 0fr → 1fr` (CSS) | Click | 400ms, cubic-bezier(.2,.7,.2,1) | ✅ | CSS only | Instant |
| M20 | §5 | Micro-visuals (8) | Small GSAP timelines | On expand (once) and on hover | ≤1.5s | ✅ | Created lazily on first expand | End state |
| M21 | §6 Industries | Tile image reveal | clip-path inset(100% 0 0 0) → 0, image scale 1.08 → 1 | Batch enter at 85% | 900ms, expo.out, 100ms stagger | ✅ | clip-path is composited in modern browsers; limit to visible tiles | Static |
| M22 | §6 | Hover zoom and scrim | CSS transform / opacity | Hover / focus | 800ms, cubic-bezier(.2,.7,.2,1) | ❌ (no hover) | CSS | No zoom |
| M23 | §7 Results | Number count-up | GSAP tween on a proxy object, textContent with `Intl.NumberFormat` | Enter at 75%, once | 1400ms, power2.out | ✅ | Trivial | Final number shown |
| M24 | §7 | Lime circle on the after-stat | DrawSVG | After the count completes | 600ms | ✅ | Trivial | Drawn |
| M25 | §7 | Before/After toggle | Count between values, caption crossfade | Click | 700ms | ✅ | Trivial | Instant |
| M26 | §8 Why | "Lights out" | clip-path inset on the navy section, scrubbed | Section top from 100% → 70% of the viewport | scrub .4 | ✅ (shorter distance) | One composited layer | Hard edge, no wipe |
| M27 | §8 | Lime X-stakes and numbers | DrawSVG plus overspray bloom (blur 8 → 0) | Batch enter | 500ms, 120ms stagger | ✅ (no blur on mobile) | Blur filter is desktop only | Static |
| M28 | §9 Process | **Pinned build sequence** | One master timeline, 4 labeled segments, pinned, scrubbed, snap to labels | Section top hits the top of the viewport; end `+=400%` | scrub .6; inner tweens power1/2 | ❌ pin → replaced by M29 | About 150 SVG paths: use `will-change: transform` only on moving groups; avoid filters; draw cost is fine at this path count | 4 static frames |
| M29 | §9 (≤1023) | Street-walk chapter minis | Each chapter's mini-map timeline | Enter at 75%, once | 1200ms | ✅ | Lightweight | End states |
| M30 | §9 | Call-dots | MotionPath along street paths, 6 dots, staggered | Inside the M28 segment 4 | Part of the scrub | ❌ | Trivial | Hidden |
| M31 | §10 Testimonials | Quote swap | SplitText lines, mask down/up | Tab click / autoplay (8s) | 300ms out / 600ms in | ✅ | Re-split per quote, revert old | Instant swap, no autoplay |
| M32 | §11 Final CTA | Form step transitions | x ±24 plus crossfade | Next/back | 350ms, power2.out | ✅ | Trivial | Instant |
| M33 | §11 | Success mark | DrawSVG circle on the plan, label types in | Submit success | 900ms | ✅ | Trivial | Static |
| M34 | Footer | Wordmark rise | y 40 → 0, scrubbed | Footer enter | scrub .5 | ❌ | Trivial | Static |
| M35 | Global | Scroll-progress paint-dash | Scale Y of the fill line, scrubbed | Document scroll | scrub true | ❌ (≥1280 only) | One element | Hidden |
| M36 | Global | Buttons | Arrow nudge, underline DrawSVG / CSS | Hover / focus | 280ms | Hover-capable only | CSS plus tiny SVG | Instant |
| M37 | Global | Lenis smooth scroll | lerp 0.1, synced to the GSAP ticker | Init on desktop | — | ❌ (native) | Small (≈4kb) | Not initialized |

### 8.3 Motion principles (house style)
- **Easing vocabulary:**
  - `expo.out` for type reveals (confident, decisive).
  - `power2.out` for UI.
  - `power2.inOut` for line drawing (a pen moving).
  - `back.out(2)` only for stakes "dropping".
  - Nothing elastic or bouncy elsewhere.
- **Durations:** UI 250–500ms · reveals 600–900ms · line drawing 500–1000ms · nothing over 1.5s except scroll-scrubbed sequences.
- **Direction:** content moves **up** into place (growth), and line-work draws **left-to-right and top-to-bottom** (reading order, how a plan is drafted).
- **Once is enough:** reveals don't replay on scroll back up.
- **Performance rules:** animate only `transform`, `opacity`, `clip-path` and `stroke-dashoffset`. No layout-property animation. Pause everything offscreen.

---

## PART 9 — RESPONSIVE DESIGN BLUEPRINT

| Width | Grid | Hero | Opportunity | Services | Industries | Results | Why | Process | Testimonials | Final CTA | Footer |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **1920** | 12 col, 96px margins, content max 1600, visuals bleed | Display capped at 168px. The map bleeds right to 1920 and is taller (82vh). Extra space goes to the map, not wider text. | As 1440 with more air (section-y 176) | Diagram 640px; index rows wider | Tiles cap at 1600 container; tall tile at 4:5 | Ledger rows max 1600 | Team strip shows 6 portraits | Pin; map 86vh | Quote max 22ch per line | As 1440 | Wordmark at full width (cropped) |
| **1440** | Reference design (above) | Reference | Reference | Reference | Reference | Reference | Reference | Reference | Reference | Reference | Reference |
| **1280** | 12 col, 48px margins | Display about 120px; map starts col 7 at 72vh | Same | Diagram cols 1–4, index cols 5–12 | Same mosaic | Same | Same | Pin; map 76vh | Same | Same | Same |
| **1024** | 12 col, 40px margins | Display about 96px. Text cols 1–7 and the map behind it (cols 6–12) at 0.85 scale. Parallax on. | Two columns persist | Diagram on top as horizontal bands; index full width | Alternate 1024 mosaic (§7.5) | Photo / stats / tags+quote 3-zone | Commitments 2×2 below the headline | **Pin kept** (landscape tablets, fine pointer). On coarse pointer → street walk | Same | Two columns (form 6 cols) | 4 columns |
| **768** | 8 col, 32px margins | **Stacked:** eyebrow, headline (about 76px), lead, CTAs side by side, map card 16:10 full width below (no rotate) | Single column, moments below | Segmented tabs plus accordions; GET CHOSEN two photo panels side by side | 2-col 4:5 grid | Stacked cards, 3:2 photo | Single column; team rail | **Street walk** | Featured quote; others as a rail | Stacked: copy, then form | 2×2 columns |
| **430** | 4 col, 20px margins | Mobile hero (§5.5), display about 52px | Single column; headline about 36px | Sticky segmented control; accordions | Snap rail 78vw cards | Snap rail 88vw | Single column; rail 64vw | Street walk | Rail 88vw | Form edge to edge, 2-col chips | Accordions |
| **390** | 4 col, 20px margins | Display about 48px; map peeks at 92% of the fold | Headline about 34px | Same | Same | Same | Same | Same | Same | Same | Same |
| **375** | 4 col, 16px margins | Display 44px; short eyebrow; CTAs full width stacked | Headline about 32px | Accordion rows: hide the KPI tag in the collapsed state | Cards 82vw; no "searches" list | Stats `--gtm-fs-stat` min 44px | Same | Street-walk minis simplified | Same | Chips 2-col; consent text 13px | Same |

**Mobile-specific compositions (not shrunk desktop):**
- The hero map moves **below** the CTAs as a framed card.
- The services diagram becomes **inline per layer.**
- Industries becomes a **swipe rail** with a quick-jump chip list.
- The Proof Ledger becomes a **swipe rail of case cards.**
- The Process pin becomes a **street walk.**
- The **sticky action bar** appears.
- The header CTA is removed in favor of the action bar.

**Touch:** all targets are at least 44px. Hover-dependent content (Industries "searches" list, team bios) is visible by default or reachable by tap. `@media (hover: hover) and (pointer: fine)` gates hover effects.

---

## PART 10 — IMAGE ART DIRECTION

### 10.1 Direction: "Field Documentary"
Honest, competent, warm and real. The images should feel like a skilled photographer spent a morning with a good crew. They should not feel staged for a brochure.

| Attribute | Direction |
|---|---|
| **Subjects** | (1) Tradespeople mid-task with real tools on real residential sites. (2) Owners and office staff (dispatch, the phone, the truck). (3) Interactions between a technician and a homeowner at the door or in the driveway. (4) The GrowthTown team at work (strategy sessions, whiteboards, calls). (5) Vehicles and branded uniforms, **client-owned branding only, with permission.** |
| **Mood** | Capable, calm, proud of the work. Confident rather than smiling-at-camera. Some candid, some environmental portrait. |
| **Lighting** | Natural daylight: early morning or late afternoon for exteriors, window light for interiors. No harsh flash and no heavy HDR. |
| **Color / grade** | True-to-life color, clean neutral whites, a slight cool lift in the shadows (toward navy), restrained saturation. Consistent across all images (one shared preset). No orange-teal grading and no filters. |
| **Composition** | The subject on a third, with clear negative space on one side for caption overlays. Hands-and-tools detail crops are encouraged. Avoid centered, symmetrical "catalog" framing. |
| **Cropping** | Crop to the work: tools, hands and focused faces. Never crop at joints. Keep the horizon level. Allow `object-position` art direction per breakpoint (e.g., `object-position: 30% 40%` on mobile so the subject stays in frame). |
| **Avoid** | AI-generated people · posed handshakes · hard-hat clip art · models in spotless uniforms who obviously don't do the job · unsafe practices (no harness on a roof, open panels without PPE) · competitor logos · recognizable homes without permission · insects or chemicals in close-up (pest control). |

### 10.2 Aspect ratio & placement table

| Placement | Ratio | Min source size | Format / weight target |
|---|---|---|---|
| Results ledger photo | 4:5 | 1200×1500 | AVIF ≤120kb / WebP ≤160kb |
| Industries: tall tile | 4:5 | 1400×1750 | ≤150kb |
| Industries: square tiles | 1:1 | 1200×1200 | ≤120kb |
| Industries: landscape tiles | 3:2 | 1500×1000 | ≤130kb |
| Industries: mobile | 4:5 (art-directed crops via `<picture>`) | 900×1125 | ≤90kb |
| Team portraits | 3:4 | 900×1200 | ≤80kb |
| GET CHOSEN panels | 3:2 | 1500×1000 | ≤130kb |
| Testimonial avatar / company | 1:1 | 160×160 | ≤12kb |
| Open Graph / social share | 1.91:1 | 1200×630 | JPG ≤200kb (shows the hero headline and the town plan) |

### 10.3 Sourcing (in priority order)
1. **Commissioned shoots of real GrowthTown clients** `[[schedule; signed model and property releases]]`. This is the strongest option and is required for the Results and Testimonials sections.
2. **GrowthTown team shoot** `[[half day, office plus candid working shots]]`.
3. **Interim licensed stock, for the Industries section only.** Reliable sources include Unsplash and Pexels (free, check each license and avoid images used heavily elsewhere), or Stocksy, Adobe Stock and Getty for more authentic, less overused documentary work (paid).
   - **Curation criteria:** it matches the grade, no visible competitor branding, safety-compliant, a believable tradesperson, and not AI-generated (check the metadata and the source's AI-content labeling).
   - **Every stock image gets a trade-only caption,** never a client name.
   - I will curate and log specific image URLs and licenses during implementation. **I haven't selected specific images yet,** and won't present unverified links as chosen assets.

### 10.4 Image transitions
- **Reveal:** clip-path wipe upward plus a subtle scale-down (M21). Images feel "unrolled", like a plan sheet.
- **Hover:** a slow 1.04 zoom plus the scrim deepening (desktop).
- **Testimonial and ledger swaps:** a crossfade (400ms) with no movement, so photos stay calm while numbers move.
- **No parallax on photos** (it costs perf and adds visual noise). Parallax is reserved for the hero map.

---

## PART 11 — TECHNICAL ARCHITECTURE

### 11.1 Files

```
/growthtown-home/
├── index.html      ← standalone page for review; its <main class="gtm-root"> block is
│                     the Elementor-ready markup (pasteable into an HTML widget / template)
├── style.css       ← all styles, fully namespaced under .gtm-root / .gtm-*
└── script.js       ← one IIFE, no globals except window.GTM (debug/API)
   (assets/ for images & inline-SVG source files during build; final SVGs are inlined)
```

### 11.2 `index.html` structure

```html
<head>
  <!-- preconnect fonts + jsDelivr; preload hero font subset (Archivo wdth/wght subset, latin) -->
  <link rel="stylesheet" href="style.css">
  <!-- JSON-LD ProfessionalService [[NAP]] -->
</head>
<body>
  <div class="gtm-root" id="gtm-root" data-gtm-trade="">
    <a class="gtm-skip" href="#gtm-main">Skip to content</a>
    <header class="gtm-header" data-gtm-module="header">…</header>
    <main id="gtm-main">
      <section class="gtm-hero"          id="gtm-hero"          data-gtm-module="hero">…</section>
      <section class="gtm-proof"         id="gtm-proof"         data-gtm-module="ticker">…</section>
      <section class="gtm-opportunity"   id="gtm-opportunity"   data-gtm-module="opportunity">…</section>
      <section class="gtm-services"      id="services"          data-gtm-module="services">…</section>
      <section class="gtm-industries"    id="industries"        data-gtm-module="industries">…</section>
      <section class="gtm-results"       id="results"           data-gtm-module="results">…</section>
      <section class="gtm-why gtm-theme-navy" id="why"          data-gtm-module="why">…</section>
      <section class="gtm-process"       id="process"           data-gtm-module="process">…</section>
      <section class="gtm-testimonials"  id="testimonials"      data-gtm-module="testimonials">…</section>
      <section class="gtm-cta gtm-theme-navy" id="growth-plan"  data-gtm-module="form">…</section>
    </main>
    <footer class="gtm-footer gtm-theme-navy" data-gtm-module="footer">…</footer>
    <div class="gtm-actionbar" data-gtm-module="actionbar">…</div>
    <svg class="gtm-sprite" aria-hidden="true"><!-- <symbol>s: plan symbols, marks, arrows --></svg>
  </div>
  <!-- deps (defer): gsap, ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin, lenis -->
  <script defer src="script.js"></script>
</body>
```

**Semantics:**
- One `<h1>` (hero), `<h2>` per section, logical h3s.
- Landmark roles; lists for services, trades and testimonials.
- `<figure>`/`<figcaption>` for photos.
- `<form>` with real `<fieldset>`/`<legend>` per step.
- Decorative SVGs are `aria-hidden="true"`. Informative SVGs (the process map) get `role="img"` plus `<title>`/`<desc>`, and the chapter text carries the meaning.

### 11.3 CSS architecture (`style.css`) — WordPress/Elementor-safe

1. **Namespace everything.** Every selector starts with `.gtm-root` or a `.gtm-` class. **No bare element selectors** (`h1`, `a`, `button`) except when scoped (`.gtm-root h2`).
2. **Scoped reset:** `.gtm-root, .gtm-root *, .gtm-root *::before, .gtm-root *::after { box-sizing: border-box; }` plus scoped resets for margins, lists, buttons and images inside `.gtm-root` only. This neutralizes theme and Elementor defaults (e.g., Hello theme button styles, `.elementor-widget` link colors) without touching the rest of the site.
3. **Tokens as custom properties on `.gtm-root`,** never on `:root`, to avoid collisions with Elementor global colors and fonts. Example: `.gtm-root { --gtm-navy: #06044B; … }`. Navy sections override with `.gtm-theme-navy { --gtm-bg: var(--gtm-navy); --gtm-fg: #fff; --gtm-accent: var(--gtm-lime); }`, and components read `--gtm-bg`/`--gtm-fg`, so theming is automatic.
4. **Specificity strategy:** use single-class `.gtm-*` selectors inside one parent scope (`.gtm-root .gtm-btn`), giving specificity 0,2,0. That is enough to beat typical Elementor kit selectors without `!important`. **Do not use `@layer`:** unlayered theme CSS would override layered rules. Use `!important` only in the scoped reset for the handful of properties Elementor applies inline-ish (font-family on buttons), and document each case.
5. **BEM-like naming:** `.gtm-block`, `.gtm-block__element`, `.gtm-block--modifier`. JS hooks use `data-gtm-*` attributes, never style classes.
6. **State classes:** `.gtm-is-active`, `.gtm-is-open`, `.gtm-is-condensed`. The JS-on flag is `.gtm-js` on `.gtm-root`. The reduced-motion flag mirrors the media query as `.gtm-rm`.
7. **Order within the file:** tokens → scoped reset → typography → layout and grid utilities (`.gtm-container`, `.gtm-grid`, `.gtm-col-*`) → components (btn, tag, chip, card, input, stat, figure, mark) → sections (in page order) → utilities (`.gtm-sr-only`, `.gtm-br-desk`) → motion initial states (only under `.gtm-js`) → media queries per section (mobile-first `min-width` queries at 768 / 1024 / 1280 / 1440 / 1920).
8. **Fonts:** Google Fonts CSS2 with `display=swap` and axis ranges limited, or self-hosted WOFF2 subsets (preferred for performance and GDPR). Fallback stacks are tuned with `size-adjust` to reduce CLS: `"Archivo", "Arial Narrow", Arial, sans-serif` and so on. Font families are declared **only on `.gtm-root`**, so Elementor typography globals don't bleed in.
9. **Elementor container note:** the section must be **full width / zero padding** (Elementor container settings), or `.gtm-root` breaks out with `width: 100vw; margin-inline: calc(50% - 50vw)`. Avoid `overflow: hidden` on ancestors where possible, because it breaks `position: sticky`; flag this to whoever configures the Elementor template.

### 11.4 JavaScript architecture (`script.js`)

```
(() => {
  'use strict';
  const root = document.getElementById('gtm-root'); if (!root) return;
  root.classList.add('gtm-js');

  // 1. ENV
  const env = {
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
    finePointer: matchMedia('(hover: hover) and (pointer: fine)').matches,
    desktop: matchMedia('(min-width: 1024px)'),
  };

  // 2. DEPENDENCY GUARD — if GSAP missing (CDN blocked), leave static, still init non-motion modules
  const hasGSAP = !!window.gsap;
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin);

  // 3. MODULE REGISTRY — each module = { init(el, ctx), destroy() }
  const modules = { header, hero, ticker, opportunity, services, industries,
                    results, why, process, testimonials, form, footer, actionbar, progress };

  // 4. BOOT
  //    a) critical (immediate): header, hero, form (functional), actionbar
  //    b) deferred: everything else, initialised when its section is within 1 viewport
  //       (IntersectionObserver rootMargin '100% 0px') → spreads JS cost, faster TTI
  // 5. MOTION CONTEXT — gsap.matchMedia() with conditions:
  //       { desktop:'(min-width:1024px)', mobile:'(max-width:1023px)',
  //         reduce:'(prefers-reduced-motion: reduce)' }
  //    → every animation is created inside mm.add(), so breakpoint changes & RM
  //      automatically revert/rebuild (no manual cleanup bugs)
  // 6. LENIS — only if desktop && finePointer && !reduced:
  //       lenis.on('scroll', ScrollTrigger.update);
  //       gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  //    anchor links routed through lenis.scrollTo; disabled while modals/menus open
  // 7. FONTS — await document.fonts.ready before SplitText (prevents mis-measured lines),
  //    then ScrollTrigger.refresh()
  // 8. RESIZE — debounced; SplitText instances use autoSplit/onSplit to re-split on resize
  // 9. STATE — tiny store: { trade } persisted to sessionStorage; modules subscribe
  //    (hero chips → industries lead tile → form step 1)
  // 10. PUBLIC — window.GTM = { version, refresh(), destroy() } for Elementor editor
  //    (detect elementorFrontend edit mode → skip pins & Lenis inside the editor)
})();
```

**Key module notes:**
- **hero:** builds the load timeline (5.4). The trade chip controller swaps label sets from a `data-gtm-labels` JSON attribute (so content stays editable in HTML). An IntersectionObserver pauses ambient cycles.
- **services:** an accessible accordion (`button[aria-expanded]` controlling a region). The diagram highlight maps `data-gtm-service="01"` to the SVG `#gtm-node-01`. Micro-visual timelines are created lazily.
- **process:** the desktop branch is one master timeline with `addLabel('survey'|'stake'|'build'|'open')`, a ScrollTrigger pin and snap. The mobile branch has per-chapter triggers. The rail buttons call `lenis.scrollTo(st.labelToScroll('stake'))`, or native scroll.
- **results:** count-ups via a proxy object and `Intl.NumberFormat('en-US')`. Values come from `data-gtm-before`/`data-gtm-after`; **if the data attributes are empty, the module hides the counters** (a safeguard against shipping placeholders).
- **form:** a step controller with validation via the native Constraint Validation API plus custom messages. Submit is `fetch(POST)` to `data-gtm-endpoint="[[ENDPOINT]]"`. It stores UTMs and the trade, and handles success and error states. Phone fields are normalized. There is a honeypot field plus a timing check for spam. If the endpoint is missing, it falls back to a `mailto:`/call prompt. **On Elementor,** the alternative is an Elementor Pro Form styled with `.gtm-` classes and stepped with the same controller; decided at implementation.
- **testimonials:** a tabs pattern (`role="tablist"`) with optional autoplay that respects reduced motion, focus and hover.

### 11.5 Dependency loading

| Library | Version | Load | Size (min+gz, approx.) |
|---|---|---|---|
| GSAP core | 3.13.x (current at build time) | jsDelivr CDN, `defer` | about 27kb |
| ScrollTrigger | same | `defer` | about 17kb |
| SplitText | same | `defer` | about 6kb |
| DrawSVGPlugin | same | `defer` | about 3kb |
| MotionPathPlugin | same | `defer`, or lazy (only on desktop, when §9 nears) | about 8kb |
| Lenis | 1.x | `defer`, conditional injection (desktop only) | about 4kb |

- **Total JS:** about 65kb plus our script (target 25kb or less, minified).
- **Versions** are pinned with exact version URLs plus SRI `integrity` hashes.
- **WordPress option:** enqueue via `wp_enqueue_script` in a child theme or a code-snippets plugin, so libraries aren't loaded twice if Elementor or another plugin already ships GSAP. Check `window.gsap` first.

### 11.6 Performance budget & optimizations

| Metric | Target (mobile, Moto G Power-class, 4G) |
|---|---|
| LCP | ≤ 2.0s (the LCP element is the **hero h1 text**: no image dependency) |
| CLS | ≤ 0.05 (font metric overrides, reserved image aspect ratios, no late-injected banners) |
| INP | ≤ 150ms |
| Initial transfer (first view) | ≤ 900kb |
| Total JS executed at load | ≤ 120kb |

**Optimizations:**
- Inline hero SVG (no request).
- Defer all non-hero SVGs. Process and services diagrams sit in `<template>` tags or lazy-fetched inline before init, if they exceed about 25kb.
- Responsive images via `<picture>`, `srcset`/`sizes`, AVIF first, and `width`/`height` attributes.
- `content-visibility: auto` with `contain-intrinsic-size` on below-fold sections (not on pinned §9).
- Pause offscreen animations; no infinite JS loops.
- `will-change` only during active tweens (GSAP handles it).
- Preload one font subset (Archivo display) only.
- Third-party embeds (video, reviews) load on interaction.

### 11.7 Accessibility requirements (WCAG 2.2 AA)
- **Contrast:** all text pairs as specified. Lime is never text on light.
- **Keyboard:** everything reachable, with a visible focus (navy or lime 3px ring) and logical order. The pinned section doesn't trap focus, and focusing a chapter button scrolls to it.
- **Reduced motion:** honored globally (per the map). Optionally, a "Reduce motion" toggle in the footer saves to `localStorage` and sets `.gtm-rm`.
- **Screen readers:** split text keeps the original via `aria-label` on the parent (SplitText's `aria: "auto"`). Live regions for the form steps, testimonial swaps and trade-chip changes (polite).
- **Forms:** labels always visible (no placeholder-only fields), errors linked via `aria-describedby`, autocomplete attributes (`name`, `organization`, `tel`, `email`, `postal-code`).
- **Targets:** at least 44×44px.
- **Language:** `lang="en"`.

### 11.8 Testing checklist (for implementation phase)
- **Browsers:** Chrome, Safari (macOS and iOS), Firefox and Edge, latest 2 versions; Samsung Internet.
- **Breakpoints:** all 8 from PART 9, plus landscape phone and iPad.
- **Platform:** inside the Elementor editor (no pins or Lenis) and on the live front end. With the WordPress theme's styles active, there must be **no style leakage in either direction.**
- **Tools:** Lighthouse/PSI mobile; axe; keyboard-only pass; VoiceOver and NVDA spot checks; reduced-motion pass; JS-disabled pass (the page must remain complete and usable).

---

## PART 12 — CONTENT & ASSET REQUIREMENTS FROM GROWTHTOWN (checklist)

| # | Needed | Used in |
|---|---|---|
| 1 | Logo files (SVG: navy, white) | Header, footer, OG image |
| 2 | Phone (display and E.164), email, address or service area, hours | Header, hero, footer, form, schema |
| 3 | Growth Plan deliverable definition and turnaround promise | Hero micro-line, §9 CTA, §11 |
| 4 | Contract terms (month-to-month or otherwise), account ownership policy | §8 commitment 04 |
| 5 | Confirmed service list and inclusions (LSA? speed-to-lead? after-hours?) | §5, §8 optional block |
| 6 | Process timeline (real) | §9 timing labels |
| 7 | 3 case studies with permission: client, trade, city, metric, before/after, dates, source, quote, photo | §7 |
| 8 | 3–6 testimonials with permission plus a Google rating source | §10, §3 |
| 9 | Client logos with permission; any genuine certifications | §3 |
| 10 | Team names, roles and photos | §8 |
| 11 | Photography shoot scheduling (clients and team) or approval for interim licensed stock | §6, §7, §8 |
| 12 | Form destination (CRM / email / Elementor Forms / webhook) and consent language (legal) | §11 |
| 13 | Social profile URLs (active only) | Footer |
| 14 | Font decision (free set assumed) | Global |
| 15 | Confirmation of platform (WordPress + Elementor assumed) and Elementor connector access | Build and deploy |

---

## PART 13 — DECISIONS FOR YOUR APPROVAL

1. **Hero headline:** "We mark the ground. You get the calls." (brand-forward), or the keyword-forward alternative "Contractor marketing that makes the phone ring."
2. **Section order:** I followed your requested order. I placed the signature Process sequence at §9 (after Why), so the page's emotional peak comes late, right before testimonials and the CTA. The alternative is moving Process up to sit after Services.
3. **Services grouping:** Get Found / Get Chosen / Get Called.
4. **Assumptions:** WordPress + Elementor, the free font set, and form endpoint TBD.
5. **No Three.js/WebGL/Lottie/Rive in v1.**

*Phase 02 ends here. I'll wait for your explicit approval of this blueprint before starting implementation.*
