// ===== Cart data layer =====
const CART_KEY = 'cart';

function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem(CART_KEY));
        return Array.isArray(cart) ? cart : [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Add a product to the cart, then redirect to cart.html
function addToCart(name, price, image, size, grind, frequency, redirect) {
    const cart = getCart();

    const existingIndex = cart.findIndex(item => item.name === name && item.grind === grind);

    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({
            id: 'PROD-' + Date.now(),
            name: name,
            price: parseFloat(price) || 0,
            image: image || 'images/logo.jpg',
            size: size || '—',
            grind: grind || '—',
            frequency: frequency || 'One-Time Purchase',
            quantity: 1
        });
    }

    saveCart(cart);
    if (redirect !== false) {
        window.location.href = 'cart.html';
    }
}

// Add a product to cart using its unique ID from product.js / Equipment.js
function addToCartById(productId, redirect) {
    const coffeeList = typeof products !== 'undefined' ? products : [];
    const equipmentList = typeof equipments !== 'undefined' ? equipments : [];

    let product = coffeeList.find(p => p.id === productId);
    let isEquipment = false;

    if (!product) {
        product = equipmentList.find(p => p.id === productId);
        isEquipment = !!product;
    }

    if (!product) {
        console.error('Product with ID ' + productId + ' not found');
        return;
    }

    const image = (product.imagesSrc && product.imagesSrc[0]) || product.image || 'images/logo.jpg';

    addToCart(
        product.name,
        product.price,
        image,
        isEquipment ? '—' : '250g',
        isEquipment ? '—' : 'Whole Bean',
        'One-Time Purchase',
        redirect
    );
}

// Event delegation for "add to cart" buttons (no inline onclick needed)
document.addEventListener('click', function (e) {
    const btn = e.target.closest('.shop-btn[data-add-id]');
    if (btn) {
        addToCartById(parseInt(btn.getAttribute('data-add-id'), 10));
    }
});

// ===== Cart page rendering =====

function updateQuantity(index, change) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

function removeItem(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

function clearCart() {
    saveCart([]);
    renderCart();
}

function renderCart() {
    const tableBody = document.getElementById('cartTableBody');
    const grandTotalEl = document.getElementById('cartGrandTotal');
    const shippingDiffEl = document.getElementById('shippingDiff');
    const progressBar = document.querySelector('.progress-bar-fill');

    if (!tableBody) return; // Only runs on cart.html

    const cart = getCart();

    if (cart.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="3" style="text-align:center; padding:40px; color:#8C7188;">
                    Your cart is currently empty.<br><br>
                    <a href="coffee.html" style="color:#00F5D4; font-weight:700;">Explore Our Coffee Beans ☕</a>
                </td>
            </tr>`;
        if (grandTotalEl) grandTotalEl.textContent = '$0.00';
        if (shippingDiffEl) shippingDiffEl.textContent = '$50.00';
        if (progressBar) progressBar.style.width = '0%';
        return;
    }

    tableBody.innerHTML = '';
    let grandTotal = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        grandTotal += itemTotal;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="product-info-cell">
                <div class="cart-product-card">
                    <img src="${item.image || 'images/logo.jpg'}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h3 class="item-name">${item.name}</h3>
                        <span class="item-price">$${item.price.toFixed(2)}</span>
                        <ul class="item-specs">
                            <li><span>Size:</span> ${item.size || '—'}</li>
                            <li><span>Grind:</span> ${item.grind || '—'}</li>
                            <li><span>Frequency:</span> ${item.frequency || 'One-Time Purchase'}</li>
                        </ul>
                    </div>
                </div>
            </td>
            <td class="quantity-cell">
                <div class="qty-control">
                    <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                    <input type="number" class="qty-input" value="${item.quantity}" readonly>
                    <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                </div>
                <button class="remove-item-btn" onclick="removeItem(${index})">Remove</button>
            </td>
            <td class="total-cell">$${itemTotal.toFixed(2)}</td>
        `;
        tableBody.appendChild(row);
    });

    if (grandTotalEl) grandTotalEl.textContent = `$${grandTotal.toFixed(2)}`;

    const freeShippingThreshold = 50.00;
    if (shippingDiffEl && progressBar) {
        if (grandTotal >= freeShippingThreshold) {
            shippingDiffEl.parentNode.innerHTML = `<strong style="color:#00F5D4;">You qualify for FREE SHIPPING! 🎉</strong>`;
            progressBar.style.width = '100%';
        } else {
            const diff = freeShippingThreshold - grandTotal;
            shippingDiffEl.textContent = `$${diff.toFixed(2)}`;
            progressBar.style.width = `${(grandTotal / freeShippingThreshold) * 100}%`;
        }
    }
}

// Automatically load cart items when DOM is ready
document.addEventListener('DOMContentLoaded', renderCart);
