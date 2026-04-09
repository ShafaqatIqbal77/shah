// Global Variables
let isPlaying = false;
let currentSlide = 0;
let slideInterval;
let candlesBlown = false;

// DOM Elements
const entryScene = document.getElementById('entryScene');
const surpriseScene = document.getElementById('surpriseScene');
const revealBtn = document.getElementById('revealBtn');
const birthdayText = document.getElementById('birthdayText');
const emotionalMessage = document.getElementById('emotionalMessage');
const messagesShowcase = document.getElementById('messagesShowcase');
const cakeSection = document.getElementById('cakeSection');
const musicBtn = document.getElementById('musicBtn');
const musicIcon = document.getElementById('musicIcon');
const backgroundMusic = document.getElementById('backgroundMusic');
const blowBtn = document.getElementById('blowBtn');
const candles = document.getElementById('candles');
const particles = document.getElementById('particles');
const hearts = document.getElementById('hearts');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeParticles();
    initializeFloatingHearts();
    setupEventListeners();
    startBackgroundMusic();
});

// Setup Event Listeners
function setupEventListeners() {
    revealBtn.addEventListener('click', revealSurprise);
    musicBtn.addEventListener('click', toggleMusic);
    blowBtn.addEventListener('click', blowCandles);
    
    // Add pulse animation to reveal button after 3 seconds
    setTimeout(() => {
        revealBtn.classList.add('pulse');
    }, 3000);
}

// Initialize Particles
function initializeParticles() {
    for (let i = 0; i < 50; i++) {
        createParticle();
    }
}

function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.width = Math.random() * 4 + 2 + 'px';
    particle.style.height = particle.style.width;
    particle.style.animationDelay = Math.random() * 6 + 's';
    particle.style.animationDuration = (Math.random() * 3 + 6) + 's';
    particles.appendChild(particle);
}

// Initialize Floating Hearts
function initializeFloatingHearts() {
    setInterval(() => {
        if (Math.random() > 0.7) {
            createFloatingHeart();
        }
    }, 2000);
}

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = '??';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDelay = Math.random() * 2 + 's';
    heart.style.animationDuration = (Math.random() * 3 + 8) + 's';
    hearts.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 11000);
}

// Reveal Surprise
function revealSurprise() {
    // Disable button
    revealBtn.disabled = true;
    revealBtn.classList.remove('pulse');
    
    // Screen shake effect
    document.body.classList.add('shake');
    
    // Trigger confetti explosion
    triggerConfetti();
    
    // Transition to surprise scene
    setTimeout(() => {
        entryScene.classList.add('hidden');
        surpriseScene.classList.add('active');
        document.body.classList.remove('shake');
        
        // Start animations
        setTimeout(() => {
            showMemoryCards();
            animateBirthdayText();
            showEmotionalMessage();
            startMessagesShowcase();
            showCake();
        }, 500);
    }, 500);
    
    // Repeat fireworks
    setInterval(() => {
        if (surpriseScene.classList.contains('active')) {
            triggerFireworks();
        }
    }, 8000);
}

// Confetti Effects
function triggerConfetti() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
    
    setTimeout(() => {
        confetti({
            particleCount: 50,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
    }, 250);
    
    setTimeout(() => {
        confetti({
            particleCount: 50,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });
    }, 400);
}

function triggerFireworks() {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        }));
        
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        }));
    }, 250);
}

// Show Memory Cards
function showMemoryCards() {
    const memoryCards = document.querySelectorAll('.memory-card');
    memoryCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('visible');
        }, index * 300);
    });
}

// Animate Birthday Text
function animateBirthdayText() {
    const letters = document.querySelectorAll('.letter');
    letters.forEach((letter, index) => {
        setTimeout(() => {
            letter.style.animationDelay = index * 0.1 + 's';
        }, 100);
    });
}

// Show Emotional Message
function showEmotionalMessage() {
    setTimeout(() => {
        emotionalMessage.classList.add('visible');
    }, 2000);
}

// Messages Showcase Functions
function startMessagesShowcase() {
    const messageSlides = document.querySelectorAll('.message-slide');
    
    setTimeout(() => {
        messagesShowcase.classList.add('visible');
        slideInterval = setInterval(nextMessageSlide, 4000);
    }, 3000);
}

