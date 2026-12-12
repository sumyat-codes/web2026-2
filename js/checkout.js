document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.checkout-btn');
    const modal = document.getElementById('checkoutSuccessModal');
    if (!button || !modal) return;

    button.addEventListener('click', async event => {
        event.preventDefault();
        const cart = typeof getCart === 'function' ? getCart() : [];
        if (!cart.length) return alert('Your cart is currently empty!');

        const client = window.pawlySupabase;
        if (!client) return alert('Connect PAWLY to Supabase first. See js/supabaseConfig.js.');
        const { data: { user } } = await client.auth.getUser();
        if (!user) {
            alert('Please create an account or sign in before checkout.');
            window.location.href = 'account.html?return=cart.html';
            return;
        }

        button.disabled = true;
        button.textContent = 'SAVING DEMO ORDER…';
        const { data, error } = await client.rpc('create_demo_order', {
            p_items: cart.map(item => ({
                name: String(item.name || 'PAWLY item'),
                quantity: Math.max(1, Number(item.quantity) || 1),
                price: Math.max(0, Number(item.price) || 0)
            }))
        });
        button.disabled = false;
        button.textContent = 'DEMO CHECKOUT 🐶';
        if (error) {
            alert(`Could not save your demo order: ${error.message}`);
            return;
        }

        const order = Array.isArray(data) ? data[0] : data;
        localStorage.removeItem('cart');
        if (typeof renderCart === 'function') renderCart();
        const badge = document.querySelector('.cart-badge');
        if (badge) badge.textContent = '0';
        modal.querySelector('.order-number strong').textContent = order.order_ref;
        modal.querySelector('.checkout-message').textContent = 'Your demo order has been saved to your PAWLY account. No payment was processed.';
        modal.classList.add('open');
    });

    document.getElementById('closeCheckoutModalBtn')?.addEventListener('click', () => {
        modal.classList.remove('open');
        window.location.href = 'account.html';
    });
});
