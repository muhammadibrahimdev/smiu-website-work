/* Owner: Anus - contact.html form validation + success message */
// js/contact.js - validation for the Contact form (Anas)

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  const successAlert = document.getElementById('contactSuccess');
  if (!form) return; // safety: do nothing on other pages

  form.addEventListener('submit', function (event) {
    event.preventDefault(); // never submit anywhere (front-end only)

    // checkValidity() uses the required / type / minlength attributes
    if (!form.checkValidity()) {
      form.classList.add('was-validated'); // shows red error messages
      successAlert.classList.add('d-none');
      return;
    }

    // Valid: show success alert, then reset the form
    successAlert.classList.remove('d-none');
    form.reset();
    form.classList.remove('was-validated');
    successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});