// ==========================================================================
// Persistent Favorites Logic: Active Toggle + Counter + Pop-up Modal Drawer
// ==========================================================================
const favCountBadge = document.getElementById('favCountBadge');
const floatingFavBtn = document.getElementById('floatingFavBtn');
const favModalOverlay = document.getElementById('favModalOverlay');
const closeFavModal = document.getElementById('closeFavModal');
const favModalList = document.getElementById('favModalList');

// 1. Load favorites array from localStorage
let favorites = JSON.parse(localStorage.getItem('pawlyFavorites') || localStorage.getItem('beanBoutiqueFavorites') || '[]');

// Save array to storage and refresh UI elements
function saveAndSyncFavorites() {
    localStorage.setItem('pawlyFavorites', JSON.stringify(favorites));
    updateFavoritesUI();
}

// 2. Event delegation for favorite buttons on product cards
document.addEventListener('click', (e) => {
    const btn = e.target.closest('.fav-btn');
    if (!btn) return;
    e.preventDefault();

    const card = btn.closest('.bestseller-card');
    if (!card) return;

    const productId = card.dataset.id;
    const title = card.querySelector('h3') ? card.querySelector('h3').textContent : 'PAWLY Item';
    const price = card.querySelector('.price') ? card.querySelector('.price').textContent : '$0.00';
    const imgSrc = card.querySelector('img') ? card.querySelector('img').src : '';

    const existingIndex = favorites.findIndex(item => item.id === productId);

    if (existingIndex > -1) {
        // Remove if already favorited
        favorites.splice(existingIndex, 1);
    } else {
        // Add to favorites array
        favorites.push({
            id: productId,
            title: title,
            price: price,
            imgSrc: imgSrc
        });
    }

    saveAndSyncFavorites();
});

// 3. Updates drawer content, badge count, and active heart button states
function updateFavoritesUI() {
    // Update badge count
    if (favCountBadge) {
        favCountBadge.textContent = favorites.length;
    }

    // Sync active class on card heart buttons across the page
    document.querySelectorAll('.bestseller-card').forEach(card => {
        const btn = card.querySelector('.fav-btn');
        const productId = card.dataset.id;
        if (btn) {
            const isFav = favorites.some(item => item.id === productId);
            btn.classList.toggle('active', isFav);
        }
    });

    // Render favorited items list inside drawer
    if (!favModalList) return;

    if (favorites.length === 0) {
        favModalList.innerHTML = '<p class="empty-msg">No favorited items yet!</p>';
    } else {
        favModalList.innerHTML = '';
        favorites.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'fav-item-card';
            itemDiv.innerHTML = `
                <div class="fav-item-img-box">
                    <img src="${item.imgSrc}" alt="${item.title}">
                </div>
                <div class="fav-item-info">
                    <h4 class="fav-item-name">${item.title}</h4>
                    <span class="fav-item-price">${item.price}</span>
                    <button class="fav-add-cart-btn" type="button">Add to Cart</button>
                </div>
                <button class="fav-remove-btn" type="button" title="Remove Item">&times;</button>
            `;

            // Remove item listener from drawer card
            itemDiv.querySelector('.fav-remove-btn').addEventListener('click', () => {
                favorites = favorites.filter(fav => fav.id !== item.id);
                saveAndSyncFavorites();
            });

            // Add to Cart click handler
            itemDiv.querySelector('.fav-add-cart-btn').addEventListener('click', () => {
                if (item.id && typeof addToCartById === 'function') {
                    addToCartById(parseInt(item.id, 10), false);
                    alert(`${item.title} added to cart!`);
                } else {
                    alert('Could not add this item to cart.');
                }
            });

            favModalList.appendChild(itemDiv);
        });
    }
}

// 4. Open / Close Modal Listeners
if (floatingFavBtn && favModalOverlay) {
    floatingFavBtn.addEventListener('click', () => favModalOverlay.classList.add('open'));
}

if (closeFavModal && favModalOverlay) {
    closeFavModal.addEventListener('click', () => favModalOverlay.classList.remove('open'));
}

if (favModalOverlay) {
    favModalOverlay.addEventListener('click', (e) => {
        if (e.target === favModalOverlay) favModalOverlay.classList.remove('open');
    });
}

// Run UI sync on every page load to populate saved favorites from localStorage
document.addEventListener('DOMContentLoaded', () => {
    updateFavoritesUI();
});
