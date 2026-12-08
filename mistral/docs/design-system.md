# La Zona Rivista — Design System

*Un magazine letterario-politico italiano indipendente*

---

## Core Identity

**La Zona Rivista** embodies the intellectual quiet at the boundary between thought and action. The design must feel like a carefully typeset printed quarterly—serious, contemplative, precise—while maintaining the accessibility and fluidity of digital reading.

### Tone Principles
- **Serious**: No decorative noise, no trend-chasing aesthetics
- **Contemplative**: Generous whitespace invites slow, deliberate reading
- **Precise**: Every typographic detail, every margin, every color choice is intentional
- **Timeless**: Avoids contemporary web trends in favor of enduring editorial design

---

## Style Direction: Classic Mid-Century European Literary Magazine

Inspired by *Il Mulino*, *Les Temps Modernes*, and the golden age of European intellectual journals. This direction emphasizes:

- **Warm analog feel**: Paper textures, letterpress-inspired typography
- **Restrained elegance**: Single accent color, minimal UI chrome
- **Intellectual authority**: Strong serif typography, clear hierarchy
- **Italian character**: Slightly organic proportions, warm neutrals

---

## Color Palette

### Primary
| Name | Hex | Usage |
|------|-----|-------|
| **Paper** | `#E6DED4` | Background (warm paper beige) |
| **Ink** | `#1a1a1a` | Body text, primary type |
| **Ink 80%** | `#4a4a4a` | Secondary text, captions |
| **Ink 50%** | `#8a8a8a` | Meta, dates, subtle labels |

### Accent
| Name | Hex | Usage |
|------|-----|-------|
| **La Zona Red** | `#8b2635` | Section dividers, interactive elements, highlights |
| **La Zona Red Light** | `#a54857` | Hover states |
| **La Zona Red Dark** | `#6b1e2a` | Active states |

### Neutral Extensions
| Name | Hex | Usage |
|------|-----|-------|
| **Warm Gray** | `#e8e0d5` | Subtle borders, dividers |
| **Deep Brown** | `#3a2e28` | Footers, dark accents |

---

## Typography

### Typefaces

**Primary Serif**: *Newsreader* (Google Fonts), with *EB Garamond* and *Libre Baskerville* as selectable alternates through the `?font=` presentation override (`js/override.js`)
- Weights: variable 400–700 (optical size axis 6..72)
- Styles: Normal, Italic
- Character: Classic, readable, slightly condensed proportions
- Token: `--font-serif: 'Newsreader', 'EB Garamond', Georgia, 'Times New Roman', serif`

**Sans-Serif for UI**: *Source Sans 3* (Google Fonts)
- Weights: 400, 600
- Usage: Navigation, buttons, meta labels ONLY
- Token: `--font-sans: 'Source Sans 3', Helvetica, Arial, sans-serif`

No other typefaces are loaded. Poetry blocks use the primary serif at
increased line-height; there is no monospace face in the stack. Both
`--font-serif` and `--font-sans` are declared once in `:root` in
`css/main.css` and loaded through a single Google Fonts stylesheet request
in every page `<head>`.

### Type Scale

```css
:root {
  /* Base: 18px for comfortable long-form reading */
  --text-base: clamp(16px, 1.125vw, 18px);
  
  /* Body copy measure: ~65 characters per line */
  --measure: 65ch;
  
  /* Scale ratios based on 1.250 major third */
  --scale-ratio: 1.25;
  
  --text-xs: calc(var(--text-base) / var(--scale-ratio));
  --text-sm: var(--text-base);
  --text-md: calc(var(--text-base) * var(--scale-ratio));
  --text-lg: calc(var(--text-base) * var(--scale-ratio) * var(--scale-ratio));
  --text-xl: calc(var(--text-base) * var(--scale-ratio) * var(--scale-ratio) * var(--scale-ratio));
  --text-2xl: calc(var(--text-xl) * var(--scale-ratio));
  --text-3xl: calc(var(--text-2xl) * var(--scale-ratio));
  --text-4xl: calc(var(--text-3xl) * var(--scale-ratio));

  /* Scale extension (v2.0): used by article drop caps and the 404 code */
  --text-5xl: calc(var(--text-4xl) * var(--scale-ratio));

  /* Narrow measure extension (v2.0): poetry, author bios, error message */
  --measure-narrow: 50ch;
}
```

