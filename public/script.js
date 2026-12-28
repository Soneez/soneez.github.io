/* JAVASCRIPT LOGIC */

// 1. Dark/Light Mode Toggle Engine
const toggleBtn = document.getElementById('themeToggle');
toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
});

// 2. Interactive Card Notification Function
function alertUser(topic) {
    alert(`You clicked on the ${topic} section! You can edit this text inside your script.js file anytime.`);
}

// 3. Form Submission Event Prevention
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Form submitted successfully! (This is a frontend test demonstration)');
    document.getElementById('contactForm').reset();
});
