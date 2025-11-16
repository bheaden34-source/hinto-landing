// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply fade-in to research and stakeholder cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.research-card, .stakeholder-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Add subtle parallax to hero background element
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;
            
            if (scrolled < heroSection.offsetHeight) {
                heroSection.style.backgroundPosition = `center ${rate}px`;
            }
        });
    }

    // Track CTA button clicks
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Visual feedback
            button.style.transform = 'scale(0.98)';
            setTimeout(() => {
                button.style.transform = '';
            }, 100);
        });
    });

    // Add hover effect to metric targets
    const metricTargets = document.querySelectorAll('.metric-target');
    metricTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            target.style.transform = 'translateX(4px)';
            target.style.transition = 'transform 0.2s ease';
        });
        
        target.addEventListener('mouseleave', () => {
            target.style.transform = 'translateX(0)';
        });
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
