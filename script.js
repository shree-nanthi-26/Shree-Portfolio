// ===== INITIALIZE EVERYTHING =====
document.addEventListener('DOMContentLoaded', () => {
    initToggleEffects();
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        initTypingEffect(typingText);
    }

    function initTypingEffect(element) {
        const texts = [
            'MSc Software Systems | Aspiring Developer',
            'Passionate about Technology & innovation',
            'Building the Future with Code',
            'Problem Solver & Creative Thinker'
        ];

        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function typeText() {
            const currentText = texts[textIndex];

            if (isDeleting) {
                element.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                element.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }

            if (!isDeleting && charIndex === currentText.length) {
                setTimeout(() => {
                    isDeleting = true;
                }, 2000);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
            }

            setTimeout(typeText, typingSpeed);
        }

        typeText();
    }
});

// ===== MOBILE NAVIGATION =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

// Elements to animate
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

document.querySelectorAll('.skill-category, .project-card, .education-content > *, .about-content').forEach((el, index) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = `${index * 100}ms`;
    observer.observe(el);
});

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    // Keep the navbar color consistent with the theme
    if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 15px rgba(139, 92, 246, 0.3)';
    }
});

// ===== SCROLL ANIMATIONS =====
// ===== SCROLL ANIMATIONS (Additional) =====
// Using existing observer instance


// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll(
        '.timeline-item, .skill-category, .project-card, .achievement-card, .stat-item, .detail-item'
    );

    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// ===== ACTIVE NAVIGATION HIGHLIGHTING =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== FORM HANDLING =====
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const subject = this.querySelector('input[type="text"]:nth-of-type(2)').value;
        const message = this.querySelector('textarea').value;

        // Simple validation
        if (!name || !email || !subject || !message) {
            alert('Please fill in all fields.');
            return;
        }

        // Simulate form submission
        const submitBtn = this.querySelector('.btn-primary');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            alert('Thank you for your message! I\'ll get back to you soon.');
            this.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// ===== PARTICLE BACKGROUND EFFECT =====
function createParticles() {
    const hero = document.querySelector('.hero');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            pointer-events: none;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
        hero.appendChild(particle);
    }
}

// ===== SKILL PROGRESS ANIMATION =====
function animateSkillBars() {
    const skillItems = document.querySelectorAll('.skill-item');

    skillItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.transform = 'scale(1.05)';
            setTimeout(() => {
                item.style.transform = 'scale(1)';
            }, 200);
        }, index * 100);
    });
}

// ===== PROJECT CARD INTERACTIONS =====
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px) rotateY(5deg)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) rotateY(0)';
    });
});

// ===== ACHIEVEMENT COUNTER ANIMATION =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-item h3');

    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const increment = target / 100;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current) + '+';
        }, 20);
    });
}

