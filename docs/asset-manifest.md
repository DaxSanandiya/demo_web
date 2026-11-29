# SOLACE — Asset Manifest

All assets are downloaded and processed locally by [`scripts/prepare-assets.py`](../scripts/prepare-assets.py). The runtime site makes **no third-party asset requests**: fonts and images are served from `/public`. The supplied reference JPEGs in `design-references/` and `img/` were **not** used as website photography.

## Photography

Source: fixed Unsplash CDN image URLs (`images.unsplash.com/photo-<id>`), not random image endpoints. License: [Unsplash License](https://unsplash.com/license) — free for commercial and non-commercial use; attribution is appreciated but not required.

**Photographer attribution:** The CDN identifiers above do not expose photographer names, and Unsplash's public pages returned HTTP 401 during asset preparation. Photographer names were therefore **not verified** and are intentionally not invented. Before commercial publication, confirm attribution details on the individual Unsplash photo pages if desired. No claim is made that these images depict SOLACE or any real café.

Processing: each source was fetched at two explicit widths via `fit=crop&crop=entropy&w=&h=&q=84`, EXIF-oriented, converted to WebP at quality 82 / method 6, and cropped to the documented aspect ratio. Dimensions are reserved in markup via `width`/`height` and CSS aspect ratios; below-the-fold images use `loading="lazy"`, the hero uses `fetchPriority="high"`.

| Output files (under `public/images/`) | Unsplash CDN source | Output sizes | Used for |
| --- | --- | --- | --- |
| `hero-latte-900.webp`, `hero-latte-1400.webp` | `https://images.unsplash.com/photo-1509042239860-f550ce710b93` | 900×1200, 1400×1867 | Hero primary photograph |
| `menu-espresso-720.webp`, `menu-espresso-1080.webp` | `https://images.unsplash.com/photo-1497935586351-b67a49e012bf` | 720×900, 1080×1350 | Featured espresso item; “Before service” gallery frame |
| `menu-flat-white-720.webp`, `menu-flat-white-1080.webp` | `https://images.unsplash.com/photo-1495474472287-4d71bcdd2085` | 720×900, 1080×1350 | Prepared but **not currently rendered** — kept for future menu art direction |
| `menu-croissant-720.webp`, `menu-croissant-1080.webp` | `https://images.unsplash.com/photo-1555507036-ab1f4038808a` | 720×900, 1080×1350 | Featured croissant item |
| `story-barista-900.webp`, `story-barista-1400.webp` | `https://images.unsplash.com/photo-1442512595331-e89e73853f31` | 900×675, 1400×1050 | Story section photograph |
| `gallery-interior-720.webp`, `gallery-interior-1080.webp` | `https://images.unsplash.com/photo-1554118811-1e0d58224f24` | 720×900, 1080×1350 | Gallery — “The room” |
| `gallery-pastry-720.webp`, `gallery-pastry-1080.webp` | `https://images.unsplash.com/photo-1517433670267-08bbd4be890f` | 720×720, 1080×1080 | Gallery — “Layers” |
| `gallery-matcha-720.webp`, `gallery-matcha-1080.webp` | `https://images.unsplash.com/photo-1515823064-d6e0c04616a7` | 720×960, 1080×1440 | Gallery — “Green hour” |
| `gallery-biscuit-720.webp`, `gallery-biscuit-1080.webp` | `https://images.unsplash.com/photo-1558961363-fa8fdf82db35` | 720×540, 1080×810 | Featured cocoa biscuit; gallery — “Something sweet” |

Total photography on disk: 18 WebP files, approximately 1.7 MB. The largest single file is `gallery-interior-1080.webp` (209,690 bytes); the hero's largest variant is 189,886 bytes.

## Fonts

Self-hosted from Google Fonts. Both families are distributed under the **SIL Open Font License 1.1**; see [Bowlby One SC](https://fonts.google.com/specimen/Bowlby+One+SC) and [Manrope](https://fonts.google.com/specimen/Manrope).

| Output files (under `public/fonts/`) | Source URL | Bytes | Use |
| --- | --- | ---: | --- |
| `bowlby-one-sc-latin.woff2` | `https://fonts.gstatic.com/s/bowlbyonesc/v27/DtVlJxerQqQm37tzN3wMug9P_g_2og.woff2` | 23,708 | Display headings, wordmark (Latin) |
| `bowlby-one-sc-latin-ext.woff2` | `https://fonts.gstatic.com/s/bowlbyonesc/v27/DtVlJxerQqQm37tzN3wMug9P_gH2ojhN.woff2` | 10,396 | Display headings (Latin-ext) |
| `manrope-latin.woff2` | `https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSg.woff2` | 24,532 | Interface text, variable 400–800 (Latin) |
| `manrope-latin-ext.woff2` | `https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggmxSuXd.woff2` | 15,160 | Interface text (Latin-ext, includes ₹ U+20B9) |

The CSS `@font-face` unicode ranges are copied from the Google Fonts stylesheet returned for the exact query used, so the browser only downloads the subset it needs.

## Graphics

| Asset | Origin |
| --- | --- |
| `public/favicon.svg` | Original SVG written for this project; ring-and-steam motif in the final palette |
| `BrandMark` component | Original inline SVG (cup ring, rim, steam) used in wordmark, eyebrows and other accents |
| Map placeholder in `Visit.tsx` | Original inline SVG with concentric rings; intentionally abstract so no real destination is implied |
| Body grain | Inline SVG fractal-noise data URI at 3.5% opacity; no external texture file |

## Reference images

`design-references/font.jpg`, `font2.jpg`, `web1.jpg`, `web2.jpg` and the files in `img/` were supplied with the task. They were inspected only for file metadata (dimensions: 736 px wide, 736–1460 px tall). **They were not visually inspected** because this model has no image input, and they are not included in the built site. No traces, colour samples or copied layouts were taken from them.

## Documentation showcase captures

The nine WebP files in `docs/screenshots/showcase/` are **documentation only**. They are rendered website sections captured from the production preview by `scripts/capture-showcase.mjs`, decoded and optimized to WebP by `scripts/optimize-showcase.py`. They are not served by the site and introduce no new photography, font or runtime asset. Their content is governed by the licences already recorded above: Unsplash License for the site photography and SIL Open Font License 1.1 for the self-hosted fonts. Original SVG site graphics remain project-authored.

Provenance, filenames, viewport details and verification limits are recorded in [`docs/screenshots/showcase/README.md`](screenshots/showcase/README.md). Existing full-page QA captures remain untouched in `artifacts/` and the older curated directory.
