document.addEventListener('DOMContentLoaded', () => {
    window.updateCartBadge();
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
        window.updateCartBadge();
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
            window.updateCartBadge();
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
});
