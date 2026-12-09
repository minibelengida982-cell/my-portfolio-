/* =========================================
   PORTFOLIO WEBSITE JAVASCRIPT
========================================= */

console.log("Welcome to my Personal Portfolio Website!");

/* =========================================
   SEND ME A MESSAGE FORM
========================================= */

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  const sendButton = document.getElementById("send-button");
  const formStatus = document.getElementById("form-status");

  // EmailJS configuration
  const PUBLIC_KEY = "9-6sdT8nWf6-x9m9i";
  const SERVICE_ID = "service_1nckr3n";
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
        console.error("EmailJS error:", error);
        formStatus.textContent =
          "Sorry, your message could not be sent. Please try again.";
      })
      .finally(function () {
        sendButton.disabled = false;
        sendButton.textContent = "Send Message";
      });
  });
}
