// Workshops & Events Reservation Form & Success Modal Handler
document.addEventListener('DOMContentLoaded', () => {
    const reservationForm = document.querySelector('.reservation-form') || document.querySelector('form');
    const confirmBtn = document.querySelector('button:has(span), .reservation-btn, button[type="submit"]') || document.querySelector('.reserve-submit-btn');
    const successModal = document.getElementById('reservationSuccessModal');
    const closeModalBtn = document.getElementById('closeReservationModalBtn');

    const handleReservation = (e) => {
        e.preventDefault();

        // Find form inputs
        const nameInput = document.querySelector('input[placeholder*="Min Thant"]') || document.querySelector('#fullName');
        const emailInput = document.querySelector('input[placeholder*="minthant"]') || document.querySelector('#email');
        const sessionSelect = document.querySelector('select');
        const dateInput = document.querySelector('input[placeholder*="mm/dd/yyyy"]') || document.querySelector('#date');

        // Validation check
        if ((nameInput && !nameInput.value.trim()) || (emailInput && !emailInput.value.trim())) {
            alert('Please fill out your name and email address to reserve a seat.');
            return;
        }

        // Reset form inputs
        if (nameInput) nameInput.value = '';
        if (emailInput) emailInput.value = '';
        if (sessionSelect) sessionSelect.selectedIndex = 0;
        if (dateInput) dateInput.value = '';

        // Open Success Modal
        if (successModal) {
            successModal.classList.add('open');
        }
    };

    if (reservationForm) {
        reservationForm.addEventListener('submit', handleReservation);
    } else if (confirmBtn) {
        // Fallback if button isn't enclosed within a standard <form> tag
        confirmBtn.addEventListener('click', handleReservation);
    }

    // Close Modal Button Action
    if (closeModalBtn && successModal) {
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('open');
        });
    }

    // Close when clicking outside the card
    if (successModal) {
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('open');
            }
        });
    }
});