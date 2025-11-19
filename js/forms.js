// File: js/forms.js
// File: js/form.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Identify the form by its new ID
    const bookingForm = document.getElementById('booking-form');

    if (bookingForm) {
        bookingForm.addEventListener('submit', function(event) {
            // Prevent the default form submission (stops the browser from simply redirecting)
            event.preventDefault();

            // Client-side validation check
            if (this.checkValidity()) {
                
                // Interactive Media: Simple alert to confirm submission
                alert("Success! Your booking request has been submitted. We will contact you shortly to confirm.");

                // Redirect to the thank you page as required
                const targetUrl = 'thankyou.html'; 
                
                // Add a small delay for a better user experience after the alert
                setTimeout(() => {
                    // Start the rotate-out transition manually for the form submission
                    const contentContainer = document.getElementById('content-container');
                    if (contentContainer) {
                        contentContainer.classList.remove('rotate-in');
                        contentContainer.classList.add('rotate-out');
                    }
                    
                    // Wait for the animation (0.5s) before navigating
                    setTimeout(() => {
                        window.location.href = targetUrl;
                    }, 500);

                }, 100);

            } else {
                // If validation fails (e.g., required fields missing)
                alert("Please ensure all required fields are filled out correctly before submitting.");
            }
        });
    }
});