**Scale extensions in v2.0** (documented here first, then implemented):

| Token | Value | Used by |
|-------|-------|---------|
| `--text-5xl` | `calc(var(--text-4xl) * 1.25)` | Drop cap (`.article-body` first letter), `.error-state-code` |
| `--measure-narrow` | `50ch` | Poetry blocks, `.author-card-bio`, `.error-state-message`, `.article-hero-standfirst` |

### Typographic Hierarchy

| Element | Font | Size | Weight | Line Height | Letter Spacing |
|---------|------|------|--------|-------------|----------------|
| **Masthead (La Zona)** | Newsreader | `clamp(1.5rem, 4vw, 2.5rem)` | 700 | 1.65 (inherited) | -0.02em |
| **Section Titles** | Newsreader | `var(--text-xl)` | 700 | 1.15 | 0.1em |
| **Hero Title** | Newsreader | `clamp(2.5rem, 8vw, 5rem)` | 500 | 1.1 | -0.02em |
| **Article Titles** | Newsreader | `var(--text-4xl)` | 500 | 1.15 | -0.01em |
| **Poetry Titles** | Newsreader Italic | `var(--text-2xl)` | 400 | 1.15 | 0.01em |
| **Body Copy** | Newsreader | `var(--text-base)` | 400 | 1.65 | 0 |
| **Poetry Body** | Newsreader | `clamp(1.1rem, 2vw, 1.3rem)` | 400 | 1.8 | 0 |
| **Pull Quotes** | Newsreader Italic | `var(--text-2xl)` | 400 | 1.3 | -0.01em |
| **Navigation** | Source Sans 3 | `var(--text-sm)` | 600 | 1.5 | 0.05em |
| **Meta Labels** | Source Sans 3 | `var(--text-xs)` | 400 | 1.5 | 0.02em |
| **Captions** | Source Sans 3 | `var(--text-xs)` | 400 | 1.5 | 0.02em |

---

## Layout System

### Grid
- **Column Grid**: 12-column asymmetric grid for desktop
- **Gutters**: 40px (desktop), 20px (mobile)
- **Margins**: 60px (desktop), 20px (mobile)
- **Max Width**: 1200px for constrained content, full-bleed for hero/poetry

### Spacing Scale
```css
:root {
  --space-xxs: 0.5rem;
  --space-xs: 1rem;
  --space-sm: 1.5rem;
  --space-md: 2rem;
  --space-lg: 3rem;
  --space-xl: 4rem;
  --space-2xl: 6rem;
  --space-3xl: 8rem;
}
```

### Section Structure

```
+--------------------------------------------------+
|  MASTHEAD / NAVIGATION                            |
+--------------------------------------------------+
|                                                  |
|  HERO FEATURE (Full-bleed or constrained)        |
|  - Primary article with large typography         |
|  - Featured image (observational photography)   |
|                                                  |
+--------------------------------------------------+
|  SECTION: PROSA                                  |
|  +--------------------------------------------+  |
|  | Long-form essay or fiction excerpt        |  |
|  +--------------------------------------------+  |
+--------------------------------------------------+
|  SECTION: POESIA                                 |
|  +--------------------------------------------+  |
|  | Poetry block with special formatting      |  |
|  +--------------------------------------------+  |
+--------------------------------------------------+
|  SECTION: POLITICA                                |
|  +--------------------------------------------+  |
|  | Article 1 | Article 2 | Article 3       |  |
|  +--------------------------------------------+  |
+--------------------------------------------------+
|  FOOTER                                          |
+--------------------------------------------------+
```

---

## Visual Language

