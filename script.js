const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const successMessage = document.getElementById("successMessage");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

nameInput.addEventListener("input", () => {
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required";
    } else {
        nameError.textContent = "";
    }
});

emailInput.addEventListener("input", () => {
    if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "Enter a valid email";
    } else {
        emailError.textContent = "";
    }
});

messageInput.addEventListener("input", () => {
    if (messageInput.value.trim() === "") {
        messageError.textContent = "Message cannot be empty";
    } else {
        messageError.textContent = "";
    }
});


form.addEventListener("submit", function(event) {
    event.preventDefault();
    successMessage.textContent = "";

    let isValid = true;

    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required";
        isValid = false;
    }

    if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "Enter a valid email";
        isValid = false;
    }

    if (messageInput.value.trim() === "") {
        messageError.textContent = "Message cannot be empty";
        isValid = false;
    }

    if (isValid) {
        successMessage.textContent = "Message sent successfully!";
        form.reset();
    }
});