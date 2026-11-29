# SOLACE — QA Report

Date: 22 November 2026 · Build target: static React/Vite site · Verified against the **production preview server** at `http://127.0.0.1:4174` unless stated otherwise.

## Scope and method

The app was run with `npm run dev` (port 4173) and, after building, with `npm run preview -- --port 4174`. Automated browser checks were executed with `scripts/qa-capture.mjs` using `playwright-core` and the locally installed Chrome; raw evidence is in `artifacts/qa-diagnostics.json`. An independent Lighthouse audit was run through the OpenCode browser tool; reports are archived in `artifacts/qa/`.

**Important limitation:** the model performing this work has no image input. It attempted to read `design-references/*.jpg` and the rendered screenshots and received `this model does not support image input`. Therefore **no visual inspection of reference images or screenshots was performed**, and no claim of visual approval is made. The substitute evidence is DOM geometry, computed styles, interaction state, console/network capture, font/image load status, Lighthouse, and basic pixel statistics to confirm captures are non-blank. A human should review the screenshots in `artifacts/screenshots/` before client presentation.

## Screenshots captured

| Viewport | File |
| --- | --- |
| 1440 × 1000 desktop | `artifacts/screenshots/desktop-1440x1000.png` |
| 834 × 1112 tablet | `artifacts/screenshots/tablet-834x1112.png` |
| 390 × 844 mobile | `artifacts/screenshots/mobile-390x844.png` |
| 360 × 800 narrow mobile | `artifacts/screenshots/narrow-360x800.png` |
| Full-page desktop (1440 × 7958 CSS px) | `artifacts/screenshots/desktop-full-page.png` |

Pixel statistics (Pillow, RGB means/std-dev) confirm substantive rendered content rather than blank captures: desktop `(80, 62, 64)` / `(80, 73, 65)`, tablet `(68, 51, 56)` / `(73, 65, 56)`, mobile `(75, 54, 56)` / `(78, 63, 54)`, narrow `(74, 52, 55)` / `(78, 62, 53)`, full page `(138, 126, 128)` / `(100, 101, 93)`. This is a sanity check, **not** visual inspection.

## Five highest-impact defects diagnosed and fixed

1. **Desktop hero exceeded the 85–100svh target.** Before: 1065 px at a 1000 px viewport (106.5svh), driven by a 608 × 810 px image. After: capped the hero figure at `min(100%, 34rem)` and reduced top padding; hero is now **989 px (98.9svh)** with a 544 × 725 px image. Verified at 1440 × 1000.
2. **Text links had sub-44 px tap targets.** Before: desktop/tablet showed multiple 18–40 px high links (nav, text links, visit links, footer); mobile showed several as well. After: `min-height: 2.75rem` on interactive link classes, `min-width` + horizontal padding on nav links. Final probe: **0 undersized targets at all four viewports**.
3. **Accessible heading text was concatenated.** Before: the h1 accessible text was `A PAUSEWORTHKEEPING.` because line spans had no separating whitespace; four section headings had the same issue across `<br />`. After: explicit spaces produce `A PAUSE WORTH KEEPING.`, `THE GOOD STUFF.`, `SIMPLE, ON PURPOSE.`, `NOTHING RUSHED. NOTHING MISSING.`, `FIND YOUR CORNER.`. Verified from the DOM heading list (14 headings, one h1).
4. **First featured menu image dominated the section.** Before: a 634 × 792 px image made item 1 977 px tall and the menu section 2235 px. After: square crop and tighter row gap; item 1 is ~634 px tall and the menu section is **2048 px**. The other three items retain the intended asymmetric arrangement.
5. **Lighthouse contrast failures.** Before: gallery numerals `#FF5C35` on paper **2.67:1** (needs 4.5:1); oversized ghost lettering **1.12:1** (needs 3:1). After: added `--accent-on-light: #B23718` (5.29:1) and `--outline-dark: #75617A` (3.26:1) as an outlined decorative treatment. Lighthouse accessibility went from **0.96 → 1.00**, with no failures. Added `public/robots.txt`, taking SEO from **0.83 → 1.00**.

