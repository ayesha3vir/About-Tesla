/* ========================================
   Tesla Car Website - JavaScript
   ======================================== */

// ========================================
// Navigation Functions
// ========================================

// Toggle Mobile Menu
function toggleMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuBtn = document.querySelector('.menu-btn');
    
    mobileMenu.classList.toggle('active');
    menuBtn.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuBtn = document.querySelector('.menu-btn');
    
    if (mobileMenu.classList.contains('active') && 
        !mobileMenu.contains(event.target) && 
        !menuBtn.contains(event.target)) {
        toggleMenu();
    }
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ========================================
// Testimonial Slider
// ========================================

let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');

function currentSlide(index) {
    // Remove active class from all testimonials
    testimonials.forEach(testimonial => {
        testimonial.classList.remove('active');
    });
    
    // Remove active class from all dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Add active class to selected testimonial and dot
    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
    
    currentTestimonial = index;
}

// Auto-rotate testimonials every 5 seconds
setInterval(() => {
    currentTestimonial++;
    if (currentTestimonial >= testimonials.length) {
        currentTestimonial = 0;
    }
    currentSlide(currentTestimonial);
}, 5000);

// ========================================
// Counter Animation
// ========================================

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            
            if (current < target) {
                counter.textContent = Math.ceil(current).toLocaleString();
                if (counter.textContent === '50000') {
                    counter.textContent = '50,000+';
                } else if (counter.textContent === '6000000') {
                    counter.textContent = '6M+';
                } else if (counter.textContent === '50') {
                    counter.textContent = '50+';
                }
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
                if (target === 50000) {
                    counter.textContent = '50,000+';
                } else if (target === 6) {
                    counter.textContent = '6M+';
                } else if (target === 50) {
                    counter.textContent = '50+';
                } else if (target === 99) {
                    counter.textContent = '99%+';
                }
            }
        };
        
        updateCounter();
    });
}

// Intersection Observer for counter animation
const statsSection = document.querySelector('.stats-section');

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (statsSection) {
    statsObserver.observe(statsSection);
}

// ========================================
// Scroll Animations
// ========================================

// Fade in elements on scroll
const fadeElements = document.querySelectorAll('.solar-card, .feature-card, .about-item, .energy-feature');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in', 'visible');
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(element => {
    element.classList.add('fade-in');
    fadeObserver.observe(element);
});

// Parallax effect for sections
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// ========================================
// Newsletter Form
// ========================================

function handleNewsletterSubmit(event) {
    event.preventDefault();
    
    const email = event.target.querySelector('input[type="email"]').value;
    
    // Show success message
    const form = event.target;
    const originalContent = form.innerHTML;
    
    form.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center; gap: 10px; color: white;">
            <i class="fas fa-check-circle" style="font-size: 24px;"></i>
            <span style="font-size: 18px;">Thank you for subscribing!</span>
        </div>
    `;
    
    // Reset form after 3 seconds
    setTimeout(() => {
        form.innerHTML = originalContent;
    }, 3000);
    
    // Log for demo purposes
    console.log('Newsletter subscription:', email);
}

// ========================================
// Button Interactions
// ========================================

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        
        ripple.style.cssText = `
            position: absolute;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            pointer-events: none;
            transform: scale(0);
            animation: ripple 0.6s linear;
        `;
        
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// ========================================
// Preloader
// ========================================

window.addEventListener('load', function() {
    // Add ripple animation keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// ========================================
// Section Reveal Animation
// ========================================

const carSections = document.querySelectorAll('.car-section');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelector('.section-content').style.animation = 'slideIn 0.8s ease forwards';
        }
    });
}, { threshold: 0.3 });

carSections.forEach(section => {
    sectionObserver.observe(section);
});

// ========================================
// Keyboard Navigation
// ========================================

document.addEventListener('keydown', function(e) {
    // ESC to close mobile menu
    if (e.key === 'Escape') {
        const mobileMenu = document.getElementById('mobileMenu');
        const menuBtn = document.querySelector('.menu-btn');
        
        if (mobileMenu.classList.contains('active')) {
            toggleMenu();
        }
    }
    
    // Arrow keys for testimonials
    if (e.key === 'ArrowLeft') {
        currentTestimonial--;
        if (currentTestimonial < 0) {
            currentTestimonial = testimonials.length - 1;
        }
        currentSlide(currentTestimonial);
    }
    
    if (e.key === 'ArrowRight') {
        currentTestimonial++;
        if (currentTestimonial >= testimonials.length) {
            currentTestimonial = 0;
        }
        currentSlide(currentTestimonial);
    }
});

// ========================================
// Lazy Loading Images
// ========================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// Performance: Throttle scroll events
// ========================================

let ticking = false;

function onScroll() {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Scroll-based operations here
            ticking = false;
        });
        ticking = true;
    }
}

window.addEventListener('scroll', onScroll);

// ========================================
// Easter Egg: Konami Code
// ========================================

const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', function(e) {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        
        if (konamiIndex === konamiCode.length) {
            // Activate easter egg
            document.body.style.animation = 'rainbow 5s linear';
            
            setTimeout(() => {
                document.body.style.animation = '';
            }, 5000);
            
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

// Add rainbow animation
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

// ========================================
// Console Easter Egg
// ========================================

console.log('%c🚗 Tesla Clone Website', 'font-size: 24px; font-weight: bold; color: #e82127;');
console.log('%cBuilt with HTML, CSS & JavaScript', 'font-size: 14px; color: #333;');
console.log('%cThis is a demo website for educational purposes.', 'font-size: 12px; color: #666;');

// ========================================
// Utility Functions
// ========================================

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ========================================
// Initialize
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Add loaded class to body after DOM is ready
    document.body.classList.add('loaded');
    
    // Initialize any third-party libraries or plugins here
    console.log('Tesla Clone Website initialized successfully!');
});
