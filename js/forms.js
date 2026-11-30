
// SMIU Events Portal - Society Modal & Event Registration Validation

(function () {
  "use strict";

  // Check roll number format like BSE-24S-027 or CS-23F-101
  function isValidRollNumber(value) {
    return /^[A-Za-z]{2,6}-\d{2}[SsFf]-\d{2,4}$/.test(value.trim());
  }

  // Check email address format
  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
  }

  // Check phone number has 10 to 15 digits
  function isValidPhone(value) {
    const digitsOnly = value.replace(/[\s\-()+]/g, "");
    return /^\d{10,15}$/.test(digitsOnly);
  }

  // Apply Bootstrap valid/invalid state on a form field
  function setFieldValidity(input, isValid, customMessage) {
    if (!input) return;
    const feedbackEl = input.parentElement ? input.parentElement.querySelector(".invalid-feedback") : null;
    if (customMessage && feedbackEl) {
      feedbackEl.textContent = customMessage;
    }
    if (isValid) {
      input.classList.remove("is-invalid");
      input.classList.add("is-valid");
    } else {
      input.classList.remove("is-valid");
      input.classList.add("is-invalid");
    }
  }

  // Clear validation classes after a valid form submission
  function clearValidationClasses(form) {
    form.querySelectorAll(".is-valid, .is-invalid").forEach((el) => {
      el.classList.remove("is-valid", "is-invalid");
    });
  }

  // --- SOCIETIES MODAL FORM ---
  function initSocietiesForm() {
    const modalEl = document.getElementById("joinSocietyModal");
    const form = document.getElementById("joinSocietyForm");
    if (!form) return;

    const societySelect = document.getElementById("societySelected");
    const nameInput = document.getElementById("societyStudentName");
    const emailInput = document.getElementById("societyStudentEmail");
    const rollInput = document.getElementById("societyRollNumber");
    const alertBox = document.getElementById("societyFormAlert");

    if (modalEl && societySelect) {
      modalEl.addEventListener("show.bs.modal", function (event) {
        const triggerBtn = event.relatedTarget;
        const societyName = triggerBtn ? triggerBtn.getAttribute("data-society") : "";
        if (societyName) {
          societySelect.value = societyName;
        }
        if (alertBox) {
          alertBox.classList.add("d-none");
          alertBox.textContent = "";
        }
      });
    }

    function validateSocietyForm() {
      let valid = true;

      const societyOk = Boolean(societySelect && societySelect.value.trim() !== "");
      setFieldValidity(societySelect, societyOk);
      if (!societyOk) valid = false;

      const nameOk = Boolean(nameInput && nameInput.value.trim().length >= 2);
      setFieldValidity(nameInput, nameOk);
      if (!nameOk) valid = false;

      const emailOk = Boolean(emailInput && isValidEmail(emailInput.value));
      setFieldValidity(emailInput, emailOk);
      if (!emailOk) valid = false;

      const rollOk = Boolean(rollInput && isValidRollNumber(rollInput.value));
      setFieldValidity(rollInput, rollOk);
      if (!rollOk) valid = false;

      return valid;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!validateSocietyForm()) {
        if (alertBox) alertBox.classList.add("d-none");
        return;
      }

      const chosenSociety = societySelect.value;
      const studentName = nameInput.value.trim();

      if (alertBox) {
        alertBox.textContent =
          "Application submitted! " +
          studentName +
          ", your request to join " +
          chosenSociety +
          " has been received.";
        alertBox.classList.remove("d-none");
      }

      form.reset();
      clearValidationClasses(form);
    });
  }

  // --- EVENT REGISTRATION FORM ---
  function populateEventsDropdown(eventSelect) {
    if (!eventSelect || !Array.isArray(window.SMIU_EVENTS)) return;

    window.SMIU_EVENTS.forEach((ev) => {
      const option = document.createElement("option");
      option.value = String(ev.id);
      option.textContent = ev.title + " (" + ev.date + ")";
      eventSelect.appendChild(option);
    });

    const params = new URLSearchParams(window.location.search);
    const eventParam = params.get("event");
    if (eventParam) {
      const matchingOption = Array.from(eventSelect.options).find((opt) => opt.value === eventParam);
      if (matchingOption) {
        eventSelect.value = eventParam;
      }
    }
  }

  function initEventRegistrationForm() {
    const form = document.getElementById("eventRegistrationForm");
    if (!form) return;

    const fullNameInput = document.getElementById("regFullName");
    const rollInput = document.getElementById("regRollNumber");
    const emailInput = document.getElementById("regEmail");
    const phoneInput = document.getElementById("regPhone");
    const deptSelect = document.getElementById("regDepartment");
    const eventSelect = document.getElementById("regEvent");
    const yearRadios = Array.from(form.querySelectorAll('input[name="academicYear"]'));
    const yearFeedback = document.getElementById("academicYearFeedback");
    const termsCheckbox = document.getElementById("regTerms");
    const alertBox = document.getElementById("eventRegAlert");

    populateEventsDropdown(eventSelect);

    function validateRegistrationForm() {
      let valid = true;

      const nameOk = Boolean(fullNameInput && fullNameInput.value.trim().length >= 2);
      setFieldValidity(fullNameInput, nameOk);
      if (!nameOk) valid = false;

      const rollOk = Boolean(rollInput && isValidRollNumber(rollInput.value));
      setFieldValidity(rollInput, rollOk);
      if (!rollOk) valid = false;

      const emailOk = Boolean(emailInput && isValidEmail(emailInput.value));
      setFieldValidity(emailInput, emailOk);
      if (!emailOk) valid = false;

      const phoneOk = Boolean(phoneInput && isValidPhone(phoneInput.value));
      setFieldValidity(phoneInput, phoneOk);
      if (!phoneOk) valid = false;

      const deptOk = Boolean(deptSelect && deptSelect.value.trim() !== "");
      setFieldValidity(deptSelect, deptOk);
      if (!deptOk) valid = false;

      const eventOk = Boolean(eventSelect && eventSelect.value.trim() !== "");
      setFieldValidity(eventSelect, eventOk);
      if (!eventOk) valid = false;

      const selectedYear = yearRadios.find((r) => r.checked);
      const yearOk = Boolean(selectedYear);
      yearRadios.forEach((r) => {
        r.classList.toggle("is-invalid", !yearOk);
        r.classList.toggle("is-valid", yearOk);
      });
      if (yearFeedback) {
        yearFeedback.classList.toggle("d-none", yearOk);
      }
      if (!yearOk) valid = false;

      const termsOk = Boolean(termsCheckbox && termsCheckbox.checked);
      setFieldValidity(termsCheckbox, termsOk);
      if (!termsOk) valid = false;

      return valid;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!validateRegistrationForm()) {
        if (alertBox) alertBox.classList.add("d-none");
        const firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid && typeof firstInvalid.focus === "function") {
          firstInvalid.focus();
        }
        return;
      }

      const eventLabel =
        eventSelect && eventSelect.selectedIndex > 0
          ? eventSelect.options[eventSelect.selectedIndex].textContent
          : "the selected event";

      if (alertBox) {
        alertBox.textContent =
          "Registration confirmed for " +
          fullNameInput.value.trim() +
          " (" +
          rollInput.value.trim().toUpperCase() +
          ") for " +
          eventLabel +
          ".";
        alertBox.classList.remove("d-none");
        alertBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      form.reset();
      clearValidationClasses(form);
      if (yearFeedback) yearFeedback.classList.add("d-none");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initSocietiesForm();
    initEventRegistrationForm();
  });
})();