A QA-tooling defect was also corrected: the first probe reported 6–8 “broken” images because lazy-loaded below-the-fold images had not been requested. The capture script now scrolls through the page and waits for all images; final broken-image count is **0 at every viewport**. This was not a site defect.

## Verification results

### Build and static checks

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed, no diagnostics |
| `npm run build` | Passed — `dist/index.html` 1.05 kB, CSS 67.63 kB (13.52 kB gzip), JS 242.25 kB (74.76 kB gzip) |
| `npm audit` during install | 0 vulnerabilities |
| Production preview QA | Passed with `QA_URL=http://127.0.0.1:4174` |

The local Application Control policy blocks Rollup's native Windows binary. `package.json` overrides `rollup` with the official same-version `@rollup/wasm-node@4.68.8`; the production build completes normally and the emitted site is unchanged.

### Responsive geometry (production build)

| Viewport | Horizontal overflow | Hero height | Images failing to load | Undersized tap targets |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 1000 | 0 px | 989 px | 0 | 0 |
| 834 × 1112 | 0 px | 1560 px (stacked layout) | 0 | 0 |
| 390 × 844 | 0 px | 1249 px (stacked layout) | 0 | 0 |
| 360 × 800 | 0 px | 1212 px (stacked layout) | 0 | 0 |

`document.scrollWidth === document.clientWidth` at all four viewports. No element outside `aria-hidden` decoration was found beyond the viewport edges.

### Links, navigation and interactions

- All 23 links resolve; **0 missing internal anchors**.
- Six section anchors clicked individually (`#menu`, `#full-menu`, `#story`, `#gallery`, `#visit`, `#top`): each set the correct hash and placed the target 88 px from the top (0 px for `#top`), matching the fixed-header offset.
- CTAs verified: “Explore the menu” → `#menu`; “Find the café” → `#visit`; “Visit us” → `#visit`.
- Mobile menu: button sets `aria-expanded="true"`, reveals the panel, locks body scroll, and moves focus to the first link; Escape restores `aria-expanded="false"`, hides the panel, unlocks scroll and returns focus to the toggle. A mobile nav link navigated to `#story` at scrollY 5223 after the smooth scroll completed.
- Keyboard: first Tab lands on the visible skip link.
- Reduced motion: with `prefers-reduced-motion: reduce`, `scroll-behavior` computes to `auto` and button transitions to `0.00001s`.
- External links: map search and Instagram open in a new tab with `rel="noopener noreferrer"`, and are explicitly labelled as demo/placeholder.
- Fonts: both self-hosted families report `document.fonts.check(...) === true` at every viewport.
- Console errors/warnings: **0** at every viewport. Failed network requests: **0**.

### Lighthouse (production preview)

| Category | Score |
| --- | ---: |
| Accessibility | 1.00 |
| Best Practices | 1.00 |
| SEO | 1.00 |

Full reports: `artifacts/qa/lighthouse.json` and `artifacts/qa/lighthouse.html`. Lighthouse does not emulate a device or benchmark performance, so no performance score is claimed.

## Placeholder and content integrity

The DOM contains 22 visible mentions of “placeholder”, “fictional” or “demo”. The Visit section shows bracketed address/hours, an unconnected phone and WhatsApp, a map link that opens a generic Ahmedabad café search, and an Instagram home-page placeholder. Menu prices are labelled as illustrative. No testimonials, awards, reviews or real business claims are present.

## Unresolved items / honest limitations

