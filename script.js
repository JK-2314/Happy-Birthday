// Set your password here (the date you first met in DDMMYYYY format)
const CORRECT_PASSWORD = "23102004"; // Change this to your actual date

// Object to store slideshow states for each slideshow
const slideshowStates = {};

// Initialize floating hearts with scroll coverage
function initializeFloatingHearts() {
    const floatingHeartsContainer = document.querySelector('.floating-hearts');
    const heartCount = 80; // Increased heart count for better coverage
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = `floating-heart heart-${(i % 5) + 1}`;
        
        // Random heart styles
        const heartStyles = ['❤️', '💕', '💖', '💗', '🖤', '💞', '💝'];
        heart.innerHTML = heartStyles[Math.floor(Math.random() * heartStyles.length)];
        
        // Random position across the entire scrollable area
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 300 + 'vh'; // Spread across 300vh
        
        // Random animation delay
        heart.style.animationDelay = Math.random() * 20 + 's';
        
        // Random speed
        if (Math.random() > 0.7) {
            heart.classList.add('fast');
        } else if (Math.random() > 0.5) {
            heart.classList.add('slow');
        }
        
        floatingHeartsContainer.appendChild(heart);
    }
}

function checkPassword() {
    const passwordInput = document.getElementById('passwordInput');
    const enteredPassword = passwordInput.value;
    
    if (enteredPassword === CORRECT_PASSWORD) {
        // Correct password
        showToast('Welcome to our Little love story Ammu! 💕', 'success');
        showScreen('welcomeScreen');
        createConfetti();
    } else {
        // Wrong password
        showToast('Try again, Ammu! 💕 Remember Your special day...', 'error');
        passwordInput.value = '';
        passwordInput.focus();
        
        // Add shake animation
        passwordInput.style.animation = 'shake 0.5s';
        setTimeout(() => {
            passwordInput.style.animation = '';
        }, 500);
    }
}

function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show the requested screen
    document.getElementById(screenId).classList.add('active');
    
    // If showing timeline, initialize animations and slideshows
    if (screenId === 'timelineScreen') {
        setTimeout(() => {
            initializeTimelineAnimations();
            initializeAllSlideshows();
        }, 500);
        // Reset scroll position when entering timeline
        window.scrollTo(0, 0);
    }
}

function startTimeline() {
    showScreen('timelineScreen');
    showToast('Let me take you through our beautiful journey... ✨', 'success');
}

