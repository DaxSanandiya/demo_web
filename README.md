<div align="center">

# SOLACE

### A fictional specialty-café concept, designed like an editorial space rather than a template.

**React 19** · **Vite 7** · **TypeScript 5.9** · **Tailwind CSS 4** · **Playwright QA**

</div>

> **Fictional concept.** SOLACE is a design study, not a real café or a commissioned client project. Address, hours, phone, WhatsApp, map link, Instagram and every price are visibly labelled placeholders.

<a href="docs/screenshots/showcase/hero-desktop.webp"><img src="docs/screenshots/showcase/hero-desktop.webp" width="1440" alt="SOLACE desktop first screen with navigation, compressed headline, persimmon accent word and latte photograph"></a>

| | |
| --- | --- |
| **Type** | Fictional single-page concept study |
| **Audience** | Independent café owners evaluating editorial web design |
| **Identity** | Plum Nocturne — deep aubergine, persimmon and lilac |
| **Delivery** | Static files in `dist/`; no backend, CMS or runtime CDN |
| **Live demo** | None — local preview only |

Every image in this case study is a real browser capture of a single section or first screen from the production build. No full-page screenshot strip is embedded.

---

## The brief, answered visually

| Common café-site problem | SOLACE response |
| --- | --- |
| Green-and-cream templates make independent cafés look interchangeable. | An original **Plum Nocturne** palette, oversized compressed display type and a custom ring-and-steam mark. |
| A one-page site still needs hierarchy and variety. | A deliberate sequence — hero, featured menu, full menu, story, gallery, visit — composed as editorial spreads, not uniform cards. |
| Responsive layouts often just shrink a desktop page. | Mobile is recomposed: tighter hero rhythm, a single-column menu sequence, image-specific crops and a staggered gallery. |

## Visual system

| Element | Decision |
| --- | --- |
| **Palette** | Ink `#1E1020` · Paper `#F6EEE5` · Surface `#EDE3EE` · Accent `#FF5C35` · Lilac `#C9B6EA` |
| **Typography** | Bowlby One SC for display; Manrope for interface. Both self-hosted with Latin and Latin-ext subsets; the ext subset covers ₹. |
| **Motif** | Original cup ring, rim and steam SVG in the wordmark, eyebrows, seals and favicon. |
| **Composition** | 12-column grid with unequal spans, deliberate offsets and generous quiet space; mobile keeps intention rather than symmetry. |
| **Photography** | Locally optimized WebP from licensed Unsplash sources, with image-specific crops. No supplied reference photo is used as site imagery. |

Full rationale: [design system](docs/design-system.md) · [image composition audit](docs/image-layout-audit.md).

---

## Section by section

### 01 / Hero — atmosphere first

Shown in the opening capture. The desktop first screen pairs a fixed navigation bar, an oversized three-line headline with a persimmon final word, two clear next steps and a single high-priority latte photograph. The mobile first screen uses the same content in a stacked composition.

### 02 / Featured menu — asymmetry over cards

<img src="docs/screenshots/showcase/featured-menu.webp" width="1200" alt="SOLACE featured menu section with four deliberately staggered menu items and photography">

A 12-column composition pairs a photographed espresso with a text-only card, then a croissant with a small biscuit thumbnail. Item numbers, tags, names, descriptions and prices follow one strict hierarchy; the desktop pair alignment is intentional rather than a grid accident. On mobile the four items become a tighter single-column sequence.

### 03 / Full menu — built for scanning

<img src="docs/screenshots/showcase/full-menu.webp" width="1200" alt="SOLACE complete menu section with three categories and aligned prices">

Three short categories, right-aligned prices and a small-screen type bump keep the complete list easy to scan. A visible badge states that all prices are fictional demo data. No item, price or description was invented for this case study.

### 04 / Story — one considered pause

<img src="docs/screenshots/showcase/story.webp" width="1200" alt="SOLACE story section with a large headline, quote and square barista photograph">

The story section uses a square photographic crop on desktop and the source's natural 4:3 ratio on mobile. Oversized heading, lilac quote, restrained body copy and the outline “SLOW” lettering carry the narrative without adding unverifiable claims.

### 05 / Gallery — five different frames

<img src="docs/screenshots/showcase/gallery.webp" width="1200" alt="SOLACE editorial gallery with five differently proportioned photographs">

Five frames with varied aspect ratios create a curated sequence rather than a wall of identical squares. The desktop grid offsets the pastry and overlaps the espresso frame; the mobile sequence keeps the same order with a controlled 88% stagger on two images.

### 06 / Visit — honest placeholders

