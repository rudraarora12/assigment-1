const form = document.querySelector("form");

const nameInput = document.querySelector('input[type="text"]');
const emailInput = document.querySelector('input[type="email"]');
const ageInput = document.querySelector('input[type="number"]');

const errors = document.querySelectorAll(".error");

// Hide all errors initially
errors.forEach(error => {
    error.style.display = "none";
});

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;

    // Name Validation
    if (nameInput.value.trim() === "") {
        errors[0].style.display = "block";
        isValid = false;
    } else {
        errors[0].style.display = "none";
    }

    // Email Validation
    if (emailInput.value.trim() === "") {
        errors[1].style.display = "block";
        isValid = false;
    } else {
        errors[1].style.display = "none";
    }

    // Age Validation
    if (ageInput.value.trim() === "") {
        errors[2].style.display = "block";
        isValid = false;
    } else {
        errors[2].style.display = "none";
    }

    // If all fields are valid
    if (isValid) {
        alert("Form Submitted Successfully!");
        form.reset();
    }
});