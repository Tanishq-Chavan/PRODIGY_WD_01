// Select the navbar element
const navbar = document.getElementById('navbar');

// Add an event listener for the 'scroll' event
window.addEventListener('scroll', () => {
    // Check if the vertical scroll position is greater than 50 pixels
    if (window.scrollY > 50) {
        // If yes, add the 'scrolled' class to change the style
        navbar.classList.add('scrolled');
    } else {
        // If back at the top, remove the class to revert to original style
        navbar.classList.remove('scrolled');
    }
});