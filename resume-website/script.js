// ===================================
// AUTHENTICATION & SESSION MANAGEMENT
// ===================================

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function () {
    // Check if user is logged in
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    // Initialize all features
    initNavigation();
    initTypingEffect();
    initScrollAnimations();
    initSkillBars();
    initLogout();
    loadImages();
});

// ===================================
// LOGOUT FUNCTIONALITY
// ===================================

function initLogout() {
    const logoutBtn = document.getElementById('logoutBtn');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function (e) {
            e.preventDefault();

            // Clear session
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('username');

            // Redirect to login
            window.location.href = 'login.html';
        });
    }
}

// ===================================
// NAVIGATION
// ===================================

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', function () {
        navMenu.classList.toggle('active');

        // Animate hamburger
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = navMenu.classList.contains('active')
            ? 'rotate(45deg) translateY(9px)'
            : 'none';
        spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
        spans[2].style.transform = navMenu.classList.contains('active')
            ? 'rotate(-45deg) translateY(-9px)'
            : 'none';
    });

    // Smooth scroll and close mobile menu
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            // Don't prevent default for logout button
            if (this.id === 'logoutBtn') return;

            e.preventDefault();
            const targetId = this.getAttribute('href');

            if (targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 70;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }

                // Close mobile menu
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
}

// ===================================
// TYPING EFFECT
// ===================================

function initTypingEffect() {
    const typedTextElement = document.getElementById('typedText');
    const textArray = ['Pradeep Reddy', 'ECE Student', 'Java Full Stack Developer', 'Deep Learning Enthusiast', 'IoT Innovator'];
    let textArrayIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentText = textArray[textArrayIndex];

        if (isDeleting) {
            typedTextElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedTextElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textArrayIndex = (textArrayIndex + 1) % textArray.length;
            typeSpeed = 500; // Pause before typing next
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

// ===================================
// SCROLL ANIMATIONS
// ===================================

function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// ===================================
// SKILL BARS ANIMATION
// ===================================

function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');

    const skillObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBar = entry.target;
                    const progress = progressBar.getAttribute('data-progress');

                    setTimeout(() => {
                        progressBar.style.width = progress + '%';
                    }, 200);

                    skillObserver.unobserve(progressBar);
                }
            });
        },
        {
            threshold: 0.5
        }
    );

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
}

// ===================================
// LOAD PLACEHOLDER IMAGES
// ===================================

function loadImages() {
    // Set placeholder images with gradient backgrounds
    const profileImage = document.getElementById('profileImage');
    const project1Image = document.getElementById('project1Image');
    const project2Image = document.getElementById('project2Image');
    const project3Image = document.getElementById('project3Image');
    const project4Image = document.getElementById('project4Image');

    // Create placeholder with gradient
    const createPlaceholder = (width, height, text) => {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        // Gradient background
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#00d4ff');
        gradient.addColorStop(1, '#b24bf3');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // Text
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.font = 'bold 24px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, width / 2, height / 2);

        return canvas.toDataURL();
    };

    if (profileImage) {
        profileImage.src = createPlaceholder(400, 400, 'Pradeep Reddy');
    }

    if (project1Image) {
        project1Image.src = createPlaceholder(800, 500, 'Deep Learning');
    }

    if (project2Image) {
        project2Image.src = createPlaceholder(800, 500, 'Arduino IoT');
    }

    if (project3Image) {
        project3Image.src = createPlaceholder(800, 500, 'Resume Website');
    }

    if (project4Image) {
        project4Image.src = createPlaceholder(800, 500, 'Achievements');
    }
}
