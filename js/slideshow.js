let slideIndex = 1;
showSlide(slideIndex);

// Next/prev controls
function changeSlide(n) {
    showSlide(slideIndex += n);
}

// Dot controls
function goToSlide(n) {
    showSlide(slideIndex = n);
}

function showSlide(n) {
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");

    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active");
    }

    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].classList.add("active");
}

// Auto slide every 3 seconds
setInterval(() => {
    changeSlide(1);
}, 3000);