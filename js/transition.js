// File: js/transitions.js

// Helper function for showing non-blocking message box
function showMessage(message, isError = false) {
    const wrapper = document.getElementById('message-wrapper');
    if (!wrapper) return;

    const messageBox = document.getElementById('message-box');
    messageBox.textContent = message;
    
    messageBox.className = 'message-box';
    if (isError) {
        messageBox.classList.add('error');
    } else {
        messageBox.classList.add('success');
    }

    wrapper.style.display = 'flex';
    messageBox.style.opacity = '1';

    // Hide after 3 seconds
    setTimeout(() => {
        messageBox.style.opacity = '0';
        // After transition, set display to none
        setTimeout(() => {
            wrapper.style.display = 'none';
        }, 500); 
    }, 3000);
}


document.addEventListener('DOMContentLoaded', () => {
    const contentContainer = document.getElementById('content-container');
    const sidebarLinks = document.querySelectorAll('.sidebar a');
    const currentPage = window.location.pathname.split('/').pop();
    
    // Define the logical order of pages for directional transitions
    const pageOrder = ['home.html', 'services.html', 'contact.html', 'booking.html', 'thankyou.html'];
    const currentIndex = pageOrder.indexOf(currentPage);
    
    // Duration must match the CSS transition time
    const animationDuration = 600; 

    // 1. Handle Initial Page Load (Cube Entry)
    if (contentContainer) {
        // Read the direction class stored from the previous page's exit
        const entryDirection = sessionStorage.getItem('transitionDirection'); 
        
        if (entryDirection) {
            // 1a. Apply the entry class (e.g., rotate-left-in) while 'rotating' is active (transition: none)
            // This instantly puts the page off-screen without animation.
            contentContainer.classList.add(entryDirection);
            
            // 1b. Force a repaint (flush CSS changes) to apply the initial rotation without animation
            void contentContainer.offsetWidth; 

            // 1c. Remove 'rotating' class to ENABLE the CSS transition
            contentContainer.classList.remove('rotating'); 

            // 1d. Transition from rotated state to center state
            setTimeout(() => {
                contentContainer.classList.remove(entryDirection);
                contentContainer.classList.add('cube-center'); // Final, centered state
                sessionStorage.removeItem('transitionDirection'); // Clean up
            }, 50); // Small delay before transition starts
            
        } else {
            // Default load (first time, direct access) - snap to center
            // Remove 'rotating' so that any future interaction starts with transitions enabled
            contentContainer.classList.remove('rotating'); 
            contentContainer.classList.add('cube-center');
        }
    }

    // Function to handle link clicks and determine direction
    function handleLinkClick(event, targetUrl, isFormSubmission = false) {
        // Find the index of the target page
        const targetIndex = pageOrder.indexOf(targetUrl);
        
        // Determine direction: Next or Previous
        let exitClass = '';
        let entryDirection = '';

        if (targetIndex > currentIndex || isFormSubmission) {
            // Moving forward (Home -> Services, Booking -> Thankyou)
            exitClass = 'rotate-left-out';
            entryDirection = 'rotate-left-in'; // The next page will enter from the left
        } else if (targetIndex < currentIndex) {
            // Moving backward (Services -> Home, Thankyou -> Home)
            exitClass = 'rotate-right-out';
            entryDirection = 'rotate-right-in'; // The next page will enter from the right
        } else {
            // Clicking the current page or non-HTML link
            return; 
        }
        
        event.preventDefault();

        // Store the direction for the next page to read
        sessionStorage.setItem('transitionDirection', entryDirection);

        // Start the exit animation
        if (contentContainer) {
            // Ensure transitions are enabled before starting exit animation
            contentContainer.classList.remove('rotating'); 
            contentContainer.classList.add(exitClass);
        }

        // Wait for the animation before navigating
        setTimeout(() => {
            window.location.href = targetUrl;
        }, animationDuration);
    }


    // 2. Handle Clicks for Page Exit (Sidebar Navigation)
    sidebarLinks.forEach(link => {
        if (link.getAttribute('href') && link.getAttribute('href').endsWith('.html')) {
            link.addEventListener('click', (event) => {
                handleLinkClick(event, link.getAttribute('href'));
            });
        }
    });

    // 3. Handle Form Submission (Booking -> Thankyou)
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(event) {
            if (this.checkValidity()) {
                // Interactive Media: Use custom message box instead of alert()
                showMessage("Success! Your booking request has been submitted. Redirecting...", false);
                
                // Trigger forward transition
                handleLinkClick(event, 'thankyou.html', true); 
            } else {
                // Interactive Media: Use custom message box instead of alert()
                event.preventDefault(); // Stop navigation on failed validation
                showMessage("Please ensure all required fields are filled out correctly before submitting.", true);
            }
        });
    }

    // 4. Handle Thank You Page button (Thankyou -> Home)
    const backToHomeButton = document.querySelector('.thankyou-page a');
    if (backToHomeButton && currentPage === 'thankyou.html') {
        backToHomeButton.addEventListener('click', (event) => {
            handleLinkClick(event, backToHomeButton.getAttribute('href'));
        });
    }
});