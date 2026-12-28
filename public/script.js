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

  document.getElementById("contact-form").addEventListener("submit", async (e) => {
    e.preventDefault(); // Stops the page from refreshing

    const payload = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      message: document.getElementById("message").value
    };

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        alert("Message saved to database!");
        e.target.reset(); // Clears the form fields
      } else {
        const err = await response.json();
        alert("Error: " + (err.error || "Failed to send"));
      }
    } catch (error) {
      alert("Network error: " + error.message);
    }
  });

