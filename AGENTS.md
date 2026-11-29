# SOLACE — Project Rules

A fictional specialty-café website demo in `D:\cafe-demo`, built to demonstrate premium editorial web design to independent café owners in Ahmedabad. React 19 + Vite 7 + TypeScript 5.9 + Tailwind 4. One page, static, no backend.

## Commands

```bash
npm install          # install dependencies (approve esbuild's install script if prompted)
npm run dev          # local dev server on 0.0.0.0
npm run typecheck    # tsc -b, no emit
npm run build        # tsc -b && vite build -> dist/
npm run preview      # preview the production build
python scripts/prepare-assets.py   # re-download and re-optimize fonts/images (requires Pillow)
node scripts/qa-capture.mjs        # Playwright screenshots + DOM diagnostics (Chrome must be installed)
```

For production QA, run `npm run preview -- --port 4174`, then `QA_URL=http://127.0.0.1:4174 node scripts/qa-capture.mjs`. Screenshots go to `artifacts/screenshots/`, raw evidence to `artifacts/qa-diagnostics.json`.

**Environment note:** the local Application Control policy blocks Rollup's native Windows `.node` binary. `package.json` therefore overrides `rollup` with the official equivalent `@rollup/wasm-node@4.68.8`. Do not remove this override without confirming the build still works; the generated site is unaffected.

## Architecture

- `src/data/content.ts` — all page copy, menu data, gallery metadata and placeholder visit details. Keep fictional demo data here, not scattered through components.
- `src/components/` — one component per page section plus `BrandMark` and `Wordmark`. Components are presentational and consume centralized data.
- `src/App.tsx` — page composition, skip link and `#top` anchor.
- `src/styles/index.css` — Tailwind import, self-hosted `@font-face` rules, all semantic tokens and component styles. This is the single source of colour, type and spacing truth.
- `public/` — locally optimized WebP photography, self-hosted WOFF2 fonts, favicon. Runtime must not depend on third-party CDNs.
- `docs/design-system.md`, `docs/asset-manifest.md`, `docs/qa-report.md` — design rationale, licensing and verified QA evidence.

## Persistent rules

1. **SOLACE is fictional.** Address, hours, phone, WhatsApp, map link, Instagram and every price must remain visibly marked as placeholders. Never present them as a real business or fabricate testimonials, awards or reviews.
2. **Keep the identity original.** Do not trace or copy the supplied reference logos, layouts or colours. Do not sample dominant pixels from reference images.
3. **Use semantic tokens only.** No ad-hoc hex values in components; derive tints from the existing `--*-rgb` variables. Final palette is “Plum Nocturne”, documented in `docs/design-system.md`.
4. **Two font families only:** Bowlby One SC (display) and Manrope (interface), self-hosted. The rupee sign requires the Latin-ext subset.
5. **Every control must work.** Navigation links, CTAs, external links and the mobile menu need real destinations or honest placeholder labelling. No fake states.
6. **Accessibility is non-negotiable.** Semantic landmarks, one h1, ordered headings, visible focus rings, AA or better contrast, keyboard-operable mobile nav with Escape/resize handling, meaningful alt text, `prefers-reduced-motion` support.
7. **Assets stay local and documented.** Any new image or font must be added via `scripts/prepare-assets.py` and recorded in `docs/asset-manifest.md` with source and licence. Do not use the supplied reference photos as site imagery.
8. **Visual QA is required after UI changes.** Run the dev server and inspect the rendered page at 1440×1000, 834×1112, 390×844 and 360×800, plus a full-page desktop capture. Store captures in `artifacts/screenshots/` and record findings in `docs/qa-report.md`. Do not infer visual quality from source alone.
9. **Be honest about tooling limits.** The model used for the initial build cannot view images, so it cannot visually inspect reference JPEGs or screenshots. State this limitation in the QA report and final handoff; never claim an image was inspected if it was not. Use DOM geometry, console/network evidence and automated checks as the available substitutes.
10. **No unnecessary infrastructure.** No backend, CMS, database, auth, payments or animation library. Keep the site cheap to deploy as static files.
