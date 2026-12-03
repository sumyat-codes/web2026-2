// Contact Page Form Submission & Success Modal Handler
document.addEventListener('DOMContentLoaded', () => {
    // Select contact form and elements
    const contactForm = document.querySelector('.contact-form') || document.querySelector('form') || document.querySelector('.send-message-box');
    const submitBtn = document.querySelector('button[type="submit"]') || document.querySelector('.contact-submit-btn') || document.querySelector('button:has(span), .contact-form-btn');
    const successModal = document.getElementById('contactSuccessModal');
    const closeModalBtn = document.getElementById('closeContactModalBtn');

    // Attach click/submit handler
    const handleSubmit = (e) => {
        e.preventDefault();

        // Find input fields
        const nameInput = document.querySelector('input[placeholder*="name"]') || document.querySelector('#name');
        const emailInput = document.querySelector('input[placeholder*="email"]') || document.querySelector('#email');
        const messageInput = document.querySelector('textarea');

        // Simple validation check
        if ((nameInput && !nameInput.value.trim()) || (emailInput && !emailInput.value.trim())) {
            alert('Please fill out all required fields before submitting.');
            return;
        }

        // Reset form input values
        if (nameInput) nameInput.value = '';
        if (emailInput) emailInput.value = '';
        if (messageInput) messageInput.value = '';

        // Open Success Modal
        if (successModal) {
            successModal.classList.add('open');
        }
    };

    // Listen to form submit or button click
    if (contactForm) {
        contactForm.addEventListener('submit', handleSubmit);
    } else if (submitBtn) {
        submitBtn.addEventListener('click', handleSubmit);
    }

    // Close Modal Event Listener
    if (closeModalBtn && successModal) {
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('open');
        });
    }

    // Close when clicking outside modal card
    if (successModal) {
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('open');
            }
        });
    }
});