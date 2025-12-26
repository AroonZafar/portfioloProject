// ============================================
// SMOOTH SCROLL AND NAVIGATION
// ============================================

// Handle smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// PROJECTS SLIDER
// ============================================

let currentSlide = 0;

function slideProjects(direction) {
    const container = document.querySelector('.projects-container');
    const cards = document.querySelectorAll('.project-card');
    
    if (!cards.length) return;
    
    const cardWidth = cards[0].offsetWidth;
    const gap = 30;
    const visibleCards = Math.floor(container.parentElement.offsetWidth / (cardWidth + gap));
    const maxSlide = Math.max(0, cards.length - visibleCards);
    
    currentSlide += direction;
    
    if (currentSlide < 0) {
        currentSlide = maxSlide;
    } else if (currentSlide > maxSlide) {
        currentSlide = 0;
    }
    
    const translateX = -(currentSlide * (cardWidth + gap));
    container.style.transform = `translateX(${translateX}px)`;
}

// Auto-slide every 3 seconds
setInterval(() => {
    const container = document.querySelector('.projects-container');
    if (container && document.hidden === false) {
        slideProjects(1);
    }
}, 3000);

// ============================================
// COUNTER ANIMATION
// ============================================

function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const animatedCounters = new Set();

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                if (!animatedCounters.has(counter)) {
                    animatedCounters.add(counter);
                    
                    const target = parseInt(counter.getAttribute('data-target'));
                    const duration = 500; // 0.5 seconds
                    const steps = 50;
                    const increment = target / steps;
                    let current = 0;
                    let step = 0;

                    const interval = setInterval(() => {
                        step++;
                        current = Math.ceil(increment * step);
                        
                        if (step >= steps) {
                            counter.innerText = target;
                            clearInterval(interval);
                        } else {
                            counter.innerText = current;
                        }
                    }, duration / steps);
                }
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.slide-in-left, .slide-in-right, .slide-up').forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// FORM SUBMISSION
// ============================================

document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formInputs = this.querySelectorAll('input, textarea');
    let isValid = true;
    
    formInputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
        }
    });
    
    if (isValid) {
        // Show success message
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '✓ Message Sent!';
        submitBtn.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        
        // Reset form
        this.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            submitBtn.textContent = originalText;
        }, 3000);
    } else {
        alert('Please fill in all fields');
    }
});

// ============================================
// SCROLL ANIMATION FOR NAV
// ============================================

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// ============================================
// PARALLAX EFFECT
// ============================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero::before, .hero::after');
    
    parallaxElements.forEach(el => {
        el.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
});

// ============================================
// TEXT ANIMATION ON SCROLL
// ============================================

function animateTextOnScroll() {
    const textElements = document.querySelectorAll('.section-title, .timeline-content h3');
    
    const observerOptions = {
        threshold: 0.3
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease-out';
            }
        });
    }, observerOptions);

    textElements.forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// MOBILE MENU TOGGLE
// ============================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        if (navMenu) {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        }
    });
}

// ============================================
// HOVER EFFECTS FOR SKILL CARDS
// ============================================

document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ============================================
// PROJECT CARD INTERACTION
// ============================================

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const image = this.querySelector('.project-image');
        if (image) {
            image.style.transform = 'scale(1.05)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const image = this.querySelector('.project-image');
        if (image) {
            image.style.transform = 'scale(1)';
        }
    });
});

// ============================================
// LAZY LOAD IMAGES
// ============================================

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ============================================
// TYPING ANIMATION
// ============================================

function typeText(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    const type = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    };
    
    type();
}

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

// Create scroll to top button
const scrollBtn = document.createElement('button');
scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollBtn.className = 'scroll-to-top';
scrollBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 999;
    box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
    transition: all 0.3s ease;
    font-size: 20px;
`;

document.body.appendChild(scrollBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollBtn.style.display = 'flex';
    } else {
        scrollBtn.style.display = 'none';
    }
});

scrollBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
});

scrollBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
});

// ============================================
// INITIALIZE ALL ANIMATIONS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    animateCounters();
    setupIntersectionObserver();
    animateTextOnScroll();
    
    // Add animation classes to elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe all timeline items
    document.querySelectorAll('.timeline-item').forEach((item, index) => {
        observer.observe(item);
    });

    // Observe all education cards
    document.querySelectorAll('.education-card').forEach((card, index) => {
        observer.observe(card);
    });

    // Observe all stat boxes
    document.querySelectorAll('.stat-box').forEach((box, index) => {
        observer.observe(box);
    });
});

// ============================================
// DYNAMIC GRADIENT BACKGROUND
// ============================================

const canvas = document.createElement('canvas');

function createGradientAnimation() {
    const animatedSections = document.querySelectorAll('.hero, .skills');
    
    animatedSections.forEach(section => {
        let hue = 0;
        setInterval(() => {
            hue = (hue + 1) % 360;
            // Subtle gradient shift (commented out to not overwhelm design)
            // section.style.filter = `hue-rotate(${hue}deg)`;
        }, 50);
    });
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', (e) => {
    // Press '/' to focus search or scroll to top
    if (e.key === '/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Press 'h' for home
    if (e.key === 'h') {
        document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
    }
});

// ============================================
// ADD RIPPLE EFFECT TO BUTTONS
// ============================================

document.querySelectorAll('.btn, .nav-link, .skill-card, .project-card').forEach(element => {
    element.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            animation: ripple 0.6s ease-out;
        `;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation to styles
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Debounce function for scroll and resize events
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

// Optimize window resize listener
const debouncedResize = debounce(() => {
    // Handle resize events
}, 250);

window.addEventListener('resize', debouncedResize);

console.log('Portfolio loaded with animations!');
