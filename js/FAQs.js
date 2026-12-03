function toggleFaq(buttonElement) {
    const faqItem = buttonElement.parentElement;
    const faqContent = faqItem.querySelector('.faq-content');

    // Close other open FAQ items for clean accordion effect (optional)
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
            item.querySelector('.faq-content').style.maxHeight = null;
        }
    });

    // Toggle current FAQ item
    faqItem.classList.toggle('active');

    if (faqItem.classList.contains('active')) {
        faqContent.style.maxHeight = faqContent.scrollHeight + "px";
    } else {
        faqContent.style.maxHeight = null;
    }
}