### Paper Texture
- CSS-only noise: two overlapping `radial-gradient` dot grids on `body::before`
- Opacity: 2% for digital paper feel (no image asset needed)
- Background color: `--color-paper` (`#E6DED4`)

### Photography Style
- **Subject**: Observational, industrial-poetic, slightly melancholic
- **Treatment**: Desaturated, warm tones, film-like grain
- **Composition**: Rule of thirds, negative space, candid moments
- **Aspect Ratios**: 3:2, 4:3, 16:9 (mixed for organic feel)
- **Borders**: Thin warm gray border (1px `#e8e0d5`)

### Borders & Dividers
- **Section Dividers**: 1px solid `#8b2635` (La Zona Red) with 80px margin
- **Article Separators**: 1px solid `#e8e0d5` (Warm Gray)
- **Image Borders**: 1px solid `#e8e0d5`

### Interactive Elements
- **Links**: Underline on hover only, color `#8b2635`
- **Buttons**: Subtle background `#8b2635` with hover `#a54857`
- **Navigation Active State**: `#6b1e2a` underline

---

## Component Library

### 1. Masthead
```
+--------------------------------------------------+
|                                                  |
|  LA ZONA                                          |
|  -----------------------                         |
|  Prosa  Poesia  Politica  Archivio  Info          |
|                                                  |
+--------------------------------------------------+
```

- **Wordmark**: Newsreader Bold (`--font-serif`, 700)
- **Navigation**: Source Sans 3, uppercase, letter-spacing 0.05em
- **Position**: Sticky on scroll (desktop), collapses to hamburger (mobile)

### 2. Hero Feature
```
+--------------------------------------------------+
|                                                  |
|  [Featured Image - Full bleed or 2/3 width]      |
|                                                  |
|  CATEGORY                                        |
|  Title of the Article in Large Serif             |
|  By Author Name                                  |
|  Date · Reading Time                             |
|                                                  |
|  Standfirst / Excerpt in slightly larger body    |
|                                                  |
|  [Read More →]                                   |
|                                                  |
+--------------------------------------------------+
```

### 3. Article Card
```
+--------------------------------------------------+
|  [Image - 1/3 width]      |                     |
|                          |  Title              |
|                          |  By Author          |
|                          |  Date               |
|                          |  Excerpt...         |
|                          |  [Read →]           |
+--------------------------------------------------+
```

### 4. Poetry Block
```
+--------------------------------------------------+
|                                                  |
|  POESIA                                          |
|  ─────────────────────────────────────────────  |
|                                                  |
|  [Poem Title in Italic]                          |
|  by Poet Name                                    |
|                                                  |
|  Verse line one                                  |
|  Verse line two                                   |
|                                                  |
|  [Poem continues...]                             |
|                                                  |
+--------------------------------------------------+
```

- **Typography**: Increased line-height (1.8), slightly larger font
- **Layout**: Centered, constrained to ~50ch for optimal reading
- **Special**: First line can be highlighted in red for emphasis

### 5. Pull Quote
```
+--------------------------------------------------+
|                                                  |
|     “This is a significant passage that          |
|      deserves special attention.”                |
|                                                  |
|     — Author Name                                |
|                                                  |
+--------------------------------------------------+
```

- **Typography**: Large serif, centered, with subtle red accent
- **Border**: Left border 3px solid `#8b2635`
- **Spacing**: Generous padding (3rem vertically, 2rem horizontally)

### 6. Mobile Navigation
```
+--------------------------------------------------+
|  ☰  LA ZONA                           [Search]      |
+--------------------------------------------------+
|                                                  |
|  [Drawer opens from left]                         |
|  +--------------------------------------------+  |
|  | Prosa                                         |  |
|  | Poesia                                        |  |
|  | Politica                                      |  |
|  | Archivio                                      |  |
|  | Chi siamo                                     |  |
|  | Ricerca                                       |  |
|  +--------------------------------------------+  |
+--------------------------------------------------+
```

---

### 7. Section List (v2.0)

