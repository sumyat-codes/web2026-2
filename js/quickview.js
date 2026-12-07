// Select Modal Elements (null-safe across pages)
const qvModalOverlay = document.getElementById('qvModalOverlay');
const qvCloseBtn = document.getElementById('qvCloseBtn');

const qvImg = document.getElementById('qvImg');
const qvTitle = document.getElementById('qvTitle');
const qvPrice = document.getElementById('qvPrice');
const qvDesc = document.getElementById('qvDesc');
const qvRating = document.getElementById('qvRating');
const qvCategory = document.getElementById('qvCategory');
const qvOrigin = document.getElementById('qvOrigin');
const qvRoast = document.getElementById('qvRoast');
const qvNotes = document.getElementById('qvNotes');
const qvBrew = document.getElementById('qvBrew');
const qvBenefits = document.getElementById('qvBenefits');
const qvAvailability = document.getElementById('qvAvailability');

let currentQuickViewProduct = null;

// Event Delegation for View Detail / Quick View buttons
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.quick-view-btn');
  if (!btn) return;

  e.preventDefault();

  // Find closest product card and get its ID
  const card = btn.closest('.bestseller-card');
  if (!card) return;

    const productId = parseInt(card.dataset.id);

    // Find the product in products.js array (and equipments fallback)
    const product = (typeof products !== 'undefined' ? products : [])
        .find(p => p.id === productId)
        || (typeof equipments !== 'undefined' ? equipments : [])
        .find(p => p.id === productId);

    if (product) {
        // SAVE CURRENT PRODUCT TO VARIABLE
        currentQuickViewProduct = product;

        if (qvTitle) qvTitle.textContent = product.name;
        if (qvPrice) qvPrice.textContent = `$${product.price.toFixed(2)}`;
        if (qvDesc) qvDesc.textContent = product.description;
        if (qvRating) qvRating.textContent = `(${product.rating} / 5.0)`;
        if (qvCategory) qvCategory.textContent = product.category;
        if (qvOrigin) qvOrigin.textContent = product.origin || '—';
        if (qvRoast) qvRoast.textContent = product.proteinSource || '—';
        if (qvNotes) qvNotes.textContent = Array.isArray(product.keyIngredients) ? product.keyIngredients.join(', ') : '—';
        if (qvBrew) qvBrew.textContent = product.feedingGuide || '—';
        if (qvBenefits) qvBenefits.textContent = product.benefits || '—';
        if (qvAvailability) qvAvailability.textContent = product.availability || 'In Stock';

        const mainImgSrc = card.querySelector('img')?.src || (product.imagesSrc && product.imagesSrc[0]) || `images/product-${product.id}.jpg`;
        if (qvImg) qvImg.src = mainImgSrc;

        // Populate thumbnail extra images dynamically based on product ID
        const thumb1 = document.getElementById('qvThumb1');
        const thumb2 = document.getElementById('qvThumb2');
        const thumb3 = document.getElementById('qvThumb3');

        if (thumb1) thumb1.src = mainImgSrc;
        if (thumb2) thumb2.src = (product.imagesSrc && product.imagesSrc[1]) || mainImgSrc;
        if (thumb3) thumb3.src = (product.imagesSrc && product.imagesSrc[2]) || mainImgSrc;

        // Reset active state to first thumbnail
        const thumbs = document.querySelectorAll('.qv-thumb');
        thumbs.forEach((t, index) => {
            t.classList.toggle('active', index === 0);
        });

        // UPDATE ONE-TIME VS SUBSCRIBE PRICES
        const subPrice = product.price * 0.90;
        const qvOneTime = document.getElementById('qvOneTimePrice');
        const qvSub = document.getElementById('qvSubPrice');
        if (qvOneTime) qvOneTime.textContent = `$${product.price.toFixed(2)}`;
        if (qvSub) qvSub.innerHTML = `$${subPrice.toFixed(2)} <small>/ every 2 weeks</small>`;

        // RESET RADIO SELECTOR TO ONE-TIME BY DEFAULT
        const radioOnetime = document.querySelector('input[name="purchaseType"][value="onetime"]');
        if (radioOnetime) {
            radioOnetime.checked = true;
            togglePurchaseType('onetime');
        }

        if (qvModalOverlay) qvModalOverlay.classList.add('open');
    }
  });

// Close Modal Logic
if (qvCloseBtn) {
    qvCloseBtn.addEventListener('click', () => qvModalOverlay.classList.remove('open'));
}
if (qvModalOverlay) {
    qvModalOverlay.addEventListener('click', (e) => {
        if (e.target === qvModalOverlay) qvModalOverlay.classList.remove('open');
    });
}

// Function to update visual state when user toggles One-Time vs Subscribe
function togglePurchaseType(type) {
    const options = document.querySelectorAll('.purchase-option');
    options.forEach(opt => opt.classList.remove('active'));

    if (type === 'subscribe') {
        if (options[1]) options[1].classList.add('active');
    } else {
        if (options[0]) options[0].classList.add('active');
    }
}

// BUY NOW handler
const buyNowBtn = document.getElementById('qvBuyNowBtn');

if (buyNowBtn) {
    buyNowBtn.addEventListener('click', () => {
        if (!currentQuickViewProduct) return;

        // Check if user selected "onetime" or "subscribe"
        const selectedOption = document.querySelector('input[name="purchaseType"]:checked')?.value;

        let finalPrice = currentQuickViewProduct.price;
        let frequencyType = 'One-Time Purchase';

        if (selectedOption === 'subscribe') {
            finalPrice = currentQuickViewProduct.price * 0.90; // 10% discount
            frequencyType = 'Bi-Weekly Subscription';
        }

        const img = qvImg ? qvImg.src : (currentQuickViewProduct.imagesSrc && currentQuickViewProduct.imagesSrc[0]);

        // Call main addToCart function from js/cart.js
        addToCart(
            currentQuickViewProduct.name,
            finalPrice,
            img,
            currentQuickViewProduct.size || '—',
            currentQuickViewProduct.proteinSource || currentQuickViewProduct.category || '—',
            frequencyType
        );
    });
}

// Function to switch main image when clicking extra view thumbnails
function switchQvImage(thumbElement, viewType) {
    const selectedImgSrc = thumbElement.querySelector('img')?.src;
    if (qvImg && selectedImgSrc) {
        qvImg.src = selectedImgSrc;
    }

    // Toggle active border ring on selected thumbnail
    const thumbnails = document.querySelectorAll('.qv-thumb');
    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    thumbElement.classList.add('active');
}
