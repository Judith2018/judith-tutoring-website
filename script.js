// ===============================
// Mobile Navigation Toggle
// ===============================
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

// ===============================
// Contact Form Validation
// ===============================
const contactForm = document.querySelector(".contact form");
if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    if (!email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }

    alert(`Thank you, ${name}! Your message has been sent.`);
    contactForm.reset();
  });
}

// ===============================
// Booking Form Confirmation
// ===============================
const bookingForm = document.getElementById("booking-form");
if (bookingForm) {
  bookingForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const subject = document.getElementById("subject").value;
    const date = document.getElementById("date").value;

    if (!name || !subject || !date) {
      alert("Please complete all booking fields.");
      return;
    }

    const message = `Thank you, ${name}! Your ${subject} session has been booked for ${date}.`;
    document.getElementById("confirmation-message").textContent = message;

    bookingForm.reset();
  });
}