1. **No visual inspection.** Screenshots and reference images could not be viewed by this model. Geometry, automated audits and pixel statistics are substitutes; a human design review is still required.
2. **Photographer attribution not verified.** Fixed Unsplash CDN URLs and the Unsplash License are recorded in `docs/asset-manifest.md`, but Unsplash pages returned HTTP 401 during preparation, so photographer names were not invented. Attribution is not required by the licence, but should be confirmed before commercial publication if desired.
3. **Placeholder links are intentionally non-functional as business destinations.** The Instagram link goes to the platform home page and the directions link to a generic search; both are labelled as placeholders. Replace them with real client details before deployment.
4. **No unit-test suite.** The project intentionally has no test framework beyond type-checking, build, Playwright QA capture and Lighthouse. These were actually run; no other test result is claimed.
5. **Stacked tablet/mobile hero is taller than one viewport** by design: the headline and photograph are recomposed rather than shrunk, so the first screen does not show the full hero on those sizes. This is a deliberate responsive choice, listed here because it could be revisited after human review.

---

## Second-pass visual refinement — 23 November 2026

### Method

A fresh baseline was captured from the development server (`http://127.0.0.1:4173`) before any site files were edited. The final capture was made against the production preview (`http://127.0.0.1:4174`). `scripts/qa-capture.mjs` was extended with `QA_SHOT_DIR`, `QA_DIAGNOSTICS` and a per-element `boxes` probe so before/after geometry could be compared directly. The QA tooling change does not affect the emitted site.

**The model still has no image input.** The rendered screenshots and reference JPEGs were not visually inspected. All visual decisions below are based on measured DOM geometry, computed styles, responsive breakpoints, automated audits and non-blank pixel statistics. Human review remains required before client presentation.

### Captures

| State | Screenshots | Diagnostics |
| --- | --- | --- |
| Before refinement | `artifacts/screenshots/pass2-before/` | `artifacts/qa-diagnostics-pass2-before.json` |
| After refinement (dev) | `artifacts/screenshots/pass2-after/` | `artifacts/qa-diagnostics-pass2-after.json` |
| Final (production preview) | `artifacts/screenshots/pass2-final/` | `artifacts/qa-diagnostics-pass2-final.json` |

Each directory contains `desktop-1440x1000.png`, `tablet-834x1112.png`, `mobile-390x844.png`, `narrow-360x800.png` and `desktop-full-page.png`. The final full-page capture is 1440 × 7572 CSS px, down from 7958 px in the before state. Final RGB means/std-dev are desktop `(79.7, 61.7, 63.9)` / `(80.1, 73.2, 64.8)`, tablet `(67.8, 51.0, 55.6)` / `(72.9, 65.5, 55.6)`, mobile `(75.5, 54.1, 56.5)` / `(77.8, 63.2, 53.6)`, narrow `(74.1, 51.6, 55.3)` / `(78.1, 61.8, 52.9)` and full page `(137.2, 125.3, 126.7)` / `(99.1, 100.6, 92.9)`. These confirm substantive renders; they are **not** a visual approval.

### Five highest-impact refinements made

