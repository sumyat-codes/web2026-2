// --- Auto-sliding News Updates (5-Second Interval) ---
let currentUpdateSlide = 0;
const updateSlides = document.querySelectorAll('.update-slide');
const updateDots = document.querySelectorAll('.update-dot');
const totalUpdateSlides = updateSlides.length;

function showUpdateSlide(index) {
    if (!totalUpdateSlides) return;

    updateSlides.forEach((slide, i) => {
        slide.classList.remove('active-slide');
        if (updateDots[i]) updateDots[i].classList.remove('active-update-dot');
    });

    updateSlides[index].classList.add('active-slide');
    if (updateDots[index]) updateDots[index].classList.add('active-update-dot');
    currentUpdateSlide = index;
}

function nextUpdateSlide() {
    if (!totalUpdateSlides) return;
    let nextIndex = (currentUpdateSlide + 1) % totalUpdateSlides;
    showUpdateSlide(nextIndex);
}

function prevUpdateSlide() {
    if (!totalUpdateSlides) return;
    let prevIndex = (currentUpdateSlide - 1 + totalUpdateSlides) % totalUpdateSlides;
    showUpdateSlide(prevIndex);
}

function setUpdateSlide(index) {
    showUpdateSlide(index);
}

// Arrow Button Listeners
const updateNextBtn = document.getElementById('updateNextBtn');
const updatePrevBtn = document.getElementById('updatePrevBtn');
if (updateNextBtn) updateNextBtn.addEventListener('click', nextUpdateSlide);
if (updatePrevBtn) updatePrevBtn.addEventListener('click', prevUpdateSlide);

// Automatic Timer (5000ms = 5 seconds)
if (totalUpdateSlides) setInterval(nextUpdateSlide, 5000);
