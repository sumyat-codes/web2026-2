// Checkout Button & Thank You Modal Logic
document.addEventListener('DOMContentLoaded', () => {
    // Find the checkout button (matches the button in your screenshot)
    const checkoutBtn = document.querySelector('.checkout-btn') || document.querySelector('button:has(span)') || document.querySelector('.cart-summary-box button');
    const checkoutModal = document.getElementById('checkoutSuccessModal');
    const closeModalBtn = document.getElementById('closeCheckoutModalBtn');

    if (checkoutBtn && checkoutModal) {
        checkoutBtn.addEventListener('click', (e) => {
            e.preventDefault();

            // 1. Check if cart is already empty
            // Assuming your cart data is stored in localStorage or an array variable
            let cartItems = JSON.parse(localStorage.getItem('cart')) || [];
            
            if (cartItems.length === 0) {
                alert("Your cart is currently empty!");

                return;
;
            }
            else{
                 localStorage.removeItem('cart'); 
                 document.addEventListener('DOMContentLoaded', renderCart);

            }

            // 2. Clear Cart Data (Same as "Remove All")
            localStorage.removeItem('cart'); // Or set to []
            
            // If you have a renderCart() or updateCartUI() function, call it here
            if (typeof renderCart === 'function') {
                renderCart();
            } else if (typeof updateCartDisplay === 'function') {
                updateCartDisplay();
            } else {
                // Manual fallback: clear cart table / list container if function name differs
                const cartContainer = document.querySelector('.cart-items-container') || document.querySelector('tbody');
                if (cartContainer) cartContainer.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
            }

            // 3. Update cart badge counter to 0
            const cartBadge = document.querySelector('.cart-badge');
            if (cartBadge) cartBadge.textContent = '0';

            // 4. Show Thank You Modal
            checkoutModal.classList.add('open');
        });
    }

    // Close Modal Button Action
    if (closeModalBtn && checkoutModal) {
        closeModalBtn.addEventListener('click', () => {
            checkoutModal.classList.remove('open');
            // Redirect user to shop page after closing
            window.location.href = 'index.html'; // or shop.html
        });
    }
});