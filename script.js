// ===== Scroll Animation Observer =====
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Add stagger effect for grid items
            const parent = entry.target.parentElement;
            if (parent && parent.classList.contains('collection-grid')) {
                const items = parent.querySelectorAll('.collection-item');
                items.forEach((item, index) => {
                    item.style.transitionDelay = `${index * 0.1}s`;
                });
            }

            if (parent && parent.classList.contains('gallery-grid')) {
                const items = parent.querySelectorAll('.gallery-item');
                items.forEach((item, index) => {
                    item.style.transitionDelay = `${index * 0.1}s`;
                });
            }
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.fade-in, .slide-in-left, .slide-in-right, .scale-in'
    );

    animatedElements.forEach(el => {
        animationObserver.observe(el);
    });
});

// ===== Navbar Scroll Effect =====
const navbar = document.querySelector('.navbar');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    // Add shadow on scroll
    if (currentScrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScrollY = currentScrollY;
});

// ===== Mobile Menu Toggle =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ===== Smooth Scroll for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = targetElement.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Parallax Effect for Hero =====
const heroImage = document.querySelector('.hero-image');

window.addEventListener('scroll', () => {
    if (heroImage) {
        const scrolled = window.scrollY;
        const rate = scrolled * 0.3;

        if (scrolled < window.innerHeight) {
            heroImage.style.transform = `translateY(${rate}px)`;
        }
    }
});

// ===== Form Submission Handler =====
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Show success message (replace with actual form handling)
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}

// ===== Newsletter Form Handler =====
const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = newsletterForm.querySelector('input[type="email"]').value;

        // Show success message (replace with actual newsletter signup)
        alert(`Thank you for subscribing with ${email}!`);
        newsletterForm.reset();
    });
}

// ===== Image Placeholder Click Handler =====
// This allows you to easily identify which image to replace
document.querySelectorAll('.image-placeholder').forEach(placeholder => {
    placeholder.addEventListener('click', () => {
        const text = placeholder.querySelector('span').textContent;
        const size = placeholder.querySelector('small')?.textContent || '';
        console.log(`Clicked: ${text} - Recommended size: ${size}`);
    });
});

// ===== Collection Item Hover Effect =====
const collectionItems = document.querySelectorAll('.collection-item');

collectionItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.querySelector('.image-placeholder').style.transform = 'scale(1.05)';
    });

    item.addEventListener('mouseleave', () => {
        item.querySelector('.image-placeholder').style.transform = 'scale(1)';
    });
});

// ===== Stats Counter Animation =====
const stats = document.querySelectorAll('.stat-number');
let statsAnimated = false;

const animateStats = () => {
    stats.forEach(stat => {
        const text = stat.textContent;
        const hasPlus = text.includes('+');
        const hasK = text.includes('K');
        const hasPercent = text.includes('%');

        let target = parseInt(text.replace(/[^0-9]/g, ''));
        let current = 0;
        const increment = target / 50;
        const duration = 1500;
        const stepTime = duration / 50;

        const counter = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(counter);
            }

            let display = Math.floor(current);
            if (hasK) display += 'K';
            if (hasPlus) display += '+';
            if (hasPercent) display += '%';

            stat.textContent = display;
        }, stepTime);
    });
};

// Trigger stats animation when section is visible
const statsSection = document.querySelector('.stats');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                animateStats();
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
}

// ===== Scroll Progress Indicator (Optional Enhancement) =====
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, var(--color-secondary), var(--color-accent));
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = `${scrolled}%`;
    });
};

// Uncomment to enable scroll progress bar
// createScrollProgress();
