# SOLACE — README showcase captures

These nine WebP files are the section images used by the root `README.md`. They are documentation assets only: they are **not** copied into `public/`, requested by the site or used as website photography.

## Source and method

- Captured from the production preview at `http://127.0.0.1:4174` with `scripts/capture-showcase.mjs`.
- Desktop viewport: 1440 × 1000. Mobile viewport: 390 × 844. Both use `deviceScaleFactor: 1`.
- Every image was scrolled into view, awaited with `complete && naturalWidth > 0`, explicitly decoded with `img.decode()`, and given two animation frames before capture.
- The hero captures include the fixed navigation and use a complete first-screen viewport. Section captures use Playwright locator screenshots of the real section element; the fixed header is hidden only for those captures so it cannot paint over the section's top edge.
- PNG source captures and a machine-readable manifest remain in `artifacts/screenshots/showcase-source/` and are intentionally gitignored.
- `scripts/optimize-showcase.py` converted the sources to WebP at quality 88 / method 6 and verified dimensions and non-blankness.

## Files

| File | Viewport | Section heading | Capture |
| --- | --- | --- | --- |
| `hero-desktop.webp` | 1440 × 1000 | A PAUSE WORTH KEEPING. | First screen with navigation |
| `featured-menu.webp` | 1440 wide | THE GOOD STUFF. | Complete `#menu` section |
| `full-menu.webp` | 1440 wide | SIMPLE, ON PURPOSE. | Complete `#full-menu` section |
| `story.webp` | 1440 wide | NOTHING RUSHED. NOTHING MISSING. | Complete `#story` section |
| `gallery.webp` | 1440 wide | THE IN-BETWEEN. | Complete `#gallery` section |
| `visit.webp` | 1440 wide | FIND YOUR CORNER. | Complete `#visit` section |
| `hero-mobile.webp` | 390 × 844 | A PAUSE WORTH KEEPING. | Real responsive first screen |
| `menu-mobile.webp` | 390 wide | THE GOOD STUFF. | Complete single-column `#menu` section |
| `gallery-mobile.webp` | 390 wide | THE IN-BETWEEN. | Complete staggered `#gallery` section |

## Verification

The capture manifest records 0 console messages and 0 failed requests. Each WebP was checked against its expected dimensions (4px tolerance for Playwright's painted element edge) and passed non-blank checks using greyscale standard deviation and sampled colour diversity. The final PNG-to-WebP summary is `artifacts/screenshots/showcase-source/optimize-summary.json`.

**Limitation:** the authoring model cannot view images. These checks confirm source, dimensions, section identity, decode state and non-blankness, but they are not a human visual approval. Review the WebP files directly before using them in client-facing material.
