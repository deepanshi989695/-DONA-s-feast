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

    // --- 3. Shopping Cart Logic ---
    updateCartBadge();
    updateCartButtons();

    // Listen to "Add to Cart" buttons
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const itemName = btn.getAttribute('data-name');
            const itemPrice = parseFloat(btn.getAttribute('data-price'));
            const itemImg = btn.getAttribute('data-img');

            addToCart(itemName, itemPrice, itemImg);
        });
    });

    function addToCart(name, price, img) {
        let cart = JSON.parse(localStorage.getItem('donasFeastCart')) || [];
        
        // Check if item already exists
        const existingItemIndex = cart.findIndex(item => item.name === name);
        if (existingItemIndex > -1) {
            cart[existingItemIndex].quantity += 1;
        } else {
            cart.push({
                name: name,
                price: price,
                img: img,
                quantity: 1
            });
        }
        
        localStorage.setItem('donasFeastCart', JSON.stringify(cart));
        updateCartBadge();
        updateCartButtons();
    }

    function updateQuantity(name, change) {
        let cart = JSON.parse(localStorage.getItem('donasFeastCart')) || [];
        const itemIndex = cart.findIndex(item => item.name === name);
        
        if (itemIndex > -1) {
            cart[itemIndex].quantity += change;
            if (cart[itemIndex].quantity <= 0) {
                cart.splice(itemIndex, 1);
            }
            localStorage.setItem('donasFeastCart', JSON.stringify(cart));
            updateCartBadge();
            updateCartButtons();
        }
    }

    function updateCartButtons() {
        let cart = JSON.parse(localStorage.getItem('donasFeastCart')) || [];
        const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
        
        addToCartBtns.forEach(btn => {
            const itemName = btn.getAttribute('data-name');
            const cartItem = cart.find(item => item.name === itemName);
            const footer = btn.closest('.card-footer');
            
            let qtyControl = footer.querySelector('.quantity-control');
            
            if (cartItem && cartItem.quantity > 0) {
                btn.style.display = 'none'; // Hide Add to Cart button
                
                if (!qtyControl) {
                    qtyControl = document.createElement('div');
                    qtyControl.className = 'quantity-control';
                    qtyControl.innerHTML = `
                        <button class="qty-btn qty-decrease" data-name="${itemName}">-</button>
                        <span class="qty-display">${cartItem.quantity}</span>
                        <button class="qty-btn qty-increase" data-name="${itemName}">+</button>
                    `;
                    footer.appendChild(qtyControl);
                    
                    const decreaseBtn = qtyControl.querySelector('.qty-decrease');
                    const increaseBtn = qtyControl.querySelector('.qty-increase');
                    
                    decreaseBtn.addEventListener('click', (e) => {
                        e.preventDefault();
                        updateQuantity(itemName, -1);
                    });
                    
                    increaseBtn.addEventListener('click', (e) => {
                        e.preventDefault();
                        updateQuantity(itemName, 1);
                    });
                } else {
                    qtyControl.querySelector('.qty-display').textContent = cartItem.quantity;
                    qtyControl.style.display = 'flex';
                }
            } else {
                btn.style.display = 'inline-block'; // Show Add to Cart button
                if (qtyControl) {
                    qtyControl.style.display = 'none';
                }
            }
        });
    }

    function updateCartBadge() {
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
    }

    // --- 4. Reservation Form Logic ---
    const reservationForm = document.querySelector('.reservation-form-container form');
    const reservationModal = document.getElementById('reservationModal');
    const modalOkBtn = document.getElementById('modalOkBtn');

    if (reservationForm && reservationModal && modalOkBtn) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            reservationModal.style.display = 'flex';
        });

        modalOkBtn.addEventListener('click', () => {
            reservationModal.style.display = 'none';
            reservationForm.reset();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