function nextMessageSlide() {
    const messageSlides = document.querySelectorAll('.message-slide');
    messageSlides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % messageSlides.length;
    messageSlides[currentSlide].classList.add('active');
}

// Show Cake
function showCake() {
    setTimeout(() => {
        cakeSection.classList.add('visible');
    }, 4000);
}

// Blow Candles
function blowCandles() {
    if (candlesBlown) return;
    
    candlesBlown = true;
    blowBtn.disabled = true;
    
    // Extinguish candles with animation
    const candleElements = document.querySelectorAll('.candle');
    candleElements.forEach((candle, index) => {
        setTimeout(() => {
            candle.classList.add('extinguished');
        }, index * 100);
    });
    
    // Trigger final confetti burst
    setTimeout(() => {
        triggerConfetti();
        // Change button text
        blowBtn.innerHTML = '<span class="btn-text">Make a Wish! ??</span>';
    }, candleElements.length * 100 + 500);
}

// Music Control
function startBackgroundMusic() {
    // Try to autoplay music (may be blocked by browser)
    backgroundMusic.volume = 0.3;
    backgroundMusic.play().then(() => {
        isPlaying = true;
        updateMusicIcon();
    }).catch(() => {
        // Autoplay blocked, user needs to interact first
        isPlaying = false;
        updateMusicIcon();
    });
}

function toggleMusic() {
    if (isPlaying) {
        backgroundMusic.pause();
        isPlaying = false;
    } else {
        backgroundMusic.play().then(() => {
            isPlaying = true;
        }).catch(() => {
            console.log('Audio playback failed');
        });
    }
    updateMusicIcon();
}

function updateMusicIcon() {
    if (isPlaying) {
        musicIcon.className = 'fas fa-volume-up';
    } else {
        musicIcon.className = 'fas fa-volume-mute';
    }
}

// Add scroll-based animations
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.background-gradient');
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add mouse move effect for particles
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    const particleElements = document.querySelectorAll('.particle');
    particleElements.forEach((particle, index) => {
        if (index % 3 === 0) {
            const speed = 0.5 + (index * 0.1);
            particle.style.transform = `translate(${mouseX * speed}px, ${mouseY * speed}px)`;
        }
    });
});

// Add keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
        if (!entryScene.classList.contains('hidden')) {
            revealSurprise();
        } else if (!candlesBlown) {
            blowCandles();
        }
    }
    
    // Music control with 'M' key
    if (e.key === 'm' || e.key === 'M') {
        toggleMusic();
    }
});

// Add touch support for mobile
let touchStartY = 0;
document.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', (e) => {
    const touchEndY = e.changedTouches[0].clientY;
    const swipeDistance = touchStartY - touchEndY;
    
    // Swipe up to reveal surprise
    if (Math.abs(swipeDistance) > 50 && !entryScene.classList.contains('hidden')) {
        revealSurprise();
    }
});

// Performance optimization - reduce animations on low-end devices
function checkPerformance() {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const isLowEnd = connection ? (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') : false;
    
    if (isLowEnd) {
        // Reduce particle count
        const particleElements = document.querySelectorAll('.particle');
        particleElements.forEach((particle, index) => {
            if (index > 20) {
                particle.remove();
            }
        });
        
        // Reduce animation frequency
        document.querySelector('.floating-hearts').style.display = 'none';
    }
}

// Check performance on load
window.addEventListener('load', checkPerformance);

// Add Easter egg: Konami code
let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            triggerEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function triggerEasterEgg() {
    // Super confetti burst
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            triggerConfetti();
        }, i * 200);
    }
    
    // Show special message
    const specialMessage = document.createElement('div');
    specialMessage.innerHTML = '?? You found the secret! Happy Birthday Fahad! ??';
    specialMessage.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 2rem;
        font-weight: bold;
        color: #ffd700;
        text-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
        z-index: 10000;
        animation: pulse 1s ease-in-out 3;
        pointer-events: none;
    `;
    document.body.appendChild(specialMessage);
    
    setTimeout(() => {
        specialMessage.remove();
    }, 3000);
}