Compact vertical list of entries, used on section pages below the main
article grid ("Dall'archivio") and on the author page.

```
+--------------------------------------------------+
|  ──────────────────────────────────────────────  |
|  COMMENTO                                        |
|  Il linguaggio perduto della sinistra            |
|  Come la sinistra ha smarrito la capacità...     |
|  di Marco Revelli   10 Dic 2026   6 min          |
+--------------------------------------------------+
```

**Anatomy**: `ul.section-list` → `li.section-list-item` containing
`.section-list-item-category` (Source Sans 3, uppercase, accent),
`.section-list-item-title` (serif, `--text-lg`, link),
`.section-list-item-excerpt` (ink 80%), `.section-list-item-meta` (meta row).

**Tokens used**: `--space-md`, `--space-xxs`, `--space-sm`, `--border-thin`,
`--color-warm-gray`, `--text-lg`, `--text-xs`, `--color-accent`,
`--color-ink-80`, `--color-ink-50`, `--font-sans`.

**States**:
- Default: title in ink, category in accent, meta in ink 50%
- Hover: title link turns La Zona Red
- Focus: global `:focus-visible` 2px red outline

---

### 8. Archive Row (v2.0)

Table-like compact row for `archivio.html`. One row = date | title | category · author.

```
+------------------------------------------------------+
| 18 Dic 2026 | La città che aspetta | Politica · EM    |
+------------------------------------------------------+
```

**Anatomy**: `ul.archive-list` (2px ink top border) → `li.archive-row`
(grid: `8rem 1fr auto` from `--break-md` up; stacked below) containing
`.archive-row-date`, `.archive-row-title` (link), `.archive-row-meta`.

**Tokens used**: `--space-md`, `--space-xxs`, `--border-thin`, `--border-medium`,
`--color-warm-gray`, `--color-ink`, `--text-md`, `--text-xs`, `--color-ink-50`,
`--font-sans`.

**States**:
- Default: static row, warm-gray bottom border
- Hover: title link turns La Zona Red (row itself has no background change)
- Focus: global `:focus-visible` 2px red outline

---

### 9. Author Card (v2.0)

Author introduction block: monogram avatar, name, role, bio.

```
+--------------------------------------------------+
| +----+  REDAZIONE · POLITICA                     |
| | EM |  Elena Mancuso                             |
| +----+  Scrive di periferie, lavoro e...         |
+--------------------------------------------------+
```

**Anatomy**: `.author-card` → `.author-card-avatar` (warm-gray square,
serif initials in accent) + `.author-card-role` (uppercase sans, ink 50%),
`.author-card-name` (serif bold), `.author-card-bio` (ink 80%,
`--measure-narrow`).

**Tokens used**: `--space-md`, `--space-xxs`, `--space-xl` (avatar size),
`--border-thin`, `--color-warm-gray`, `--color-accent`, `--text-lg`,
`--text-md`, `--text-xs`, `--color-ink-50`, `--color-ink-80`,
`--measure-narrow`, `--font-serif`, `--font-sans`.

**States**: non-interactive. Links placed inside follow the global
hover/focus states.

---

### 10. Search Result & Search Form (v2.0)

Search demo on `ricerca.html`: a form plus a results container that
reuses the documented `.article-card`. `js/search.js` (progressive
enhancement, no framework) reads the `?q=` GET parameter, filters the demo
cards by their text content and image `alt` attributes and updates
`.search-result-summary`. Without
JavaScript the page shows the full demo list, clearly labeled as a static
demo.

```
+--------------------------------------------------+
|  [ Cerca negli articoli…          ]  [ CERCA ]  |
|                                                  |
|  N risultati per «q» — demo statica, ordinati per data |
|                                                  |
|  [ article-card ]  [ article-card ] ...          |
+--------------------------------------------------+
```

**Anatomy**: `form.search-form` (`.search-input` + `.search-submit`),
`.search-result-summary` (meta line), `div.search-results` wrapping
`.article-card` items.

