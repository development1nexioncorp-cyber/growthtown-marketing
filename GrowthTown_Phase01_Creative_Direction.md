# GrowthTown Marketing — Phase 01
## Research, Competitive Analysis & Creative Direction

Prepared 8 December 2026. Research and strategy only: no code.

---

## 0. How this research was done (and its limits)

- **Competitors:** I read the homepage, services page and about page of both competitors as page text. For SEO Locale I also read the Home Services page. Neither site's CSS came through, so the competitor notes cover strategy and content, not visual specs.
- **References:** I opened 11 sites live in a real browser. On each one I read the title, headings and the fonts the page had loaded. I also checked the page source for library signatures (Lenis, GSAP, SplitText, Three.js, Lottie, Rive) and counted `<canvas>` and `<video>` elements.
  - These library checks are heuristics. Bundled builds often hide GSAP, and a few hits (Lottie especially) may be false positives. I say so wherever it matters.
- **Galleries:** I browsed Awwwards' live Sites of the Day list and took recent winners from it. **Godly refused the browser.** I did **not** inspect CSS Design Awards, FWA, SiteInspire, Minimal Gallery or Land-book. I am not claiming references from those sites.
- **Active Theory and Resn:** both sat on their WebGL preloaders for more than 10 seconds in my browser. I never saw their content, so I report only what I could verify. That long wait turned out to be a useful finding (see §3).

---

## A. Competitor Research Report

### A1. SEO Locale (seolocale.com) — Philadelphia generalist with a home-services vertical

| Dimension | What the live site shows |
|---|---|
| **Positioning** | A Philadelphia SEO firm that is "big enough to deliver, small enough to care". Its core line is "Rankings aren't the product. Revenue is." It positions against big agencies and against vanity metrics. |
| **Audience** | Generalist: 40+ industries, 250+ clients. Home Services & Trades is listed first in the industry menu, ahead of Dental, Legal, Restaurants, Real Estate, Franchise and others. |
| **Services** | 29+ services in 7 categories: Local, National and AI SEO; platform SEO; web design; PPC and Local Services Ads; social; content, email and reputation. |
| **Homepage structure** | About 21 sections. In order: utility bar → hero with stat strip → numbered anchor nav (01–07) → award badges → "featured in" logos → 2 case studies → client logo wall → owners and team headshots → "the short version" → services → reporting promise → city links → timeline → a six-channel "Before / With us" toggle mockup → 3-phase process → 3 custom-quoted packages → video testimonials → "why we're different" → audit form → FAQ, blog and footer. |
| **Conversion** | "Get a Free Audit" in many variants. The audit form asks for website, name, email and phone (optional), with replies "within one business day". The phone number sits in the header and a sticky mobile bar. Visitors can also text or email, or request a proposal. Pricing says only "plans start at $500/mo"; the tiers are custom-quoted. |
| **Trust** | 4.9★ from 116 Google reviews (two business profiles), plus Google Partner, Semrush, Inc. 5000 and Philly Fast 50. Named owners, 18–20 staff with photos, video testimonials, and "98% renew". It also claims 10,099 keywords on page 1, measured with the firm's own rank tracker. |
| **Specialization** | Medium. The home-services page has strong emergency-intent copy (the "pipe burst ninety seconds ago" framing), but the homepage proof mixes trades with delis, realtors and apps. |

**Weaknesses I observed:**
- **Unfinished page:** a live homepage mockup still shows placeholder text ("$X–$Y", "competitor-one.com").
- **Numbers that disagree:** 250+ clients vs 200+, a team of 20 vs 18, "90 days" vs "8 weeks".
- **Self-measured headline stat:** the page-1 keyword figure comes from their own rank tracker.
- **Thin trade proof:** only one home-services case study carries real numbers.
- **Unfocused offer:** podcast SEO, Shopify and white-label sit right beside roofing.
- **Opaque pricing.**
- **Form asks for contact details before any trade context.**

### A2. Local Contractors Marketing (localcontractorsmarketing.com) — New England, contractors only, founder-led

| Dimension | What the live site shows |
|---|---|
| **Positioning** | "A tradesman who learned SEO". The founder has 27 years in woodworking and 16 years in search, and the site says "Contractor-only SEO since 2010." The H1 promises to make the phone ring. The tone is blunt and openly hostile to other agencies. |
| **Audience** | Contractors only: plumbing, HVAC, electrical, roofing, remodeling and general contractors, plus landscaping, painting, solar and others. It states plainly that it does not take restaurants, dentists or law firms. |
| **Services** | A narrow menu: Google Business Profile, local SEO, city landing pages, link building, keyword research, AI SEO, and free tools. **No** PPC or LSA management, website builds, call tracking or CRM. |
| **Homepage structure** | About 19 sections, mostly long-form: hero with stat strip → 13×13 map-grid explainer → AI visibility checker → pain points → six trade cards → results (312% / $127K / page 1) → before/after grids and a wall of 25 client sites → 3 steps → services → reviews → tools → cities → **published pricing** → FAQ → founder bio → long SEO article → final CTA. |
| **Conversion** | Phone first: the number appears in almost every section. Visitors can request a "Free Marketing Analysis" or a callback. Pricing is published: **$1,000 one-time Quick Start** and **$1,500/mo**, month to month. The services page has a "What's your biggest problem?" selector. |
| **Trust** | 5.0★ from 11 Google reviews. Founder photo and biography. Anonymized case cards. Before/after rank scans for one named roofer. No awards, certifications or guarantee. |
| **Specialization** | Very high. The copy is written trade by trade (for example, "the morning after the storm" for roofers). |

