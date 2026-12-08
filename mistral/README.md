# La Zona Rivista

> *Un magazine indipendente italiano di prosa, poesia e politica*

---

## Overview

**La Zona Rivista** is an independent Italian literary-political magazine designed with a serious, contemplative tone. It focuses on politics, prose, and contemporary poetry, evoking the feel of a carefully typeset printed quarterly.

This repository contains the complete design system, visual style guide, and front-end implementation for the magazine's digital presence.

---

## Project Structure

```
mistral/
├── index.html                    # Homepage (hero + sections)
├── articolo.html                 # Article template (v2.0)
├── prosa.html                    # Section page (v2.0)
├── poesia.html                   # Section page (v2.0)
├── politica.html                 # Section page (v2.0)
├── archivio.html                 # Archive rows (v2.0)
├── autore.html                   # Author card + articles (v2.0)
├── chi-siamo.html                # Mission, redazione, colophon (v2.0)
├── ricerca.html                  # Search demo, client-side ?q= filter (v2.0)
├── 404.html                      # Error state (v2.0)
├── feed.xml                      # Static RSS 2.0 feed (v2.0)
├── README.md                     # This file
├── css/
│   └── main.css                  # Tokens + components (already external)
├── js/
│   ├── main.js                   # Nav, smooth scroll, list reveal (already external)
│   ├── override.js               # Override condiviso della presentazione (?font= / ?bg=)
│   └── search.js                 # Client-side ?q= filter for the search demo
├── images/                       # Optional local images (photos live in ../assets/img/)
└── docs/
    ├── design-system.md         # Complete design system specification
    └── visual-style-guide.md     # Quick reference visual guide
```

---

## Presentazione: font e fondo carta

Come nelle altre versioni della rivista, la presentazione è controllata da un
contratto condiviso, applicato da `js/override.js` (caricato nel `<head>` di
ogni pagina, prima della prima pittura):

- Default: Newsreader come serif di lettura, fondo carta beige `#E6DED4`
  (token `--font-serif` e `--color-paper` in `css/main.css`).
- `?font=Newsreader|EB Garamond|Libre Baskerville` cambia il serif di lettura.
- `?bg=%23rrggbb` cambia il fondo carta (solo esadecimale a sei cifre).

Gli override scrivono tutte le varianti di nome dei token
(`--font-body`, `--font-serif`, `--serif`, `--font-display` e
`--color-bg`, `--paper`, `--color-paper`, `--page`, `--cream`, `--reading`)
 così funzionano anche se una pagina usa una convenzione diversa.

---

## Style Direction

This implementation uses the **Classic Mid-Century European Literary Magazine** style, inspired by:
- *Il Mulino* (Italy)
- *Les Temps Modernes* (France)
- Traditional European intellectual journals

