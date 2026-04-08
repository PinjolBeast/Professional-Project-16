/**
 * FamilyHub - Main JavaScript
 * Handles interactive functionality for the website
 */

(function() {
    'use strict';

    // ============================================
    // DOM Ready
    // ============================================
    document.addEventListener('DOMContentLoaded', function() {
        initNavigation();
        initSmoothScroll();
        initScrollAnimations();
    });

    // ============================================
    // Navigation - Header scroll effect
    // ============================================
    function initNavigation() {
        const header = document.querySelector('.header');
        
        if (header) {
            window.addEventListener('scroll', function() {
                const currentScroll = window.pageYOffset;
                
                if (currentScroll > 50) {
                    header.style.boxShadow = '0 4px 16px rgba(45, 58, 45, 0.12)';
                } else {
                    header.style.boxShadow = '0 2px 8px rgba(45, 58, 45, 0.08)';
                }
            });
        }
    }

    // ============================================
    // Smooth Scroll for anchor links
    // ============================================
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(function(link) {
            link.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                
                if (targetId === '#' || targetId === '') return;
                
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    
                    const header = document.querySelector('.header');
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ============================================
    // Scroll Animations - Fade in elements on scroll
    // ============================================
    function initScrollAnimations() {
        // Simple scroll-based animation without hiding elements
        const animatedElements = document.querySelectorAll('.card, .feature-item, .explore-card');
        
        // Add initial animation class
        animatedElements.forEach(function(el, index) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            el.style.transitionDelay = (index * 0.1) + 's';
        });
        
        // Create observer
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        });
        
        // Observe all elements
        animatedElements.forEach(function(el) {
            observer.observe(el);
        });
    }

    // ============================================
    // Export for potential module use
    // ============================================
    window.FamilyHub = {
        version: '1.0.0',
        init: function() {
            console.log('FamilyHub initialized');
        }
    };

})();
