# La Zona Rivista — Visual Style Guide

*Guida visiva rapida per la rivista letteraria e politica*

---

## Quick Reference

### Color Palette

```
PAPER BACKGROUND
├── Primary:   #E6DED4  (Warm paper beige)
└── Texture:   CSS-only noise overlay (2% opacity)

INK (Text)
├── Primary:   #1a1a1a  (Deep black)
├── 80%:       #4a4a4a  (Dark gray)
└── 50%:       #8a8a8a  (Medium gray)

ACCENT (La Zona Red)
├── Primary:   #8b2635  (Deep burgundy)
├── Light:     #a54857  (Hover state)
└── Dark:      #6b1e2a  (Active state)

NEUTRALS
├── Warm Gray: #e8e0d5  (Borders, dividers)
└── Deep Brown: #3a2e28 (Dark accents)
```

**Visual Swatches** (values from the `:root` tokens in `css/main.css`):

| Color | Hex | Usage |
|-------|-----|-------|
| Paper | `#E6DED4` | Background |
| Ink | `#1a1a1a` | Primary text |
| La Zona Red | `#8b2635` | Accent |
| Warm Gray | `#e8e0d5` | Borders |

---

## Typography Scale

### Font Families
```
Serif (Body & Headlines):
├── Primary: Newsreader
└── Fallback: EB Garamond, Georgia, Times New Roman

Sans-Serif (UI Only):
├── Primary: Source Sans 3
└── Fallback: Helvetica, Arial
```

### Type Scale (Modular Scale: 1.250 Major Third)

```
Masthead:        3rem - 8rem     (clamp)
Section Title:   1.5rem - 2.5rem (clamp)
Article Title:   1.75rem - 3rem  (clamp)
H1:              2.5rem - 5rem   (clamp)
H2:              2rem - 4rem    (clamp)
H3:              1.75rem - 3rem (clamp)
Body:            16px - 18px     (clamp)
Poetry:          1.1rem - 1.3rem (clamp)
UI Text:         0.875rem - 1rem (clamp)
Meta:            0.75rem - 0.875rem
```

### Line Heights
```
Body Copy:       1.65
Poetry:          1.8
Headlines:       1.1 - 1.15
Pull Quotes:     1.3
UI Text:         1.5
```

### Letter Spacing
```
Body Copy:       0.01em
Headlines:       -0.01em to -0.02em
UI Text:         0.05em (uppercase)
Meta:            0.02em
```

---

## Layout Grid

### Breakpoints
```
Mobile:      < 640px
Tablet:      640px - 768px
Desktop S:   768px - 1024px
Desktop M:   1024px - 1280px
Desktop L:   > 1280px
```

### Container
```
Max Width:      1200px
Desktop Margin: 60px
Mobile Margin:  20px
Gutter:         40px (desktop), 20px (mobile)
```

### Column Grid
```
Desktop:       12-column asymmetric grid
Tablet:        2-column for article lists
Mobile:        Single column, full-width
```

### Optimal Measure
```
Body Text:     ~65 characters per line
Poetry:        ~50 characters per line (centered)
```

---

## Component Anatomy

### Masthead
```
+--------------------------------------------------+
|                                                  |
|  LA ZONA                                          |
|  -----------------------                         |
|  Prosa  Poesia  Politica  Archivio  Info          |
|                                                  |
+--------------------------------------------------+
└─ Sticky on scroll (desktop)
└─ Collapses to hamburger (mobile)
└─ Wordmark: Newsreader Bold (--font-serif at 700)
└─ Nav: Source Sans 3, uppercase, 0.05em tracking
```

### Hero Feature
```
+--------------------------------------------------+
|                                                  |
|  [Featured Image - Optional, 50-60% width]       |
|                                                  |
|  CATEGORY                                        |
|  ┌─────────────────────────────────────────────┐ |
|  │  Massive Serif Headline (4-5rem)            │ |
|  │  By Author Name (italic)                    │ |
|  │  Date · Reading Time                         │ |
|  └─────────────────────────────────────────────┘ |
|                                                  |
|  Standfirst / Excerpt (larger body)            |
|                                                  |
|  [Read More →]                                   |
|                                                  |
+--------------------------------------------------+
└─ Min-height: 100vh - nav height
└─ Image: Observational, melancholic, film-like
└─ Category: Accent color (#8b2635)
```

### Article Card
```
+--------------------------------------------------+
|  [Image 4:3 or 16:9]                             |
|  ┌─────────────────────────────────────────────┐ |
|  │  Category (accent color)                    │ |
|  │  H3 Title (1.75-3rem)                       │ |
|  │  Author (italic)                            │ |
|  │  Excerpt...                                │ |
|  │  Date · Reading Time                        │ |
|  │  [Read →]                                  │ |
|  └─────────────────────────────────────────────┘ |
+--------------------------------------------------+
└─ Image: Thin warm gray border (1px #e8e0d5)
└─ Read link: Accent color, uppercase
└─ Hover: Underline grows from the left (width 0 → 100%)
```