1. **Featured menu — repaired unintended grid auto-placement and aligned prices.** Before, item 4 was auto-placed into a third row at y=2743 while item 3 occupied row 2, leaving a 456 px vertical gap in the left column. Explicit rows now pair items 1–2 and 3–4; item 4 moved to y=2521 and bottom-aligns with item 3. Item bodies became two-column grids with the price on the right of the description row, giving consistent price alignment. Desktop menu section height fell 2048 → 1784 px; mobile fell 2426 → 2336 px. The asymmetrical stagger and all copy/photos remain.
2. **Complete menu — widened scanning columns and strengthened the type ladder.** The intro/columns ratio changed from `0.8fr / 2fr` to `0.72fr / 2.28fr` and the gap from `clamp(2rem, 5vw, 5rem)` to `clamp(2rem, 4.5vw, 4.5rem)`. At 1440 px, intro width went 354 → 299 px and each category column 266 → 287 px. Category headings went 1.35 → 1.5 rem, item names 0.9 → 0.94 rem, details 0.72 → 0.74 rem, prices 0.82 → 0.86 rem, row padding 0.85 → 0.9 rem, and prices now baseline-align with item text.
3. **Story — brought the photograph into balance with the headline block.** The story grid changed from `1.1fr / 0.9fr` to `1.05fr / 0.95fr` with a tighter gap, and the photo crop from 4:3 to square. At 1440 px the figure grew from 552 × 442 to 589 × 618 px while the copy narrowed from 674 to 651 px; the copy and figure centres now coincide at y=3913 px. The existing accent/lilac transition bar was preserved.
4. **Visit — made details and map status unambiguous.** Address and hours values are now 1.05 rem/700 and the label column narrowed from 10 to 9 rem. The SVG's accessible name is now “Decorative abstract map placeholder, not a location map”, its visible text is `DECORATIVE MAP`, and the caption explicitly says it is not a location map. The fictional address, hours, phone note, demo map search and Instagram placeholder remain visibly labelled.
5. **Footer — reduced nav-driven dead height.** The five footer links were changed from a single column to two balanced columns on desktop/tablet. Footer top height fell 319 → 196 px at 1440 and 834 px, and 462 → 443 px at 390 px. All links, ordering and tap-target sizes are unchanged.

### Reviewed but deliberately unchanged

- **Hero:** geometry was already balanced at 1440 × 1000 (989 px = 98.9svh; copy 632 × 727, figure 544 × 755, CTA 52 px high). The mobile CTA is full width and the headline/lede/actions order is unchanged. No refinement could be justified without altering the approved concept, so the hero was preserved.
- **Gallery:** the five measured crops and asymmetric offsets remain distinct with no overlap or overflow at any breakpoint. Because the images could not be visually inspected, no crop was changed on speculation.

### Verification after refinement

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed, no diagnostics |
| `npm run build` | Passed — `index.html` 1.05 kB, CSS 68.67 kB (13.81 kB gzip), JS 242.28 kB (74.77 kB gzip) |
| Production preview QA at 1440 × 1000, 834 × 1112, 390 × 844, 360 × 800 | 0 horizontal overflow, 0 broken images, 0 console errors/warnings, 0 failed network requests, 0 undersized tap targets, 0 missing internal anchors at every viewport |
| Fonts | Both self-hosted families load at every viewport |
| Content integrity | 23 links, 22 placeholder/fictional/demo mentions, 14 headings with exactly one h1 |
| Anchors and CTAs | All six tested anchors land 88 px below the fixed header (`#top` at 0); all three CTAs resolve to the expected hashes |
| Mobile navigation | Opens with `aria-expanded=true`, scroll lock and focus on first link; Escape closes, unlocks and returns focus to the toggle |
| Reduced motion | `scroll-behavior: auto`; button transition `1e-05s` |
| External links | Demo map and Instagram links open in new tabs with `rel="noopener noreferrer"` |
| Lighthouse | Accessibility **1.00**, Best Practices **1.00**, SEO **1.00**, 0 failures |
| Lighthouse reports | `artifacts/qa/lighthouse-pass2.json`, `artifacts/qa/lighthouse-pass2.html` |

### Second-pass unresolved items

1. No visual inspection remains possible for this model; the five refinements are evidence-based but need human sign-off.
2. The stacked tablet/mobile hero still exceeds one viewport by design.
3. Photographer attribution in `docs/asset-manifest.md` remains unverified because Unsplash pages returned HTTP 401 during asset preparation; no names were invented.
4. Placeholder contact links deliberately do not lead to a real business.
5. No unit-test suite was added; typecheck, build, Playwright capture and Lighthouse are the checks actually run.

---

## Final image-rendering and composition audit — 23 November 2026

### Trigger and method

The user reported apparent solid-lavender gallery containers and an empty story photograph in the latest full-page screenshot. No site design files were changed before investigating. A dedicated `scripts/asset-audit.mjs` was added to:

