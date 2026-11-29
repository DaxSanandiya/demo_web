# SOLACE — Specialty Coffee Experience

**An original, editorial specialty-coffee website concept built as a mobile-first front-end portfolio project.**

SOLACE is a fictional café concept designed to show how independent coffee shops can present a distinctive brand without a template. It combines compressed display typography, curated local photography and a restrained plum-and-persimmon identity in one fast, static React site.

> **Fictional concept:** the address, hours, phone number, menu prices and contact links are labelled placeholders. SOLACE is not a real café or a commissioned client project.

---

## Website screenshots

All images below are real browser captures from the final production build after every lazy image had loaded and decoded.

### Desktop experience

[![SOLACE desktop full page](docs/screenshots/desktop-full-page.png)](docs/screenshots/desktop-full-page.png)

| Hero | Featured menu | Editorial gallery |
| --- | --- | --- |
| <a href="docs/screenshots/desktop-hero.png"><img src="docs/screenshots/desktop-hero.png" width="420" alt="SOLACE desktop hero with oversized headline and latte photograph"></a> | <a href="docs/screenshots/desktop-featured-menu.png"><img src="docs/screenshots/desktop-featured-menu.png" width="420" alt="SOLACE desktop featured menu"></a> | <a href="docs/screenshots/desktop-gallery.png"><img src="docs/screenshots/desktop-gallery.png" width="420" alt="SOLACE desktop editorial gallery"></a> |

### Mobile experience

[![SOLACE mobile full page](docs/screenshots/mobile-full-page.png)](docs/screenshots/mobile-full-page.png)

| Mobile hero | Mobile gallery |
| --- | --- |
| <a href="docs/screenshots/mobile-hero.png"><img src="docs/screenshots/mobile-hero.png" width="260" alt="SOLACE mobile hero"></a> | <a href="docs/screenshots/mobile-gallery.png"><img src="docs/screenshots/mobile-gallery.png" width="260" alt="SOLACE mobile gallery"></a> |

Full-resolution captures: [`docs/screenshots/`](docs/screenshots/).

---

## Project overview

Many independent cafés have a strong physical identity but a generic web presence. SOLACE demonstrates the opposite approach: a one-page site with a memorable visual language, deliberate photography and clear content hierarchy, while remaining technically lightweight and accessible.

The project began as a verified desktop editorial design and was refined mobile-first. The mobile layout is not a scaled-down desktop page: the hero rhythm, featured-menu sequence, story crop, gallery stagger, visit details and footer were each recomposed for narrow screens. Desktop compositions were preserved where they already worked.

## Main features

- Custom **SOLACE** wordmark and original ring-and-steam brand motif.
- Responsive header with accessible mobile navigation: focus handling, Escape, resize handling and scroll-lock.
- Immersive hero with compressed display typography, orange-highlighted word and a locally optimized latte photograph.
- Featured menu with an asymmetric desktop composition and a tighter, re-sequenced single-column mobile layout.
- Full menu with three categories, clear price alignment and improved small-screen legibility.
- Brand story with an image-specific responsive crop.
- Editorial five-image gallery with a staggered mobile sequence.
- Visit section with explicit fictional placeholders and a clearly labelled decorative map graphic.
- Responsive footer with readable, comfortably tappable links.
- Semantic landmarks, one `h1`, ordered headings, visible focus rings, skip link, meaningful alt text and `prefers-reduced-motion` support.
- Self-hosted fonts and photography; no runtime third-party asset requests.
- Static deployment output with no backend, CMS, database, auth, payments or analytics.

## Design system

The final identity is **Plum Nocturne**.

| Token | Value | Role |
| --- | --- | --- |
| Ink | `#1E1020` | Primary dark ground |
| Paper | `#F6EEE5` | Primary light ground |
| Surface | `#EDE3EE` | Menu/gallery surfaces |
| Accent | `#FF5C35` | Key action and highlight colour |
| Lilac | `#C9B6EA` | Metadata and quiet accents |

- **Display type:** Bowlby One SC, self-hosted in Latin and Latin-ext subsets.
- **Interface type:** Manrope, self-hosted as a variable font; the Latin-ext subset covers the ₹ symbol.
- **Hierarchy:** oversized compressed headings, small spaced uppercase metadata and compact body copy.
- **Motif:** an original cup ring, rim and steam SVG used in the wordmark, eyebrows, seals and favicon.
- **Photography:** licensed Unsplash sources, locally processed into responsive WebP files with intentional, image-specific crops.
- **Responsive philosophy:** start at 360 px, preserve intention rather than symmetry, and enhance progressively to desktop.

