// --- 3D Transition Logic ---

const links = document.querySelectorAll('a');
const contentContainer = document.getElementById('content-container');
const pageOrder = ['home.html', 'services.html', 'contact.html', 'booking.html', 'vr.html', 'thankyou.html'];

links.forEach(link => {
    // Only apply the transition to internal links
    if (link.getAttribute('href') && !link.href.includes('wa.me')) {
        link.addEventListener('click', function(e) {
            // Prevent default navigation
            e.preventDefault(); 
            const targetUrl = this.getAttribute('href');
            
            // Determine direction based on index in pageOrder array
            const currentPage = window.location.pathname.split('/').pop();
            const currentPageIndex = pageOrder.indexOf(currentPage);
            const targetPageIndex = pageOrder.indexOf(targetUrl);

            let rotationClass = '';

            if (targetPageIndex > currentPageIndex) {
                // Moving forward in the sequence (e.g., Home -> Services)
                rotationClass = 'rotate-left-out';
            } else if (targetPageIndex < currentPageIndex) {
                // Moving backward in the sequence (e.g., Contact -> Services)
                rotationClass = 'rotate-right-out';
            } else {
                // Same page, don't transition, just navigate
                window.location.href = targetUrl;
                return;
            }

            // Apply the rotation class
            contentContainer.classList.add(rotationClass);

            // Wait for the transition to complete before navigating
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 800); // Must match the CSS transition duration (0.8s)
        });
    }
});


// --- Custom Message Box Logic ---

const messageWrapper = document.getElementById('message-wrapper');
const messageBox = document.getElementById('message-box');

/**
 * Displays a custom, non-blocking message box to the user.
 * @param {string} message - The text content of the message.
 * @param {boolean} isError - True for error message (red/fail), false for success (green/ok).
 * @param {function} [onCloseCallback] - Function to run when the message box is closed.
 */
function showMessage(message, isError, onCloseCallback) {
    messageBox.className = 'message-box'; // Reset classes
    messageBox.classList.add(isError ? 'error' : 'success');
    
    messageBox.innerHTML = `
        <p>${message}</p>
        <button id="close-message-btn">Close</button>
    `;

    messageWrapper.classList.add('visible');
    messageWrapper.style.display = 'flex';

    // Add close listener
    document.getElementById('close-message-btn').onclick = () => {
        closeMessage(onCloseCallback);
    };
}

/**
 * Hides the message box.
 * @param {function} [onCloseCallback] - Function to run after closing animation.
 */
function closeMessage(onCloseCallback) {
    messageWrapper.classList.remove('visible');
    
    setTimeout(() => {
        messageWrapper.style.display = 'none';
        if (onCloseCallback) {
            onCloseCallback();
        }
    }, 300); // Wait for CSS transition fade out
}


// --- Booking Form Handler (Specific to booking.html) ---

/**
 * Handles the booking form submission, performing validation and showing the custom message.
 * @param {Event} event - The form submission event.
 */
function handleBookingSubmit(event) {
    // Prevent the default form submission (stops it from immediately navigating)
    event.preventDefault(); 
    
    const form = document.getElementById('booking-form');
    
    // Check form validity using the built-in HTML5 validation
    if (!form.checkValidity()) {
        // Form is invalid (e.g., required fields are missing)
        showMessage(
            "Please fill in all the required fields before submitting your appointment request.", 
            true // isError: true
        );
        // This causes the browser to show its default validation errors
        form.reportValidity(); 
        return;
    }

    // --- SUCCESS PATH ---
    
    // 1. Show Success Message
    showMessage(
        "Thank you! Your appointment request has been submitted. We will contact you shortly to confirm.", 
        false, // isError: false
        () => {
            // 2. This callback runs when the user clicks 'Close' on the success message.
            // Start the 3D transition to the 'thankyou.html' page.
            
            // Simulating a forward navigation to trigger the 3D transition
            contentContainer.classList.add('rotate-left-out'); 
            
            // Wait for the transition to complete before navigating
            setTimeout(() => {
                // The actual navigation
                window.location.href = "thankyou.html";
            }, 800); // Match CSS transition duration
        }
    );
}

// Attach event listener only if the form exists (i.e., we are on booking.html)
if (document.getElementById('booking-form')) {
    // The event listener is already attached via the 'onsubmit' in the HTML, 
    // so no need to add another one here, but we keep the function defined.
}