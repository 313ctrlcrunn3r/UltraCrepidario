// Mark JS availability so reveal styles only apply when JS runs
document.documentElement.classList.add('js');

// Mobile Navigation Toggle
const mobileNavToggle = document.getElementById('mobileNavToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
const mobileOverlay = document.getElementById('mobileOverlay');

function toggleMobileNav() {
mobileNavToggle.classList.toggle('active');
mobileDrawer.classList.toggle('active');
mobileOverlay.classList.toggle('active');
document.body.style.overflow = mobileDrawer.classList.contains('active') ? 'hidden' : '';
}

if (mobileNavToggle && mobileDrawer && mobileOverlay) {
mobileNavToggle.addEventListener('click', toggleMobileNav);
mobileOverlay.addEventListener('click', toggleMobileNav);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('active')) {
        toggleMobileNav();
    }
});

const mobileNavLinks = mobileDrawer.querySelectorAll('a');
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        toggleMobileNav();
    });
});
}

// Smooth scroll for in-page anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href.length <= 1) return;
    const target = document.querySelector(href);
    if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
});
});

// Intersection Observer for reveal animations.
// Pattern: only list containers (.reveal) are observed and
// animated as a single unit — never individual cards.
// Skipped entirely when the user prefers reduced motion.
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});
}