<img src="docs/screenshots/showcase/visit.webp" width="1200" alt="SOLACE visit section with fictional details, labelled placeholder links and an abstract decorative map">

Bracketed address and hours, demo contact links, a generic map search and an Instagram placeholder are labelled in place. The abstract map graphic is explicitly described as decorative, so the section never implies a real destination.

### Mobile, recomposed

| Hero | Menu | Gallery |
| --- | --- | --- |
| <a href="docs/screenshots/showcase/hero-mobile.webp"><img src="docs/screenshots/showcase/hero-mobile.webp" width="230" alt="SOLACE mobile hero first screen"></a> | <a href="docs/screenshots/showcase/menu-mobile.webp"><img src="docs/screenshots/showcase/menu-mobile.webp" width="230" alt="SOLACE mobile featured menu section"></a> | <a href="docs/screenshots/showcase/gallery-mobile.webp"><img src="docs/screenshots/showcase/gallery-mobile.webp" width="230" alt="SOLACE mobile gallery section"></a> |

Measured mobile refinements include a 24px hero copy-to-image gap, a 32px featured-menu rhythm, a 4:3 story crop, an 88% gallery stagger and two-column footer links at every tested mobile width. Desktop compositions were preserved where they already worked. Details: [mobile design audit](docs/mobile-design-audit.md) · [layout rhythm audit](docs/layout-audit.md).

---

## Craft details

- Original wordmark, favicon and ring-and-steam motif; nothing traced from the supplied references.
- Semantic landmarks, one `h1`, ordered headings, visible focus rings, meaningful alt text and a skip link.
- Keyboard-operable mobile navigation with focus, Escape, resize and scroll-lock handling.
- `prefers-reduced-motion` support: smooth scrolling and transitions are reduced.
- Self-hosted fonts and photography; the runtime makes no third-party asset requests.
- Static output only — no backend, CMS, database, auth, payments or analytics.

## Stack

| Role | Tooling actually used |
| --- | --- |
| Interface | React 19, React DOM |
| Build | Vite 7 |
| Language | TypeScript 5.9 |
| Styling | Tailwind CSS 4 with `@tailwindcss/vite`; component styles in one semantic CSS file |
| Package manager | npm with `package-lock.json` |
| QA capture | `playwright-core` with locally installed Chrome |
| Output | Static files in `dist/` |

Rollup is overridden with the official `@rollup/wasm-node@4.68.8` package because local Application Control blocks the native Windows binary. The emitted site is unaffected.

## Run locally

Requires Node.js, npm and, for QA captures, a local Chrome installation.

```bash
npm ci
npm run dev
```

```bash
npm run typecheck
npm run build
npm run preview -- --port 4174
```

Regenerate the README section captures against the preview server:

```bash
QA_URL=http://127.0.0.1:4174 npm run capture:showcase
```

Set `CHROME_PATH` if Chrome is not at the default Windows location.

## Quality evidence

Final checks were run against the production preview at seven viewports: 360 × 800, 390 × 844, 430 × 932, 768 × 1024, 834 × 1112, 1280 × 900 and 1440 × 1000.

- Typecheck and production build passed.
- 0 horizontal overflow, broken images, console errors, failed requests or sub-44px interactive targets.
- All rendered images decoded; all 18 site WebP files decoded successfully.
- Anchors, CTAs, mobile menu, Escape/focus/scroll-lock, skip link and reduced motion verified.
- Lighthouse: **Accessibility 1.00**, **Best Practices 1.00**, **SEO 1.00**, zero listed failures. A performance benchmark was **not** run.
- Showcase captures were verified for section heading, viewport, dimensions, decode state and non-blankness. Automated checks do not replace human visual review.

Full evidence: [QA report](docs/qa-report.md) · [showcase capture notes](docs/screenshots/showcase/README.md).

## Assets and licensing

Site photography comes from fixed, licensed [Unsplash](https://unsplash.com/license) CDN sources and is stored locally as optimized WebP. Fonts are self-hosted under the SIL Open Font License 1.1. Photographer names were not verified and are not invented. The original SVG graphics are project-authored. Source and output records: [asset manifest](docs/asset-manifest.md).

## Status

SOLACE is a fictional design and development concept with no deployed demo URL. It is not a live business. Contact details and prices remain explicitly labelled placeholders and must be replaced before any commercial deployment.

Design audits: [mobile](docs/mobile-design-audit.md) · [image composition](docs/image-layout-audit.md) · [layout rhythm](docs/layout-audit.md) · [QA report](docs/qa-report.md).
