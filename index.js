// 1. Grab the HTML elements we need to interact with
const form = document.querySelector("form");
const firstNameInput = document.querySelector("#first-name");
const lastNameInput = document.querySelector("#last-name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const firstNameMsg = document.querySelector(".first-name-msg");
const lastNameMsg = document.querySelector(".last-name-msg");
const emailMsg = document.querySelector(".email-msg");
const passwordMsg = document.querySelector(".password-msg");

// 2. Regex pattern to check for a valid email structure:
//    /          -> start and end of regex
//    ^          -> start of text
//    [^\s@]+    -> 1 or more characters that aren't spaces or @ (username)
//    @          -> literal @ symbol
//    [^\s@]+    -> 1 or more characters that aren't spaces or @ (domain)
//    \.         -> literal dot (escaped with \)
//    [^\s@]+    -> 1 or more characters that aren't spaces or @ (extension like .com)
//    $          -> end of text
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 3. Listen for the form being submitted (via button click or pressing Enter)
form.addEventListener("submit", (e) => {
    // Stop the browser from reloading the page on submit
    e.preventDefault();


    // An empty string "" returns false
    if (firstNameInput.value.trim() === "") {
        // Add the .error class so CSS reveals the red border, icon, and message
        firstNameInput.classList.add("error");
        firstNameMsg.classList.add("error");
        // Tell screen readers the input currently has an invalid value
        firstNameInput.setAttribute("aria-invalid", "true");
    } else {
        // First Name is valid: remove the .error classes to hide all error styling
        firstNameInput.classList.remove("error");
        firstNameMsg.classList.remove("error");
        // Tell screen readers the input is valid again.
        firstNameInput.setAttribute("aria-invalid", "false");
    }

    // An empty string "" returns false
    if (lastNameInput.value.trim() === "") {
        // Add the .error class so CSS reveals the red border, icon, and message
        lastNameInput.classList.add("error");
        lastNameMsg.classList.add("error");
        // Tell screen readers the input currently has an invalid value
        lastNameInput.setAttribute("aria-invalid", "true");
    } else {
        // First Name is valid: remove the .error classes to hide all error styling
        lastNameInput.classList.remove("error");
        lastNameMsg.classList.remove("error");
        // Tell screen readers the input is valid again and clear the field
        lastNameInput.setAttribute("aria-invalid", "false");
    }

    // Trim extra spaces and test if the email fails our regex pattern
    // (An empty string "" also returns false, catching empty submissions too)
    if (!emailPattern.test(emailInput.value.trim())) {
        // Add the .error class so CSS reveals the red border, icon, and message
        emailInput.classList.add("error");
        emailMsg.classList.add("error");
        // Tell screen readers the input currently has an invalid value
        emailInput.setAttribute("aria-invalid", "true");
    } else {
        // First Name is valid: remove the .error classes to hide all error styling
        emailInput.classList.remove("error");
        emailMsg.classList.remove("error");
        // Tell screen readers the input is valid again and clear the field
        emailInput.setAttribute("aria-invalid", "false");
    }

    // An empty string "" returns false
    if (passwordInput.value.trim() === "") {
        // Add the .error class so CSS reveals the red border, icon, and message
        passwordInput.classList.add("error");
        passwordMsg.classList.add("error");
        // Tell screen readers the input currently has an invalid value
        passwordInput.setAttribute("aria-invalid", "true");
    } else {
        // First Name is valid: remove the .error classes to hide all error styling
        passwordInput.classList.remove("error");
        passwordMsg.classList.remove("error");
        // Tell screen readers the input is valid again.
        passwordInput.setAttribute("aria-invalid", "false");
    }
});