---
target: critique banda-unified mobile
p3_count: 21
url: 
pr: 
title: "La Zona Rivista — banda-unified mobile critique"
total_score: 24
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 1
p2_count: 6
heuristics: [{"n":1,"score":3},{"n":2,"score":3},{"n":3,"score":2},{"n":4,"score":3},{"n":5,"score":2},{"n":6,"score":3},{"n":7,"score":2},{"n":8,"score":3},{"n":9,"score":2},{"n":10,"score":1}]
target_identity: "file:/home/leonardo/Documenti/UltraCrepidario/repo/UltraCrepidario/banda-unified"
timestamp: 2026-12-14T23-57-36Z
slug: banda-unified
---
# La Zona Rivista — banda-unified — mobile critique (390x844)

**Method: degraded single-context (parallel agents stopped on user speed request; design review and detector/browser evidence performed inline)**

Target: banda-unified (mobile 390x844). Newer variant vs banda-sopra/sotto: font-selector panel, auto-TOC, reading-progress bar, dark-mode media query, print stylesheet, fluid-type scale, RSS/JSON feed alternates.

## Design Health Score — 24/40 (Acceptable, 60%)

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | aria-current + sticky nav + reading-progress bar; TOC scroll-spy. No results/form feedback. F8, F10 -> 4 |
| 2 | Match System / Real World | 3 | Clear Italian copy, no jargon. F11, F14 -> 4 |
| 3 | User Control and Freedom | 2 | Skip-link + Escape-close panel + RESET button in panel. No reset/filter states; search submits empty. F7, F8, F10 -> 3 |
| 4 | Consistency and Standards | 3 | Cohesive system; the TOC container appears only on article page (good); font-selector panel is per-page but identical. F12, F13 -> 4 |
| 5 | Error Prevention | 2 | Empty search accepts blank input; no validation. F10 -> 3 |
| 6 | Recognition Rather Than Recall | 3 | Labels, aria-current, TOC visible on article. Hidden desktop nav hides current-section on mobile. F6, F9 -> 4 |
| 7 | Flexibility and Efficiency | 2 | Keyboard nav present; no shortcuts; font panel provides deliberate customizability (a pro feature). F16 -> 3 |
| 8 | Aesthetic and Minimalist Design | 3 | Magazine-specific; big logo band + floating panel + 3 stale TODOs erode it. F1, F15, F21 -> 4 |
| 9 | Error Recovery | 2 | 404 honest; search has no result/feedback state; panel has reset. F8, F10, F11 -> 3 |
| 10 | Help and Documentation | 1 | No help/docs surface; TOC is article-scoped. F11 -> 2 (honest ceiling) |

Total: 24/40 (Acceptable).

## Design Specificity Verdict

LLM assessment: authored for THIS magazine. The reader's-experience choices — font/background/gfonts selector, scroll-spy TOC, reading progress, dark mode, print stylesheet, honest "demo statica" search note, the "soglia" threshold copy motif — are editorial, not templated. What breaks the illusion: three TODO comments per page referencing WebP/AVIF (the images are still 2.8 MB PNGs), and the font-selector toggle is a floating 48px button that overlaps content (visually confirmed in screenshots).