**Weaknesses I observed:**
- **Thin proof:** 11 reviews and anonymized cases.
- **Key-person risk:** "Paul does the work."
- **Narrow service menu:** no paid ads and no web builds.
- **Hard to follow:** the nav order doesn't match the page, and an SEO article sits mid-funnel.
- **Weak online capture:** no form on the homepage.
- **Mixed geography:** the site claims New England but also says nationwide.

### A3. What both competitors share (the category's design defaults)

1. **Long, crowded homepages** with 19–21 sections, where every CTA carries the same weight.
2. **SERP and map-grid screenshots** used as the main visual language. The category's look *is* Google's interface.
3. **WordPress templates with stock trade photography:** a plumber under a sink, a tech beside a condenser.
4. **A "free audit" whose deliverable is never clearly defined.**
5. **Messaging that sells against other agencies** ("we're not like the others").
6. **Proof that is self-reported, anonymized or measured in rankings,** not in booked jobs.

### A4. White space GrowthTown can own

| Gap | GrowthTown move |
|---|---|
| Both look like SEO tools | Look like a **premium firm the contractor would hire for a big job**: confident, spacious, built. |
| One is a generalist, the other a solo operator | **A specialist team.** Trades only, with a named strategist and a defined process. |
| Proof is anonymized or self-measured | A **Proof Ledger**: named clients, booked jobs and revenue, the method shown, and dates on every result. |
| "Free audit" is vague | A **defined deliverable**: the *Growth Plan*, with a stated format, a stated turnaround, and a sample on show. |
| Ranking-centric | **Job-centric** language: calls, booked jobs, average ticket, cost per job. |
| Neither covers the full funnel well | Present the **whole system**: website, local SEO, Local Services Ads and PPC, reviews, and speed-to-lead follow-up. |
| Form-last, phone-only, or contact-first | **Trade-first progressive form.** The first question is "What do you do?", not "What's your email?". |
| Long article-style homepages | A **tight, cinematic homepage**, with depth moved to trade pages and case studies. |

---

## B. Website Inspiration References (11 sites, all inspected live)

> On "tech detected": Lenis and SplitText hits are reliable. GSAP is often bundled out of view, so a "not detected" result does not mean the site doesn't use it.

### 1. Lando Norris — landonorris.com
*Awwwards listings show it with a Site of the Year 2025 badge, by OFF+BRAND.*
- **Visually exceptional:** a near-white canvas, a large cut-out portrait with a 3D wireframe head behind it, contour-line topography, and a **lime/acid-green accent** (the Store button). This is the closest live proof that a lime accent on white can feel premium instead of loud.
- **Typography:** Mona Sans Variable as the workhorse, with a signature-style display face (Brier) for personality.
- **Layout:** full-bleed scenes; UI pinned to the corners (logo top-left, mark centered, CTA top-right).
- **Hero:** a single subject, centered, with the brand in small type. The *person* is the hero.
- **Interactions and tech:** 20 canvases, Three.js, Lenis and SplitText detected; built on Webflow.
- **Storytelling:** headings break across lines ("ON / TRACK"); the story is told in chapters.
- **Lesson for GrowthTown:** let lime act as a *signal*, not a fill. Pin the UI to the corners and give the middle to one strong subject.

### 2. Locomotive — locomotive.ca
- **Visually exceptional:** an agency that sells itself on craft with almost no decoration. Rigorous grid, black and white, and featured work does the talking.
- **Typography:** Helvetica Now Display plus a custom "LocomotiveNew" face. A neutral grotesk carries a strong voice through scale alone.
- **Layout:** a strict modular grid with large media tiles and numbered sections ("Extras (13)").
- **Hero:** the type *is* the hero. It cycles through words ("Digital / Digital-First / Based in Montreal").
- **Interactions and tech:** Lenis and Locomotive Scroll `data-scroll` attributes, a WebGL canvas, and one video. They build their own scroll tooling.
- **Lesson:** restraint reads as confidence. Typographic scale and a strict grid deliver "premium" more reliably than effects.

