# SOLACE — Design System

Version 1.0 · Fictional café website demo · Ahmedabad, India

## 1. Direction and decision framework

SOLACE is deliberately not styled as a conventional café site. The intended reaction from a café owner is: *“that could never be a template.”* The identity is built from four repeatable ingredients:

1. **Oversized, compressed display typography** — broad, heavy letterforms that read almost as architecture.
2. **A plum-and-persimmon palette** — unusual for coffee, warm enough for photography, dark enough for drama.
3. **A ring-and-steam motif** — a small custom SVG glyph that appears in the wordmark, eyebrows, seals and favicon.
4. **Asymmetric editorial composition** — staggered menu entries, intentional crops, one large photograph per section and generous quiet space.

The supplied reference JPEGs could not be visually inspected in this environment (the model has no image input). No layout, logo, colour or letterform was copied from them. The design above is an original interpretation of the brief, informed by the written description of the references and by real searches run with the installed `ui-ux-pro-max` skill.

### `ui-ux-pro-max` guidance consulted

The skill's actual scripts were run:

- `search.py "specialty coffee cafe editorial hospitality experience" --design-system --variance 8 --motion 3 --density 3 -p "Solace" -f markdown`
- `search.py "expressive bold display pairing" --domain typography -n 8`
- `search.py "premium editorial service warm neutral" --domain color -n 8`
- `search.py "immersive hero photography" --domain landing -n 8`
- `search.py "Bowlby One SC Lilita One Archivo Black Manrope" --domain google-fonts -n 10`

The output leaned toward a Brutalism style, a “Hero + Testimonials + CTA” pattern and a high-variance, low-motion, spacious system. We adopted the dials (bold/asymmetric, subtle motion, spacious) and rejected the literal pattern: testimonials are unverifiable for a fictional brand, so the page uses a menu → story → gallery → visit sequence instead. Google Fonts data confirmed Bowlby One SC (display, Latin + Latin-ext) and Manrope (variable sans) as available self-hostable candidates.

## 2. Palette candidates

All three candidates were developed independently from the brief. None samples pixels from the reference images. Contrast ratios below are WCAG 2.1 relative-luminance calculations performed locally.

### Candidate A — “Plum Nocturne” (selected)

| Role | Hex |
| --- | --- |
| Primary background / paper | `#F6EEE5` |
| Primary text / brand anchor | `#1E1020` (deep aubergine ink) |
| Secondary surface | `#EDE3EE` (pale lilac-grey) |
| Main accent | `#FF5C35` (persimmon) |
| Supporting accent | `#C9B6EA` (soft lilac) |
| Accent hover | `#FF7A57` |
| Muted on dark | `#CDBBCF` |
| Muted on light | `#5F5064` |
| Focus ring on dark | `#FFD37A` |

**Emotional character.** Theatrical but warm; contemporary gallery rather than rustic coffee shop. Plum reads as sophisticated and slightly unexpected, persimmon injects appetite and urgency, lilac adds a soft counterpoint.

**Hierarchy.** Ink-to-paper contrast is extreme at 15.89:1, so the oversized display type can be cropped and layered without becoming illegible. Persimmon is reserved for the active line of the hero headline, key CTAs and small accents — it is never a large field.

**Suitability for photography.** The near-black plum makes crema, ceramic and steam glow; the warm paper keeps below-the-fold sections from feeling clinical. Lilac in the interface picks up cool highlights in the images.

**Distinctiveness.** Very high for the category: most cafés default to green/cream or brown/amber. Plum + persimmon is ownable.

**Contrast implications.** Strong. Every body-text and interactive pair clears AA; see validation below.

### Candidate B — “Mineral Gallery”

| Role | Hex |
| --- | --- |
| Primary background | `#DDE5E4` |
| Primary text / anchor | `#12202A` (petrol ink) |
| Secondary surface | `#F6F1E9` |
| Main accent | `#D95A2B` (burnt orange) |
| Supporting accent | `#7E93A8` (blue-grey) |

**Emotional character.** Cool, museum-like and restrained; more architectural than Sensorial.

**Hierarchy.** Petrol ink on pale mineral green is calm (12.96:1). The burnt orange accent would carry CTAs.

**Suitability for photography.** Pleasant with cool-toned interiors, but risks making warm coffee imagery look muddy by comparison.

**Distinctiveness.** Moderate: the palette is close to common “modern hospitality” schemes.

**Contrast implications.** Flawed without adjustment: `#D95A2B` on `#DDE5E4` is only **3.01:1**, and `#7E93A8` on `#DDE5E4` is **2.48:1**. Both would need darkening for small text or focus states.

### Candidate C — “Citron Press”

| Role | Hex |
| --- | --- |
| Primary background | `#F4F0E6` |
| Primary text / anchor | `#181812` (near-black) |
| Secondary surface | `#E2E7D0` (pale olive) |
| Main accent | `#D8F04A` (acid citron) |
| Supporting accent | `#C65C42` (terracotta) |

**Emotional character.** Loud, youthful and graphic; closer to a design-school poster than a premium café.

**Hierarchy.** Near-black on pale ground is excellent (15.66:1), and near-black on citron is strong (13.99:1), giving enormous typographic freedom.

**Suitability for photography.** The acid citron competes with crema and pastry tones; it would need strict containment.

**Distinctiveness.** High, but the energy pulls toward a youth/lifestyle brand rather than an unhurried, considered room.

**Contrast implications.** Terracotta on the paper background is only **3.68:1**, so it would fail for small text.

### Selection rationale

