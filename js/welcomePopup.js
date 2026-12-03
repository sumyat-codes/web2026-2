// First-Time Visitor Welcome Popup Logic
document.addEventListener('DOMContentLoaded', () => {
    const welcomeModal = document.getElementById('welcomeModalOverlay');
    const closeBtn = document.getElementById('closeWelcomeModalBtn');
    const dismissBtn = document.getElementById('dismissWelcomeModalBtn');

    // Check if user has already seen or dismissed the modal
    const hasSeenWelcomeModal = localStorage.getItem('beanBoutiqueWelcomeSeen');

    if (!hasSeenWelcomeModal && welcomeModal) {
        // Delay popup by 1 second for a smooth experience
        setTimeout(() => {
            welcomeModal.classList.add('open');
        }, 1000);
    }

    // Function to close and save state in localStorage
    function closeAndSaveWelcomeModal() {
        if (welcomeModal) {
            welcomeModal.classList.remove('open');
            localStorage.setItem('beanBoutiqueWelcomeSeen', 'true');
        }
    }

    if (closeBtn) closeBtn.addEventListener('click', closeAndSaveWelcomeModal);
    if (dismissBtn) dismissBtn.addEventListener('click', closeAndSaveWelcomeModal);

    // Global helper when user submits email
    window.handleWelcomeSubscribe = function() {
        const emailInput = document.getElementById('welcomeEmailInput');
        if (emailInput && emailInput.value) {
            alert(`Thank you! Your 10% promo code (LOFI10) has been sent to ${emailInput.value}`);
            closeAndSaveWelcomeModal();
        }
    };

    // Helper function to reset welcome modal state from console anytime:
    window.resetWelcomeModal = function() {
        localStorage.removeItem('beanBoutiqueWelcomeSeen');
        location.reload();
    };
});