### 3. Immersive Garden — immersive-g.com
- **Visually exceptional:** a light-grey (#E8E8E8) canvas, with luxury-brand work (Cartier, Louis Vuitton, Omega) presented as gallery pieces.
- **Typography:** a Times-style serif (PSTimes) paired with Helvetica Neue, an editorial serif/sans contrast.
- **Layout:** project cards, each labeled with a category ("Web Experience / Corporate / E-Shop").
- **Hero:** a one-line positioning statement plus a "Scroll down" cue. It includes an on/off toggle (likely sound or motion).
- **Interactions and tech:** Nuxt, Three.js, Lenis and 6 canvases.
- **Lesson:** labeling every case study with a category builds an instant sense of range. GrowthTown should label each case by trade, market and service.

### 4. Active Theory — activetheory.net
- **What I could verify:** a single WebGL canvas, a custom app bundle, a "Toggle Audio" control, and a numeric preloader (/26 … /51). After 10+ seconds in my browser it still hadn't revealed content.
- **Lesson (a warning):** this is exceptional work for its audience. A contractor checking you out on a phone at a job site will not wait for a preloader. **GrowthTown must show the headline and CTA within about 1 second.** Spectacle comes after that, never before it.

### 5. Resn — resn.co.nz
- **What I could verify:** a dark canvas, a droplet-icon preloader, and Fort Book/Medium typography. 2 canvases and HubSpot tracking.
- **Lesson:** the same as Active Theory. These experiential studios optimize for wonder; GrowthTown has to optimize for **wonder that never delays the phone call.**

### 6. "Where Opportunity Takes Root" — opportunity.waltonfamilyfoundation.org
*By Gladeye. Listed on Awwwards' current Sites of the Day page.*
- **Visually exceptional:** the most relevant reference here. It turns **dry research data into a growth story** on a warm off-white canvas. Huge serif headlines ("WHERE OPPORTUNITY TAKES ROOT") have documentary photographs scattered across and behind the letterforms.
- **Typography:** a compressed serif (Serrif Compressed) for display, with Mona Sans for UI and body. The display type is tall, narrow and newspaper-like.
- **Layout:** the photo collage is layered *through* the type, so the words and pictures form one composition.
- **Hero:** loads behind a clean brand screen, then resolves into the type and photo collage.
- **Interactions and tech:** Next.js, Lenis, Rive, 15 canvases and 31 SVGs. Data is revealed in steps as you scroll ("50% of adults…").
- **Lesson:** this is what to aim for. **Real people plus big statements plus data revealed on scroll,** used for a growth story. GrowthTown can tell *its clients'* growth the same way.

### 7. BulletProof — wearebulletproof.com
*Listed on Awwwards.*
- **Visually exceptional:** a dark, near-black canvas (#181713), heavy video (74 `<video>` elements), and a manifesto hero.
- **Typography:** Sequel Sans Book and Medium paired with Mixta Pro Light Italic. The italic serif carries the emotional words.
- **Hero:** a 4-word manifesto stacked one word per line ("CREATE / DESIRE / THROUGH / DISRUPTION").
- **Interactions and tech:** Lenis and SplitText; per-word reveals.
- **Lesson:** a stacked manifesto revealed word by word is memorable. **Keep video to a few short loops.** 74 videos is far too heavy for mobile users on job sites.

### 8. Polpharma Biologics — polpharmabiologics.com
*Listed on Awwwards. The jury blurb says one scientific rule became the whole design system.*
- **Visually exceptional:** a **white-dominant corporate site** that still feels designed. It uses a deep teal brand color and a single-shape preloader mark.
- **Typography:** Season Sans paired with Concrettem.
- **Interactions and tech:** GSAP, SplitText and Lenis detected; 3 canvases and 5 videos.
- **Lesson:** **derive the visual system from the client's own world.** If biosimilar tolerances can become a design rule, so can survey grids and marking paint. That idea underpins the concept in §D.

### 9. Linear — linear.app
- **Visually exceptional:** the benchmark for precise B2B craft. A dark UI with obsessive spacing and product visuals built as live UI rather than screenshots.
- **Typography:** Inter Variable paired with Berkeley Mono. The mono font carries the "system" signals.
- **Layout:** a feature-chaptered page ("Intake / Planning / Build / Ship") that walks through a process.
- **Interactions and tech:** Next.js; **no canvas and no video on the homepage.** Every bit of polish comes from CSS and DOM.
- **Lesson:** (a) a mono utility face makes a brand feel engineered and measured. (b) Present a *process* as named chapters. (c) Premium does not require WebGL.

### 10. Kiss — kissbranding.co.uk
*Listed on Awwwards. A brand agency for founder-led businesses.*
- **Typography:** PP Migra (a sharp display serif) paired with TT Commons Pro.
- **Interactions and tech:** Lenis, one canvas and 7 videos.
- **Lesson:** an agency serving owner-led businesses, which is GrowthTown's buyer too, can be premium *and* warm. Its positioning around "the moments that matter" maps neatly onto contractors' growth stages.

### 11. Two26 Studio — two26.studio
*Listed on Awwwards.*
- **Visually exceptional:** a warm blush background (#F8EEE8), a playful-premium voice ("Looking suspiciously good"), and an oversized CTA headline stacked over several lines ("want to / start / a new / project?").
- **Typography:** MD Nichrome (an industrial condensed face) paired with Neue Montreal.
- **Interactions and tech:** GSAP, SplitText and Lenis on Webflow, with 7 videos.
- **Lesson:** an **industrial condensed display face** pairs naturally with trades. It also shows that the GSAP + SplitText + Lenis stack runs inside a visual builder, which matters if GrowthTown ships on WordPress/Elementor.

### Patterns across the references
1. **Lenis is nearly universal.** It appears on 9 of the 11 sites. Smooth scroll is now the baseline for premium sites, not a differentiator.
2. **Split-text type reveals are common.** They are the main way top sites animate headlines.
3. **The best corporate work (Walton, Polpharma) builds its system from the client's own subject.** The weakest work reuses generic gradients and blobs.
4. **Heavy WebGL preloaders (Active Theory, Resn) suit studios, not lead generation.**
5. **A neutral grotesk plus one character face** (serif, condensed or mono) is the dominant type formula.

---

## C. Design & Interaction Research Findings

### C1. Which technologies earn a place in this build

| Technology | Verdict | Why |
|---|---|---|
| **GSAP + ScrollTrigger** | ✅ **Core** | Runs the signature map sequence, pinned chapters and number count-ups. All GSAP plugins, including SplitText, DrawSVG and MorphSVG, became free after the 2025 Webflow acquisition, so there are no licensing worries. It also works inside Elementor custom code. |
| **GSAP SplitText** | ✅ Use (instead of SplitType) | It is already part of GSAP, needs no extra dependency, and handles accessibility better (aria). |
| **GSAP DrawSVG** | ✅ **Core** | Draws the "spray-mark" annotations and the map line-work, which is the signature of this concept. |
| **Lenis** | ✅ Use, lightly | Gives the premium scroll feel. Turn it off on touch devices (keep native scroll) and under `prefers-reduced-motion`. |
| **SVG animation** | ✅ **Core** | The town plan, survey marks and icons should all be SVG: crisp, lightweight, accessible and easy to theme. |
| **Canvas 2D** | ◐ Optional | Only for the spray-paint particle "mist" on hover, if it survives a performance check. |
| **Rive** | ◐ Optional, later | Worth it only if we want an interactive "Growth Plan" builder with state machines. Not needed for launch. |
| **Three.js / WebGL / shaders** | ❌ Not recommended for v1 | They add weight, delay first paint and drain phone batteries. Contractors on 4G at a job site are the core audience. The concept gets its "wow" from 2D precision instead. *Possible v2: one isolated shader on the dark "Night Shift" section.* |
| **Lottie** | ❌ No | It duplicates what GSAP and SVG already do, at a higher bundle cost and with less control. |
| **Anime.js** | ❌ No | Redundant with GSAP. |
| **Swiper.js** | ❌ No | Native CSS scroll-snap covers the case-study and testimonial rails with zero JS. |
| **Interactive typography** | ✅ Selective | Variable-font weight and width responding to scroll on *one* headline only (see §F). |
| **Scroll storytelling** | ✅ **Core** | The four-chapter "Survey → Stake → Build → Open for Business" sequence (§G). |

### C2. Performance and accessibility guardrails (I treat these as design rules)
- **First paint:** the headline and primary CTA are visible and usable **under about 1.5 s on mid-range 4G.** No full-screen preloader, ever.
- **Motion budget:** one signature pinned sequence on the homepage. Everything else is a short reveal of 600 ms or less.
- **`prefers-reduced-motion`:** replaces every scrub with static, fully legible end states.
- **Contrast:** lime `#CCFF33` on white is **≈1.2:1, which fails WCAG.** **It may never carry text or icons on white.** On navy it reaches **≈15.7:1**, which is excellent. Navy on white is **≈18.6:1**.
- **Touch targets:** at least 48 px. The phone and "Get my plan" actions stay in the thumb zone on mobile.

---

## D. Original Creative Concept — **"MARKED FOR GROWTH"**

### 1. Creative idea
Every contractor already speaks a visual language: **the job site.** That means survey grids, site plans, string lines, level marks, and above all **hi-vis marking paint.** Before anything gets built, someone walks the ground and sprays fluorescent marks where the work will happen.

GrowthTown's lime `#CCFF33` is almost exactly hi-vis safety green. That is not a coincidence to ignore. It is the idea.

**GrowthTown marks the ground for growth.** The website is a living **site plan of a town,** the "Town" in GrowthTown, drawn in precise navy line-work on white. Fluorescent lime survey marks show where GrowthTown is working: circling a neighborhood, staking a service area, flagging a booked job. As you scroll, the plan goes from *survey* to *built*, the town fills with activity, and the marks multiply.

It is a premium, architectural, data-literate aesthetic that a plumber recognizes in their gut. No other agency site in the category looks like a set of plans.

### 2. Brand personality (as the design expresses it)
| Trait | Design expression |
|---|---|
| Professional | An architectural grid, drafting-grade line weights, strict alignment |
| Dedicated | Hand-sprayed marks: visible human effort on precise plans |
| Strategic | Plan view: we see the whole town before we act |
| Modern | Variable type, kinetic line-work, a white-first canvas |
| Trustworthy | Named people, named clients, dated and methodical results |
| Creative | The marking-paint system is ownable and unexpected |
| Results-oriented | Every lime mark means a real outcome (a call, a job, a ranking) |
| Growth-focused | The town literally gets built as you scroll |

### 3. Visual identity
- **Base:** white "drafting paper" with a barely visible navy-tint **survey grid** (1 px lines at about 4% opacity on a 24 px module). The grid also governs the layout.
- **Line-work:** navy `#06044B` hairline (1 px) and medium (1.5 px) strokes for streets, parcels, buildings, dimension lines and callouts.
- **The Mark:** lime spray annotations drawn as SVG paths with a slight overspray texture: circles, X-stakes, arrows, underlines, dots and "paint-dash" lines. **Lime is only ever applied *on top of* things as a mark, or used as a fill on navy.** It is never a background on white.
- **Survey labels:** small mono-type annotations like `PARCEL 07 · HVAC · 38.25° N` give an engineered, measured texture. These also replace generic icon sets.
- **Logo lockup moment:** the "o" in GrowthTown (or a dedicated mark) doubles as a **survey stake target ⊕**. *(For discussion only. This concept does not redesign the logo.)*
- **What we avoid:** gradients, glassmorphism, blobs, 3D isometric stock illustrations, SERP screenshots as decoration, emoji iconography, and "AI glow". The category's dominant look, Google's interface, is deliberately absent. Google appears only inside proof.

### 4. Typography
See §F for the full recommendation. In short:
- **Display:** a **wide, industrial grotesk** that evokes truck livery and job-site signage, set huge and tight.
- **Text:** a clean, warm sans for body and UI.
- **Utility:** a **monospace** for survey labels, data and stats, which signals "measured".

### 5. Color distribution
| Color | Share | Role |
|---|---|---|
| White `#FFFFFF` | **~70%** | The paper. Dominant on every page. |
| Navy `#06044B` | **~22%** | All type, all line-work, the footer, and one full-bleed "Night Shift" section. |
| Lime `#CCFF33` | **~5%** | Marks only, plus CTA fills *on navy*. Its rarity is what gives it power. |
| Supporting neutrals | ~3% | Grid lines and dividers (navy at 4–12% opacity) and body text (navy at 80%). |

**Primary CTA treatment:** a navy button with a lime label and arrow. On navy sections, a lime button with a navy label. Hover adds a spray-mark underline.

### 6. Hero composition
**Desktop (16:9), white canvas:**
- **Left 7 columns:** a massive navy headline in wide display type, broken into three lines. Example (placeholder copy, not final): **"WE MARK / THE GROUND. / YOU GET THE CALLS."**
- **On load,** a lime spray-circle draws itself around one word (DrawSVG, about 700 ms) and a sprayed X-stake drops beside it. This is the brand's handshake.
- **Right 5 columns and bleeding behind:** a precise navy-line **plan view of a town**: streets, parcels, a river, a few building footprints. It is subtle, slightly rotated, and partially cropped by the edge, like a sheet on a drafting table.
- **Across that map,** small lime marks appear one by one. Each is a mono label such as `ROOF REPLACEMENT · BOOKED`, `AC REPAIR · CALL 2:14 PM` or `PANEL UPGRADE · QUOTE SENT`.
  - **Note:** the example labels shown now are illustrative. They must later be fed by **real, anonymized client data** or be clearly marked as examples. We will not fake live activity.
- **Below the headline:** a one-sentence value proposition, a **primary CTA "Get My Growth Plan"**, a secondary **"See the Proof"**, and the phone number as a text link.
- **Bottom strip:** a mono **proof bar** with verified figures (for example, client count, booked jobs tracked, Google rating). These are placeholders until GrowthTown supplies real numbers.
- **Pinned corners:** logo top-left; nav center (Services · Trades · Proof · Process · About); phone and "Get My Plan" top-right.

The hero must be legible and actionable *before* any animation runs.

### 7. Homepage layout (9 sections, deliberately shorter than both competitors)

1. **Hero:** the site plan plus "We mark the ground" (above).
2. **Proof Strip:** 4–6 named client logos or business names, each with trade and city in mono (`HVAC · TAMPA`). No anonymized cards.
3. **"Pick Your Trade":** a row of trade tiles (Plumbing, HVAC, Roofing, Electrical, General Contracting, Landscaping, Pest Control, + Local Business). Each tile is a **line-drawn tool or blueprint symbol** with a lime mark on hover. Clicking a tile personalizes the rest of the page's copy and examples, and links to the trade page.
4. **THE SIGNATURE: "From Survey to Open for Business"** (pinned scroll, §G). This is the four-chapter process told by building the town.
5. **The Proof Ledger:** 3 deep case studies laid out like a **ledger or field report**. Each has a named client, the trade, the market, a dated "before" and "after" (calls per month, booked jobs, cost per job, revenue), the services used, a client quote and a photo. Lime marks circle the decisive numbers. Every entry links to a full case study.
6. **The Full System:** services shown as one connected network, not a grid of six cards. Website → Local SEO → Google Business Profile → LSA/PPC → Reviews → Speed-to-Lead follow-up → Reporting, drawn as a **utility line diagram** (like underground service lines on a site plan). Hovering a node reveals what we do, what you get and the KPI we track.
7. **"Night Shift" (full-bleed navy):** the team and the dedication message. Real team portraits, each with a role and the trades they specialize in. Lime is used at full strength here. Possible headline (placeholder): *"Your phone rings at 2 AM. We built for that."* Speed-to-lead and after-hours coverage as a proof point, **only if GrowthTown actually offers it.**
8. **Straight Answers:** pricing transparency (starting prices or package structure, at GrowthTown's discretion), contract terms, timeline expectations and FAQ. Short, in mono-labeled rows.
9. **Final CTA, "Mark Your Territory":** the town plan returns, now *built* and covered in lime marks. Next to it sits the trade-first Growth Plan form (§12). The footer carries service areas, trades and contact details.

### 8. Photography direction
- **Documentary, not stock.** Real GrowthTown clients on their real job sites: trucks, crews, owners in their shops, hands on tools, the moment a tech knocks on a homeowner's door. Shot in a commissioned half-day per client in natural light, with a consistent grade (clean whites, slightly cool shadows that echo the navy).
- **The GrowthTown team at work:** strategy boards, call reviews, a real office. This counters the solo-operator and faceless-agency impression.
- **Treatment:** photos sit on the white grid like **pinned field photos**, with mono captions (`FIELD 03 · J. RAMIREZ, OWNER · RAMIREZ ROOFING · 2026`). Lime marks occasionally annotate a photo by circling the truck or flagging the booked job.
- **Rules:** **no AI-generated people, no stock handshakes, no hard-hat clip art.** If shoots aren't possible at launch, use a temporary editorial line-illustration set in the plan style rather than stock. Stock would undermine the whole concept.

### 9. Interaction design
- **Spray-mark hovers:** links, CTAs and trade tiles get a hand-sprayed lime underline or circle drawn in about 300 ms. This is the micro-signature that ties the whole site together.
- **Survey cursor (desktop only):** a fine crosshair cursor with live mono coordinates near interactive map areas. It turns off over text so reading stays comfortable.
- **Trade personalization:** choosing a trade swaps the examples, photos and case studies on the page. It is stored for the session and carried into the form.
- **Map hotspots:** on the town plan, parcels can be hovered or tapped to reveal mini case notes (trade, result, link).
- **Proof Ledger interaction:** a "before / after" toggle per case that **redraws the numbers.** The values count up and the lime marks move to the new figure.
- **Magnetic primary CTA:** a subtle pull of at most 6 px, desktop only.
- **All interactions keyboard-reachable,** with visible lime-on-navy focus rings.

### 10. Animation possibilities
- **Hero:** a line-by-line headline reveal (SplitText, masked), then the lime circle draws and the map labels "drop" like stakes with a small bounce, staggered over 2–3 seconds and then still.
- **Signature sequence (pinned):** the map line-work draws, parcels fill, buildings extrude in flat 2.5D SVG (no WebGL), and roads gain "traffic" dots that represent calls. Lime marks accumulate (§G).
- **Section transitions:** a lime "paint-dash" line runs down the page's left margin as a scroll-progress spine, marking each section as you pass it.
- **Numbers:** mono figures that tick up like a meter when they enter the viewport, once only.
- **Night Shift section:** the white-to-navy transition is a **"lights out" sweep,** after which the lime marks glow slightly brighter.
- **Footer:** a slow, ambient drift of the town plan.
- **Intensity:** fewer, better animations. Every motion either explains (the process, the results) or rewards (marks). There is no decorative motion.

### 11. Mobile experience
- **Designed mobile-first,** because contractors decide on phones.
- **Hero:** stacked. The headline comes first, then the CTA, with the map **behind** the text as a soft line-work texture. No pin.
- **Signature sequence:** becomes a **vertical "street walk."** The town is drawn as a single street going down the screen, and each chapter is a block along it. Native scroll, no pinning, no Lenis.
- **Sticky bottom action bar:** **[Call]** and **[Get My Plan]**, always in the thumb zone. It hides while the form is open.
- **Trade picker:** a horizontally scrollable chip row (CSS scroll-snap).
- **Proof Ledger:** cards with swipeable before/after states.
- **Performance budget:** under 1 MB total on the homepage first view, all images in AVIF/WebP, and SVGs inline.

### 12. Conversion strategy
1. **One primary action everywhere: "Get My Growth Plan."** It replaces the category's vague "free audit" with a **defined deliverable.** We show a *sample plan* on the site and state the turnaround. Both are business decisions for GrowthTown; I've suggested a short recorded walkthrough plus a one-page plan.
2. **Trade-first progressive form,** one question per screen with progress shown as survey stakes:
   1. "What's your trade?" (tiles; nothing to type)
   2. "Where do you work?" (city or ZIP)
   3. "What do you want more of?" (emergency calls / big-ticket jobs / maintenance plans / commercial work)
   4. Contact details last.

   The first three answers carry no commitment and build momentum.
3. **Phone is a secondary action, always visible** (header and the mobile bar). Click-to-call on mobile.
4. **The proof sits directly beside the ask.** Every CTA block shows one relevant named result.
5. **Pricing transparency** as a trust lever. Even "packages start at $X" plus what's included beats both competitors' framing.
6. **Remove risk:** state the contract terms plainly. If GrowthTown is willing, consider a *performance commitment* framed honestly, never a ranking guarantee.
7. **Trade landing pages** use the same system with trade-specific copy and cases. They are both an SEO asset and a conversion asset.
8. **Measurement from day one:** call tracking, form step analytics and CTA heatmaps, so we can practice what GrowthTown sells.

---

## E. Recommended Creative Direction

**I recommend "Marked for Growth."**

**Why this is the right direction for GrowthTown:**
1. **It is owned, not borrowed.** The concept grows from the **brand's own colors** (navy ink plus hi-vis lime) and the **audience's own visual world** (site plans, marking paint). A competitor can't copy it without looking like a copy, and it won't read as AI-generated, because generic generators don't arrive at this subject-specific system.
2. **It makes the brand name literal.** *GrowthTown* becomes a town you watch grow.
3. **It signals professionalism the way contractors measure it.** Plans, precision, measurement. They respect the person who shows up with drawings.
4. **It shows dedication** through the human, hand-sprayed marks laid over rigorous plans.
5. **It is conversion-honest.** The spectacle lives in 2D SVG and GSAP, which load fast on a phone at a job site. The CTA is usable before any animation runs.
6. **It escapes the category's look.** Both competitors look like Google; GrowthTown will look like a **premium firm with a plan.**
7. **It scales.** Trade pages, case studies, social posts, proposals, reports, yard signs and truck wraps can all use the plan and mark system. Phase 02 builds a website and, in doing so, a brand system.

**Main risk and mitigation:** the plan aesthetic could become cold or technical. The mitigation is warm documentary photography of real people, a confident human voice, and the imperfect hand-sprayed marks, which are deliberately not vector-perfect.

---

## F. Initial Typography & Color Recommendations

### Typography
| Role | Recommendation | Free alternative | Use |
|---|---|---|---|
| **Display** | **ABC Monument Grotesk Wide/Heavy** (Dinamo, licensed) | **Archivo** (Google Fonts, variable, width axis 62–125). Use about 115–125 width at 800–900 weight. | Headlines, set huge and tight (tracking −2% to −4%), mostly uppercase. Evokes truck livery and job-site signage. |
| **Text / UI** | **Söhne** (Klim, licensed) | **Instrument Sans** (Google Fonts, variable) | Body at 17–19 px, line-height 1.5, navy at 80–100% |
| **Utility / Data** | **ABC Diatype Mono** or **Berkeley Mono** (licensed) | **JetBrains Mono** (free) | Survey labels, stats, captions, form steps, uppercase with tracking +6% |

- **Scale (desktop):** Display XL clamp(64px, 9vw, 168px) · H2 clamp(40px, 5vw, 80px) · H3 28px · Body 18px · Mono label 12–13px.
- **Interactive type moment:** in the hero only, the display width axis (if we use Archivo variable) tightens slightly as you scroll away, as if the headline is "settling into the plan".
- **Note on overused faces:** I deliberately avoid Inter as the display face, along with Space Grotesk, Clash Display and Druk. They have become template defaults in the 2024–2026 galleries.

### Color system
| Token | Value | Notes |
|---|---|---|
| `paper` | `#FFFFFF` | Dominant |
| `ink` | `#06044B` | Type, lines, dark sections. 18.6:1 on white. |
| `mark` | `#CCFF33` | Marks and fills on ink only. 15.7:1 on navy, **1.2:1 on white (never text on white)** |
| `ink-80` | `#06044B` at 80% | Body copy |
| `grid` | `#06044B` at 4–6% | Survey grid |
| `rule` | `#06044B` at 12% | Dividers and card edges |
| `mark-deep` *(proposed)* | about `#7A9900`, to be tuned | Only if a lime-family color is ever needed *on white* for small accents (must pass 3:1 for non-text). Use sparingly or not at all. |
| `signal` *(proposed)* | a warm orange (marking-paint orange), to be tuned | **Optional.** Error and urgent states only, such as form validation. Never used for decoration. |

---

## G. Proposed Signature Visual Experience — **"Survey → Stake → Build → Open for Business"**

A single pinned, scroll-driven sequence (about 4 viewport heights on desktop) in which the GrowthTown process is told by **building the town:**

| Chapter | Process step | What the plan does | Copy beat |
|---|---|---|---|
| **01 · SURVEY** | Audit and market research | Blank grid. Navy line-work draws the streets and the river. A lime circle sprays around the client's service area. Competitor pins appear as navy dots. | "First, we walk your market." |
| **02 · STAKE** | Strategy and the Growth Plan | Lime X-stakes drop on priority neighborhoods and job types. Dimension lines connect them, with mono labels (`HIGH-TICKET · 3 ZIPs`). | "Then we mark where the money is." |
| **03 · BUILD** | Website, SEO, Google Business Profile, ads and reviews | Parcels fill in. Building footprints extrude in flat 2.5D. Utility lines (the service network from §D7) connect the buildings. | "We build the system that brings them to you." |
| **04 · OPEN FOR BUSINESS** | Leads, booked jobs and reporting | Small lime "call" dots travel the streets to the client's shop. A mono counter ticks up. The whole town glows with marks. | "And your phone starts ringing." |

- **Tech:** inline SVG with GSAP ScrollTrigger (pin plus scrub), DrawSVG for line-work and marks, and SplitText for the copy beats. No WebGL.
- **Reduced motion and mobile:** four static, fully drawn plan frames, laid out as a vertical "street walk".
- **Reuse:** the same SVG town comes back in the final CTA (fully built) and as the Growth Plan deliverable's visual. The deliverable literally shows the client's own town plan.
- **Honesty rule:** any counters or numbers shown must be real aggregate data or clearly labeled illustrations.

---

## H. Recommended Animation Technologies (final stack)

| Layer | Choice |
|---|---|
| Animation engine | **GSAP** (core) |
| Scroll choreography | **GSAP ScrollTrigger** |
| Text reveals | **GSAP SplitText** |
| Line drawing and marks | **GSAP DrawSVG** (plus MorphSVG if needed for stake and circle morphs) |
| Smooth scroll | **Lenis** (desktop pointer devices only; off under reduced motion) |
| Graphics | **Inline SVG** (the town plan, marks, trade symbols) |
| Rails and carousels | **Native CSS scroll-snap** (no Swiper) |
| Optional v2 | Rive (interactive Growth Plan builder), Canvas 2D (spray mist) |
| Excluded | Three.js/WebGL, Lottie, Anime.js, Swiper, SplitType: each is either redundant or too heavy for this audience |

**Platform note:** a *growthtown-marketing-elementor* connection is configured in this workspace (it is currently failing to connect with a TLS certificate error). If Phase 02 ships on **WordPress + Elementor**, this whole stack works there: GSAP, Lenis and inline SVG load through custom code or a child theme. The signature sequence would be a custom HTML widget. Please confirm the target platform before Phase 02.

---

## I. Opportunities to Differentiate GrowthTown

1. **Visual category escape.** A premium site-plan and marking-paint identity versus two Google-interface lookalikes.
2. **Trades-only specialist *team*.** This avoids SEO Locale's generalist dilution and LCM's single point of failure. Name the strategists and the trades they own.
3. **Proof Ledger.** Named clients, dated before/after results, a stated method, and outcomes in jobs and revenue, not rankings. Both competitors lean on anonymized or self-measured proof.
4. **A defined Growth Plan offer** with a public sample and a stated turnaround. This replaces the category's vague "free audit".
5. **Full-funnel system, shown visually:** website, SEO, Google Business Profile, LSA/PPC, reviews and speed-to-lead. LCM lacks paid search and web builds; SEO Locale lists 29 disconnected services.
6. **Trade-first progressive conversion.** This is less friction than SEO Locale's contact-first form and more capture than LCM's phone-only approach.
7. **Speed-to-lead and after-hours positioning** ("Night Shift"), if GrowthTown offers it. Both competitors talk about emergency intent; neither shows a solution.
8. **Transparent pricing structure,** if GrowthTown chooses to publish it. This beats SEO Locale's custom quotes and is more structured than LCM's single plan.
9. **Consistency and polish as trust.** No placeholder text and no conflicting figures (both visible weaknesses at SEO Locale). Every number is sourced.
10. **Performance as respect.** The fastest site in the category, built for a phone at a job site. Most award-level competitors fail here.

---

## What I need from you before Phase 02

1. **Approval of "Marked for Growth"** (or the changes you'd like).
2. **Target platform:** custom code, or WordPress/Elementor (see §H).
3. **Real proof assets:** client names you can share, results, reviews and team photos. The concept depends on authentic proof.
4. **Business decisions:** what the Growth Plan deliverable and turnaround are, whether to show pricing, and whether there is after-hours or speed-to-lead capability.
5. **Font licensing:** licensed faces (Monument / Söhne / Diatype) or the free set (Archivo / Instrument Sans / JetBrains Mono).

*Phase 01 ends here. I'll wait for your explicit approval before starting Phase 02.*
