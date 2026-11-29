# SOLACE — Image Composition and Crop Audit

Date: 29 November 2026 · Baseline: `84667da`

## Method

Every local WebP was decoded with Pillow and every rendered image was measured in the browser at 360, 390, 430, 768, 834, 1280 and 1440 px. Sources: `docs/asset-manifest.md`. Browser evidence: `artifacts/baseline-mobile-diagnostics.json` and `artifacts/asset-audit.json`. Baseline screenshots: `artifacts/screenshots/baseline-mobile/`.

For each photograph the audit compared source aspect ratio, frame aspect ratio, `object-fit`, `object-position`, desktop/mobile rendered size and a luminance/edge crop map of the actual crop used. No photograph was downloaded or replaced. No global `object-position` rule is proposed.

**Inspection limitation:** this model cannot view image files. Crop maps and pixel statistics are used as substitutes. Human visual review of the generated screenshots is still required.

## Rendered inventory

| Section | File used | Source px | Source ratio | Desktop frame @1440 | Mobile frame @390 | Fit / position | Finding |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| Hero | `hero-latte-900.webp` | 900 × 1200 | 0.75 | 544 × 725 (3:4) | 350 × 438 (4:5) | cover / 50% 38% | No crop on desktop; controlled 75 px vertical crop on mobile. Latte subject remains centred. |
| Featured 01 | `menu-espresso-720.webp` | 720 × 900 | 0.80 | 634 × 634 (1:1) | 350 × 350 (1:1) | cover / centre | Centre crop keeps cup and beans together. No change. |
| Featured 03 | `menu-croissant-720.webp` | 720 × 900 | 0.80 | 318 × 398 (4:5) | 350 × 438 (4:5) | cover / centre | Source ratio matches frame. No change. |
| Featured 04 | `gallery-biscuit-720.webp` | 720 × 540 | 1.33 | 120 × 120 (1:1) | 192 × 192 at 360/390; **104 × 104 at 430** | cover / centre | Thumbnail shrinks as viewport grows; source is horizontally cropped. Confirmed mobile issue. |
| Story | `story-barista-900.webp` | 900 × 675 | 1.33 | 589 × 589 (1:1) | 350 × 350 (1:1) | cover / centre | Square mobile frame removes 150 source px horizontally from a 4:3 photograph. Confirmed mobile issue. |
| Gallery 01 | `gallery-interior-720.webp` | 720 × 900 | 0.80 | 418 × 523 (4:5) | 350 × 438 (4:5) | cover / centre | Source ratio matches both frames. No change. |
| Gallery 02 | `gallery-pastry-720.webp` | 720 × 720 | 1.00 | 418 × 418 (1:1) | 350 × 263 (4:3) | cover / centre | Mobile frame crops 180 px vertically and centre biases toward the lower half. Confirmed mobile issue. |
| Gallery 03 | `gallery-biscuit-720.webp` | 720 × 540 | 1.33 | 418 × 314 (4:3) | 350 × 263 (4:3) | cover / centre | Source ratio matches both frames. No change. |
| Gallery 04 | `gallery-matcha-720.webp` | 720 × 960 | 0.75 | 306 × 409 (3:4) | 350 × 438 (4:5) | cover / centre | Minor controlled crop; drink remains dominant. No change. |
| Gallery 05 | `menu-espresso-720.webp` | 720 × 900 | 0.80 | 530 × 662 (4:5) | 350 × 438 (4:5) | cover / centre | Source ratio matches both frames. No change. |

`menu-flat-white-720/1080.webp` remains an authorised, prepared but intentionally unrendered asset. It was not introduced to fill space.

## Confirmed issues and adjustments

| Section | Image | Existing issue | Desktop adjustment | Mobile adjustment |
| --- | --- | --- | --- | --- |
| Featured menu | Cocoa biscuit thumbnail | 104 px square at 430 px versus 192 px at 360/390 px; accidental inversion and a tight square crop of a 4:3 source | Keep the approved 120 px square thumbnail and aligned pair relationship | Use a 192 px square block below 400 px and a 120 px square thumbnail from 400 px upward; no global image-position change |
| Story | Barista photograph | Square mobile frame crops 150 source px horizontally from a 4:3 photograph | Preserve the approved 589 × 589 square | Use `aspect-ratio: 4 / 3` so the full authorised composition is shown and the section becomes shorter |
| Gallery | Pastry photograph | Mobile 4:3 frame crops a square source vertically with a centre bias | Preserve the square desktop frame and offset | Keep 4:3 on mobile and shift `object-position` upward to `center 42%`, following the pastry focal area identified in the crop map |

## Images deliberately left unchanged

The hero's 38% vertical focal position is already image-specific and holds up in the mobile crop. The espresso, croissant, room, matcha and gallery espresso frames either match their source ratio or have only minor, well-centred crops. The gallery biscuit matches 4:3 at both target layouts. No photo needed replacement, re-downloading or a new licence record.

## Verification requirement

After adjustment, re-run `node scripts/asset-audit.mjs` against the production preview and confirm all images still decode, natural sizes remain non-zero, `object-fit: cover` remains in force, and no frame shows its background colour. Geometry must be re-measured at 360, 390 and 430 px.
