// File: js/services.js
document.addEventListener('DOMContentLoaded', () => {
    const serviceItems = document.querySelectorAll('.service');

    serviceItems.forEach(service => {
        const description = service.querySelector('p');
        const fullText = description.textContent;
        // Truncate text for initial view (e.g., first 50 characters)
        const shortText = fullText.substring(0, 50).trim() + (fullText.length > 50 ? '...' : ''); 
        
        description.setAttribute('data-full-text', fullText);
        description.textContent = shortText;

        // Interactive Media: Mouse hover to reveal full text and scale the card
        service.addEventListener('mouseenter', () => {
            // Reveal full text
            description.textContent = description.getAttribute('data-full-text');
            // Visual feedback (scale)
            service.style.transform = 'scale(1.05)';
        });

        service.addEventListener('mouseleave', () => {
            // Revert to short text
            description.textContent = shortText;
            // Revert scale
            service.style.transform = 'scale(1.0)';
        });

        service.style.cursor = 'pointer';
    });
});