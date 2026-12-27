/**
 * Font Selector UI for La Zona Rivista
 * Handles font family, background color, and Google Fonts URL selection
 * Persists choices to localStorage and applies URL params on load
 * Reads URL params first (priority), then localStorage
 */
(function() {
  'use strict';

  // Default values
  var DEFAULTS = {
    font: '',
    bg: '',
    gfonts: ''
  };

  // Available font presets
  var FONT_PRESETS = [
    { value: '', label: 'Default (Newsreader)', name: 'Newsreader' },
    { value: 'Georgia', label: 'Georgia', name: 'Georgia' },
    { value: 'Times New Roman', label: 'Times New Roman', name: 'Times New Roman' },
    { value: 'Palatino', label: 'Palatino', name: 'Palatino' },
    { value: 'Merriweather', label: 'Merriweather', name: 'Merriweather' },
    { value: 'Source Serif Pro', label: 'Source Serif Pro', name: 'Source Serif Pro' },
    { value: 'Crimson Text', label: 'Crimson Text', name: 'Crimson Text' },
    { value: 'Libre Baskerville', label: 'Libre Baskerville', name: 'Libre Baskerville' },
    { value: 'PT Serif', label: 'PT Serif', name: 'PT Serif' },
    { value: 'Spectral', label: 'Spectral', name: 'Spectral' }
  ];

  // Background color presets
  var BG_PRESETS = [
    { value: '', label: 'Default (Paper)', color: '#E6DED4' },
    { value: '#14050c', label: 'Dark (Ink)', color: '#14050c' },
    { value: '#F5F0EB', label: 'Light Cream', color: '#F5F0EB' },
    { value: '#E8E0D8', label: 'Warm Gray', color: '#E8E0D8' },
    { value: '#FFFEF7', label: 'Off White', color: '#FFFEF7' },
    { value: '#DCD1C3', label: 'Paper Deep', color: '#DCD1C3' }
  ];

  // Google Fonts preset URLs
  var GFONTS_PRESETS = [
    { value: '', label: 'None (use system/Newsreader)' },
    { value: 'https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,400;0,700;1,400;1,700&display=swap', label: 'Merriweather' },
    { value: 'https://fonts.googleapis.com/css2?family=Source+Serif+Pro:ital,wght@0,400;0,600;1,400;1,600&display=swap', label: 'Source Serif Pro' },
    { value: 'https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;1,400;1,600&display=swap', label: 'Crimson Text' },
    { value: 'https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap', label: 'Libre Baskerville' },
    { value: 'https://fonts.googleapis.com/css2?family=PT+Serif:ital,wght@0,400;0,700;1,400;1,700&display=swap', label: 'PT Serif' },
    { value: 'https://fonts.googleapis.com/css2?family=Spectral:ital,wght@0,400;0,600;1,400;1,600&display=swap', label: 'Spectral' },
    { value: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&display=swap', label: 'Playfair Display' },
    { value: 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;1,400;1,600&display=swap', label: 'Lora' }
  ];

  // Get settings from URL params (priority) or localStorage
  function getSettings() {
    // First check URL params
    var urlParams = new URLSearchParams(location.search);
    var urlFont = urlParams.get('font');
    var urlBg = urlParams.get('bg');
    var urlGfonts = urlParams.get('gfonts');

    var hasUrlParams = urlFont || urlBg || urlGfonts;

    if (hasUrlParams) {
      var settings = DEFAULTS;
      if (urlFont && /^[A-Za-z0-9 _-]{1,64}$/.test(urlFont)) {
        settings.font = urlFont;
      }
      if (urlBg && /^#[0-9a-fA-F]{6}$/.test(urlBg)) {
        settings.bg = urlBg;
      }
      if (urlGfonts && /^https:\/\/fonts\.googleapis\.com\/css/.test(urlGfonts)) {
        settings.gfonts = urlGfonts;
      }
      // Save URL params to localStorage for persistence across navigation
      saveSettings(settings);
      return settings;
    }

    // Fall back to localStorage
    try {
      var stored = localStorage.getItem('lazona-font-settings');
      return stored ? JSON.parse(stored) : DEFAULTS;
    } catch (e) {
      return DEFAULTS;
    }
  }

  // Save settings to localStorage
  function saveSettings(settings) {
    try {
      localStorage.setItem('lazona-font-settings', JSON.stringify(settings));
    } catch (e) {
      console.warn('Could not save font settings to localStorage');
    }
  }

  // ---- Colour helpers for custom backgrounds ----
  var INK = '#14050c';
  var PAPER = '#E6DED4';

  function hexToRgb(hex) {
    var n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function luminance(rgb) {
    var c = rgb.map(function(v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }

  function contrast(a, b) {
    var x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }

  // Avatar/profile-image src the page should show for the active scheme.
  // Dark surfaces get the white mark; light surfaces get the black one.
  function pickAvatarSrc(scheme) {
    return scheme === 'dark'
      ? '../assets/img/logo/Mark_white.png'
      : '../assets/img/logo/Mark_black.png';
  }

  // Readable indicator of whether the active background is dark. Either the
  // custom background (when set) or the OS dark/light preference.
  function effectiveDark(settings) {
    if (settings.bg && /^#[0-9a-fA-F]{6}$/.test(settings.bg)) {
      // readablePair returns 'dark' scheme when the background is dark
      // (paper text chosen) and 'light' when it is light (ink text chosen).
      return readablePair(settings.bg).scheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function toggleAvatarSrc(settings) {
    var dark = effectiveDark(settings);
    var src = pickAvatarSrc(dark ? 'dark' : 'light');
    var imgs = document.querySelectorAll('img.avatar, .author-head .avatar');
    for (var i = 0; i < imgs.length; i++) {
      if (imgs[i].getAttribute('src') !== src) imgs[i].setAttribute('src', src);
    }
  }

  // Pick ink or paper text, whichever reads better on the chosen background.
  function readablePair(bgHex) {
    var bg = hexToRgb(bgHex);
    var useInk = contrast(hexToRgb(INK), bg) >= contrast(hexToRgb(PAPER), bg);
    var text = useInk ? INK : PAPER;
    var mutedHex = useInk ? '#4A3E42' : '#A79D98';
    var muted = contrast(hexToRgb(mutedHex), bg) >= 4.5 ? mutedHex : text;
    // Brand red for text and accents: the first shade that passes on this background.
    var red = contrast(hexToRgb('#BB241D'), bg) >= 4.5 ? '#BB241D'
      : contrast(hexToRgb('#E5524B'), bg) >= 4.5 ? '#E5524B' : text;
    var blue = contrast(hexToRgb('#154492'), bg) >= 4.5 ? '#154492'
      : contrast(hexToRgb('#8FB1EA'), bg) >= 4.5 ? '#8FB1EA' : text;
    var rgb = hexToRgb(text);
    return {
      text: text,
      muted: muted,
      red: red,
      blue: blue,
      rule: 'rgba(' + rgb.join(', ') + ', 0.22)',
      scheme: useInk ? 'light' : 'dark'
    };
  }

  // Apply font settings to document
  function applySettings(settings) {
    var root = document.documentElement;

    if (settings.font) {
      var fam = "'" + settings.font + "', Georgia, serif";
      root.style.setProperty('--font-body', fam);
      root.style.setProperty('--font-display', fam);
      root.style.setProperty('--serif', fam);
    } else {
      // Reset to defaults
      root.style.removeProperty('--font-body');
      root.style.removeProperty('--font-display');
      root.style.removeProperty('--serif');
    }

    // Background and text are one pair. A custom background sets its own
    // readable text colours, so the OS dark/light scheme cannot pair light
    // text with a light background (or dark text with a dark one).
    var THEME_VARS = ['--color-bg', '--color-text', '--color-muted', '--color-rule', '--color-red', '--color-blue', 'color-scheme'];
    if (settings.bg && /^#[0-9a-fA-F]{6}$/.test(settings.bg)) {
      var pair = readablePair(settings.bg);
      root.style.setProperty('--color-bg', settings.bg);
      root.style.setProperty('--color-text', pair.text);
      root.style.setProperty('--color-muted', pair.muted);
      root.style.setProperty('--color-rule', pair.rule);
      root.style.setProperty('--color-red', pair.red);
      root.style.setProperty('--color-blue', pair.blue);
      root.style.setProperty('color-scheme', pair.scheme);
      root.setAttribute('data-custom-bg', '');
      toggleAvatarSrc(settings);
    } else {
      THEME_VARS.forEach(function(p) { root.style.removeProperty(p); });
      root.removeAttribute('data-custom-bg');
      toggleAvatarSrc(settings);
    }

    if (settings.gfonts && /^https:\/\/fonts\.googleapis\.com\/css/.test(settings.gfonts)) {
      // Remove existing Google Fonts link if any
      var existing = document.querySelector('link[data-gfonts="true"]');
      if (existing) existing.remove();

      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = settings.gfonts;
      link.setAttribute('data-gfonts', 'true');
      document.head.appendChild(link);
    } else {
      var existing = document.querySelector('link[data-gfonts="true"]');
      if (existing) existing.remove();
    }
  }

  // Build URL with current settings
  function buildUrl(settings) {
    var params = new URLSearchParams();
    if (settings.font) params.set('font', settings.font);
    if (settings.bg) params.set('bg', settings.bg);
    if (settings.gfonts) params.set('gfonts', settings.gfonts);
    return params.toString();
  }

  // Update all internal links with current settings
  function propagateSettings(settings) {
    var qs = buildUrl(settings);
    if (!qs) return;

    var links = document.getElementsByTagName('a');
    for (var i = 0; i < links.length; i++) {
      var h = links[i].getAttribute('href') || '';
      if (!h || h.charAt(0) === '#' ||
          /^(?:https?:)?\/\//i.test(h) || /^(?:mailto|tel):/i.test(h)) continue;
      if (!/\.html(?:$|[?#])/i.test(h)) continue;
      var hash = h.indexOf('#');
      var percorso = hash === -1 ? h : h.slice(0, hash);
      var punto = percorso.indexOf('?');
      if (punto !== -1) percorso = percorso.slice(0, punto);
      links[i].setAttribute('href', percorso + '?' + qs + (hash === -1 ? '' : h.slice(hash)));
    }
  }

  // Create font selector panel HTML
  function createPanel() {
    var settings = getSettings();
    var panel = document.createElement('div');
    panel.className = 'font-selector-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Impostazioni carattere e sfondo');
    panel.innerHTML =
      '<button class="font-selector-toggle" aria-expanded="false" aria-controls="font-selector-content" title="Impostazioni carattere e sfondo">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">' +
          '<circle cx="12" cy="12" r="3"/>' +
          '<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>' +
        '</svg>' +
      '</button>' +
      '<div id="font-selector-content" class="font-selector-content" hidden>' +
        '<div class="font-selector-header">' +
          '<h3>Impostazioni lettura</h3>' +
          '<button class="font-selector-close" aria-label="Chiudi pannello">&times;</button>' +
        '</div>' +
        '<div class="font-selector-body">' +
          '<fieldset class="font-selector-field">' +
            '<legend>Font carattere</legend>' +
            '<select id="font-select" aria-label="Scegli font">' +
              FONT_PRESETS.map(function(f) {
                return '<option value="' + f.value + '"' + (settings.font === f.value ? ' selected' : '') + '>' + f.label + '</option>';
              }).join('') +
            '</select>' +
          '</fieldset>' +
          '<fieldset class="font-selector-field">' +
            '<legend>Colore sfondo</legend>' +
            '<div class="bg-presets" role="radiogroup" aria-label="Preset colori sfondo">' +
              BG_PRESETS.map(function(b) {
                return '<button type="button" class="bg-preset' + (settings.bg === b.value ? ' active' : '') + '" data-value="' + b.value + '" style="background:' + b.color + '" aria-pressed="' + (settings.bg === b.value ? 'true' : 'false') + '" aria-label="' + b.label + '" title="' + b.label + '"></button>';
              }).join('') +
            '</div>' +
            '<input type="color" id="bg-custom" value="' + (settings.bg || '#E6DED4') + '" aria-label="Colore sfondo personalizzato">' +
          '</fieldset>' +
          '<fieldset class="font-selector-field">' +
            '<legend>Google Fonts</legend>' +
            '<select id="gfonts-select" aria-label="Scegli Google Fonts">' +
              GFONTS_PRESETS.map(function(g) {
                return '<option value="' + g.value + '"' + (settings.gfonts === g.value ? ' selected' : '') + '>' + g.label + '</option>';
              }).join('') +
            '</select>' +
            '<p class="font-selector-hint">Seleziona un font Google per caricarlo automaticamente</p>' +
          '</fieldset>' +
          '<div class="font-selector-actions">' +
            '<button type="button" id="font-reset" class="font-selector-btn secondary">Ripristina default</button>' +
            '<button type="button" id="font-apply" class="font-selector-btn primary">Applica e salva</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    return panel;
  }

  // Initialize font selector
  function init() {
    var settings = getSettings();
    applySettings(settings);
    propagateSettings(settings);

    // Create and append panel
    var panel = createPanel();
    document.body.appendChild(panel);

    var toggle = panel.querySelector('.font-selector-toggle');
    var content = panel.querySelector('.font-selector-content');
    var closeBtn = panel.querySelector('.font-selector-close');
    var fontSelect = panel.querySelector('#font-select');
    var bgPresets = panel.querySelectorAll('.bg-preset');
    var bgCustom = panel.querySelector('#bg-custom');
    var gfontsSelect = panel.querySelector('#gfonts-select');
    var resetBtn = panel.querySelector('#font-reset');
    var applyBtn = panel.querySelector('#font-apply');

    // Toggle panel
    toggle.addEventListener('click', function() {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
      content.hidden = expanded;
    });

    // Close panel
    closeBtn.addEventListener('click', function() {
      toggle.setAttribute('aria-expanded', 'false');
      content.hidden = true;
    });

    // Close on outside click
    document.addEventListener('click', function(e) {
      if (!panel.contains(e.target)) {
        toggle.setAttribute('aria-expanded', 'false');
        content.hidden = true;
      }
    });

    // Font selection
    fontSelect.addEventListener('change', function() {
      settings.font = this.value;
    });

    // Background presets
    bgPresets.forEach(function(btn) {
      btn.addEventListener('click', function() {
        var value = this.getAttribute('data-value');
        settings.bg = value;
        bgCustom.value = value || '#E6DED4';
        bgPresets.forEach(function(b) {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        this.classList.add('active');
        this.setAttribute('aria-pressed', 'true');
      });
    });

    // Custom background color
    bgCustom.addEventListener('input', function() {
      settings.bg = this.value;
      bgPresets.forEach(function(b) {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
    });

    // Google Fonts selection
    gfontsSelect.addEventListener('change', function() {
      settings.gfonts = this.value;
    });

    // Reset to defaults
    resetBtn.addEventListener('click', function() {
      settings = DEFAULTS;
      fontSelect.value = '';
      gfontsSelect.value = '';
      bgCustom.value = '#E6DED4';
      bgPresets.forEach(function(b) {
        b.classList.toggle('active', b.getAttribute('data-value') === '');
        b.setAttribute('aria-pressed', b.getAttribute('data-value') === 'true');
      });
      applySettings(settings);
      propagateSettings(settings);
      saveSettings(settings);
    });

    // Apply and save
    applyBtn.addEventListener('click', function() {
      applySettings(settings);
      propagateSettings(settings);
      saveSettings(settings);
      toggle.setAttribute('aria-expanded', 'false');
      content.hidden = true;
    });

    // Keyboard navigation
    panel.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        toggle.setAttribute('aria-expanded', 'false');
        content.hidden = true;
        toggle.focus();
      }
    });
  }

  // Initialize when DOM is ready
  function boot() {
    init();
    // Re-apply custom background whenever the OS dark/light preference flips,
    // so the panel re-tokens shadows and form controls against the new theme.
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onThemeChange = function() {
      var settings = getSettings();
      applySettings(settings);
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onThemeChange);
    } else if (typeof mq.addListener === 'function') {
      mq.addListener(onThemeChange);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
