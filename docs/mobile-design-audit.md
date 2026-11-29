# SOLACE — Mobile-First Design Audit

Date: 29 November 2026 · Baseline: `84667da` (verified SOLACE checkpoint)

## Scope and method

This audit treats mobile as the primary design target, not a reduced desktop layout. The existing production build was captured and measured at seven viewports:

- 360 × 800, 390 × 844, 430 × 932
- 768 × 1024, 834 × 1112
- 1280 × 900, 1440 × 1000

Baseline captures: `artifacts/screenshots/baseline-mobile/`. Geometry and interaction evidence: `artifacts/baseline-mobile-diagnostics.json`. The QA script scrolls the whole document, waits for `complete && naturalWidth > 0`, calls `img.decode()` and waits two animation frames before capture.

**Inspection limitation:** this model cannot view image files. Findings use DOM geometry, computed styles, decoded-image state, crop analysis and pixel statistics. The screenshots were generated for human visual review; no visual approval is claimed here.

The approved identity is out of scope: Plum Nocturne, Bowlby One SC, Manrope, the ring-and-steam motif, section order and all existing interactions remain unchanged.

## Baseline summary

| Viewport | Document height | Horizontal overflow | Broken images | Small targets |
| --- | ---: | ---: | ---: | ---: |
| 360 × 800 | 10,840 px | 0 | 0 | 0 |
| 390 × 844 | 11,030 px | 0 | 0 | 0 |
| 430 × 932 | 11,027 px | 0 | 0 | 0 |
| 768 × 1024 | 7,796 px | 0 | 0 | 0 |
| 834 × 1112 | 7,906 px | 0 | 0 | 0 |
| 1280 × 900 | 7,031 px | 0 | 0 | 0 |
| 1440 × 1000 | 7,572 px | 0 | 0 | 0 |

The baseline is technically sound. The work here is compositional: tighten mobile rhythm, make each photograph deliberate and give small-screen content a clearer hierarchy.

## Prioritized mobile problems

### P1 — Hero photograph is disconnected from the headline

At 360–390 px the hero actions end at y=591 and the photograph begins at y=631: a 40 px empty band. At 430 px the actions end at y=540 and the image begins at y=580, also 40 px. The copy itself is well balanced (title 46.4 px at 360/390, 51.6 px at 430), and the orange word remains intact. The gap comes from the tablet `.hero__inner` gap rule leaking into the mobile layout.

**Decision:** reduce the mobile grid gap while retaining a deliberate separation. Preserve the headline, orange accent, lede and two CTAs exactly.

### P1 — Featured menu uses desktop spacing on a single column

The mobile grid collapses to one column but keeps a 48 px gap:

- 360 px: items end/begin at 2208→2256, 2443→2491 and 3078→3126.
- 390 px: 2275→2323, 2511→2559 and 3133→3181.
- 430 px: 2249→2297, 2458→2506 and 3130→3178.

At 430 px the cocoa biscuit becomes a 104 px thumbnail beside the text, which is smaller than the same thumbnail at 360/390 px (a capped 192 px block). That is an accidental inversion. Product 3 reverses body and image order, which is Editorially valid, but the body/image relationship needs a tighter rhythm.

**Decision:** keep one column; reduce the inter-item gap; give the small biscuit image a stable, intentional size at every mobile width; retain the asymmetric editorial sequence rather than forcing four identical cards.

### P2 — Gallery reads as five unrelated full-width blocks

At 360–430 px every gallery item occupies the full container width and the gaps are 40 px. The varied aspect ratios are good, but the sequence lacks the staggered editorial character present on desktop. The result is a repetitive vertical stack rather than a curated sequence.

**Decision:** keep the five-image order and aspect ratios, but introduce controlled widths and alignment for two frames. Preserve captions and local sources.

### P2 — Story photograph is over-cropped on mobile

The source is 900 × 675 (4:3). On mobile it is forced into a square 350 × 350 frame at 390 px, removing 150 source pixels horizontally. The copy ends at y=5860 and the figure begins at y=5892, a 32 px gap that is slightly loose after a long text block.

**Decision:** use the source's natural 4:3 ratio on mobile, reduce the gap modestly and keep the approved square crop on desktop.

### P3 — Full menu can scan more comfortably

At mobile the category groups are separated by 40 px and item detail text is 0.74 rem (about 11.8 px). Nothing overflows, but the smallest body text in the page is in the menu where price/name scanning matters most.

**Decision:** keep the single-column structure; tighten group gaps slightly and increase detail text contrast/size without changing prices or item data.

### P3 — Visit and footer create avoidable vertical length

The decorative map panel is 394–424 px tall on mobile. Its disclosure is clear and must remain. At 360/390 px the footer navigation is forced into one column, making `.footer__top` 443 px tall versus 339 px at 430 px.

**Decision:** keep the map and its explicit disclosure, constrain the panel width on small screens, and keep footer links in two 44 px-tappable columns at all mobile widths.

## Section-by-section observations and decisions

| Section | Baseline observation | Mobile composition decision |
| --- | --- | --- |
| Navigation | 44 px toggle, working focus/Escape/scroll-lock; no overlap at any width. | Preserve behaviour. Only refine the compact header spacing if global spacing changes require it. |
| Hero | 46.4–51.6 px compressed headline; 40 px copy-to-image gap; full-width 4:5 photograph; both CTAs reachable. | Reduce the gap to about 24 px; keep the headline wrapping, orange word, lede, CTAs and image crop. |
| Featured menu | Four items in one column; 48 px gaps; item 3 text above image; item 4 thumbnail unstable across widths. | Tighter 32 px rhythm; stable image sizing; preserve the alternating visual/text sequence. |
| Full menu | Three single-column categories; clear rules; 40 px group gaps; small detail text. | Slightly smaller group gaps and more legible detail text; preserve names, descriptions and prices. |
| Story | Long copy followed by a square over-crop; 32 px gap. | Use a 4:3 mobile frame and a 24 px gap; preserve the desktop square. |
| Gallery | Five full-width frames, 40 px gaps, varied ratios. | Controlled staggered widths/alignment for two frames, 32 px gaps, same order and ratios otherwise. |
| Visit | Stacked rows with clear labels; decorative map explicitly disclosed; tall map panel. | Keep information order and disclosure; constrain map width and padding. |
| Footer | 360/390 px force one nav column; 430 px uses two columns. | Use two columns throughout mobile; retain 44 px minimum target height. |

## Desktop behaviour to preserve

- 1280 and 1440 px hero remains a two-column composition with the 3:4 latte frame and large display headline.
- Featured menu's measured pair relationships remain intact: item 1/2 bottoms align, item 3 text is centred against its photo, item 4 thumbnail bottom aligns with the pair, and prices remain right-aligned.
- Full menu keeps its sticky introductory column and three-column category list.
- Story keeps its two-column layout, square image and outline word.
- Gallery keeps the 12-column editorial grid, including the pastry offset and espresso overlap.
- Visit keeps the two-column details/map composition and sticky disclosure panel.
- Footer keeps its two-group top row and split bottom row.

## Success criteria

1. No horizontal overflow or broken images at any of the seven viewports.
2. All important interactive targets remain at least 44 × 44 CSS px.
3. Every mobile section has a deliberate rhythm with no unexplained large band.
4. Photography uses image-specific ratios rather than one global crop rule.
5. All placeholder labelling and approved identity elements remain visible.
6. Typecheck, production build, QA capture and Lighthouse pass after each committed section.
