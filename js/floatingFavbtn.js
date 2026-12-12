// Favorites are account-only: controls stay hidden until Supabase confirms a user.
(() => {
    const client = window.pawlySupabase;
    let signedInUser = null;
    let favorites = [];
    let favoritesLoadError = false;
    const countBadge = document.getElementById('favCountBadge');
    const modal = document.getElementById('favModalOverlay');
    const list = document.getElementById('favModalList');

    const toPrice = value => Number(String(value || '0').replace(/[^\d.]/g, '')) || 0;
    const escapeHtml = value => String(value || '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

    function render() {
        if (countBadge) countBadge.textContent = favorites.length;
        document.querySelectorAll('.bestseller-card').forEach(card => {
            const title = card.querySelector('h3')?.textContent.trim() || 'PAWLY Item';
            const id = String(card.dataset.id || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
            const button = card.querySelector('.fav-btn');
            if (!button) return;
            const active = favorites.some(item => String(item.id) === id);
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
            button.setAttribute('aria-label', active ? `Remove ${title} from favorites` : `Add ${title} to favorites`);
        });

        if (!list) return;
        if (favoritesLoadError) {
            list.innerHTML = '<p class="empty-msg">Favorites are not available yet. PAWLY’s Supabase favorites table needs to be set up.</p>';
            return;
        }
        if (!favorites.length) {
            list.innerHTML = '<p class="empty-msg">No favorited items yet!</p>';
            return;
        }
        list.innerHTML = favorites.map(item => `
            <div class="fav-item-card">
                <div class="fav-item-img-box"><img src="${escapeHtml(item.imgSrc)}" alt="${escapeHtml(item.title)}"></div>
                <div class="fav-item-info"><h4 class="fav-item-name">${escapeHtml(item.title)}</h4><span class="fav-item-price">$${toPrice(item.price).toFixed(2)}</span>
                    <button class="fav-add-cart-btn" type="button" data-fav-add="${escapeHtml(item.id)}">Add to Cart</button></div>
                <button class="fav-remove-btn" type="button" data-fav-remove="${escapeHtml(item.id)}" title="Remove Item" aria-label="Remove ${escapeHtml(item.title)} from favorites">&times;</button>
            </div>`).join('');
    }

    function setSignedInUser(user) {
        if (signedInUser?.id !== user?.id) favorites = [];
        signedInUser = user || null;
        document.body.classList.toggle('pawly-authenticated', Boolean(signedInUser));
        if (!signedInUser) {
            favorites = [];
            modal?.classList.remove('open');
        }
        render();
    }

    async function loadAccountFavorites(user) {
        setSignedInUser(user);
        if (!user || !client) return;

        const { data, error } = await client.from('favorites').select('*').eq('user_id', user.id);
        if (error) {
            console.error('Could not load PAWLY favorites:', error.message);
            favoritesLoadError = true;
            favorites = [];
            render();
            return;
        }

        // Ignore a late response if the user signed out or changed accounts meanwhile.
        if (signedInUser?.id !== user.id) return;
        favoritesLoadError = false;
        favorites = data.map(row => ({
            id: String(row.product_id),
            title: row.product_name,
            price: Number(row.price || 0),
            imgSrc: row.image_url || ''
        }));
        render();
    }

    async function toggleFavorite(card, button) {
        if (!signedInUser || !client) return;
        const userId = signedInUser.id;
        const title = card.querySelector('h3')?.textContent.trim() || 'PAWLY Item';
        const productId = String(card.dataset.id || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
        const existing = favorites.some(item => String(item.id) === productId);
        const originalDisabled = button.disabled;
        button.disabled = true;

        let error;
        if (existing) {
            ({ error } = await client.from('favorites').delete()
                .eq('user_id', signedInUser.id)
                .eq('product_id', productId));
        } else {
            ({ error } = await client.from('favorites').upsert({
                user_id: signedInUser.id,
                product_id: productId,
                product_name: title,
                price: toPrice(card.querySelector('.price')?.textContent),
                image_url: card.querySelector('img')?.src || ''
            }, { onConflict: 'user_id,product_id' }));
        }

        button.disabled = originalDisabled;
        if (signedInUser?.id !== userId) return;
        if (error) {
            alert(`Could not update favorites: ${error.message}. Check that the Supabase favorites table has been set up.`);
            return;
        }

        favorites = existing
            ? favorites.filter(item => String(item.id) !== productId)
            : [...favorites, {
                id: productId,
                title,
                price: toPrice(card.querySelector('.price')?.textContent),
                imgSrc: card.querySelector('img')?.src || ''
            }];
        render();
    }

    async function removeFavorite(productId) {
        if (!signedInUser || !client) return;
        const userId = signedInUser.id;
        const { error } = await client.from('favorites').delete()
            .eq('user_id', userId)
            .eq('product_id', productId);
        if (signedInUser?.id !== userId) return;
        if (error) {
            alert(`Could not remove favorite: ${error.message}`);
            return;
        }
        favorites = favorites.filter(item => String(item.id) !== String(productId));
        render();
    }

    document.addEventListener('click', event => {
        const favoriteButton = event.target.closest('.fav-btn');
        if (favoriteButton) {
            event.preventDefault();
            const card = favoriteButton.closest('.bestseller-card');
            if (card) toggleFavorite(card, favoriteButton);
            return;
        }

        const removeButton = event.target.closest('[data-fav-remove]');
        if (removeButton) {
            removeFavorite(removeButton.dataset.favRemove);
            return;
        }

        const addButton = event.target.closest('[data-fav-add]');
        if (addButton) {
            const item = favorites.find(favorite => String(favorite.id) === addButton.dataset.favAdd);
            if (item && /^\d+$/.test(String(item.id)) && typeof addToCartById === 'function') addToCartById(Number(item.id), false);
            else alert('Open the product page to add this item to your cart.');
        }
    });

    document.getElementById('floatingFavBtn')?.addEventListener('click', () => {
        if (signedInUser) modal?.classList.add('open');
    });
    document.getElementById('closeFavModal')?.addEventListener('click', () => modal?.classList.remove('open'));
    modal?.addEventListener('click', event => { if (event.target === modal) modal.classList.remove('open'); });

    if (!client) {
        setSignedInUser(null);
        return;
    }

    client.auth.getUser()
        .then(({ data, error }) => {
            if (error) return console.error('Could not check PAWLY session:', error.message);
            return loadAccountFavorites(data.user);
        })
        .catch(error => console.error('Could not check PAWLY session:', error));

    client.auth.onAuthStateChange((_event, session) => {
        if (session?.user?.id !== signedInUser?.id) {
            setTimeout(() => loadAccountFavorites(session?.user || null), 0);
        }
    });
})();
