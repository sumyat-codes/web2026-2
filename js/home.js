// ===============================
// NAVIGATION
// ===============================

const toggler = document.querySelector('.toggler');
const navLinks = document.querySelector('.nav-links');

if (toggler && navLinks) {
    toggler.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('is-open');
        toggler.setAttribute('aria-expanded', String(isOpen));
    });
}


// ===============================
// CAROUSELS
// ===============================

function setupCarousel(wrapper) {

    const track = wrapper.querySelector('.carousel-track');
    const prevBtn = wrapper.querySelector('.prev-btn');
    const nextBtn = wrapper.querySelector('.next-btn');

    // This page/section doesn't contain a carousel
    if (!track || !prevBtn || !nextBtn) {
        return;
    }

    let currentIndex = 0;

    function updateCarousel() {

        const cards = track.querySelectorAll('.bestseller-card');

        if (!cards.length) {
            return;
        }

        const gap =
            parseFloat(getComputedStyle(track).columnGap) || 0;

        const cardWidth =
            cards[0].getBoundingClientRect().width;

        const step = cardWidth + gap;

        const viewportWidth =
            track.parentElement.clientWidth;

        const maxOffset =
            Math.max(0, track.scrollWidth - viewportWidth);

        const maxIndex =
            Math.ceil(Math.max(0, maxOffset - 1) / step);

        currentIndex =
            Math.min(currentIndex, maxIndex);

        const offset =
            Math.min(currentIndex * step, maxOffset);

        track.style.transform =
            `translateX(-${offset}px)`;

        prevBtn.disabled =
            currentIndex === 0;

        nextBtn.disabled =
            currentIndex >= maxIndex;
    }


    // Previous
    prevBtn.addEventListener('click', () => {

        currentIndex =
            Math.max(0, currentIndex - 1);

        updateCarousel();
    });


    // Next
    nextBtn.addEventListener('click', () => {

        currentIndex++;

        updateCarousel();
    });


    // Update when window changes size
    window.addEventListener('resize', updateCarousel);


    // Initial position
    updateCarousel();
}


// ===============================
// INITIALIZE ALL CAROUSELS
// ===============================

document.querySelectorAll('.carousel-wrapper').forEach(wrapper => {
    setupCarousel(wrapper);
});