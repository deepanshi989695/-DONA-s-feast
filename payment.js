document.addEventListener('DOMContentLoaded', () => {
    const cartContainer = document.getElementById('cart-items-container');
    const cart = JSON.parse(localStorage.getItem('donasFeastCart')) || [];
    
    let subtotal = 0;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p class="summary-empty-msg">Your cart is empty.</p><a href="Menu.html" class="btn btn-outline summary-browse-btn">Browse Menu</a>';
    } else {
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            const itemHTML = `
                <div class="summary-item">
                    <div class="summary-item-flex">
                        <img src="${item.img}" class="summary-item-img">
                        <div>
                            <h4 class="summary-item-title">${item.name}</h4>
                            <span class="summary-item-qty">Qty: ${item.quantity}</span>
                        </div>
                    </div>
                    <div class="summary-item-price">₹${itemTotal}</div>
                </div>
            `;
            cartContainer.innerHTML += itemHTML;
        });
    }
    
    if (cart.length > 0) {
        const taxes = Math.round(subtotal * 0.05); // 5% tax
        const delivery = 40;
        const total = subtotal + taxes + delivery;
        
        document.getElementById('subtotal').textContent = `₹${subtotal}`;
        document.getElementById('taxes').textContent = `₹${taxes}`;
        document.getElementById('total').textContent = `₹${total}`;
    }

    // Mock form submission
    const paymentForm = document.getElementById('payment-form');
    if (paymentForm) {
        paymentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Phone number validation
            const phoneInput = document.getElementById('checkout-phone');
            const phoneError = document.getElementById('phone-error');
            const phoneVal = phoneInput.value.replace(/\D/g, ''); // Remove non-digits
            
            if (phoneVal.length !== 10) {
                phoneError.style.display = 'block';
                phoneInput.style.borderColor = '#e74c3c';
                return; // Stop submission
            } else {
                phoneError.style.display = 'none';
                phoneInput.style.borderColor = '#ddd';
            }

            // Room number validation
            const roomInput = document.getElementById('checkout-room');
            if (roomInput) {
                const roomError = document.getElementById('room-error');
                const roomVal = roomInput.value.replace(/\D/g, ''); // Remove non-digits
                
                if (roomVal.length !== 3) {
                    roomError.style.display = 'block';
                    roomInput.style.borderColor = '#e74c3c';
                    return; // Stop submission
                } else {
                    roomError.style.display = 'none';
                    roomInput.style.borderColor = '#ddd';
                }
            }

            if (cart.length === 0) {
                alert('Your cart is empty. Please add items before checking out.');
                return;
            }
            
            const orderSuccessModal = document.getElementById('orderSuccessModal');
            if(orderSuccessModal) orderSuccessModal.style.display = 'flex';
        });
    }

    // Handle Order OK Button
    const orderOkBtn = document.getElementById('orderOkBtn');
    if (orderOkBtn) {
        orderOkBtn.addEventListener('click', () => {
            localStorage.removeItem('donasFeastCart');
            window.location.href = "DONA's_Feast.html";
        });
    }

    // Clear error when user types again
    const checkoutPhone = document.getElementById('checkout-phone');
    if (checkoutPhone) {
        checkoutPhone.addEventListener('input', function() {
            const phoneError = document.getElementById('phone-error');
            if (phoneError.style.display === 'block') {
                phoneError.style.display = 'none';
                this.style.borderColor = '#ddd';
            }
        });
    }

    // Clear room error when user types again and restrict input to numbers
    const checkoutRoom = document.getElementById('checkout-room');
    if (checkoutRoom) {
        checkoutRoom.addEventListener('input', function() {
            // Force numbers only
            this.value = this.value.replace(/\D/g, '').substring(0, 3);
            
            const roomError = document.getElementById('room-error');
            if (roomError && roomError.style.display === 'block') {
                roomError.style.display = 'none';
                this.style.borderColor = '#ddd';
            }
        });
    }

    // Payment method toggle
    const cards = document.querySelectorAll('.payment-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            cards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
        });
    });
});