function initializeTimelineAnimations() {
    const timelineItems = document.querySelectorAll('.slide-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Initialize slideshow when section becomes visible
                const slideshowContainer = entry.target.querySelector('.slideshow-container');
                if (slideshowContainer) {
                    const slideshowId = slideshowContainer.dataset.slideshow;
                    initializeSlideshow(slideshowId);
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    timelineItems.forEach(item => {
        observer.observe(item);
    });
}

// Initialize all slideshows
function initializeAllSlideshows() {
    const slideshowContainers = document.querySelectorAll('.slideshow-container');
    slideshowContainers.forEach(container => {
        const slideshowId = container.dataset.slideshow;
        initializeSlideshow(slideshowId);
    });
}

// Initialize specific slideshow
function initializeSlideshow(slideshowId) {
    const container = document.querySelector(`[data-slideshow="${slideshowId}"]`);
    if (!container) return;
    
    const slides = container.querySelectorAll('.slide');
    const dots = container.querySelectorAll('.dot');
    
    // Initialize slideshow state
    slideshowStates[slideshowId] = {
        currentIndex: 0,
        slides: slides,
        dots: dots,
        interval: null
    };
    
    // Reset all slides and dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Activate first slide and dot
    if (slides.length > 0) {
        slides[0].classList.add('active');
        dots[0].classList.add('active');
    }
    
    // Start auto-advance
    startSlideshowAuto(slideshowId);
}

// Change slide for specific slideshow
function changeSlide(slideshowId, direction) {
    const state = slideshowStates[slideshowId];
    if (!state) return;
    
    const totalSlides = state.slides.length;
    if (totalSlides === 0) return;
    
    // Remove active class from current slide and dot
    state.slides[state.currentIndex].classList.remove('active');
    state.dots[state.currentIndex].classList.remove('active');
    
    // Calculate new slide index
    state.currentIndex = (state.currentIndex + direction + totalSlides) % totalSlides;
    
    // Add active class to new slide and dot
    state.slides[state.currentIndex].classList.add('active');
    state.dots[state.currentIndex].classList.add('active');
    
    // Restart auto-advance
    restartSlideshowAuto(slideshowId);
}

// Go to specific slide
function currentSlide(slideshowId, index) {
    const state = slideshowStates[slideshowId];
    if (!state) return;
    
    const totalSlides = state.slides.length;
    if (totalSlides === 0 || index < 0 || index >= totalSlides) return;
    
    // Remove active class from current slide and dot
    state.slides[state.currentIndex].classList.remove('active');
    state.dots[state.currentIndex].classList.remove('active');
    
    // Set new slide index
    state.currentIndex = index;
    
    // Add active class to new slide and dot
    state.slides[state.currentIndex].classList.add('active');
    state.dots[state.currentIndex].classList.add('active');
    
    // Restart auto-advance
    restartSlideshowAuto(slideshowId);
}

// Auto-advance slideshow
function startSlideshowAuto(slideshowId) {
    const state = slideshowStates[slideshowId];
    if (!state) return;
    
    stopSlideshowAuto(slideshowId);
    
    state.interval = setInterval(() => {
        if (document.getElementById('timelineScreen').classList.contains('active')) {
            changeSlide(slideshowId, 1);
        }
    }, 5000);
}

function stopSlideshowAuto(slideshowId) {
    const state = slideshowStates[slideshowId];
    if (state && state.interval) {
        clearInterval(state.interval);
        state.interval = null;
    }
}

function restartSlideshowAuto(slideshowId) {
    stopSlideshowAuto(slideshowId);
    startSlideshowAuto(slideshowId);
}

// Pause all slideshows on hover
document.addEventListener('mouseover', function(e) {
    if (e.target.closest('.slideshow-container')) {
        const container = e.target.closest('.slideshow-container');
        const slideshowId = container.dataset.slideshow;
        if (slideshowId) {
            stopSlideshowAuto(slideshowId);
        }
    }
});

document.addEventListener('mouseout', function(e) {
    if (e.target.closest('.slideshow-container')) {
        const container = e.target.closest('.slideshow-container');
        const slideshowId = container.dataset.slideshow;
        if (slideshowId) {
            startSlideshowAuto(slideshowId);
        }
    }
});

function createConfetti() {
    const confettiContainer = document.querySelector('.confetti');
    confettiContainer.innerHTML = '';
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.innerHTML = ['🎉', '🎊', '❤️', '⭐', '🎂', '✨', '💕', '💖'][Math.floor(Math.random() * 8)];
        confetti.style.position = 'absolute';
        confetti.style.fontSize = Math.random() * 20 + 10 + 'px';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-50px';
        confetti.style.opacity = '0';
        confetti.style.zIndex = '1000';
        
        confettiContainer.appendChild(confetti);
        
        // Animate confetti
        anime({
            targets: confetti,
            translateY: {
                value: window.innerHeight + 100,
                duration: Math.random() * 3000 + 2000
            },
            translateX: {
                value: Math.random() * 200 - 100,
                duration: Math.random() * 3000 + 2000
            },
            rotate: {
                value: Math.random() * 360,
                duration: Math.random() * 3000 + 2000
            },
            opacity: [
                { value: 1, duration: 200 },
                { value: 0, duration: 800, delay: Math.random() * 2000 + 1000 }
            ],
            easing: 'easeOutQuad',
            complete: function(anim) {
                confetti.remove();
            }
        });
    }
}

// Toast notification system
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast show';
    
    // Add type-based styling
    if (type === 'error') {
        toast.style.background = '#ff4757';
    } else if (type === 'success') {
        toast.style.background = '#2ed573';
    }
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Add CSS for shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Allow Enter key to submit password
document.getElementById('passwordInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkPassword();
    }
});

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize floating hearts
    initializeFloatingHearts();
    
    // Add floating animation to reasons
    const reasons = document.querySelectorAll('.reason');
    reasons.forEach((reason, index) => {
        reason.style.animationDelay = `${index * 0.2}s`;
    });
});

// Enhanced scroll handling for floating hearts
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.3;
    document.querySelector('.floating-hearts').style.transform = `translateY(${rate}px)`;
});