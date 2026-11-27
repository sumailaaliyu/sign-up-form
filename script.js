alert("JavaScript is connected!");
const form = document.querySelector("#signupForm");

const firstName = document.querySelector("#firstName");
const lastName = document.querySelector("#lastName");
const email = document.querySelector("#email");
const password = document.querySelector("#password");

const successMessage = document.querySelector("#successMessage");
const welcomeName = document.querySelector("#welcomeName");
const backButton = document.querySelector("#backButton");

const offer = document.querySelector(".offer");


// Display error
function showError(input, message) {
    const parent = input.parentElement;

    parent.classList.add("error");

    parent.querySelector(".error-message").textContent = message;
}


// Remove error
function removeError(input) {
    const parent = input.parentElement;

    parent.classList.remove("error");

    parent.querySelector(".error-message").textContent = "";
}


// Validate email
function validEmail(value) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(value);
}


// All input fields
const inputs = [firstName, lastName, email, password];


// Form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    let isValid = true;

    inputs.forEach(function(input) {

        if (input.value.trim() === "") {
            showError(input, "This field cannot be empty");
            isValid = false;
        } else {
            removeError(input);
        }

    });


    // Check email
    if (email.value.trim() !== "" && !validEmail(email.value.trim())) {

        showError(email, "Looks like this is not an email");

        isValid = false;
    }


    // Display personalised message
    if (isValid) {

        const fullName = `${firstName.value.trim()} ${lastName.value.trim()}`;

        welcomeName.textContent = `Congratulations, ${fullName}!`;

        successMessage.hidden = false;

        form.hidden = true;

        offer.hidden = true;
    }

});


// Clear errors while typing
inputs.forEach(function(input) {

    input.addEventListener("input", function() {

        removeError(input);

    });

});


// Return to form
backButton.addEventListener("click", function() {

    form.reset();

    inputs.forEach(function(input) {
        removeError(input);
    });

    successMessage.hidden = true;

    form.hidden = false;

    offer.hidden = false;

});