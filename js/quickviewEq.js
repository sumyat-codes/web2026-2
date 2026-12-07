// Equipment Quick View: populate modal (with 3 thumbnails) + BUY NOW
const qvModalOverlay = document.getElementById('qvModalOverlay');
const qvCloseBtn = document.getElementById('qvCloseBtn');


const qvImg = document.getElementById('qvImg');

const qvTitle = document.getElementById('qvTitle');

const qvPrice = document.getElementById('qvPrice');

const qvDesc = document.getElementById('qvDesc');

const qvRating = document.getElementById('qvRating');

const qvCategory = document.getElementById('qvCategory');

const qvBrand = document.getElementById('qvBrand');

const qvCompatibility = document.getElementById('qvCompatibility');

const qvFeatures = document.getElementById('qvFeatures');

const qvBenefits = document.getElementById('qvBenefits');

const qvAvailability = document.getElementById('qvAvailability');

let currentQuickViewItem = null;

// Event delegation for the eye (quick view) button
document.addEventListener('click', function (e) {
    const btn = e.target.closest('.quick-view-btn');
    if (!btn) return;
    e.preventDefault();

    const card = btn.closest('.bestseller-card');
    if (!card) return;

    const productId = parseInt(card.dataset.id);
    const equipmentList = typeof equipments !== 'undefined' ? equipments : [];
    const item = equipmentList.find(function (p) { return p.id === productId; });

    if (!item) return;

    currentQuickViewItem = item;

    if (qvTitle) qvTitle.textContent = item.name;
    if (qvPrice) qvPrice.textContent = '$' + item.price.toFixed(2);
    if (qvDesc) qvDesc.textContent = item.description;
    if (qvRating) qvRating.textContent = '(' + item.rating + ' / 5.0)';
    if (qvCategory) qvCategory.textContent = item.category;
    if (qvBrand) qvBrand.textContent = item.brand || 'N/A';
    if (qvCompatibility) qvCompatibility.textContent = item.compatibility || 'Universal';
    if (qvBenefits) qvBenefits.textContent = item.benefits || 'High durability and performance.';
    if (qvFeatures) qvFeatures.textContent = Array.isArray(item.features) ? item.features.join(', ') : (item.features || 'N/A');

    const images = item.imagesSrc || [];
    const mainImg = images[0] || '';

    if (qvImg) qvImg.src = mainImg;

    // Populate the three thumbnails (main / side / back)
    const thumb1 = document.getElementById('qvThumb1');
    const thumb2 = document.getElementById('qvThumb2');
    const thumb3 = document.getElementById('qvThumb3');
    if (thumb1) thumb1.src = images[0] || mainImg;
    if (thumb2) thumb2.src = images[1] || mainImg;
    if (thumb3) thumb3.src = images[2] || mainImg;

    const thumbs = document.querySelectorAll('.qv-thumb');
    thumbs.forEach(function (t, i) { t.classList.toggle('active', i === 0); });

    if (qvModalOverlay) qvModalOverlay.classList.add('open');
});

// Close modal
if (qvCloseBtn) {
    qvCloseBtn.addEventListener('click', function () { qvModalOverlay.classList.remove('open'); });
}
if (qvModalOverlay) {
    qvModalOverlay.addEventListener('click', function (e) {
        if (e.target === qvModalOverlay) qvModalOverlay.classList.remove('open');
    });
}

// BUY NOW -> actually add the item to the cart
const buyNowBtn = document.getElementById('qvBuyNowBtn');
if (buyNowBtn) {
    buyNowBtn.addEventListener('click', function () {
        if (!currentQuickViewItem) return;
        const images = currentQuickViewItem.imagesSrc || [];
        const img = qvImg ? qvImg.src : (images[0] || '');
        addToCart(currentQuickViewItem.name, currentQuickViewItem.price, img, '—', currentQuickViewItem.category || '—', 'One-Time Purchase');
    });
}

// Switch main image when clicking a thumbnail
function switchQvImage(thumbElement, viewType) {
    const img = thumbElement.querySelector('img');
    if (qvImg && img && img.src) qvImg.src = img.src;
    const thumbs = document.querySelectorAll('.qv-thumb');
    thumbs.forEach(function (t) { t.classList.remove('active'); });
    thumbElement.classList.add('active');
}