Deterministic scan: 40 findings, all warning, all in banda-unified (identical shape to banda-sopra: 23 cramped-padding, 11 cream-palette, 5 hero-eyebrow-chip, 1 kicker-above-heading). Several are false positives for this design system: cream-palette is the brand (the warm paper IS the identity, and the launcher `?bg=` param makes it deliberately user-tunable); hero-eyebrow-chip / kicker-above-heading are the editorial voice (red tracked caps above the headline is the magazine's signature); cramped-padding on footer-bottom and archive `<li>` rows is marginal hairline-separated design. No console errors. No horizontal overflow confirmed (scrollWidth == 390 == innerWidth across all 6 pages).

Visual overlays: none. Live-server injection was not run (speed). Screenshots via impeccable shot are the evidence (unified-index, unified-article, unified-poesia, unified-search, unified-404 all captured).

## Overall Impression

A serious, feature-complete editorial POC — arguably more ambitious than banda-sopra/sotto — that reads as a magazine at 390px. The font-selector panel is a distinctive, magazine-specific feature, but it is implemented as a floating orb that overlaps content and is always visible, including on the footer and poem page. The header is still ~28% of the first viewport. The home still shows 8 cards. The search is still a dead demo. Peaks: the poem page (gallery-like) and the 404 (threshold copy). Single biggest opportunity: tighten the header, make the font-selector deliberate (toggle behaviour, not floating orb), and finish the search.

## What's Working

1. Dark mode — auto quality-contrast rules (light text on dark bg, red/blue recomputed), plus a readablePair() helper in font-selector.js that picks ink or paper text, muted, red, and blue that pass 4.5:1 on the chosen background. This is genuinely good, rare, thoughtful engineering — better than the POC variants.
2. Font-selector panel — localStorage persistence, custom background swatches, preset Google Fonts, colon-pair contrast computation, RESET button, Escape-close, outside-click close. Deliberately magazine-specific.
3. Reading progress + scroll-spy TOC + print stylesheet — real reader-experience features, not decoration. The TOC toggle collapses on mobile. The print stylesheet hides nav/footer/aside and expands prose to full width.

## Priority Issues

- F7 | P1 | Search button ~14px tall (banda-unified/css/main.css:304-308, search.html:46-49) — fails 44px tap target. Fix: min-height:44px; display:inline-flex; align-items:center. [$impeccable harden / audit]
- F1 | P2 | Logo band ~28% of first viewport (banda-unified/css/main.css:78, index.html:21-23) — fixed at 380px (unified) but still consumes ~250px of the 390x844 viewport. Fix: shrink to ~180-200px at ≤480px; consider conditional hide on poem pages. [$impeccable adapt / layout]
- F15 | P2 | Font-selector toggle floats bottom-right over content (index, article, poesia, search, 404) — confirmed in screenshots; overlaps footer, poem lines, footer copy. Fix: move to a deliberate position (nav row, or a small launcher chip in the header), or hide on mobile behind a menu entry. [$impeccable layout / distill]
- F8 | P2 | Cards: only h3 text is clickable; image, padding, byline are dead taps (index.html:72-93, 102-133). Fix: wrap each card in a single <a> or overlay link. [$impeccable layout / distill]
- F10 | P2 | Search form accepts empty submit; no validation, no feedback, no disabled state (search.html:44-50). Fix: disable submit when query is empty; show a demo/result state on submit. [$impeccable harden / audit]

## Persona Red Flags

Casey (Distracted Mobile User): logo band ~28% of first viewport before content; floating gear icon covers the poem lines and footer copy (confirmed in poesia and search screenshots); no bottom-half CTA; no reading progress feedback other than the 3px bar (which is fine); search button ~14px tall; card image taps miss the h3; no re-save of reading position.

Sam (Accessibility-Dependent): skip-link present, focus-visible 3px blue outline, dark mode auto-contrast, but — the font-selector toggle has aria-expanded but does NOT announce the panel state clearly to a screen reader (it IS in the DOM as a role="dialog", but the panel is hidden via `hidden` attribute, which is correctly announced — acceptable); mobile Menu dropdown has aria-current but no visible current-section pill (hidden until you open Menu); poem page uses <p> per stanza (good — the unified variant already fixed the <br> issue); tags are dead text (no role, no link); no <time> on archive/home dates; the font-selector toggle overlaps the close button in the footer on some pages.

## Minor Observations

- .not-found a — simulated underline (border-bottom + padding) instead of text-decoration + text-underline-offset — legacy-scan finding.
- theme-color set to ink #14050c while page bg is paper — browser chrome renders dark over a light page. Also misses dark mode in the meta. Update to a media-query-aware approach or drop.
- TOC `<div class="toc-container" aria-label="Indice">` is on the article page but the generated `<nav class="toc" aria-label="Indice degli argomenti">` inside it has no `hidden` initially — the button is visible but the list is hidden by default, which is fine for mobile but invisible on desktop (no collapse needed) — the CSS `.toc-toggle { display:none }` only applies `display:none` inside the 860px media query so the toggle is hidden on desktop but the list shows. Fine.
- RSS/JSON feed links point to /feed.xml and /feed.json which don't exist in this repo — broken link. Replace with the real path or remove.
- 23 TODO comments per page referencing WebP/AVIF — images are still 2.8 MB PNGs. If the comments don't get actioned, remove them.
- Dates: archive and home use <span class="date"> without <time>. Unified keeps this gap.

## Full Findings (28)

| ID | P | H | Where | What | Fix |
|----|---|---|-------|------|-----|
| F1 | P2 | H8/H2 | css/main.css:78, index.html:21-23 | Logo band ~28% of first viewport | shrink to ~180-200px at ≤480px |
| F2 | P2 | H2/H6 | Every page head (lines 11-13) | 1 font family loaded; this is cleaner than POC — no issue | n/a |
| F3 | P2 | H2/H6 | Each page header (logo img) | Logo not wrapped in a home link | wrap in <a href="index.html" aria-label="La Zona Rivista — home"> |
| F4 | P3 | H8 | Every page head | TODO WebP/AVIF comments reference non-existent files | ship actual WebP/AVIF or remove comments |
| F5 | P3 | H2 | Every page head | theme-color ink #14050c while bg is paper | set to paper #E6DED4 or media-query-aware |
| F6 | P3 | H1 | Every page head | No <link rel="icon"> -> /favicon.ico 404s | add favicon (Mark+Type_Orange_Header.png fits) |
| F7 | P1 | H1/H3 | css/main.css:304-308, search.html:46-49 | Search button ~14px tall, fails 44px tap target | min-height:44px; display:inline-flex; align-items:center |
| F8 | P2 | H2/H3/H8 | index.html:72-93, 102-133 | Cards: only h3 link is clickable | wrap card in single <a> or overlay link |
| F9 | P2 | H6/H8 | index.html:50-135 | 8 article links + 2 view-all at one decision point | collapse to 3 cards each or pagination |
| F10 | P2 | H1/H9 | search.html:44-50 | Empty submit, no validation, no disabled state | disable submit when empty; show demo/result state |
| F11 | P3 | H9 | search.html:47-50 | No next-step fallback (no archivio link) | add button to archivio.html |
| F12 | P3 | H2/H6 | css/main.css:103-109, index.html:36-44 | <summary>Menu</summary> has no chevron | add chevron icon, rotate on [open] |
| F13 | P2 | H2/H6 | article.html:59, 104 | Avatar is brand silhouette (Mark_black.png), not Lorenzo Giusti | use real portrait or text-only name |
| F14 | P3 | H8 | search.html:96-97 | Kicker "CERCA" duplicates h1 | drop the kicker |
| F15 | P2 | H8/H1 | js/font-selector.js:225-230, css/main.css:417-460 | Floating font-selector toggle overlaps content (confirmed in screenshots) | move to deliberate position (nav row, header chip) or hide on mobile |
| F16 | P3 | H3 | Every page head | No og:/twitter: meta; no canonical | add og:title, og:description, og:image, twitter:card |
| F17 | P3 | H2/H10 | article.html:85, toc.js | TOC alt text / labels: "Indice" / "Indice degli argomenti" — slightly inconsistent | unify labels |
| F18 | P3 | H3 | archivio.html, index.html | Dates as plain <span> | use <time datetime="YYYY-MM-DD"> |
| F19 | P3 | H4 | Every page footer | Footer email plain text; article invito mailto: | make both mailto: |
| F20 | P3 | H2 | Every page head | No <meta name="robots" content="noindex"> on 404.html | add it |
| F21 | P3 | H8 | css/main.css:109-118 | Body image over 4MB PNGs; 2.8MB logo per page over ship budget | ship 600px-wide rendition |
| F22 | P3 | H1/H3 | article.html:85 | Scroll-spy: IntersectionObserver rootMargin -100px/-66% — fine on desktop but the TOC container is hidden by default on mobile (list is hidden); acceptable | confirm mobile-collapse behaviour |
| F23 | P3 | H8 | index.html:88 | mare-inverno.jpg (800x1000, portrait) in 16/10 slot - crops badly | give mare-inverno its own aspect-ratio (e.g. 3/4) |
| F24 | P3 | H1 | article.html:68, toc-container | TOC is on article page only; other pages have no in-page navigation | n/a (deliberate) |
| F25 | P3 | H3 | Every page | RSS/JSON feed alternates point to /feed.xml and /feed.json which don't exist | remove or point at real paths |
| F26 | P3 | H3 | search.html:49 | Input missing enterkeyhint="search" + autocomplete="off" | add both |
| F27 | P3 | H2 | css/main.css:314 | .not-found a simulated underline | use text-decoration + text-underline-offset |
| F28 | P3 | H8 | css/main.css:41 | .toc-toggle shows on mobile only; desktop has no collapse needed but is invisible (fine) | n/a (deliberate) |

## Questions to Consider

1. Should the font-selector panel be a persistent floating orb (current), a header chip that opens on demand, or a menu entry under "Menu"? The answer changes the IA.
2. Is the homepage meant to be a discovery catalog (8 cards) or a single-issue magazine where the lead is the only must-read? The answer rewrites mobile IA.
3. Should the article TOC be always visible on mobile (collapsing default is fine), or on-demand only? Currently hidden by default, revealed on tap.

## Run Notes

- Target slug: banda-unified. Ignore list: none.
- Assessment independence: ⚠️ DEGRADED — single-context. The two parallel agents (design review A + detector/browser B) were stopped at the user's speed request; this report was synthesized inline from the same evidence (screenshots, detector output, source, console-free pages).
- CLI detector: 40 findings (all warning; 23 cramped-padding, 11 cream-palette, 5 hero-eyebrow-chip, 1 kicker-above-heading). banda-unified identical shape to banda-sopra.
- Browser visibility: no overlay — live-server injection not run (speed). Screenshots via impeccable shot captured (index, article, poesia, search, 404). No console messages observed on 6 pages.
- Horizontal overflow: scrollWidth == 390 == innerWidth on all 6 pages.
- banda-sotto/banda-sopra untouched in this pass.
- No files modified. No servers started. No commits.
