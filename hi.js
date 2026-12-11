/* =========================================
   PORTFOLIO WEBSITE JAVASCRIPT
========================================= */

console.log("Welcome to my Personal Portfolio Website!");

/* =========================================
   SEND ME A MESSAGE FORM
========================================= */

const contactForm = document.getElementById("contact-form");

/* =========================================
   FORM INPUT VALIDATION
========================================= */

// 1. NAME VALIDATION

const nameInput = document.getElementById("visitor-name");

if (nameInput) {
  nameInput.addEventListener("input", function () {
    this.value = this.value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ' -]/g, "");
  });
}

// 2. EMAIL VALIDATION

const emailInput = document.getElementById("visitor-email");

if (emailInput) {
  emailInput.addEventListener("input", function () {
    this.setCustomValidity("");
  });
}

// 3. PHONE VALIDATION

const phoneInput = document.getElementById("visitor-phone");

if (phoneInput) {
  phoneInput.addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9]/g, "").slice(0, 10);
  });
}
if (contactForm) {
  const sendButton = document.getElementById("send-button");
  const formStatus = document.getElementById("form-status");

  // EmailJS configuration
  const PUBLIC_KEY = "9-6sdT8nWf6-x9m9i";
  const SERVICE_ID = "service_pauuzqq";
  const TEMPLATE_ID = "template_p4iizwf";

  // Initialize EmailJS
  emailjs.init({
    publicKey: PUBLIC_KEY,
  });

  // Handle form submission
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    const templateParams = {
      from_name: document.getElementById("visitor-name").value.trim(),
      from_email: document.getElementById("visitor-email").value.trim(),
      phone:
        document.getElementById("visitor-phone").value.trim() || "Not provided",
      subject: document.getElementById("visitor-subject").value.trim(),
      message: document.getElementById("visitor-message").value.trim(),
    };

    sendButton.disabled = true;
    sendButton.textContent = "Sending...";
    formStatus.textContent = "Sending your message...";

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(function () {
        formStatus.textContent = "Your message was sent successfully!";
        contactForm.reset();
      })

      .catch(function (error) {
        console.error("EmailJS error details:", error);

        const errorMessage =
          error.text || error.message || "Unknown EmailJS error";

        formStatus.textContent = "Email sending failed: " + errorMessage;
      })

      .finally(function () {
        sendButton.disabled = false;
        sendButton.textContent = "Send Message";
      });
  });
}

/* =========================================
   1. LIGHT AND DARK MODE
========================================= */

const themeSelect = document.getElementById("theme-select");

if (themeSelect) {
  // Default theme: Light Mode
  document.body.classList.remove("dark-mode");

  themeSelect.value = "light";

  // Switch between Light Mode and Dark Mode
  themeSelect.addEventListener("change", function () {
    if (themeSelect.value === "dark") {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  });
}
