// Equipment catalog: render category sections (grouped by the `category` field), each a Swiper
(function () {
    if (typeof equipments === 'undefined') return;

    const catalogRoot = document.getElementById('equipmentCatalog');
    if (!catalogRoot) return;

    const groups = [
       { id: 'all-items', label: 'All Items', match: function () { return true; } },
        { id: 'feeding-bowls', label: 'Feeding Bowls', match: function (p) { return p.category === 'feeding-bowls'; } },
        { id: 'automatic-feeders', label: 'Automatic Feeders', match: function (p) { return p.category === 'automatic-feeders'; } },
        { id: 'water', label: 'Water', match: function (p) { return p.category === 'water'; } },
        { id: 'travel-accessories', label: 'Travel Accessories', match: function (p) { return p.category === 'travel-accessories'; } },
        { id: 'other-accessories', label: 'Other Accessories', match: function (p) { return p.category === 'other-accessories'; } },
        { id: 'feeding-mats', label: 'Feeding Mats', match: function (p) { return p.category === 'feeding-mats'; } }
    ];

    const swiperInstances = [];

    function sectionHTML(group) {
        const items = equipments.filter(group.match);
        const slides = items.length
            ? items.map(item => buildSlideHTML(item, { btnLabel: 'ADD TO CART' })).join('')
            : '<div class="swiper-slide"><p class="empty-msg" style="color:#8C7188; padding:24px;">No products in this category yet.</p></div>';
        return `<section class="bestsellers-section" id="${group.id}">
            <h2>${group.label}</h2>
            <div class="swiper">
                <div class="swiper-wrapper">${slides}</div>
                <div class="swiper-button-next"></div>
                <div class="swiper-button-prev"></div>
                <div class="swiper-pagination"></div>
            </div>
        </section>`;
    }

    catalogRoot.innerHTML = groups.map(sectionHTML).join('');

    // Initialize Swiper for each section
    catalogRoot.querySelectorAll('.swiper').forEach(function (el) {
        const swiper = initSwiper(el);
        if (swiper) swiperInstances.push(swiper);
    });

    // Category menu: populate + smooth scroll
    const categoryList = document.getElementById('categoryList');
    const categoryPanel = document.getElementById('categoryPanel');
    const categoryTagBtn = document.getElementById('categoryTagBtn');

    if (categoryList) {
        categoryList.innerHTML = groups.map(function (g) {
            return '<li><a href="#' + g.id + '" data-target="' + g.id + '">' + g.label + '</a></li>';
        }).join('');

        categoryList.addEventListener('click', function (e) {
            const link = e.target.closest('a');
            if (!link) return;
            e.preventDefault();
            const target = document.getElementById(link.getAttribute('data-target'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
            if (categoryPanel) categoryPanel.classList.remove('open');
        });
    }

    if (categoryTagBtn && categoryPanel) {
        categoryTagBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            categoryPanel.classList.toggle('open');
        });
        document.addEventListener('click', function (e) {
            if (!categoryPanel.contains(e.target) && !categoryTagBtn.contains(e.target)) {
                categoryPanel.classList.remove('open');
            }
        });
    }

    // Search: filter slides by name across all swipers
    const searchInput = document.getElementById('search');
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            const q = searchInput.value.toLowerCase();
            document.querySelectorAll('#equipmentCatalog .swiper-slide').forEach(function (slide) {
                const card = slide.querySelector('.bestseller-card');
                const name = card ? (card.getAttribute('data-name') || '') : '';
                slide.style.display = (!q || name.indexOf(q) !== -1) ? '' : 'none';
            });
            swiperInstances.forEach(function (sw) { sw.update(); });
        });
    }
})();
