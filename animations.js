/**
 * Golden Crunch Fried Onions - Animations JavaScript
 * Custom animations and scroll effects
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== ANIMATE ON SCROLL INITIALIZATION =====
    // This function will be called by AOS library automatically
    // We'll add some custom animations here
    
    // ===== PARALLAX EFFECTS =====
    const parallaxElements = document.querySelectorAll('.parallax');
    
    if (parallaxElements.length > 0) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const rate = element.getAttribute('data-parallax-rate') || 0.5;
                const offset = element.offsetTop;
                const yPos = -(scrolled - offset) * rate;
                
                element.style.backgroundPosition = `50% ${yPos}px`;
            });
        });
    }
    
    // ===== SCROLL PROGRESS INDICATOR =====
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, var(--primary), var(--accent));
        z-index: 10000;
        width: 0%;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
    
    // ===== STAGGERED ANIMATIONS =====
    const staggerElements = document.querySelectorAll('.stagger-animation');
    
    if (staggerElements.length > 0) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Add delay based on index
                    setTimeout(() => {
                        entry.target.classList.add('animate-in');
                    }, index * 100); // 100ms delay between each element
                    
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        staggerElements.forEach(element => {
            observer.observe(element);
        });
    }
    
    // ===== TEXT REVEAL ANIMATION =====
    const textRevealElements = document.querySelectorAll('.text-reveal');
    
    textRevealElements.forEach(element => {
        const text = element.textContent;
        element.innerHTML = '';
        
        for (let i = 0; i < text.length; i++) {
            const span = document.createElement('span');
            span.textContent = text[i];
            span.style.display = 'inline-block';
            span.style.opacity = '0';
            span.style.transform = 'translateY(20px)';
            element.appendChild(span);
        }
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const spans = entry.target.querySelectorAll('span');
                    
                    spans.forEach((span, index) => {
                        setTimeout(() => {
                            span.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                            span.style.opacity = '1';
                            span.style.transform = 'translateY(0)';
                        }, index * 30); // 30ms delay between each character
                    });
                    
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(element);
    });
    
    // ===== COUNTER ANIMATION (Alternative to main.js) =====
    const animatedCounters = document.querySelectorAll('.animated-counter');
    
    if (animatedCounters.length > 0) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-count'));
                    const suffix = counter.getAttribute('data-suffix') || '';
                    const duration = 2000;
                    const step = target / (duration / 16);
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += step;
                        if (current < target) {
                            counter.textContent = Math.floor(current) + suffix;
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target + suffix;
                        }
                    };
                    
                    updateCounter();
                    counterObserver.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });
        
        animatedCounters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }
    
    // ===== IMAGE REVEAL ON SCROLL =====
    const revealImages = document.querySelectorAll('.reveal-image');
    
    if (revealImages.length > 0) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Load image if using data-src
                    const img = entry.target.querySelector('img');
                    if (img && img.getAttribute('data-src')) {
                        img.src = img.getAttribute('data-src');
                    }
                    
                    imageObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        revealImages.forEach(image => {
            imageObserver.observe(image);
        });
    }
    
    // ===== HOVER TILT EFFECT =====
    const tiltElements = document.querySelectorAll('.tilt-effect');
    
    tiltElements.forEach(element => {
        element.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateY = ((x - centerX) / centerX) * 5; // 5 degrees max
            const rotateX = ((centerY - y) / centerY) * 5; // 5 degrees max
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
            this.style.transition = 'transform 0.5s ease';
        });
    });
    
    // ===== RIPPLE BUTTON EFFECT =====
    const rippleButtons = document.querySelectorAll('.ripple-btn');
    
    rippleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.7);
                transform: scale(0);
                animation: ripple-animation 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add ripple animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // ===== TYPEWRITER EFFECT =====
    const typewriterElements = document.querySelectorAll('.typewriter-text');
    
    typewriterElements.forEach(element => {
        const texts = JSON.parse(element.getAttribute('data-texts') || '["Welcome to Golden Crunch"]');
        const speed = parseInt(element.getAttribute('data-speed')) || 100;
        const delay = parseInt(element.getAttribute('data-delay')) || 1000;
        
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let isEnd = false;
        
        function typeWriter() {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                element.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                element.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }
            
            if (!isDeleting && charIndex === currentText.length) {
                isEnd = true;
                setTimeout(typeWriter, delay);
                return;
            }
            
            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(typeWriter, 500);
                return;
            }
            
            if (isEnd) {
                isDeleting = true;
                isEnd = false;
                setTimeout(typeWriter, delay);
            } else {
                setTimeout(typeWriter, isDeleting ? speed / 2 : speed);
            }
        }
        
        // Start the typewriter effect
        setTimeout(typeWriter, 500);
    });
    
    // ===== FLOATING ELEMENTS =====
    const floatingElements = document.querySelectorAll('.float-element');
    
    floatingElements.forEach(element => {
        const amplitude = parseFloat(element.getAttribute('data-float-amplitude')) || 10;
        const duration = parseFloat(element.getAttribute('data-float-duration')) || 3;
        const delay = parseFloat(element.getAttribute('data-float-delay')) || 0;
        
        element.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
        
        // Add the float animation keyframes
        const floatAnimation = `
            @keyframes float {
                0%, 100% {
                    transform: translateY(0);
                }
                50% {
                    transform: translateY(-${amplitude}px);
                }
            }
        `;
        
        // Check if animation already exists
        if (!document.querySelector('#float-animation')) {
            const style = document.createElement('style');
            style.id = 'float-animation';
            style.textContent = floatAnimation;
            document.head.appendChild(style);
        }
    });
    
    // ===== SCROLL-TO-SECTION WITH INDICATOR =====
    const sectionIndicators = document.querySelectorAll('.section-indicator');
    
    if (sectionIndicators.length > 0) {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        
        function highlightSection() {
            const scrollPosition = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active-section');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active-section');
                        }
                    });
                }
            });
        }
        
        window.addEventListener('scroll', highlightSection);
        highlightSection(); // Initial call
    }
    
    // ===== LAZY LOAD IMAGES WITH BLUR EFFECT =====
    const lazyImages = document.querySelectorAll('img.lazy-load');
    
    if (lazyImages.length > 0) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    
                    if (src) {
                        // Create a new image to preload
                        const preloadImg = new Image();
                        preloadImg.src = src;
                        
                        preloadImg.onload = () => {
                            // Once loaded, replace the placeholder with the actual image
                            img.src = src;
                            img.classList.remove('lazy-load');
                            img.classList.add('loaded');
                            
                            // Remove blur effect
                            img.style.filter = 'blur(0)';
                            img.style.transition = 'filter 0.5s ease';
                        };
                    }
                    
                    imageObserver.unobserve(img);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px 100px 0px' });
        
        lazyImages.forEach(img => {
            // Add initial blur effect
            img.style.filter = 'blur(10px)';
            imageObserver.observe(img);
        });
    }
    
    // ===== PAGE TRANSITION EFFECT =====
    const pageLinks = document.querySelectorAll('a:not([href^="#"])');
    
    pageLinks.forEach(link => {
        if (link.href && link.href.includes(window.location.origin)) {
            link.addEventListener('click', function(e) {
                // Only apply for internal links that aren't special
                if (!this.getAttribute('download') && 
                    !this.getAttribute('target') === '_blank' &&
                    !this.href.includes('mailto:') &&
                    !this.href.includes('tel:')) {
                    
                    e.preventDefault();
                    const href = this.href;
                    
                    // Add page transition
                    document.body.classList.add('page-exit');
                    
                    setTimeout(() => {
                        window.location.href = href;
                    }, 500);
                }
            });
        }
    });
    
    // ===== INTERACTIVE BACKGROUND =====
    const interactiveBg = document.querySelector('.interactive-bg');
    
    if (interactiveBg) {
        document.addEventListener('mousemove', function(e) {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            interactiveBg.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
        });
    }
    
    // ===== CURSOR EFFECT =====
    const customCursor = document.querySelector('.custom-cursor');
    
    if (!customCursor) {
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid var(--primary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            transform: translate(-50%, -50%);
            transition: width 0.2s, height 0.2s, background-color 0.2s;
        `;
        document.body.appendChild(cursor);
        
        const cursorDot = document.createElement('div');
        cursorDot.className = 'cursor-dot';
        cursorDot.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background-color: var(--primary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 10001;
            transform: translate(-50%, -50%);
            transition: transform 0.1s;
        `;
        document.body.appendChild(cursorDot);
        
        document.addEventListener('mousemove', function(e) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top = e.clientY + 'px';
        });
        
        // Cursor hover effects
        const hoverElements = document.querySelectorAll('a, button, .hover-effect');
        
        hoverElements.forEach(element => {
            element.addEventListener('mouseenter', function() {
                cursor.style.width = '40px';
                cursor.style.height = '40px';
                cursor.style.backgroundColor = 'rgba(184, 115, 51, 0.1)';
                cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
            });
            
            element.addEventListener('mouseleave', function() {
                cursor.style.width = '20px';
                cursor.style.height = '20px';
                cursor.style.backgroundColor = 'transparent';
                cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
            });
        });
    }
});