// Script for additional interactions if needed
document.addEventListener('DOMContentLoaded', () => {
    console.log('Blastoise Landing Page Loaded');

    // Add scroll reveal effect
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__fadeInUp');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select elements to animate on scroll
    const scrollElements = document.querySelectorAll('.stat-item');
    scrollElements.forEach(el => {
        el.classList.add('animate__animated');
        observer.observe(el);
    });

    createBubbles();
    startCounters();
});

// Loading Screen
window.addEventListener('load', () => {
    const loader = document.getElementById('loading-screen');
    // Minimal delay to ensure smooth transition
    setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
    }, 1000); // 1 second delay
});

// Counter Animation
function startCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText.replace(/,/g, ''); // Remove commas for calculation
                    
                    // Lower inc to slow and higher to slow
                    const inc = target / speed;

                    if (count < target) {
                        // Format number with commas
                        counter.innerText = Math.ceil(count + inc).toLocaleString();
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target.toLocaleString();
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Create Bubbles Background
function createBubbles() {
    const container = document.createElement('div');
    container.className = 'bubbles-container';
    document.body.appendChild(container);

    const bubbleCount = 15;
    
    for (let i = 0; i < bubbleCount; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        
        // Random size
        const size = Math.random() * 60 + 20 + 'px';
        bubble.style.width = size;
        bubble.style.height = size;
        
        // Random position
        bubble.style.left = Math.random() * 100 + '%';
        
        // Random animation duration and delay
        const duration = Math.random() * 15 + 10 + 's';
        const delay = Math.random() * 10 + 's';
        
        bubble.style.animationDuration = duration;
        bubble.style.animationDelay = delay;
        
        container.appendChild(bubble);
    }
}

// Copy CA Function
function copyCA() {
    const caText = document.getElementById('ca-text').innerText;
    navigator.clipboard.writeText(caText).then(() => {
        const btn = document.querySelector('.copy-btn');
        const originalHTML = btn.innerHTML;
        
        // Visual feedback
        btn.innerHTML = '<span style="font-family: sans-serif; font-weight: bold; font-size: 0.8rem;">COPIED!</span>';
        
        const caBox = document.querySelector('.ca-box');
        caBox.classList.add('copied');
        
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            caBox.classList.remove('copied');
        }, 2000);
    });
}

// Water Ripple Effect
let lastRippleTime = 0;
document.addEventListener('mousemove', function(e) {
    const now = Date.now();
    if (now - lastRippleTime < 50) return; // Limit to 20 ripples per second

    lastRippleTime = now;
    
    const ripple = document.createElement('div');
    ripple.className = 'water-ripple';
    document.body.appendChild(ripple);

    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;

    // Remove element after animation completes (1s matches CSS animation duration)
    setTimeout(() => {
        ripple.remove();
    }, 1000);
});
