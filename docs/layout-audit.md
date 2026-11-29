# SOLACE — Whitespace and Layout Rhythm Audit

Date: 29 November 2026 · Baseline: `84667da`

## Method

The production build was measured at seven viewports with `scripts/qa-capture.mjs`. Section and component boxes, overflow, tap targets and broken images were recorded in `artifacts/baseline-mobile-diagnostics.json`. Screenshots are in `artifacts/screenshots/baseline-mobile/`.

This model cannot view images, so “empty space” was evaluated from measured element boxes and CSS origins rather than visual inspection. Only gaps with a clear CSS cause and a weak compositional result are listed.

## Confirmed issues

| Area | Measured baseline gap | Root cause | Correction |
| --- | --- | --- | --- |
| Hero copy → photograph | 40 px at 360/390/430 px | The tablet rule `.hero__inner { gap: 2.5rem }` remains active below 768 px | Set a mobile-specific `gap: 1.5rem` (24 px) while keeping the tablet/desktop gap intact |
| Featured menu items | 48 px between all four items at 360/390/430 px | `.menu-grid { gap: 3rem }` in the mobile block | Reduce to `2rem` (32 px); keep desktop asymmetric grid untouched |
| Featured biscuit item | 104 px thumbnail at 430 px, 192 px at 360/390 px | Two competing width caps: `6.5rem` above 400 px and `min(100%, 12rem)` below 400 px | Use a 192 px stacked block below 400 px and a consistent 120 px thumbnail from 400 px upward |
| Story copy → photograph | 32 px at 390 px | `.story__inner` inherits the 2.5 rem grid gap used for tablet stacking | Reduce to `1.5rem` on mobile and use a 4:3 frame so the image is shorter and better aligned with the text |
| Gallery items | 40 px between every frame at 360–430 px | `.gallery__grid { gap: 2.5rem }` | Reduce to `2rem` and add controlled width/alignment to two items so the sequence reads as editorial rather than repetitive |
| Full menu groups | 40 px between category groups | `.full-menu__columns { gap: 2.5rem }` on mobile | Reduce to `2rem`; item detail text also increases slightly for legibility |
| Visit map panel | 394–424 px tall on mobile | Full-width map wrapper with 1.5 rem padding | Constrain to `min(100%, 22rem)` with 1 rem padding; retain the exact disclosure text and abstract graphic |
| Footer navigation | 443 px top block at 360/390 px versus 339 px at 430 px | The `max-width: 400px` rule forces one nav column | Keep two columns at all mobile widths; each link remains at least 44 px tall |

## Intentional whitespace retained

- Section padding at `clamp(5rem, 9vw, 9rem)` gives the dark/light transitions room to breathe.
- Hero outline typography, the story outline word and the featured menu's staggered pair alignment are identity elements, not empty cells.
- The desktop 58 px gap between featured menu pairs separates two deliberate compositions; it remains unchanged.
- The gallery pastry offset and espresso overlap are intentional desktop rhythm and remain unchanged.
- The decorative Visit graphic is intentionally abstract and explicitly labelled; it is not a missing map.
- The unused flat-white asset is not used merely to fill a gap.

## Root-cause principle

The mobile problems were caused by tablet rules leaking into narrow widths and by components inheriting a single-column grid without a recomposed rhythm. Corrections are scoped to mobile media queries. No arbitrary negative margins, fixed heights or new decorative effects are introduced. Desktop geometry must remain byte-for-byte equivalent in layout terms apart from image-specific changes that have no effect when the source ratio already matches the frame.

## Post-change checks

After each committed section, verify:

1. `npm run typecheck` and `npm run build`.
2. QA capture at all seven viewports: 0 horizontal overflow, 0 broken images, 0 small targets, 0 console errors.
3. Component boxes compared against the baseline values above.
4. Desktop featured-menu pair alignment and gallery offsets unchanged.
5. `git diff --cached --check` before each commit.