- scroll sequentially through the page;
- wait for `complete && naturalWidth > 0`;
- call `img.decode()` on every rendered image;
- wait two animation frames for paint;
- record source, dimensions, visibility, frame backgrounds and lazy-load state;
- capture a full page using only the old “complete” check and a second full page after decoding, plus individual section screenshots.

Raw evidence: `artifacts/asset-audit.json`. Screenshots: `artifacts/screenshots/final-audit/`. Final QA re-verification: `artifacts/screenshots/final-verify/` and `artifacts/qa-diagnostics-final-verify.json`.

**Image-viewing limitation:** reading a PNG returned `this model does not support image input`. No visual inspection of the screenshots was performed; the conclusion below uses decoded-image state, DOM geometry, computed styles, network evidence and pixel statistics. The screenshots are available for human review.

### Every rendered visual asset

There are 10 `<img>` elements on the page. All decoded successfully, were `display: block`, `visibility: visible`, `opacity: 1`, `object-fit: cover`, and had `background-image: none` on their frames. Browser `naturalWidth` values are density-corrected CSS intrinsic sizes derived from `srcset` `w` descriptors and `sizes`; file pixel dimensions were read separately with Pillow.

| # | Section / file | Selected current source | File px | Browser natural | Rendered | Loading / decode |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | Hero — `hero-latte-900.webp` | `/images/hero-latte-900.webp` | 900×1200 | 662×883 | 544×725 | auto, fetchPriority high, async decode OK |
| 1 | Featured espresso — `menu-espresso-720.webp` | `/images/menu-espresso-720.webp` | 720×900 | 604×756 | 634×634 | lazy, async decode OK |
| 2 | Featured croissant — `menu-croissant-720.webp` | `/images/menu-croissant-720.webp` | 720×900 | 489×612 | 318×398 | lazy, async decode OK |
| 3 | Featured biscuit — `gallery-biscuit-720.webp` | `/images/gallery-biscuit-720.webp` | 720×540 | 489×367 | 120×120 | lazy, async decode OK |
| 4 | Story — `story-barista-900.webp` | `/images/story-barista-900.webp` | 900×675 | 604×453 | 589×589 | lazy, async decode OK |
| 5 | Gallery room — `gallery-interior-720.webp` | `/images/gallery-interior-720.webp` | 720×900 | 547×684 | 418×523 | lazy, async decode OK |
| 6 | Gallery pastry — `gallery-pastry-720.webp` | `/images/gallery-pastry-720.webp` | 720×720 | 547×547 | 418×418 | lazy, async decode OK |
| 7 | Gallery biscuit — `gallery-biscuit-720.webp` | `/images/gallery-biscuit-720.webp` | 720×540 | 547×410 | 418×314 | lazy, async decode OK |
| 8 | Gallery matcha — `gallery-matcha-720.webp` | `/images/gallery-matcha-720.webp` | 720×960 | 547×729 | 306×409 | lazy, async decode OK |
| 9 | Gallery espresso — `menu-espresso-720.webp` | `/images/menu-espresso-720.webp` | 720×900 | 547×684 | 530×662 | lazy, async decode OK |

All 18 WebP files on disk decoded successfully with Pillow. `menu-flat-white-720/1080.webp` is an authorised but intentionally unrendered future asset, as recorded in `docs/asset-manifest.md`. There are no photographic CSS background images. The only `background-image` is the original body-grain SVG data URI at 0.035 opacity. Frame fills are solid semantic colours: `--ink-soft` `rgb(45,26,49)` for hero/story and `--surface` `rgb(237,227,238)` for menu/gallery.

Network evidence: 18 image responses with no failures, 0 failed requests, 0 console errors/warnings. The 8 lazy images were all complete after the sequential scroll.

### Pixel evidence from rendered screenshots

