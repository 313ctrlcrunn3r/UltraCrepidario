# Soglia — Rivista Letteraria e Politica

> *Un magazine indipendente italiano di cultura, politica e poesia*

---

## Overview

**Soglia** (Threshold) is an independent Italian literary-political magazine designed with a serious, contemplative tone. It focuses on politics, prose, and contemporary poetry, evoking the feel of a carefully typeset printed quarterly.

This repository contains the complete design system, visual style guide, and front-end implementation for the magazine's digital presence.

---

## Project Structure

```
soglia/
├── index.html                    # Main HTML implementation
├── README.md                     # This file
├── css/                          # CSS stylesheets (to be extracted)
├── js/                           # JavaScript files (to be extracted)
├── images/                       # Image assets
├── fonts/                        # Custom fonts (optional)
└── docs/
    ├── design-system.md         # Complete design system specification
    └── visual-style-guide.md     # Quick reference visual guide
```

---

## Style Direction

This implementation uses the **Classic Mid-Century European Literary Magazine** style, inspired by:
- *Il Mulino* (Italy)
- *Les Temps Modernes* (France)
- Traditional European intellectual journals

### Key Characteristics
- Warm paper-like background (#f8f5f0)
- Deep burgundy accent color (#8b2635)
- EB Garamond for serif typography
- Source Sans 3 for UI elements only
- Generous whitespace and clear hierarchy
- Observational, melancholic photography

---

## Quick Start

### Viewing the Design

Simply open `index.html` in any modern browser:

```bash
# Option 1: Direct file opening
explorer soglia/index.html  # Windows
open soglia/index.html     # macOS
xdg-open soglia/index.html # Linux

# Option 2: Local server (recommended)
python -m http.server 8000 --directory soglia
# Then visit: http://localhost:8000

# Option 3: Node.js
npx http-server soglia -p 8000
```

### Development Setup

To work with the code:

1. **Clone or download** this repository
2. **Install dependencies** (if extracting CSS/JS):
   ```bash
   npm install
   ```
3. **Run development server**:
   ```bash
   # Simple Python server
   python -m http.server 8000
   
   # Or with live reload (requires npm)
   npx live-server soglia
   ```

---

## Design System

The complete design system is documented in `docs/design-system.md`. Here's a quick overview:

### Color Palette

| Name | Hex | Usage |
|------|-----|-------|
| Paper | `#f8f5f0` | Background |
| Ink | `#1a1a1a` | Primary text |
| Ink 80% | `#4a4a4a` | Secondary text |
| Ink 50% | `#8a8a8a` | Meta text |
| **Soglia Red** | `#8b2635` | Accent, dividers |
| Soglia Red Light | `#a54857` | Hover states |
| Soglia Red Dark | `#6b1e2a` | Active states |
| Warm Gray | `#e8e0d5` | Borders, subtle dividers |
| Deep Brown | `#3a2e28` | Dark accents |

### Typography

| Element | Font | Size Range | Line Height |
|---------|------|------------|-------------|
| Masthead | EB Garamond Bold | 3rem - 8rem | 0.9 |
| Section Headers | EB Garamond | 1.5rem - 2.5rem | 1.1 |
| Article Titles | EB Garamond | 1.75rem - 3rem | 1.2 |
| Body Copy | EB Garamond | 16px - 18px | 1.65 |
| Poetry | EB Garamond | 1.1rem - 1.3rem | 1.8 |
| UI Text | Source Sans 3 | 0.875rem - 1rem | 1.5 |

### Layout

- **Container Max Width**: 1200px
- **Desktop Margins**: 60px
- **Mobile Margins**: 20px
- **Optimal Measure**: ~65 characters per line
- **Poetry Measure**: ~50 characters per line

---

## Implementation Details

### HTML Structure

The `index.html` file contains a complete, self-contained implementation with:

- Semantic HTML5 structure
- Responsive design (mobile-first)
- CSS Custom Properties for easy theming
- Inline JavaScript for navigation and animations
- Preloaded Google Fonts (EB Garamond, Source Sans 3)

### CSS Features

- **Modular Scale**: 1.250 major third for typography
- **Responsive Grid**: 12-column asymmetric layout
- **Paper Texture**: Subtle noise overlay
- **Animations**: Fade-in, slide-up, underline growth
- **Reduced Motion**: Respects user preferences
- **Print Styles**: Optimized for printing

### JavaScript Features

- Mobile navigation drawer with overlay
- Smooth scroll for anchor links
- Intersection Observer for scroll animations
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
    --font-serif: 'Lora', serif;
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

1. Copy `index.html` structure
2. Update metadata (title, description)
3. Add content in appropriate sections
4. Link from navigation if needed

### Extracting CSS/JS

For production, extract inline styles to separate files:

1. Create `css/main.css` from `<style>` tag
2. Create `js/main.js` from `<script>` tag
3. Link in HTML:
   ```html
   <link rel="stylesheet" href="css/main.css">
   <script src="js/main.js" defer></script>
   ```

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
npx html-validate soglia/index.html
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
git remote add origin https://github.com/your-username/soglia.git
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

This design system and implementation is provided as-is for the Soglia magazine project. 

© 2024 Soglia Magazine

---

## Credits

- **Design Direction**: Classic Mid-Century European Literary
- **Typography**: EB Garamond, Source Sans 3 (Google Fonts)
- **Inspiration**: Il Mulino, Les Temps Modernes, European intellectual journals
- **Implementation**: HTML5, CSS3, Vanilla JavaScript

---

## Support

For questions or issues:
- Check the documentation in `docs/`
- Review the design system specification
- Consult the visual style guide

---

*Last Updated: 2024*  
*Version: 1.0.0*
