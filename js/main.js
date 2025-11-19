//js/main.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. Get the container that holds the main content
    const contentContainer = document.getElementById('content-container');
    
    // 2. Get all the links within the fixed sidebar menu
    const sidebarLinks = document.querySelectorAll('.sidebar a');

    // 3. Attach a click handler to each link
    sidebarLinks.forEach(link => {
        // Only attach to links that navigate to other pages
        if (link.getAttribute('href') && link.getAttribute('href') !== '#') {
            link.addEventListener('click', (event) => {
                // Prevent the browser from navigating immediately
                event.preventDefault();
                
                // Get the URL of the next page
                const targetUrl = link.getAttribute('href');

                // A. Add a class that triggers the rotation animation
                
                contentContainer.classList.add('rotate-out');

                // B. Wait for the animation to finish (e.g., 500 milliseconds)
                const animationDuration = 500; 

                setTimeout(() => {
                    // C. After rotation, navigate to the new page
                    window.location.href = targetUrl;
                }, animationDuration);
            });
        }
    });
});