For every one of the 10 frames in the full-page captures, **0.0%** of frame pixels matched the frame background colour within ±3 RGB. Each frame had tens of thousands of unique colours and substantial variation:

- Gallery frame standard deviations ranged from roughly `(49, 49, 48)` to `(85, 62, 43)`, with 57,120–113,481 unique colours.
- Story frame: `(75.7, 72.1, 70.8)` standard deviation and 90,294 unique colours.
- Gallery section screenshot: mean `(178.4, 168.5, 156.9)`, std `(86.9, 86.3, 86.7)`, 344,724 unique colours.
- Story section screenshot: mean `(60.9, 51.3, 62.5)`, std `(68.2, 69.8, 65.0)`, 102,904 unique colours.
- The pre-decode and post-decode full-page desktop captures were pixel-identical in every frame region. The hardened final QA capture also reported 0.0% background colour in all frames.

A programmatic luminance/edge map of the story source showed strong photographic structure across the square crop (mean luminance-like RGB `(84.6, 89.9, 89.0)`, std about 75, edge std 24.3). The story frame is therefore not intentionally empty and not missing an asset.

### Findings by task

1. **Gallery:** no missing photographs, no CSS hiding, no lazy-load failure, no solid lavender placeholders in the captured PNGs. The reported appearance is classified as a screenshot-viewer/downscaling or pre-decode timing artifact, not a site defect. No gallery design or asset change was made.
2. **Story:** the intended barista photograph is present, decoded, visible and cropped to a square via `object-fit: cover` from a 900×675 source (centre crop 675×675). The composition is not intentionally empty. No change was made.
3. **Featured menu at 1440 × 1000:** the spacing is intentional and measurable. Pair 1 bottoms align at y=2188; item 2's text block begins at y=2041, 4px above the item 1 photo bottom at y=2045. Pair 2 bottoms align at y=2643; item 3's text is vertically centred in its 398px photo with 119px above and below, and item 4's 120px thumbnail bottom aligns at y=2642. Prices right-align to their column edges. The 58px inter-row gap (2188→2246) separates the two pairs. No spacing correction was justified.
4. **Capture hardening:** `scripts/qa-capture.mjs` now calls `img.decode()` and waits two animation frames before screenshots. This is a tooling change only; the emitted site is unchanged.

### Screenshots captured after rendering

`artifacts/screenshots/final-audit/` contains:

- `desktop-full-page-natural-complete.png`
- `desktop-full-page.png`
- `desktop-hero.png`
- `desktop-featured-menu.png`
- `desktop-full-menu.png`
- `desktop-story.png`
- `desktop-gallery.png`
- `desktop-visit.png`
- `mobile-hero.png`
- `mobile-gallery.png`

`artifacts/screenshots/final-verify/` contains the standard desktop/tablet/mobile/narrow and full-page captures after the hardened QA script.

### Re-verification

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed |
| `npm run build` | Passed — `index.html` 1.05 kB, CSS 68.67 kB (13.81 kB gzip), JS 242.28 kB (74.77 kB gzip) |
| Production QA at 1440 × 1000, 834 × 1112, 390 × 844, 360 × 800 | 0 horizontal overflow, 0 broken images, 0 console errors, 0 failed requests |
| Lighthouse | Accessibility **1.00**, Best Practices **1.00**, SEO **1.00**, 0 failures |
| Lighthouse reports | `artifacts/qa/lighthouse-final.json`, `artifacts/qa/lighthouse-final.html` |

### Classification

- **Confirmed site defects:** none found in this audit.
- **Loading artifacts:** the reported symptom is consistent with image decoding/screenshot-viewer timing; it is not reproducible in the captured PNGs. QA capture is now hardened against it.
- **Intentionally empty design areas:** none in the gallery or story. The Visit map remains intentionally abstract and explicitly labelled decorative; it is not a photograph.
- **Unresolved:** this model still cannot view images. Human review of `artifacts/screenshots/final-audit/` is required before claiming visual sign-off.