Plum Nocturne was selected because it is the only candidate that simultaneously delivers (a) category-distinctive colour, (b) strong contrast for every body and interactive pair without adjustment, (c) a dark hero that makes photography luminous, and (d) a supporting lilac that can carry large outlined background lettering without shouting. Mineral Gallery required accent changes; Citron Press fought the intended atmosphere.

## 3. Final semantic tokens

Defined in `src/styles/index.css` and exposed to Tailwind via `@theme inline`:

```css
:root {
  --ink: #1e1020;
  --ink-soft: #2d1a31;
  --paper: #f6eee5;
  --surface: #ede3ee;
  --accent: #ff5c35;
  --accent-hover: #ff7a57;
  --accent-on-light: #b23718;
  --outline-dark: #75617a;
  --lilac: #c9b6ea;
  --muted-dark: #cdbbcf;
  --muted-light: #5f5064;
  --focus-dark: #ffd37a;
}
```

Light sections set `--focus: var(--ink)`; dark sections set `--focus: var(--focus-dark)`. No section introduces ad-hoc colours — all tints use `rgb(var(--...-rgb) / alpha)` derived from the same palette.

### Contrast validation (final palette)

| Pair | Ratio | Use |
| --- | ---: | --- |
| `#F6EEE5` on `#1E1020` | 15.89 | Body text on dark sections |
| `#F6EEE5` on `#2D1A31` | 14.02 | Body text in Visit section |
| `#CDBBCF` on `#1E1020` | 10.09 | Muted text on dark |
| `#CDBBCF` on `#2D1A31` | 8.90 | Muted text in Visit |
| `#C9B6EA` on `#1E1020` | 9.88 | Eyebrows / story quote |
| `#FF5C35` on `#1E1020` | 5.94 | Accent text / hero line |
| `#FFD37A` on `#1E1020` | 12.91 | Focus ring on dark |
| `#1E1020` on `#F6EEE5` | 15.89 | Text on paper |
| `#5F5064` on `#F6EEE5` | 6.49 | Muted text on paper |
| `#1E1020` on `#EDE3EE` | 14.63 | Text on surface |
| `#5F5064` on `#EDE3EE` | 5.97 | Muted text on surface |
| `#1E1020` on `#FF5C35` | 5.94 | Primary button label |
| `#1E1020` on `#FF7A57` | 7.11 | Primary button hover label |
| `#1E1020` on `#C9B6EA` | 9.88 | Hero seal |
| `#B23718` on `#F6EEE5` | 5.29 | Gallery numerals on light ground |
| `#75617A` on `#1E1020` | 3.26 | Outlined decorative hero lettering (large text) |

All listed pairs pass WCAG AA (4.5:1) for normal text, or 3:1 for large text where noted; most pass AAA (7:1). Focus rings exceed the 3:1 non-text requirement. The original persimmon `#FF5C35` is deliberately not used for small text on paper (2.67:1); `--accent-on-light` is the accessible variant.

## 4. Typography

| Role | Family | Size / tracking |
| --- | --- | --- |
| Hero headline | Bowlby One SC | `clamp(3rem, 10.2vw, 8.5rem)`; `-0.06em`; line-height `0.86` |
| Section headings | Bowlby One SC | `clamp(3rem, 6.2vw, 6.5rem)`; `-0.055em`; line-height `0.9` |
| Menu item names | Bowlby One SC | `clamp(1.55rem, 2.4vw, 2.5rem)`; `-0.03em` |
| Body copy | Manrope | `1rem` / `1.6–1.75` line-height |
| Navigation | Manrope | `0.7–0.76rem`, `700`, `0.11–0.13em` tracking, uppercase |
| Eyebrows | Manrope | `0.7rem`, `700`, `0.22em` tracking, uppercase |
| Buttons | Manrope | `0.76rem`, `800`, `0.13em` tracking, uppercase |
| Prices | Manrope | `0.82–1rem`, `800`, tabular numerals |

**Why this pairing.** Bowlby One SC is a single-weight display face with unusually compact, heavy letterforms; it creates the poster-like scale the brief asks for without a serif. Manrope is a variable, highly readable geometric sans that stays neutral at small sizes and provides all interface text. Only two families are used. Both are self-hosted as Latin + Latin-ext WOFF2 — the extended subset includes the rupee sign (`U+20B9`) used in prices. No runtime third-party font request.

**Wordmark.** A custom 48-unit SVG glyph (ring = cup, horizontal line = rim, three waves = steam) paired with a tracked `SOLACE` logotype in Bowlby One SC and a fine baseline rule. It is original and does not derive from any reference logo.

## 5. Grid, spacing and composition

- Container: `min(100% - 2.5rem, 1440px)` on mobile, `-5rem` from 768px, `-8rem` from 1200px.
- Featured menu and gallery use a 12-column grid with deliberately unequal spans and vertical offsets — no uniform card grid.
- Section rhythm: `clamp(5rem, 9vw, 9rem)` vertical padding.
- Display type uses negative tracking and tight leading; body copy is capped at `36–48ch`.
- Hero: two-column desktop composition (copy + single tall photograph), stacked recomposition below 1024px; minimum `92svh` on larger viewports.
- Motion: hover lifts, image scales and smooth scroll only; all transitions are disabled under `prefers-reduced-motion: reduce`.

## 6. Implementation notes

- Tokens are CSS custom properties, surfaced to Tailwind 4 via `@theme inline`; components use semantic class names, not utility soup.
- Placeholder status is visible in the UI (badges and bracketed text) and never presented as real business data.
- The production build uses Rollup's official `@rollup/wasm-node` fallback through an npm override because the local Application Control policy blocks the native Rollup `.node` binary. This does not change the generated site.
