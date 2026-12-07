let currentPlan = {};

// Function called when user clicks "SUBSCRIBE NOW" on a plan card
function openSubModal(planName, planPrice) {
    currentPlan = { name: planName, price: planPrice };
    
    document.getElementById('selectedPlanTitle').textContent = `Customize: ${planName}`;
    document.getElementById('selectedPlanPrice').textContent = `$${planPrice.toFixed(2)}`;
    document.getElementById('subModalOverlay').classList.add('open');
}

// Close Modal Logic
document.getElementById('closeSubModal')?.addEventListener('click', () => {
    document.getElementById('subModalOverlay').classList.remove('open');
});

// Handle Form Submission
document.getElementById('subPreferencesForm')?.addEventListener('submit', (e) => {
    e.preventDefault();

    const petType = document.getElementById('subPetType').value;
    const productPreference = document.getElementById('subProductPreference').value;

    const subscriptionItem = {
        id: 'SUB-' + Date.now(),
        name: `${currentPlan.name} (${petType})`,
        price: currentPlan.price,
        detail: productPreference,
        frequency: 'Bi-Weekly Subscription',
        type: 'Subscription',
        quantity: 1
    };

    // Save item into cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(subscriptionItem);
    localStorage.setItem('cart', JSON.stringify(cart));

    // Redirect user to Cart page
    window.location.href = 'cart.html';
});

// Toggle display of recipient gift fields
function toggleGiftFields() {
    const isGift = document.getElementById('isGiftCheck').checked;
    const giftFields = document.getElementById('giftFields');
    
    if (isGift) {
        giftFields.style.display = 'block';
    } else {
        giftFields.style.display = 'none';
    }
}