// ===== SCROLL TO TOP BUTTON =====
function createScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    `;

    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== 3D CUBE FLIP EFFECT FOR PROJECT CARDS AND SKILL ITEMS =====
function initToggleEffects() {
    // Flip project cards on click
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        // Add click event for the entire card
        card.addEventListener('click', function (e) {
            // Don't flip if clicking on a link or button inside the card
            if (e.target.closest('a, button, .project-link')) {
                return;
            }

            // Close other open cards
            projectCards.forEach(otherCard => {
                if (otherCard !== card && otherCard.classList.contains('flipped')) {
                    otherCard.classList.remove('flipped');
                }
            });

            // Toggle current card
            this.classList.toggle('flipped');
        });

        // Add hover effect
        card.addEventListener('mouseenter', function () {
            if (!this.classList.contains('flipped')) {
                this.style.transform = 'translateY(-5px)';
            }
        });

        card.addEventListener('mouseleave', function () {
            if (!this.classList.contains('flipped')) {
                this.style.transform = 'translateY(0)';
            }
        });
    });

    // Flip skill items on click
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.stopPropagation();

            // Close other open skill items in the same category
            const parentCategory = this.closest('.skill-category');
            if (parentCategory) {
                parentCategory.querySelectorAll('.skill-item').forEach(skill => {
                    if (skill !== this && skill.classList.contains('flipped')) {
                        skill.classList.remove('flipped');
                    }
                });
            }

            // Toggle current skill item
            this.classList.toggle('flipped');
        });
    });

    // Close cards/items when clicking outside
    document.addEventListener('click', function (e) {
        // Don't close if clicking on a project card or skill item (handled above)
        if (e.target.closest('.project-card, .skill-item')) {
            return;
        }

        // Close all flipped cards/items
        document.querySelectorAll('.project-card.flipped, .skill-item.flipped').forEach(element => {
            element.classList.remove('flipped');
        });
    });

    // Add keyboard accessibility
    document.addEventListener('keydown', function (e) {
        // Close on Escape key
        if (e.key === 'Escape') {
            document.querySelectorAll('.project-card.flipped, .skill-item.flipped').forEach(element => {
                element.classList.remove('flipped');
            });
        }
    });

    // Initialize other components
    createParticles();
    createScrollToTopButton();

    // Animate counters when they come into view
    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(statsSection);
    }

    // Animate skills when they come into view
    const skillsSection = document.querySelector('.skills-content');
    if (skillsSection) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkillBars();
                    skillsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        skillsObserver.observe(skillsSection);
    }
}

// ===== PRELOADER =====
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

// ===== CUSTOM CURSOR LOGIC =====
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

if (cursor && follower) {
    let posX = 0, posY = 0;
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Immediate update for dot
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    // Smooth follow for circle
    setInterval(() => {
        posX += (mouseX - posX) / 9;
        posY += (mouseY - posY) / 9;

        follower.style.left = posX + 'px';
        follower.style.top = posY + 'px';
    }, 10);
}


// ===== THEME TOGGLE (Optional Enhancement) =====
function createThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.className = 'theme-toggle';
    themeToggle.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 55px;
        height: 55px;
        background: var(--bg-glass);
        border: 1px solid var(--border-color);
        border-radius: 16px;
        cursor: pointer;
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #A855F7;
        backdrop-filter: blur(12px);
        box-shadow: var(--glass-shadow);
    `;

    document.body.appendChild(themeToggle);

    // Persistence Layer
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    let isDark = savedTheme === 'dark';

    function applyTheme(dark) {
        if (dark) {
            document.documentElement.style.setProperty('--bg-primary', '#030014');
            document.documentElement.style.setProperty('--bg-secondary', '#0F0728');
            document.documentElement.style.setProperty('--bg-card', 'rgba(255, 255, 255, 0.03)');
            document.documentElement.style.setProperty('--bg-glass', 'rgba(17, 25, 40, 0.75)');
            document.documentElement.style.setProperty('--bg-navbar', 'rgba(3, 0, 20, 0.8)');
            
            document.documentElement.style.setProperty('--text-primary', '#FFFFFF');
            document.documentElement.style.setProperty('--text-secondary', '#E2E8F0');
            document.documentElement.style.setProperty('--text-muted', '#94A3B8');
            
            document.documentElement.style.setProperty('--border-color', 'rgba(255, 255, 255, 0.1)');
            document.documentElement.style.setProperty('--glass-shadow', '0 8px 32px 0 rgba(0, 0, 0, 0.37)');
            
            themeToggle.innerHTML = '<i class="fas fa-sun text-xl"></i>';
            localStorage.setItem('portfolio-theme', 'dark');
        } else {
            document.documentElement.style.setProperty('--bg-primary', '#F8FAFC');
            document.documentElement.style.setProperty('--bg-secondary', '#FFFFFF');
            document.documentElement.style.setProperty('--bg-card', '#FFFFFF');
            document.documentElement.style.setProperty('--bg-glass', 'rgba(255, 255, 255, 0.8)');
            document.documentElement.style.setProperty('--bg-navbar', 'rgba(255, 255, 255, 0.9)');
            
            document.documentElement.style.setProperty('--text-primary', '#0F172A');
            document.documentElement.style.setProperty('--text-secondary', '#334155');
            document.documentElement.style.setProperty('--text-muted', '#64748B');
            
            document.documentElement.style.setProperty('--border-color', 'rgba(15, 23, 42, 0.1)');
            document.documentElement.style.setProperty('--glass-shadow', '0 8px 32px 0 rgba(31, 38, 135, 0.1)');
            
            themeToggle.innerHTML = '<i class="fas fa-moon text-xl"></i>';
            localStorage.setItem('portfolio-theme', 'light');
        }
    }

    // Initial Apply
    applyTheme(isDark);

    themeToggle.addEventListener('click', () => {
        isDark = !isDark;
        applyTheme(isDark);
    });

    // Hover effect
    themeToggle.addEventListener('mouseenter', () => {
        themeToggle.style.transform = 'scale(1.1) rotate(10deg)';
        themeToggle.style.borderColor = '#A855F7';
    });
    themeToggle.addEventListener('mouseleave', () => {
        themeToggle.style.transform = 'scale(1) rotate(0deg)';
        themeToggle.style.borderColor = 'var(--border-color)';
    });
}

// Uncomment the line below to enable theme toggle
createThemeToggle();
