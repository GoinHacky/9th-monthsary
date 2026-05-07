// Scene Management
class SceneManager {
    constructor() {
        this.currentScene = 1;
        this.scenes = ['scene1', 'scene2', 'scene3', 'scene4'];
        this.initializeEventListeners();
        this.initializeAudio();
    }

    initializeEventListeners() {
        const grimoire1 = document.getElementById('grimoire1');
        if (grimoire1) {
            grimoire1.addEventListener('click', () => this.goToScene(2));
            grimoire1.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    this.goToScene(2);
                }
            });
        }

        const nextBtn = document.getElementById('nextBtn');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.goToScene(3));
        }

        const grimoire2 = document.getElementById('grimoire2');
        if (grimoire2) {
            grimoire2.addEventListener('click', () => this.goToScene(4));
            grimoire2.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    this.goToScene(4);
                }
            });
        }

        const closeLetterBtn = document.getElementById('closeLetterBtn');
        if (closeLetterBtn) {
            closeLetterBtn.addEventListener('click', () => this.goToScene(1));
        }

        const closeGalleryBtn = document.getElementById('closeGalleryBtn');
        if (closeGalleryBtn) {
            closeGalleryBtn.addEventListener('click', () => this.goToScene(3));
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.currentScene > 1) {
                this.goToScene(this.currentScene - 1);
            }
        });

        this.initializeLetterUnlock();
    }

    initializeLetterUnlock() {
        const letterPage = document.querySelector('.grimoire-page');
        const nextBtn = document.getElementById('nextBtn');
        const readHint = document.getElementById('readHint');
        if (!letterPage || !nextBtn) return;

        const unlockNext = () => {
            nextBtn.disabled = false;
            nextBtn.classList.remove('locked');
            nextBtn.textContent = 'Open Our Memory Grimoire →';
            if (readHint) {
                readHint.textContent = 'The spell is complete. Open the next grimoire below.';
            }
        };

        const checkReadProgress = () => {
            const threshold = 30;
            const remaining = letterPage.scrollHeight - letterPage.scrollTop - letterPage.clientHeight;
            if (remaining <= threshold) {
                unlockNext();
            }
        };

        letterPage.addEventListener('scroll', checkReadProgress);
        checkReadProgress();
    }

    initializeAudio() {
        const bgMusic = document.getElementById('bgMusic');
        const musicToggle = document.getElementById('musicToggle');
        if (!bgMusic) return;

        const updateLabel = (override) => {
            if (!musicToggle) return;
            if (override) {
                musicToggle.textContent = override;
                return;
            }
            musicToggle.textContent = bgMusic.paused ? 'Music: Off' : 'Music: On';
        };

        bgMusic.volume = 0.25;

        bgMusic.addEventListener('error', () => {
            updateLabel('Music: Missing');
        });

        const tryPlay = () => {
            const playPromise = bgMusic.play();
            if (playPromise && typeof playPromise.then === 'function') {
                playPromise.then(() => updateLabel()).catch(() => updateLabel());
            } else {
                updateLabel();
            }
        };

        tryPlay();

        if (musicToggle) {
            musicToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                if (bgMusic.paused) {
                    bgMusic.play().then(() => updateLabel()).catch(() => {});
                } else {
                    bgMusic.pause();
                    updateLabel();
                }
            });
        }

        document.addEventListener('click', () => {
            if (bgMusic.paused) {
                bgMusic.play().then(() => updateLabel()).catch(() => {});
            }
        }, { once: true });
    }

    goToScene(sceneNumber) {
        if (sceneNumber < 1 || sceneNumber > this.scenes.length) return;

        this.scenes.forEach(scene => {
            const node = document.getElementById(scene);
            if (node) {
                node.classList.remove('active');
            }
        });

        this.currentScene = sceneNumber;
        const target = document.getElementById(this.scenes[sceneNumber - 1]);
        if (target) {
            target.classList.add('active');
        }

        const bgMusic = document.getElementById('bgMusic');
        if (bgMusic && bgMusic.paused) {
            bgMusic.play().catch(() => {});
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const sceneManager = new SceneManager();
    
    // Add some magical effects
    addMagicalParticles();
    
    // Add click sounds (optional enhancement)
    addClickEffects();
});

function getThemeColors() {
    const rootStyles = getComputedStyle(document.documentElement);
    return {
        cool: rootStyles.getPropertyValue('--accent-cool').trim() || '#5f95b3',
        warm: rootStyles.getPropertyValue('--accent-warm').trim() || '#d7b47a'
    };
}

function hexToRgba(hex, alpha) {
    const value = hex.replace('#', '').trim();
    if (value.length !== 6) {
        return `rgba(95, 149, 179, ${alpha})`;
    }
    const r = parseInt(value.slice(0, 2), 16);
    const g = parseInt(value.slice(2, 4), 16);
    const b = parseInt(value.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Magical particle effects
function addMagicalParticles() {
    const scenes = document.querySelectorAll('.scene');
    
    scenes.forEach(scene => {
        scene.addEventListener('click', (e) => {
            // Create particles on click
            if (e.target.id === 'grimoire1' || e.target.closest('#grimoire1')) {
                createParticles(e.clientX, e.clientY, scene);
            }
        });
    });
}

function createParticles(x, y, container) {
    const particleCount = 15;
    const colors = getThemeColors();
    const palette = [colors.cool, colors.warm];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.background = palette[Math.floor(Math.random() * palette.length)];
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.boxShadow = `0 0 10px ${particle.style.background}`;
        
        document.body.appendChild(particle);
        
        // Animate particle
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 5 + Math.random() * 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let posX = x;
        let posY = y;
        let life = 1;
        
        const animate = () => {
            life -= 0.02;
            posX += vx;
            posY += vy;
            
            particle.style.left = posX + 'px';
            particle.style.top = posY + 'px';
            particle.style.opacity = life;
            
            if (life > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        animate();
    }
}

// Click effects for interactivity
function addClickEffects() {
    const interactiveElements = document.querySelectorAll(
        '#grimoire1, #grimoire2, .next-btn, .close-btn, .photo-frame'
    );
    
    interactiveElements.forEach(element => {
        element.addEventListener('click', function(e) {
            const colors = getThemeColors();
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple-animation 0.6s ease-out';
            ripple.style.backgroundColor = hexToRgba(colors.cool, 0.35);
            ripple.style.pointerEvents = 'none';
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = size + 'px';
            ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Add ripple animation to stylesheet dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes particle-float {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add smooth scrolling for letter page
const letterContent = document.querySelector('.grimoire-page');
if (letterContent) {
    letterContent.addEventListener('wheel', (e) => {
        // Smooth scroll is handled by CSS, but this improves mobile experience
    });
}

// Mobile touch optimization
if (window.innerWidth <= 768) {
    document.addEventListener('touchstart', function() {
        // Enable touch feedback
    });
}

// Add some accessibility features
document.addEventListener('keydown', (e) => {
    // Space to interact with grimoire on landing page
    if (e.code === 'Space' && document.getElementById('scene1').classList.contains('active')) {
        const grimoire1 = document.getElementById('grimoire1');
        if (grimoire1) {
            grimoire1.click();
            e.preventDefault();
        }
    }
});

// Prevent context menu for a cleaner experience (optional)
document.addEventListener('contextmenu', (e) => {
    // Allow right-click for accessibility, just noting this could be removed
}, false);

console.log('✦ Everlasting Love Spell Website Initialized ✦');