### Key Characteristics
- Warm paper-like background (#E6DED4)
- Deep burgundy accent color (#8b2635)
- Newsreader for serif typography
- Source Sans 3 for UI elements only
- Generous whitespace and clear hierarchy
- Observational, melancholic photography

---

## Quick Start

### Viewing the Design

Simply open `index.html` in any modern browser:

```bash
# Option 1: Direct file opening
explorer mistral/index.html  # Windows
open mistral/index.html     # macOS
xdg-open mistral/index.html # Linux

# Option 2: Local server (recommended)
python -m http.server 8000 --directory mistral
# Then visit: http://localhost:8000

# Option 3: Node.js
npx http-server mistral -p 8000
```

### Development Setup

To work with the code:

1. **Clone or download** this repository
2. **Run development server**:
   ```bash
   # Simple Python server (from the repository root)
   python -m http.server 8000
   # Then visit: http://localhost:8000/mistral/

   # Or with live reload (requires npm)
   npx live-server mistral
   ```

No build step is required: `css/main.css` and `js/main.js` are already
external files linked from every page.

---

## Design System

The complete design system is documented in `docs/design-system.md`. Here's a quick overview:

### Color Palette

| Name | Hex | Usage |
|------|-----|-------|
| Paper | `#E6DED4` | Background |
| Ink | `#1a1a1a` | Primary text |
| Ink 80% | `#4a4a4a` | Secondary text |
| Ink 50% | `#8a8a8a` | Meta text |
| **La Zona Red** | `#8b2635` | Accent, dividers |
| La Zona Red Light | `#a54857` | Hover states |
| La Zona Red Dark | `#6b1e2a` | Active states |
| Warm Gray | `#e8e0d5` | Borders, subtle dividers |
| Deep Brown | `#3a2e28` | Dark accents |

### Typography

| Element | Font | Size Range | Line Height |
|---------|------|------------|-------------|
| Masthead | Newsreader Bold | clamp(1.5rem, 4vw, 2.5rem) | 1.65 |
| Section Titles | Newsreader | var(--text-xl) | 1.15 |
| Article Titles | Newsreader | var(--text-4xl) | 1.15 |
| Body Copy | Newsreader | 16px - 18px | 1.65 |
| Poetry | Newsreader | 1.1rem - 1.3rem | 1.8 |
| UI Text | Source Sans 3 | var(--text-xs) | 1.5 |

### Layout

- **Container Max Width**: 1200px
- **Desktop Margins**: 60px
- **Mobile Margins**: 20px
- **Optimal Measure**: ~65 characters per line
- **Poetry Measure**: ~50 characters per line

---

## Implementation Details

### HTML Structure

Every page (`index.html`, `articolo.html`, the section pages, `archivio.html`,
`autore.html`, `chi-siamo.html`, `ricerca.html`, `404.html`) shares the same
masthead (including the Ricerca link), footer and RSS link, and links the
same `css/main.css` and `js/main.js` (plus `js/search.js` on `ricerca.html`).
The HTML provides:

- Semantic HTML5 structure
- Responsive design (mobile-first)
- CSS Custom Properties for easy theming
- External JavaScript for navigation and list-reveal animations
- Preconnected Google Fonts (Newsreader, EB Garamond, Libre Baskerville, Source Sans 3)

### CSS Features

- **Modular Scale**: 1.250 major third for typography (with documented
  `--text-5xl` extension)
- **Measures**: `--measure` (~65ch body) and `--measure-narrow` (50ch poetry)
- **Responsive Grid**: 12-column asymmetric layout
- **Component Library**: article hero/body, section list, archive rows,
  author card, search form + results, error state, feed link — all token-driven
- **Paper Texture**: Subtle noise overlay
- **Animations**: Fade-in, container-level slide-up reveal, underline growth
- **Reduced Motion**: Respects user preferences (observer skipped, containers
  forced visible)
- **Print Styles**: Optimized for printing

### JavaScript Features

- Mobile navigation drawer with overlay
- Smooth scroll for in-page anchor links
- Intersection Observer for scroll animations on **list containers only**
  (`.reveal` class), skipped entirely under `prefers-reduced-motion`
- Client-side search filter (`js/search.js`, ricerca.html only): reads the
  `?q=` GET parameter, filters the demo cards, updates the summary —
  progressive enhancement, no framework
- Keyboard navigation support (Escape to close drawer)

---

## Responsive Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| Mobile | < 640px | Single column, mobile nav drawer |
| Tablet | 640px - 768px | Single column, wider margins |
| Desktop S | 768px - 1024px | Two-column for article lists |
| Desktop M | 1024px - 1280px | Three-column grid |
| Desktop L | > 1280px | Full 12-column grid |

---

## Accessibility

The implementation follows WCAG guidelines:

- **Color Contrast**: AA minimum (4.5:1)
- **Keyboard Navigation**: All interactive elements accessible
- **Focus States**: Visible focus indicators
- **Semantic HTML**: Proper use of header, nav, main, section, article, footer
- **Reduced Motion**: Respects `prefers-reduced-motion`
- **Skip Links**: Hidden but accessible skip-to-content

---

## Performance

Optimizations include:

- Preconnected Google Fonts
- Override di presentazione condiviso (`js/override.js`), applicato prima della prima pittura
- Inline critical CSS
- Efficient animations (transform and opacity only)
- Responsive images (with aspect-ratio)
- Lazy loading ready (add `loading="lazy"` to images)

---

## Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Latest version recommended |
| Firefox | ✅ Full | Latest version recommended |
| Safari | ✅ Full | macOS and iOS |
| Edge | ✅ Full | Chromium-based |
| IE | ❌ None | Not supported |

---

## Customization

### Changing Style Direction

To change the visual style, modify the CSS variables in the `:root` selector:

```css
:root {
    /* Change accent color */
    --color-accent: #4a5d8c;  /* Blue instead of red */
    
    /* Change background */
    --color-paper: #f0f2f5;  /* Cooler tone */
    
    /* Change fonts */
    --font-serif: 'EB Garamond', serif;
    --font-sans: 'Inter', sans-serif;
}
```

### Alternative Style Directions

The design system supports these alternative styles:

1. **Contemporary Art-Book**: More radical typography, stronger asymmetry
2. **Scandinavian Quiet Modernism**: Cooler palette, extremely restrained
3. **New York Review of Books**: NYRB meets Italian provincial melancholy
4. **Soft Modernist + Brutalist Edge**: Clean lines with industrial feel
5. **Warm Letterpress**: Analog editorial feel
6. **Clean Swiss-Influenced**: Swiss design with Italian literary soul

---

## Content Guidelines

### Article Structure

Each article should include:
- Category (Politica, Prosa, Poesia)
- Title
- Author
- Date
- Reading time estimate
- Excerpt (for cards)
- Featured image (optional)

### Poetry Formatting

- Preserve exact line breaks
- Use increased line-height (1.8)
- Centered layout with ~50ch max width
- First line can be accent-colored

### Photography

- **Style**: Observational, industrial-poetic, melancholic
- **Treatment**: Desaturated, warm tones, film-like grain
- **Aspect Ratios**: 3:2, 4:3, or 16:9
- **Borders**: Thin warm gray (1px #e8e0d5)

---

## Development Workflow

### Adding New Pages

1. Copy `articolo.html` or a section page as the starting structure
2. Update metadata (title, description)
3. Add content using the documented components
4. Link from navigation if needed

### CSS/JS

`css/main.css` and `js/main.js` already exist as external files and are
linked from every page:

```html
<link rel="stylesheet" href="css/main.css">
<script src="js/main.js" defer></script>
```

Every new visual value must go through a CSS custom property from `:root` —
no raw hex values in component rules. If a component needs a size that does
not exist in the scale, extend the scale in `:root` and document the
extension in `docs/design-system.md` before using it.

### Build Process (Optional)

For advanced projects, consider:
- PostCSS for autoprefixing
- CSS custom properties polyfill
- JavaScript bundling (Rollup, Webpack)

---

## Testing

### Manual Testing

- [ ] Test on mobile (320px - 768px)
- [ ] Test on tablet (768px - 1024px)
- [ ] Test on desktop (1024px+)
- [ ] Test keyboard navigation
- [ ] Test with screen reader
- [ ] Test print stylesheet
- [ ] Test with reduced motion preference

### Automated Testing

```bash
# Lighthouse audit
npx lighthouse http://localhost:8000

# Accessibility audit
npx axe http://localhost:8000

# HTML validation
npx html-validate mistral/index.html
```

---

## Deployment

### Static Hosting Options

1. **GitHub Pages**: Free, simple
2. **Netlify**: Free, with CI/CD
3. **Vercel**: Free, with edge network
4. **Cloudflare Pages**: Free, fast
5. **Self-hosted**: Any static web server

### Deployment Steps (GitHub Pages)

```bash
# Initialize git (if not already)
git init

# Add files
git add .
git commit -m "Initial commit"

# Create GitHub repository and push
git remote add origin https://github.com/your-username/lazona-rivista.git
git push -u origin main

# Enable GitHub Pages in repository settings
# Select 'main' branch and '/ (root)' folder
```

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Make your changes
4. Test thoroughly
5. Commit your changes (`git commit -am 'Add some feature'`)
6. Push to the branch (`git push origin feature/your-feature`)
7. Open a Pull Request

---

## License

This design system and implementation is provided as-is for the La Zona magazine project. 

© 2024 La Zona Rivista

---

## Credits

- **Design Direction**: Classic Mid-Century European Literary
- **Typography**: Newsreader (default), EB Garamond e Libre Baskerville selezionabili, Source Sans 3 (Google Fonts)
- **Inspiration**: Il Mulino, Les Temps Modernes, European intellectual journals
- **Implementation**: HTML5, CSS3, Vanilla JavaScript

---

## Support

For questions or issues:
- Check the documentation in `docs/`
- Review the design system specification
- Consult the visual style guide

---

*Last Updated: December 2026*  
*Version: 2.0.0*
