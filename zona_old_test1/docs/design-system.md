# Soglia — Design System

*Un magazine letterario-politico italiano indipendente*

---

## Core Identity

**Soglia** (Threshold) embodies the intellectual quiet at the boundary between thought and action. The design must feel like a carefully typeset printed quarterly—serious, contemplative, precise—while maintaining the accessibility and fluidity of digital reading.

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
| **Paper** | `#f8f5f0` | Background (warm off-white) |
| **Ink** | `#1a1a1a` | Body text, primary type |
| **Ink 80%** | `#4a4a4a` | Secondary text, captions |
| **Ink 50%** | `#8a8a8a` | Meta, dates, subtle labels |

### Accent
| Name | Hex | Usage |
|------|-----|-------|
| **Soglia Red** | `#8b2635` | Section dividers, interactive elements, highlights |
| **Soglia Red Light** | `#a54857` | Hover states |
| **Soglia Red Dark** | `#6b1e2a` | Active states |

### Neutral Extensions
| Name | Hex | Usage |
|------|-----|-------|
| **Warm Gray** | `#e8e0d5` | Subtle borders, dividers |
| **Deep Brown** | `#3a2e28` | Footers, dark accents |

---

## Typography

### Typefaces

**Primary Serif**: *EB Garamond* (Google Fonts)
- Weights: 400 (Regular), 500 (Medium), 700 (Bold)
- Styles: Normal, Italic
- Character: Classic, readable, slightly condensed proportions

**Secondary Serif**: *Lora* (Google Fonts) - Fallback

**Sans-Serif for UI**: *Source Sans 3* (Google Fonts)
- Weights: 400, 600
- Usage: Navigation, buttons, meta labels ONLY

**Monospace for Code/Poetry**: *IBM Plex Mono* (Google Fonts)
- Usage: Poetry blocks with special formatting, code excerpts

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
}
```

### Typographic Hierarchy

| Element | Font | Size | Weight | Line Height | Letter Spacing |
|---------|------|------|--------|-------------|----------------|
| **Masthead (Soglia)** | EB Garamond | `clamp(3rem, 10vw, 8rem)` | 700 | 0.9 | -0.02em |
| **Section Headers** | EB Garamond | `clamp(2rem, 6vw, 4rem)` | 700 | 1.1 | -0.01em |
| **Article Titles (Hero)** | EB Garamond | `clamp(2.5rem, 8vw, 5rem)` | 500 | 1.15 | 0 |
| **Article Titles** | EB Garamond | `clamp(1.75rem, 5vw, 3rem)` | 500 | 1.2 | 0 |
| **Poetry Titles** | EB Garamond Italic | `clamp(1.5rem, 4vw, 2.5rem)` | 400 | 1.3 | 0.01em |
| **Body Copy** | EB Garamond | `var(--text-base)` | 400 | 1.65 | 0.01em |
| **Poetry Body** | EB Garamond | `clamp(1.1rem, 2vw, 1.3rem)` | 400 | 1.8 | 0 |
| **Pull Quotes** | EB Garamond | `clamp(1.5rem, 4vw, 2.5rem)` | 400 | 1.3 | -0.01em |
| **Navigation** | Source Sans 3 | `clamp(0.875rem, 2vw, 1rem)` | 600 | 1.5 | 0.05em |
| **Meta Labels** | Source Sans 3 | `var(--text-xs)` | 400 | 1.5 | 0.05em |
| **Captions** | Source Sans 3 | `var(--text-sm)` | 400 | 1.5 | 0 |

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
|  SECTION: POLITICA                                |
|  +--------------------------------------------+  |
|  | Article 1 | Article 2 | Article 3       |  |
|  +--------------------------------------------+  |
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
|  FOOTER                                          |
+--------------------------------------------------+
```

---

## Visual Language

### Paper Texture
- Subtle noise overlay: `background: #f8f5f0 url('noise.png') repeat`
- Opacity: 2-3% for digital paper feel
- Alternative: CSS-only noise using gradients

### Photography Style
- **Subject**: Observational, industrial-poetic, slightly melancholic
- **Treatment**: Desaturated, warm tones, film-like grain
- **Composition**: Rule of thirds, negative space, candid moments
- **Aspect Ratios**: 3:2, 4:3, 16:9 (mixed for organic feel)
- **Borders**: Thin warm gray border (1px `#e8e0d5`)

### Borders & Dividers
- **Section Dividers**: 1px solid `#8b2635` (Soglia Red) with 80px margin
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
|  SOGLIA                                          |
|  -----------------------                         |
|  Politica  Prosa  Poesia  Archivio  Info          |
|                                                  |
+--------------------------------------------------+
```

- **Wordmark**: Custom or EB Garamond Bold at massive scale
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
|  ☰  SOGLIA                           [Search]      |
+--------------------------------------------------+
|                                                  |
|  [Drawer opens from left]                         |
|  +--------------------------------------------+  |
|  | Politica                                      |  |
|  | Prosa                                         |  |
|  | Poesia                                        |  |
|  | Archivio                                      |  |
|  | Info                                          |  |
|  +--------------------------------------------+  |
+--------------------------------------------------+
```

---

## Animation & Micro-Interactions

### Principles
- **Subtle**: Animations should be barely noticeable, enhancing rather than distracting
- **Purposeful**: Every animation serves readability or navigation
- **Performance**: Only animate `transform` and `opacity` properties

### Specific Animations

1. **Page Load**: Fade in from paper color to content (0.5s ease-out)
2. **Navigation**: Slide down from top on scroll reveal (0.3s ease-out)
3. **Link Hover**: Underline grows from center (0.2s ease-out)
4. **Image Load**: Fade in with slight scale up (0.4s ease-out)
5. **Mobile Drawer**: Slide in from left with overlay fade (0.3s ease-out)
6. **Section Scroll**: Section headers fade in as they enter viewport (Intersection Observer)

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

@keyframes underlineGrow {
  from { 
    width: 0;
    left: 50%;
    transform: translateX(-50%);
  }
  to { 
    width: 100%;
    left: 0;
    transform: none;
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
soglia/
├── index.html
├── css/
│   ├── main.css
│   ├── typography.css
│   ├── layout.css
│   ├── components.css
│   └── animations.css
├── js/
│   ├── main.js
│   └── navigation.js
├── images/
│   ├── hero-feature.jpg
│   ├── article-1.jpg
│   └── noise.png
└── fonts/
    └── (self-hosted if needed)
```

### Performance
- **Fonts**: Preload EB Garamond and Source Sans 3
- **Images**: Lazy loading, modern formats (WebP with JPEG fallback)
- **Critical CSS**: Inline above-the-fold styles
- **JavaScript**: Defer non-critical scripts

---

## Brand Assets

### Wordmark
- **Primary**: EB Garamond Bold, custom kerning
- **Fallback**: System serif bold
- **Minimum Size**: 24px for readability
- **Clear Space**: 0.5x width on all sides

### Logo Variations
1. **Full**: "SOGLIA" + subtitle "Rivista letteraria e politica"
2. **Short**: "SOGLIA" only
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

*Document Version: 1.0*  
*Last Updated: 2024*  
*Status: Draft for Implementation*
