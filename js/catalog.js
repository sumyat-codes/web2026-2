// ===== Shared catalog helpers (badges, card/slide HTML, Swiper init) =====

function badgeHTML(status) {
    if (status === 'hot') return '<span class="hot-badge">🔥 HOT</span>';
    if (status === 'new') return '<span class="new-badge">✨ NEW</span>';
    return '';
}

function buildCardHTML(item, options) {
    options = options || {};
    const btnLabel = options.btnLabel || 'SHOP NOW';
    return `<div class="bestseller-card" data-id="${item.id}" data-name="${item.name.toLowerCase()}">
        ${badgeHTML(item.status)}
        <div class="card-img-wrapper">
            <img src="${item.imagesSrc[0]}" alt="${item.name}">
        </div>
        <h3>${item.name}</h3>
        <div class="rating-stars">★★★★★</div>
        <div class="card-price-row">
            <p class="price">$${item.price.toFixed(2)}</p>
            <div class="card-actions">
                <button class="quick-view-btn" aria-label="Quick View Product">👁</button>
                <button class="fav-btn" aria-label="Add to favorites">♥</button>
            </div>
        </div>
        <button class="shop-btn" data-add-id="${item.id}">${btnLabel}</button>
    </div>`;
}

function buildSlideHTML(item, options) {
    return '<div class="swiper-slide">' + buildCardHTML(item, options) + '</div>';
}

function initSwiper(el) {
    if (!el || typeof Swiper === 'undefined') return null;
    return new Swiper(el, {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: false,
        navigation: {
            nextEl: el.querySelector('.swiper-button-next'),
            prevEl: el.querySelector('.swiper-button-prev')
        },
        pagination: {
            el: el.querySelector('.swiper-pagination'),
            clickable: true
        },
        breakpoints: {
            480: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 }
        }
    });
}
