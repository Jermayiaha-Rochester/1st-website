// DOM Interaction: Show and hide additional About Me content
const aboutButton = document.querySelector("#toggle-about");
const extraAboutContent = document.querySelector("#about-extra");

aboutButton.addEventListener("click", function () {
    const isHidden = extraAboutContent.hidden;

    extraAboutContent.hidden = !isHidden;

    aboutButton.textContent = isHidden
        ? "Hide More About Me"
        : "Show More About Me";
});

// Contact Form Validation
const contactForm = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

const successMessage = document.querySelector("#form-success");

function showError(input, errorElement, message) {
    errorElement.textContent = message;
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", errorElement.id);
}

function clearError(input, errorElement) {
    errorElement.textContent = "";
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
}

// Clear errors when the user starts correcting a field
nameInput.addEventListener("input", function () {
    clearError(nameInput, nameError);
    successMessage.textContent = "";
});

emailInput.addEventListener("input", function () {
    clearError(emailInput, emailError);
    successMessage.textContent = "";
});

messageInput.addEventListener("input", function () {
    clearError(messageInput, messageError);
    successMessage.textContent = "";
});

// Validate form when submitted
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let formIsValid = true;

    clearError(nameInput, nameError);
    clearError(emailInput, emailError);
    clearError(messageInput, messageError);
    successMessage.textContent = "";

    if (nameInput.value.trim() === "") {
        showError(nameInput, nameError, "Please enter your name.");
        formIsValid = false;
    }

    if (emailInput.value.trim() === "") {
        showError(emailInput, emailError, "Please enter your email.");
        formIsValid = false;
    } else if (!emailInput.validity.valid) {
        showError(emailInput, emailError, "Please enter a valid email address.");
        formIsValid = false;
    }

    if (messageInput.value.trim() === "") {
        showError(messageInput, messageError, "Please enter a message.");
        formIsValid = false;
    }

    if (formIsValid) {
        successMessage.textContent =
            "Thank you! Your form passed validation.";

        contactForm.reset();
    } else {
        const firstInvalidField = contactForm.querySelector('[aria-invalid="true"]');
        firstInvalidField.focus();
    }
});
