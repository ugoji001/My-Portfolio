/**
 * main.js - Portfolio Interactivity
 * Handles: mobile navigation, form validation, inline back-to-top arrows, image fallbacks
 */

// Wait for DOM to be fully loaded before running any code
document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initContactForm();
    initImageErrorHandling();
    updateCopyrightYear();
    initInlineBackToTop(); // ✅ Initialize inline ↑ arrows
});

// =========================================
// FUNCTION DEFINITIONS
// =========================================

/**
 * Mobile Navigation Toggle
 */
function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (!navToggle || !navList) return;
    
    navToggle.addEventListener('click', () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navList.classList.toggle('active');
        
        const bars = navToggle.querySelectorAll('.bar');
        if (!isExpanded) {
            bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });
    
    navList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            const bars = navToggle.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        });
    });
    
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.main-nav') && navList.classList.contains('active')) {
            navList.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            const bars = navToggle.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });
}

/**
 * Contact Form Validation & Submission
 */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    
    if (!form || !feedback) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        feedback.textContent = '';
        feedback.className = 'form-feedback';
        
        if (!name || !email || !message) {
            showFeedback('Please fill in all required fields.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showFeedback('Please enter a valid email address.', 'error');
            return;
        }
        
        if (message.length < 10) {
            showFeedback('Message should be at least 10 characters.', 'error');
            return;
        }
        
        showFeedback('Thank you! Your message has been sent successfully. ✓', 'success');
        form.reset();
        
        if (window.innerWidth < 768) {
            feedback.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
    
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    function showFeedback(message, type) {
        feedback.textContent = message;
        feedback.classList.add(type);
        feedback.setAttribute('role', 'alert');
    }
}

/**
 * Graceful Image Fallback Handling
 */
function initImageErrorHandling() {
    const images = document.querySelectorAll('img[onerror]');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.style.opacity = '0.95';
        });
    });
}

/**
 * Dynamic Copyright Year Update
 */
function updateCopyrightYear() {
    const copyrightEl = document.querySelector('.copyright-text');
    if (copyrightEl) {
        const currentYear = new Date().getFullYear();
        copyrightEl.innerHTML = copyrightEl.innerHTML.replace(/\d{4}/, currentYear);
    }
}

/**
 * ✅ Inline Back-to-Top Arrow: Smooth Scroll Enhancement
 */
function initInlineBackToTop() {
    const backLinks = document.querySelectorAll('.back-to-top');
    
    backLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = targetId === '#' 
                ? document.body 
                : document.querySelector(targetId);
                
            if (targetElement) {
                targetElement.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}