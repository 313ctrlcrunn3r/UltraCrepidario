/**
 * Table of Contents for La Zona Rivista articles
 * Auto-generates from h2/h3 in .prose, sticky on desktop, collapsible on mobile
 */
(function() {
  'use strict';

  // Create TOC element
  function createToc() {
    var tocContainer = document.querySelector('.toc-container');
    if (!tocContainer) return;

    var prose = document.querySelector('.prose');
    if (!prose) {
      tocContainer.style.display = 'none';
      return;
    }

    var headings = prose.querySelectorAll('h2, h3');
    if (headings.length === 0) {
      tocContainer.style.display = 'none';
      return;
    }

    // Ensure headings have IDs
    headings.forEach(function(heading, index) {
      if (!heading.id) {
        // Generate ID from text content
        var text = heading.textContent.trim().toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-');
        heading.id = text || 'heading-' + index;
      }
    });

    // Build TOC HTML
    var tocHtml = '<nav class="toc" aria-label="Indice degli argomenti">';
    tocHtml += '<button class="toc-toggle" aria-expanded="false" aria-controls="toc-list">';
    tocHtml += '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12h18M3 6h18M3 18h18"/></svg>';
    tocHtml += '<span>Indice</span></button>';
    tocHtml += '<ul id="toc-list" class="toc-list" hidden>';

    var currentH2 = null;
    var h2Count = 0;

    headings.forEach(function(heading) {
      var level = heading.tagName.toLowerCase();
      var text = heading.textContent.trim();
      var id = heading.id;

      if (level === 'h2') {
        if (currentH2 !== null) {
          tocHtml += '</ul>'; // close previous h2's ul
        }
        currentH2 = id;
        h2Count++;
        tocHtml += '<li class="toc-item toc-h2"><a href="#' + id + '">' + text + '</a>';
        tocHtml += '<ul class="toc-sublist">';
      } else if (level === 'h3') {
        tocHtml += '<li class="toc-item toc-h3"><a href="#' + id + '">' + text + '</a></li>';
      }
    });

    if (currentH2 !== null) {
      tocHtml += '</ul>'; // close last h2's ul
    }
    tocHtml += '</li>'; // close last toc-item
    tocHtml += '</ul></nav>';

    tocContainer.innerHTML = tocHtml;

    // Initialize toggle functionality
    initTocToggle();

    // Highlight active heading on scroll
    initScrollSpy(headings);
  }

  // Initialize TOC toggle (mobile collapsible)
  function initTocToggle() {
    var toggle = document.querySelector('.toc-toggle');
    var list = document.querySelector('.toc-list');
    if (!toggle || !list) return;

    toggle.addEventListener('click', function() {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
      list.hidden = expanded;
    });

    // Close on link click (mobile)
    list.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        if (window.innerWidth < 860) {
          toggle.setAttribute('aria-expanded', 'false');
          list.hidden = true;
        }
      });
    });
  }

  // Scroll spy to highlight active heading
  function initScrollSpy(headings) {
    var tocLinks = document.querySelectorAll('.toc a[href^="#"]');
    if (tocLinks.length === 0) return;

    var observerOptions = {
      rootMargin: '-100px 0px -66% 0px',
      threshold: 0
    };

    var headingMap = {};
    headings.forEach(function(h) {
      headingMap[h.id] = h;
    });

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        var id = entry.target.id;
        var link = document.querySelector('.toc a[href="#' + id + '"]');
        if (link) {
          if (entry.isIntersecting) {
            document.querySelectorAll('.toc a').forEach(function(l) {
              l.classList.remove('toc-active');
            });
            link.classList.add('toc-active');
          }
        }
      });
    }, observerOptions);

    headings.forEach(function(h) {
      observer.observe(h);
    });

    // Smooth scroll for TOC links
    tocLinks.forEach(function(link) {
      link.addEventListener('click', function(e) {
        var href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
          var target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.pushState(null, '', href);
          }
        }
      });
    });
  }

  // Initialize
  function init() {
    // Small delay to ensure prose content is rendered
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() {
        setTimeout(createToc, 0);
      });
    } else {
      setTimeout(createToc, 0);
    }
  }

  init();
})();