### Poetry Block
```
+--------------------------------------------------+
|                                                  |
|  POESIA                                          |
|  ─────────────────────────────────────────────  |
|                                                  |
|  [Poem Title in Italic]                          |
|  by Poet Name (italic)                           |
|                                                  |
|  Verse line one                                  |
|  Verse line two                                   |
|                                                  |
|  [Stanza break: 1.5em margin]                   |
|                                                  |
+--------------------------------------------------+
└─ Max-width: 50ch
└─ Centered in container
└─ Font: Newsreader, 1.1-1.3rem, 1.8 line-height
└─ First line can be accent-colored for emphasis
```

### Pull Quote
```
+--------------------------------------------------+
|                                                  |
|  ┌─────────────────────────────────────────────┐ |
|  │  “Significant passage that deserves           │ |
|  │   special attention and contemplation.”      │ │
|  │                                              │ │
|  │  — Author Name                               │ │
|  └─────────────────────────────────────────────┘ |
|                                                  |
+--------------------------------------------------+
└─ Left border: 2px solid #8b2635
└─ Font: Newsreader Italic, --text-2xl
└─ Attribution: Source Sans 3, 0.875rem, #8a8a8a
```

### Section Header
```
+--------------------------------------------------+
|                                                  |
|  ─────────────────── POLITICA ─────────────────── |
|                                                  |
+--------------------------------------------------+
└─ Divider lines: 1px solid #e8e0d5
└─ Title: Newsreader, --text-xl, accent color
└─ Letter-spacing: 0.1em
└─ Margin-bottom: 3rem (xl)
```

### Footer
```
+--------------------------------------------------+
|                                                  |
|  LA ZONA              Archivio  Collabora  Info    |
|  Rivista letteraria e politica                   |
|                                                  |
+--------------------------------------------------+
└─ Top border: 1px solid #e8e0d5
└─ Wordmark: Same as masthead
└─ Tagline: Italic, #8a8a8a
└─ Links: Uppercase, #8a8a8a, hover to #8b2635
```

---

### Section List (v2.0)
```
──────────────────────────────────────────
COMMENTO
Il linguaggio perduto della sinistra
Come la sinistra ha smarrito la capacità...
di Marco Revelli · 10 Dic 2026 · 6 min
──────────────────────────────────────────
```
└─ Vertical entries, warm-gray 1px separators
└─ Category: Source Sans 3, uppercase, #8b2635
└─ Title: serif, `--text-lg`; hover → #8b2635
└─ Meta: `--text-xs`, #8a8a8a

### Archive Row (v2.0)
```
18 Dic 2026 │ La città che aspetta │ Politica · E. Mancuso
──────────────────────────────────────────────────────
```
└─ Grid `8rem 1fr auto` from 768px, stacked on mobile
└─ List top border: 2px #1a1a1a; rows: 1px #e8e0d5
└─ Title link hover → #8b2635

### Author Card (v2.0)
```
+--------------------------------------------------+
| [EM]  REDAZIONE · POLITICA                       |
|       Elena Mancuso                              |
|       Scrive di periferie, lavoro e...           |
+--------------------------------------------------+
```
└─ Avatar: warm-gray square, serif initials in #8b2635
└─ Bio: ink 80%, max-width `--measure-narrow` (50ch)
└─ Static component (non-interactive)

### Search Result & Search Form (v2.0)
```
[ Cerca negli articoli…          ] [ CERCA ]
N risultati per «q» — demo statica, ordinati per data
[ article-card ] [ article-card ] [ article-card ]
```
└─ Input: paper bg, 1px #e8e0d5; focus → #8b2635 border + outline
└─ Submit: #8b2635 bg → hover #a54857 → active #6b1e2a
└─ Results reuse the documented `.article-card`
└─ `js/search.js` filters the demo cards (text + image `alt`) from the `?q=` GET parameter
└─ Without JavaScript the full demo list is shown, labeled as a static demo

### Error State (v2.0)
```
        404   (warm gray, --text-5xl)
  Questa pagina non esiste
  Il link che hai seguito non porta...
  Torna all'inizio · Cerca · Archivio
```
└─ Centered, typographic, no illustration
└─ Message: ink 80%, `--measure-narrow`
└─ Recovery links: global hover/focus states

### Feed Link (v2.0)
```
RSS
```
└─ Source Sans 3, `--text-xs`, 600, uppercase, 0.05em
└─ Default #8a8a8a → hover #8b2635

## Photography Guidelines

### Style
- **Genre**: Observational documentary, industrial-poetic
- **Mood**: Melancholic, contemplative, authentic
- **Composition**: Rule of thirds, negative space, candid moments