**Tokens used**: `--measure`, `--space-xxs`, `--space-xs`, `--space-md`,
`--space-lg`, `--border-thin`, `--color-warm-gray`, `--color-paper`,
`--color-ink`, `--color-ink-50`, `--color-accent`, `--color-accent-light`,
`--color-accent-dark`, `--text-md`, `--text-xs`, `--font-serif`, `--font-sans`.

**States**:
- Input default: paper background, warm-gray border
- Input focus: accent border + 2px red `:focus-visible` outline
- Submit default: La Zona Red background, paper text
- Submit hover: `--color-accent-light`
- Submit active: `--color-accent-dark`
- Result cards: inherit all documented `.article-card` states

---

### 11. Error State (v2.0)

Used by `404.html`. Centered, quiet, typographic — no illustration.

```
+--------------------------------------------------+
|                                                  |
|                    404                           |
|         Questa pagina non esiste                 |
|   Il link che hai seguito non porta da...        |
|                                                  |
|   Torna all'inizio · Cerca · Archivio            |
+--------------------------------------------------+
```

**Anatomy**: `.error-state` → `.error-state-code` (decorative, `--text-5xl`,
warm gray, `aria-hidden`), `.error-state-title` (`--text-2xl`),
`.error-state-message` (ink 80%, `--measure-narrow`), recovery links.

**Tokens used**: `--space-3xl`, `--space-md`, `--space-sm`, `--space-lg`,
`--text-5xl`, `--text-2xl`, `--color-warm-gray`, `--color-ink-80`,
`--measure-narrow`, `--font-serif`.

**States**: static. Recovery links follow the global hover (`--color-accent`)
and `:focus-visible` outline states.

---

### 12. Feed Link (v2.0)

Small uppercase sans link for RSS / subscription entry points, used in the
footer of every page, on `poesia.html`, `archivio.html` and the colophon.

**Anatomy**: `a.feed-link` (Source Sans 3, `--text-xs`, 600, uppercase,
0.05em tracking, ink 50%).

**Tokens used**: `--font-sans`, `--text-xs`, `--color-ink-50`,
`--color-accent`.

**States**:
- Default: ink 50%
- Hover: La Zona Red
- Focus: global `:focus-visible` 2px red outline

---

## Animation & Micro-Interactions

### Principles
- **Subtle**: Animations should be barely noticeable, enhancing rather than distracting
- **Purposeful**: Every animation serves readability or navigation
- **Performance**: Only animate `transform` and `opacity` properties

### Specific Animations

1. **Page Load**: Fade in from paper color to content (0.5s ease-out)
2. **Navigation**: Slide down from top on scroll reveal (0.3s ease-out)
3. **Link Hover**: Underline grows from the left, `width` 0 → 100% on `.link-underline::after` (0.2s ease-out)
4. **Image Load**: Fade in with slight scale up (0.4s ease-out)
5. **Mobile Drawer**: Slide in from left with overlay fade (0.3s ease-out)
6. **List Reveal (v2.0)**: list containers (`.article-grid`, `.section-list`,
   `.archive-list`, `.search-results`, `.poetry-container`) fade/slide up as a
   single unit when they enter the viewport (Intersection Observer on the
   container only — never on individual cards). Skipped entirely under
   `prefers-reduced-motion`

