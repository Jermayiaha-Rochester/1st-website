// ========================================
// SHOW MORE ABOUT ME BUTTON
// ========================================

const aboutButton = document.querySelector("#toggle-about");
const extraAboutContent = document.querySelector("#about-extra");

aboutButton.addEventListener("click", function () {

    const isHidden = extraAboutContent.hidden;

    extraAboutContent.hidden = !isHidden;

    aboutButton.setAttribute("aria-expanded", String(isHidden));

    aboutButton.textContent = isHidden
        ? "Hide More About Me"
        : "Show More About Me";

});


// ========================================
// CONTACT FORM VALIDATION
// ========================================

const contactForm = document.querySelector("#contact-form");

const fields = ["name", "email", "subject", "message"];

const formStatus = document.querySelector("#form-status");


// Show an error message
function showError(input, errorElement, message) {

    errorElement.textContent = message;

    input.setAttribute("aria-invalid", "true");

}


// Clear an error message
function clearError(input, errorElement) {

    errorElement.textContent = "";

    input.removeAttribute("aria-invalid");

}


// Clear errors when the user starts correcting a field
fields.forEach(function (field) {

    const input = document.getElementById(field);

    const error = document.getElementById(field + "-error");

    input.addEventListener("input", function () {

        clearError(input, error);

        formStatus.textContent = "";

    });

});


// Validate the form when submitted
contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let formIsValid = true;

    formStatus.textContent = "";

    fields.forEach(function (field) {

        const input = document.getElementById(field);

        const error = document.getElementById(field + "-error");

        clearError(input, error);

        if (input.value.trim() === "") {

            showError(
                input,
                error,
                "Please enter your " + field + "."
            );

            formIsValid = false;

        }

        else if (!input.checkValidity()) {

            showError(
                input,
                error,
                "Please enter a valid " + field + "."
            );

            formIsValid = false;

        }

    });


    if (formIsValid) {

        formStatus.textContent =
            "Thank you! Your form passed validation.";

        contactForm.reset();

    }

    else {

        formStatus.textContent =
            "Please correct the errors above.";

        const firstInvalidField =
            contactForm.querySelector('[aria-invalid="true"]');

        firstInvalidField.focus();

    }

});


// ========================================
// BONUS: FREE PUBLIC API
// ========================================

const apiButton = document.querySelector("#load-quote");
const quoteDisplay = document.querySelector("#quote-display");

apiButton.addEventListener("click", function () {

    quoteDisplay.textContent = "Loading a quote...";

    fetch("https://dummyjson.com/quotes/random")

        .then(function (response) {

            if (!response.ok) {
                throw new Error("Unable to load quote.");
            }

            return response.json();

        })

        .then(function (data) {

            quoteDisplay.textContent =
                '"' + data.quote + '" — ' + data.author;

        })

        .catch(function (error) {

            quoteDisplay.textContent =
                "Sorry, the quote could not be loaded. Please try again.";

            console.error(error);

        });

});