### Treatment
- **Color**: Desaturated, warm undertones
- **Contrast**: Medium, not harsh
- **Grain**: Film-like, subtle
- **Borders**: Thin warm gray (1px #e8e0d5)

### Aspect Ratios
- **Hero**: 16:9 or 3:2
- **Article Cards**: 4:3 or 16:9
- **Full-bleed**: Any, but maintain consistency within section

### Subject Matter
- Industrial landscapes (abandoned factories, docks)
- Urban scenes (empty streets, architectural details)
- Portraits (candid, thoughtful expressions)
- Nature (overcast skies, barren trees, water)

### Avoid
- Bright, saturated colors
- Stock photography aesthetic
- Staged or posed shots
- Busy, cluttered compositions

---

## Iconography & Graphics

### Principles
- **Minimal**: Use sparingly
- **Subtle**: Should not compete with typography
- **Consistent**: Match the warm, analog aesthetic

### Allowed Elements
- Thin dividing lines (1px)
- Subtle texture overlays
- Custom wordmark (optional)

### Avoid
- Icons (use text labels instead)
- Illustrations
- Decorative patterns
- Gradients
- Shadows

---

## Animation Guidelines

### Principles
- **Subtle**: Barely noticeable, enhances readability
- **Purposeful**: Serves navigation or content hierarchy
- **Performance**: Only animate `transform` and `opacity`

### Specific Animations

| Element | Animation | Duration | Trigger |
|---------|-----------|----------|---------|
| Page Load | Fade in | 0.5s | On load |
| List container (`.reveal`) | Slide up + fade | 0.6s | Intersection Observer |
| Link Underline | Grow from the left (`.link-underline::after`) | 0.2s | Hover |
| Mobile Drawer | Slide from left | 0.3s | Click |

### Reveal scope (v2.0)
- The Intersection Observer watches **list containers only**
  (`.article-grid`, `.section-list`, `.archive-list`, `.search-results`,
  `.poetry-container`) — never individual cards
- Each container animates as a single unit (no per-card staggering)
- Containers carry the `reveal` class; the hidden state only applies when
  `html.js` is set, so content stays visible without JavaScript
- **`prefers-reduced-motion`**: the observer is skipped entirely in JS, and
  the CSS forces `.reveal` containers fully visible (`animation: none`,
  `opacity: 1`)

### Reduced Motion
- Respect `prefers-reduced-motion`
- All animations disabled when reduced motion preferred

---

## Accessibility Checklist

### Typography
- [ ] Minimum body size: 16px
- [ ] Line height: Minimum 1.5
- [ ] Contrast: AA minimum (4.5:1)

### Color
- [ ] Ink on Paper: 15:1 ✓
- [ ] Red on Paper: 6.5:1 ✓
- [ ] Red on Ink: 4.8:1 ✓

### Navigation
- [ ] Keyboard accessible
- [ ] Focus states visible (2px red outline)
- [ ] Skip to content link (hidden but accessible)

### Structure
- [ ] Semantic HTML (header, nav, main, section, article, footer)
- [ ] Proper heading hierarchy
- [ ] ARIA labels where needed

---

## Brand Assets

### Wordmark
```
Primary:    "La Zona" in Newsreader Bold
Subtitle:   "Rivista letteraria e politica" (optional)
Clear Space: 0.5x width on all sides
Minimum Size: 24px for readability
```

### Logo Variations
1. **Full**: Wordmark + subtitle
2. **Short**: Wordmark only
3. **Icon**: Custom threshold/doorway symbol (optional, for social media)

### Color Usage
- **Primary**: Black (#1a1a1a) on paper (#E6DED4)
- **Accent**: Red (#8b2635) for emphasis
- **Reverse**: Paper on black (for dark mode, if implemented)

---

## File Organization

```
mistral/
├── index.html                    # Main HTML file
├── css/
│   ├── main.css                 # Primary styles
│   ├── typography.css           # Type-specific rules
│   ├── layout.css               # Grid and layout
│   ├── components.css           # Reusable components
│   └── animations.css           # Motion and transitions
├── js/
│   └── main.js                  # Navigation and interactions
├── images/
│   ├── hero-feature.jpg        # Hero images
│   ├── article-*.jpg            # Article images
│   └── noise.png                # Paper texture
└── fonts/
    └── (self-hosted if needed)
```

---

## Quality Assurance Checklist

### Before Launch
- [ ] All fonts loaded (preconnect + single stylesheet: Newsreader, EB Garamond, Libre Baskerville, Source Sans 3)
- [ ] Images optimized (WebP with JPEG fallback)
- [ ] Lazy loading implemented
- [ ] Critical CSS inlined
- [ ] JavaScript deferred
- [ ] Responsive at all breakpoints
- [ ] Print stylesheet tested
- [ ] Accessibility audit passed
- [ ] Performance: Lighthouse score > 90
- [ ] Cross-browser tested (Chrome, Firefox, Safari, Edge)

### Content Review
- [ ] All articles have proper metadata
- [ ] Poetry formatting preserved
- [ ] Images have descriptive alt text
- [ ] Links have meaningful text
- [ ] Reading times calculated accurately

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2024 | Initial style guide for Classic Mid-Century direction |
| 2.0 | December 2026 | Added Section List, Archive Row, Author Card, Search Result, Error State, Feed Link; article-page patterns; reveal animation moved to list containers only; token extensions `--text-5xl` and `--measure-narrow` |

---

*Document maintained by: Design Team*  
*Last Updated: December 2026*  
*Next Review: Q1 2027*