### CSS Keyframes
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { 
    opacity: 0;
    transform: translateY(20px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
}

```

---

## Responsive Breakpoints

```css
:root {
  --break-sm: 640px;
  --break-md: 768px;
  --break-lg: 1024px;
  --break-xl: 1280px;
}

/* Mobile-first approach */
@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
```

The breakpoint tokens are documentation constants; media queries reference
the pixel values directly (CSS media queries cannot read custom properties).
All component breakpoints in `css/main.css` use only these four values.

### Layout Adaptations

| Breakpoint | Layout |
|------------|--------|
| < 640px | Single column, full-width, mobile nav drawer |
| 640px - 768px | Single column, slightly wider margins |
| 768px - 1024px | Two-column for article lists |
| 1024px - 1280px | Three-column grid for some sections |
| > 1280px | Full 12-column grid, constrained to 1200px |

---

## Accessibility

### Typography
- **Minimum Body Size**: 16px (1rem)
- **Line Height**: Minimum 1.5 for body copy
- **Contrast**: AA compliance minimum (4.5:1 for text)

### Color
- **Ink on Paper**: 15:1 contrast ratio (excellent)
- **Red on Paper**: 6.5:1 contrast ratio (AAA for large text)
- **Red on Ink**: 4.8:1 contrast ratio (AA for normal text)

### Navigation
- **Keyboard**: All interactive elements keyboard-accessible
- **Focus States**: Visible focus indicators (2px red outline)
- **Skip Links**: Hidden skip-to-content link

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Implementation Notes

### File Structure
```
mistral/
├── index.html                  # Homepage (hero + sections)
├── articolo.html               # Article template (v2.0)
├── prosa.html                  # Section page (v2.0)
├── poesia.html                 # Section page (v2.0)
├── politica.html               # Section page (v2.0)
├── archivio.html               # Archive rows (v2.0)
├── autore.html                 # Author card + articles (v2.0)
├── chi-siamo.html              # Mission, redazione, colophon (v2.0)
├── ricerca.html                # Search demo, client-side ?q= filter (v2.0)
├── 404.html                    # Error state (v2.0)
├── feed.xml                    # Static RSS 2.0 feed (v2.0)
├── css/
│   └── main.css                # All styles: tokens + components
├── js/
│   ├── main.js                 # Nav, smooth scroll, list reveal observer
│   ├── override.js             # Shared presentation override (?font= / ?bg=)
│   └── search.js               # Client-side ?q= filter for the search demo
└── docs/
    ├── design-system.md
    └── visual-style-guide.md
```

Photos live in the shared repo folder `../assets/img/`
(`periferia.jpg` 1126×904, `finestre-notte.jpg` 1260×637,
`mani-macchine.jpg` 1200×900, `mare-inverno.jpg` 800×1000) and are referenced
with explicit `width`/`height` attributes to prevent layout shift.

### Performance
- **Fonts**: preconnect to Google Fonts, one stylesheet request for Newsreader, EB Garamond, Libre Baskerville, Source Sans 3
- **Images**: Lazy loading, modern formats (WebP with JPEG fallback)
- **Critical CSS**: Inline above-the-fold styles
- **JavaScript**: Defer non-critical scripts

---

## Brand Assets

### Wordmark
- **Primary**: Newsreader Bold (`--font-serif` at 700)
- **Fallback**: System serif bold
- **Minimum Size**: 24px for readability
- **Clear Space**: 0.5x width on all sides

### Logo Variations
1. **Full**: "LA ZONA" + subtitle "Rivista letteraria e politica"
2. **Short**: "LA ZONA" only
3. **Icon**: Custom threshold/doorway symbol (optional)

---

## Editorial Guidelines

### Image Selection
- **Style**: Observational documentary, industrial landscapes, candid portraits
- **Mood**: Melancholic, contemplative, authentic
- **Color**: Desaturated, warm undertones
- **Avoid**: Stock photography, staged shots, bright colors

### Article Metadata
- **Required**: Author, Date, Category, Reading Time
- **Optional**: Tags, Issue Number, Translation credits

### Poetry Formatting
- **Line Breaks**: Preserve exactly as submitted
- **Indentation**: Use CSS `text-indent` or margin
- **Stanzas**: Separate with `margin-bottom: 1.5em`
- **Special Characters**: Ensure proper rendering of accents, ligatures

---

## Future Considerations

- **Print Stylesheet**: For PDF generation or print-on-demand
- **Dark Mode**: Optional, using deep brown background with warm paper
- **Newsletter Integration**: Minimalist email design matching web
- **Archive Design**: Grid of past issues with visual consistency

---

*Document Version: 2.0*  
*Last Updated: December 2026*  
*Status: Implemented — tokens and components in sync with css/main.css*
