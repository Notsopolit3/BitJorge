const toggleButton = document.getElementById('toggleDarkMode');
const body = document.body;
const navbar = document.querySelector('.navbar');

// Define the sun and moon icons (as SVG paths)
const moonIcon = `<path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" id="moonIcon"/>`;
const sunIcon = `<path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" id="sunIcon"/>`;

toggleButton.addEventListener('click', () => {
    const isDarkMode = body.classList.contains('dark-mode');

    // Toggle dark/light mode class for the body and navbar
    body.classList.toggle('dark-mode', !isDarkMode);
    body.classList.toggle('light-mode', isDarkMode);
    navbar.classList.toggle('dark-mode', !isDarkMode);
    navbar.classList.toggle('light-mode', isDarkMode);

    // Toggle the icon (moon/sun)
    if (isDarkMode) {
        // Switch to Light Mode (Sun Icon)
        toggleButton.innerHTML = sunIcon;
    } else {
        // Switch to Dark Mode (Moon Icon)
        toggleButton.innerHTML = moonIcon;
    }

    // Adding animation for icon scale
    toggleButton.classList.add('icon-animation');

    // Remove animation after it finishes
    setTimeout(() => {
        toggleButton.classList.remove('icon-animation');
    }, 300); // Match duration of the animation
});