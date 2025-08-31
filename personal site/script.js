// This function handles the reveal-on-scroll animation
function revealOnScroll() {
    // Get all elements with the "reveal" class
    const reveals = document.querySelectorAll('.reveal');

    // Loop through each reveal element
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        // getBoundingClientRect().top gives the element's position relative to the viewport
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 150; // Height in pixels from the bottom of the viewport to trigger the animation

        // If the top of the element is within the visible part of the window
        if (elementTop < windowHeight - elementVisible) {
            // Add the "visible" class to trigger the CSS transition
            reveals[i].classList.add('visible');
        } else {
            // Optional: Remove the class if you want the animation to re-trigger when scrolling up
            // reveals[i].classList.remove('visible'); 
        }
    }
}

// Add an event listener to the window to call the function on every scroll
window.addEventListener('scroll', revealOnScroll);

// Call the function once on load to reveal elements already in view
revealOnScroll();