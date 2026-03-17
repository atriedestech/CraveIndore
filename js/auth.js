// js/auth.js - handles login and signup form validation

// Hardcoded user for "Fake Login"
const FAKE_USER = {
    name: "Rahul",
    email: "rahul@craveindore.in",
    password: "12345678"
};

// fake login logic - Rahul
function validateLogin(event) {
    console.log("Login form submitted!");
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    let valid = true;

    const emailError = document.getElementById("email-error");
    const passwordError = document.getElementById("password-error");

    // check email
    if (email === "") {
        emailError.textContent = "Email is required.";
        emailError.style.display = "block";
        valid = false;
    } else {
        emailError.style.display = "none";
    }

    // check password
    if (password === "") {
        passwordError.textContent = "Password is required.";
        passwordError.style.display = "block";
        valid = false;
    } else {
        passwordError.style.display = "none";
    }

    if (valid) {
        if (email === FAKE_USER.email && password === FAKE_USER.password) {
            // Success! Create "session"
            localStorage.setItem('currentUser', JSON.stringify(FAKE_USER));
            alert(`Welcome back, ${FAKE_USER.name}!`);
            window.location.href = "index.html";
        } else {
            emailError.textContent = "Invalid email or password. Hint: rahul@craveindore.in / 12345678";
            emailError.style.display = "block";
        }
    }
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = "index.html";
}

// signup form validation
function validateSignup(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirm-password").value.trim();
    let valid = true;

    // check name
    const nameError = document.getElementById("name-error");
    if (name === "") {
        nameError.textContent = "Full name is required.";
        nameError.style.display = "block";
        valid = false;
    } else {
        nameError.style.display = "none";
    }

    // check email
    const emailError = document.getElementById("email-error");
    if (email === "") {
        emailError.textContent = "Email is required.";
        emailError.style.display = "block";
        valid = false;
    } else if (!email.includes("@")) {
        emailError.textContent = "Please enter a valid email.";
        emailError.style.display = "block";
        valid = false;
    } else {
        emailError.style.display = "none";
    }

    // check password
    const passwordError = document.getElementById("password-error");
    if (password === "") {
        passwordError.textContent = "Password is required.";
        passwordError.style.display = "block";
        valid = false;
    } else if (password.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters.";
        passwordError.style.display = "block";
        valid = false;
    } else {
        passwordError.style.display = "none";
    }

    // check confirm password
    const confirmError = document.getElementById("confirm-error");
    if (confirmPassword === "") {
        confirmError.textContent = "Please confirm your password.";
        confirmError.style.display = "block";
        valid = false;
    } else if (password !== confirmPassword) {
        confirmError.textContent = "Passwords do not match.";
        confirmError.style.display = "block";
        valid = false;
    } else {
        confirmError.style.display = "none";
    }

    if (valid) {
        alert("Account created! You can now login.");
        window.location.href = "login.html";
    }
}