---

## Mobile-first refinement and final verification — 29 November 2026

### Scope and evidence

This final pass treated mobile as the primary layout. The verified baseline at `84667da` was captured at seven viewports, then each section was refined and committed independently: `162ee05` (base spacing), `8ac8b8e` (hero), `2a2268e` (featured menu), `dd20bc5` (full menu), `180cea5` (story), `6e27096` (gallery), `612cd31` (visit) and `d8bdce2` (footer). The approved Plum Nocturne identity, typography, motif, section order, copy, local assets and interactions were preserved.

Raw evidence from the final production build:

| Evidence | Location |
| --- | --- |
| Seven-viewport DOM, geometry, interaction, console and network diagnostics | `artifacts/qa-diagnostics-final.json` |
| Final viewport and full-page screenshots | `artifacts/screenshots/final/` |
| Image decode, visibility and network audit | `artifacts/asset-audit.json` |
| Image-only screenshots | `artifacts/screenshots/final-audit/` |
| Lighthouse accessibility, best-practices and SEO reports | `artifacts/qa/lighthouse-mobile-final.json`, `artifacts/qa/lighthouse-mobile-final.html` |
| Curated repository screenshots | `docs/screenshots/` |

**Visual-inspection limitation:** this authoring model still cannot view image files. Browser previews were opened, but no screenshot was visually inspected and no visual approval is claimed. Screenshots, decoded-image state, DOM geometry, computed styles, console/network evidence and automated audits are the available substitutes. Human review of `docs/screenshots/` remains required before client presentation.

### Build and static checks

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed, no diagnostics |
| `npm run build` | Passed — `index.html` 1.05 kB (0.53 kB gzip), CSS 30.81 kB (7.32 kB gzip), JS 242.28 kB (74.77 kB gzip) |
| Production preview | `npm run preview -- --port 4174`; final checks used `http://127.0.0.1:4174` |
| Rollup override | Required by local Application Control policy; build completes normally with `@rollup/wasm-node@4.68.8` |

### Seven-viewport results

Captured at 29 November 2026 08:20 UTC. Every value below came from the final production build.

| Viewport | Document height | Horizontal overflow | Broken images | Console errors | Failed requests | Sub-44 px targets |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 360 × 800 | 10,305 px | 0 | 0 | 0 | 0 | 0 |
| 390 × 844 | 10,488 px | 0 | 0 | 0 | 0 | 0 |
| 430 × 932 | 10,565 px | 0 | 0 | 0 | 0 | 0 |
| 768 × 1024 | 7,796 px | 0 | 0 | 0 | 0 | 0 |
| 834 × 1112 | 7,906 px | 0 | 0 | 0 | 0 | 0 |
| 1280 × 900 | 7,031 px | 0 | 0 | 0 | 0 | 0 |
| 1440 × 1000 | 7,572 px | 0 | 0 | 0 | 0 | 0 |

`document.scrollWidth === document.clientWidth` and no element outside `aria-hidden` decoration extended past the viewport at any size. Real full-page captures were generated at both 390 × 844 and 1440 × 1000.

### Mobile composition changes verified by geometry

| Area | Baseline | Final | Observation |
| --- | --- | --- | --- |
| Hero copy → photograph | 40 px at 360–430 px | 24 px at 360–430 px | Headline, orange accent, lede, CTAs and 4:5 image remain; 360 px headline scales proportionally |
| Featured menu item gaps | 48 px | 32 px | One-column sequence retained; desktop pair alignment unchanged |
| Featured biscuit thumbnail | 104 px at 430 px | 120 px at 430 px; 192 px below 400 px | Thumbnail size no longer inverts as the viewport grows |
| Full menu | 40 px group gaps, 0.74 rem detail text | 32 px gaps, 0.8 rem detail text | Names, descriptions, prices and placeholder badge unchanged |
| Story copy → photograph | 32 px; square mobile crop | 24 px; 4:3 mobile crop | Full 4:3 source composition shown; desktop square crop unchanged |
| Gallery item gaps | 40 px; five equal-width blocks | 32 px; pastry and matcha at 88% with opposing alignment | Five-image order, ratios and captions retained; desktop offsets unchanged |
| Decorative visit map | Up to 464 px tall at 430 px | 426 px tall at 430 px | Capped at 22 rem on mobile; explicit decorative disclosure retained |
| Footer top block | 443 px at 360/390 px | 323 px at 360/390/430 px | Two 44 px-tappable nav columns at every mobile width |

