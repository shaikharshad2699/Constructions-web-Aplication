// script.js
// Ye file 2 kaam karegi:
// 1) Contact form submit handle karegi (basic validation + message)
// 2) Navbar links par smooth scrolling lagayegi

// 1) CONTACT FORM
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");

if (form && statusEl) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // page reload rokna

    const fullName = form.elements["fullName"].value.trim();
    const phone = form.elements["phone"].value.trim();
    const email = form.elements["email"].value.trim();
    const city = form.elements["city"].value.trim();
    const message = form.elements["message"].value.trim();

    // basic validation
    if (!fullName || !phone) {
      statusEl.textContent = "Please fill Name and Phone.";
      statusEl.style.color = "red";
      return;
    }

    if (phone.length < 10) {
      statusEl.textContent = "Please enter a valid 10 digit phone number.";
      statusEl.style.color = "red";
      return;
    }

    // Normally yahan backend request hoti, abhi sirf console log
    console.log("Form submitted:", { fullName, phone, email, city, message });

    statusEl.textContent =
      "Thank you! A.S Constructions team will contact you soon.";
    statusEl.style.color = "green";

    form.reset();
  });
}

// 2) NAVBAR SMOOTH SCROLL
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

navLinks.forEach((link) => {
  link.addEventListener("click", function (event) {
    event.preventDefault();

    const targetId = this.getAttribute("href").substring(1); // "projects"
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});
