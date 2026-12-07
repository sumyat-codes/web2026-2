// Workshops & Events Reservation Form & Success Modal Handler
document.addEventListener('DOMContentLoaded', () => {
    const reservationForm = document.querySelector('.event-form');
    const confirmBtn = document.querySelector('button:has(span), .reservation-btn, button[type="submit"]') || document.querySelector('.reserve-submit-btn');
    const successModal = document.getElementById('reservationSuccessModal');
    const closeModalBtn = document.getElementById('closeReservationModalBtn');

    const handleReservation = (e) => {
        e.preventDefault();

        // Find form inputs
        const nameInput = reservationForm.querySelector('#fullname');
        const emailInput = reservationForm.querySelector('#email');
        const sessionSelect = reservationForm.querySelector('#event-select');
        const dateInput = reservationForm.querySelector('#date');

        // Validation check
        if (!nameInput.value.trim() || !emailInput.value.trim() || !sessionSelect.value || !dateInput.value) {
            alert('Please complete the required fields to reserve a seat.');
            return;
        }

        reservationForm.reset();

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