Mobile document heights fell by 535 px at 360, 542 px at 390 and 462 px at 430. Tablet and desktop document heights are unchanged from the baseline.

### Links, navigation and interactions

- 23 links audited; 0 missing internal anchors.
- Six section anchors clicked (`#menu`, `#full-menu`, `#story`, `#gallery`, `#visit`, `#top`): each set the correct hash and positioned its target 88 px below the fixed header (`#top` at 0 px).
- Three CTAs resolved as intended: “Explore the menu” → `#menu`; “Find the café” → `#visit`; “Visit us” → `#visit`.
- Mobile menu opens with `aria-expanded="true"`, locks body scroll and focuses the first link; a link navigates to `#story`; Escape and the toggle both close it, unlock scroll and restore focus to the toggle.
- Resize handling was exercised by the QA script; the panel closes when the viewport reaches the desktop breakpoint.
- First Tab lands on the visible skip link.
- With `prefers-reduced-motion: reduce`, `scroll-behavior` is `auto` and the button transition is `1e-05s`.
- External demo links open in a new tab with `rel="noopener noreferrer"` and retain their placeholder labels.
- One `h1`, 14 headings in order, both self-hosted font families loaded, and 22 visible fictional/placeholder/demo mentions at every viewport.

### Image decoding and composition

`scripts/asset-audit.mjs` scrolled through the page and called `img.decode()` on every rendered image. At both 1440 × 1000 and 390 × 844, all 10 rendered images decoded successfully, were visible with `object-fit: cover`, and showed no frame background colour. All 18 local WebP files decoded with Pillow. Network evidence records 18 image responses with 0 failures and 0 console messages.

Image-specific positioning is limited to two cases: the hero retains `object-position: 50% 38%`, and the mobile pastry frame uses `center 42%` for its 4:3 crop. Every other rendered image remains centred. No global `object-position` rule was introduced, no photograph was replaced, and `menu-flat-white-720/1080.webp` remains intentionally unrendered as documented in `docs/asset-manifest.md`.

### Lighthouse

Run through the OpenCode browser tool against the final production preview:

| Category | Score |
| --- | ---: |
| Accessibility | 1.00 |
| Best Practices | 1.00 |
| SEO | 1.00 |

`failures: []`. Reports: `artifacts/qa/lighthouse-mobile-final.json` and `artifacts/qa/lighthouse-mobile-final.html`. Lighthouse performance benchmarking was **not** run, so no performance score is claimed.

### Final status and remaining limitations

All automated checks passed after the last application change. Subsequent work in this phase adds only documentation and curated captures; no `src/`, `public/`, `scripts/` or `package.json` file changed after the final verification.

1. Human visual review is still required; this model did not visually inspect the reference images, screenshots or generated PNGs and has not granted visual sign-off.
2. Photographer attribution remains unverified because the Unsplash pages returned HTTP 401 during asset preparation; no names were invented.
3. Contact destinations remain intentional placeholders and must be replaced with real client details before commercial deployment.
4. No unit-test framework was added; the checks actually run are typecheck, production build, Playwright QA capture, image decode/network audit and Lighthouse.
5. Lighthouse performance was not benchmarked, and the stacked mobile/tablet hero intentionally extends beyond one viewport.
