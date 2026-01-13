/**
 * Golden Crunch Fried Onions - Slider JavaScript
 * Testimonials slider using Swiper.js
 */

document.addEventListener('DOMContentLoaded', function() {
    // ===== TESTIMONIALS SLIDER =====
    const testimonialsSlider = document.querySelector('.testimonials-slider');
    
    if (testimonialsSlider) {
        const swiper = new Swiper('.testimonials-slider', {
            // Optional parameters
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            speed: 800,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
            
            // If we need pagination
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
                dynamicBullets: true,
            },
            
            // Navigation arrows
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            
            // Responsive breakpoints
            breakpoints: {
                // when window width is >= 768px
                768: {
                    slidesPerView: 2,
                    spaceBetween: 30,
                },
                // when window width is >= 1200px
                1200: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                    effect: 'slide',
                }
            }
        });
        
        // Pause autoplay on hover
        testimonialsSlider.addEventListener('mouseenter', function() {
            swiper.autoplay.stop();
        });
        
        testimonialsSlider.addEventListener('mouseleave', function() {
            swiper.autoplay.start();
        });
    }
    
    // ===== PRODUCT SHOWCASE SLIDER (If exists) =====
    const productSlider = document.querySelector('.product-slider');
    
    if (productSlider) {
        const swiper = new Swiper('.product-slider', {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 20,
            centeredSlides: true,
            speed: 600,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            
            breakpoints: {
                576: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                992: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                },
                1200: {
                    slidesPerView: 4,
                    spaceBetween: 30,
                }
            }
        });
    }
    
    // ===== FACTORY GALLERY SLIDER (If exists) =====
    const gallerySlider = document.querySelector('.gallery-slider');
    
    if (gallerySlider) {
        const swiper = new Swiper('.gallery-slider', {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 0,
            speed: 800,
            effect: 'coverflow',
            coverflowEffect: {
                rotate: 30,
                slideShadows: false,
            },
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
                dynamicBullets: true,
            },
            
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            
            breakpoints: {
                768: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                    effect: 'slide',
                },
                1200: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                    effect: 'slide',
                }
            }
        });
    }
    
    // ===== LOGO CAROUSEL (If exists) =====
    const logoCarousel = document.querySelector('.logo-carousel');
    
    if (logoCarousel) {
        const swiper = new Swiper('.logo-carousel', {
            loop: true,
            slidesPerView: 2,
            spaceBetween: 30,
            speed: 3000,
            autoplay: {
                delay: 0,
                disableOnInteraction: false,
            },
            freeMode: true,
            freeModeMomentum: false,
            
            breakpoints: {
                576: {
                    slidesPerView: 3,
                },
                768: {
                    slidesPerView: 4,
                },
                992: {
                    slidesPerView: 5,
                },
                1200: {
                    slidesPerView: 6,
                }
            }
        });
    }
});