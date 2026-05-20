document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Header Scroll Effect ---
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.background = 'rgba(42, 31, 29, 0.98)';
                header.style.boxShadow = '0 10px 20px rgba(0,0,0,0.15)';
            } else {
                header.style.background = 'rgba(42, 31, 29, 0.95)';
                header.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
            }
        });
    }

    // --- 2. Scroll Fade-In Animation ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in');
    animatedElements.forEach(el => observer.observe(el));

    // Initialize cart badge on load
    if (typeof updateCartBadge === 'function') {
        updateCartBadge();
    } else {
        // Fallback if cart.js is not loaded
        const badge = document.querySelector('.cart-count');
        if (badge) {
            const cart = JSON.parse(localStorage.getItem('donasFeastCart')) || [];
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            badge.textContent = totalItems;
            if (totalItems > 0) {
                badge.style.display = 'flex';
            } else {
                badge.style.display = 'none';
            }
        }
    }
});

// Expose updateCartBadge globally so other scripts can call it
window.updateCartBadge = function() {
    const badge = document.querySelector('.cart-count');
    if (!badge) return;
    
    const cart = JSON.parse(localStorage.getItem('donasFeastCart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    badge.textContent = totalItems;
    if (totalItems > 0) {
        badge.style.display = 'flex';
    } else {
        badge.style.display = 'none';
    }
};