Full rationale: [docs/design-system.md](docs/design-system.md).

## Technology stack

| Area | Actual tooling |
| --- | --- |
| UI | React 19 and React DOM |
| Build | Vite 7 |
| Language | TypeScript 5.9 |
| Styling | Tailwind CSS 4 with `@tailwindcss/vite`; component styles in one semantic CSS file |
| QA | `playwright-core` with locally installed Chrome |
| Package manager | npm with `package-lock.json` |
| Deploy output | Static files in `dist/` |

Rollup is overridden with the equivalent `@rollup/wasm-node` package because the local Application Control policy blocks its native Windows binary. This affects the build tool only, not the generated site.

## Project structure

```text
cafe-demo/
├── docs/
│   ├── design-system.md
│   ├── asset-manifest.md
│   ├── qa-report.md
│   ├── mobile-design-audit.md
│   ├── image-layout-audit.md
│   ├── layout-audit.md
│   └── screenshots/          # curated final browser captures
├── public/
│   ├── fonts/                # self-hosted WOFF2 subsets
│   ├── images/               # optimized WebP photography
│   ├── favicon.svg
│   └── robots.txt
├── scripts/
│   ├── prepare-assets.py     # font/image download and optimization
│   ├── qa-capture.mjs        # responsive screenshots + DOM diagnostics
│   └── asset-audit.mjs       # image decode, crop and visibility audit
├── src/
│   ├── components/           # one component per page section
│   ├── data/content.ts       # all fictional copy, menu and gallery data
│   ├── styles/index.css      # tokens, fonts and all component styles
│   ├── App.tsx
│   └── main.tsx
├── AGENTS.md
├── package.json
└── package-lock.json
```

Generated output (`dist/`), dependencies, local QA artifacts and supplied reference images are intentionally excluded from the repository.

## Installation and local development

Requires Node.js and npm.

```bash
npm ci          # recommended; npm install also works
npm run dev     # Vite dev server on 0.0.0.0
```

Other available scripts:

```bash
npm run typecheck
npm run build
npm run preview
```

For production QA:

```bash
npm run preview -- --port 4174
QA_URL=http://127.0.0.1:4174 node scripts/qa-capture.mjs
QA_URL=http://127.0.0.1:4174 node scripts/asset-audit.mjs
```

The QA scripts require Chrome at the default Windows path, or `CHROME_PATH` pointing to a Chrome executable.

## Responsive and QA information

The final build was checked at **360 × 800, 390 × 844, 430 × 932, 768 × 1024, 834 × 1112, 1280 × 900 and 1440 × 1000**.

Confirmed results:

- Typecheck and production build passed.
- 0 horizontal overflow, broken images, console errors, failed network requests or sub-44 px interactive targets at all tested viewports.
- Every rendered image decoded; all 18 local WebP files decoded successfully.
- Navigation anchors, CTAs, mobile menu, Escape/focus/scroll-lock, skip link and reduced-motion behaviour verified.
- One `h1`, ordered headings, both self-hosted font families loaded, and placeholder disclosure present at every viewport.
- Lighthouse: **Accessibility 1.00**, **Best Practices 1.00**, **SEO 1.00**, zero listed failures. A performance benchmark was not run.
- Automated checks do not replace human visual review; final screenshots are provided for that purpose.

Full evidence and limitations: [docs/qa-report.md](docs/qa-report.md).

## Assets and licensing

Photography comes from fixed, licensed Unsplash CDN sources and is stored locally as optimized WebP. Fonts are self-hosted under the SIL Open Font License 1.1. Photographer names were not verified and are not invented. Supplied reference JPEGs were not used as site imagery.

See [docs/asset-manifest.md](docs/asset-manifest.md) for every source, licence and output file.

## Project status and disclaimer

SOLACE is a fictional design and development concept created to demonstrate editorial web design for independent cafés. It is not a live commercial business and has no deployed demo URL. Address, hours, phone, WhatsApp, map link, Instagram and every price remain explicitly labelled placeholders.

Design audits: [mobile design](docs/mobile-design-audit.md) · [image composition](docs/image-layout-audit.md) · [layout rhythm](docs/layout-audit.md).
