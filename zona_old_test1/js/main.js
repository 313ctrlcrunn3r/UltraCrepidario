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

mobileNavToggle.addEventListener('click', toggleMobileNav);
mobileOverlay.addEventListener('click', toggleMobileNav);

// Close mobile nav on escape key
document.addEventListener('keydown', (e) => {
if (e.key === 'Escape' && mobileDrawer.classList.contains('active')) {
    toggleMobileNav();
}
});

// Close mobile nav when clicking a link
const mobileNavLinks = mobileDrawer.querySelectorAll('a');
mobileNavLinks.forEach(link => {
link.addEventListener('click', () => {
    toggleMobileNav();
});
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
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

// Intersection Observer for animations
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

// Observe all animated elements
document.querySelectorAll('.section-header, .article-card, .poetry-block').forEach(el => {
// Reset animation for observation
el.style.animation = 'none';
el.style.opacity = '0';
el.style.transform = 'translateY(20px)';

// Force reflow
void el.offsetHeight;

// Re-apply animation
el.style.animation = 'slideUp 0.6s ease-out forwards';

observer.observe(el);
});

// Set initial animation state for elements already in viewport
window.addEventListener('load', () => {
document.querySelectorAll('.section-header, .article-card, .poetry-block').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.style.animationPlayState = 'running';
    }
});
});
