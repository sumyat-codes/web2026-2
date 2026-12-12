(() => {
    const client = window.pawlySupabase;
    const authPanel = document.getElementById('accountAuthPanel');
    const dashboard = document.getElementById('accountDashboard');
    const status = document.getElementById('accountStatus');
    const authForm = document.getElementById('accountForm');
    let currentUser = null;

    const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);

    function showMessage(message, isError = false) {
        status.textContent = message;
        status.classList.toggle('error', isError);
    }

    function showSignedOut() {
        authPanel.hidden = false;
        dashboard.hidden = true;
    }

    function continueToRequestedPage() {
        const nextPage = new URLSearchParams(window.location.search).get('return');
        if (nextPage === 'cart.html') window.location.replace('cart.html');
    }

    async function showDashboard(user) {
        currentUser = user;
        authPanel.hidden = true;
        dashboard.hidden = false;
        document.getElementById('accountEmail').textContent = user.email || 'PAWLY member';
        await Promise.all([loadFavorites(), loadOrders()]);
    }

    async function loadFavorites() {
        const container = document.getElementById('accountFavorites');
        const { data, error } = await client.from('favorites').select('*').eq('user_id', currentUser.id).order('created_at', { ascending: false });
        if (error) {
            container.innerHTML = '<p class="account-empty">Could not load favorites. Check that you ran the Supabase setup SQL.</p>';
            return;
        }
        if (!data.length) {
            container.innerHTML = '<p class="account-empty">Your favorites will appear here when you tap a heart on a product.</p>';
            return;
        }
        container.innerHTML = data.map(item => `
            <article class="account-product">
                <img src="${escapeHtml(item.image_url || 'images/pawlyLogo.jpeg')}" alt="${escapeHtml(item.product_name)}">
                <div><h3>${escapeHtml(item.product_name)}</h3><p>$${Number(item.price || 0).toFixed(2)}</p></div>
                <button type="button" data-remove-favorite="${escapeHtml(item.product_id)}" aria-label="Remove ${escapeHtml(item.product_name)} from favorites">Remove</button>
            </article>`).join('');
    }

    async function loadOrders() {
        const container = document.getElementById('accountOrders');
        const { data, error } = await client.from('orders')
            .select('id, order_ref, total_amount, status, created_at, order_items(product_name, quantity, unit_price)')
            .eq('user_id', currentUser.id).order('created_at', { ascending: false });
        if (error) {
            container.innerHTML = '<p class="account-empty">Could not load order history. Check that you ran the Supabase setup SQL.</p>';
            return;
        }
        if (!data.length) {
            container.innerHTML = '<p class="account-empty">No orders yet. Demo checkouts will be saved here.</p>';
            return;
        }
        container.innerHTML = data.map(order => `
            <article class="account-order">
                <div class="account-order-heading"><div><h3>Order ${escapeHtml(order.order_ref)}</h3><p>${new Date(order.created_at).toLocaleDateString()}</p></div><span class="account-order-status">${escapeHtml(order.status)}</span></div>
                <ul>${(order.order_items || []).map(item => `<li>${escapeHtml(item.product_name)} × ${Number(item.quantity)}</li>`).join('')}</ul>
                <strong>Total: $${Number(order.total_amount).toFixed(2)}</strong>
            </article>`).join('');
    }

    document.getElementById('showSignUp').addEventListener('click', () => {
        const isSignUp = authForm.dataset.mode !== 'signup';
        authForm.dataset.mode = isSignUp ? 'signup' : 'signin';
        document.getElementById('authSubmit').textContent = isSignUp ? 'Create account' : 'Sign in';
        document.getElementById('showSignUp').textContent = isSignUp ? 'I already have an account' : 'Create an account';
        document.getElementById('authHeading').textContent = isSignUp ? 'Create your PAWLY account' : 'Welcome back';
    });

    authForm.addEventListener('submit', async event => {
        event.preventDefault();
        if (!client) return showMessage('Add your Supabase project URL and public key in js/supabaseConfig.js first.', true);
        if (window.location.protocol === 'file:') {
            return showMessage('PAWLY is open as a local file. Start the local web server and open http://localhost:8000/account.html so Supabase can complete authentication and email confirmation.', true);
        }
        const email = document.getElementById('accountEmailInput').value.trim();
        const password = document.getElementById('accountPassword').value;
        const isSignUp = authForm.dataset.mode === 'signup';
        const button = document.getElementById('authSubmit');
        button.disabled = true;
        showMessage(isSignUp ? 'Creating your account…' : 'Signing in…');
        let result;
        try {
            result = isSignUp
                ? await client.auth.signUp({
                    email,
                    password,
                    options: { emailRedirectTo: `${window.location.origin}/account.html` }
                })
                : await client.auth.signInWithPassword({ email, password });
        } catch (error) {
            button.disabled = false;
            return showMessage(`Supabase could not be reached: ${error.message || 'network error'}. Check your connection and open PAWLY through http://localhost rather than file://.`, true);
        }
        button.disabled = false;
        if (result.error) return showMessage(result.error.message, true);
        if (isSignUp && !result.data.session) {
            return showMessage('Sign-up request accepted. Check your inbox and spam folder for the confirmation email, then open its link and sign in. If no email arrives, check Supabase Auth → Providers → Email and your project email settings.');
        }
        if (result.data.user) {
            await showDashboard(result.data.user);
            continueToRequestedPage();
        }
    });

    document.getElementById('signOutBtn').addEventListener('click', async () => {
        const { error } = await client.auth.signOut();
        if (error) return showMessage(error.message, true);
        currentUser = null;
        showSignedOut();
        showMessage('You are signed out.');
    });

    document.getElementById('accountFavorites').addEventListener('click', async event => {
        const button = event.target.closest('[data-remove-favorite]');
        if (!button) return;
        const { error } = await client.from('favorites').delete().eq('user_id', currentUser.id).eq('product_id', button.dataset.removeFavorite);
        if (error) return showMessage(error.message, true);
        await loadFavorites();
    });

    if (!client) {
        showSignedOut();
        showMessage('Connect a Supabase project to enable account features.', true);
    } else {
        client.auth.getUser().then(({ data, error }) => {
            if (error || !data.user) showSignedOut();
            else {
                showDashboard(data.user);
                continueToRequestedPage();
            }
        });
        client.auth.onAuthStateChange((_event, session) => {
            if (session?.user && session.user.id !== currentUser?.id) {
                setTimeout(() => showDashboard(session.user), 0);
            }
        });
    }
})();
