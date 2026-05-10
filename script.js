// script.js - Coffee Store Website

document.addEventListener("DOMContentLoaded", function() {
    // Form Validation
    const form = document.getElementById("contactForm");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");

    form.addEventListener("submit", function(event) {
        let valid = true;

        // Name Validation
        if (nameInput.value.trim() === "") {
            nameError.textContent = "Name is required.";
            valid = false;
        } else {
            nameError.textContent = "";
        }

        // Email Validation
        if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
            emailError.textContent = "Enter a valid email address.";
            valid = false;
        } else {
            emailError.textContent = "";
        }

        if (!valid) {
            event.preventDefault();
        }
    });

    // Interactive Quiz
    const quizContainer = document.createElement("section");
    quizContainer.innerHTML = `
        <h2>Coffee Quiz</h2>
        <p>What is the main ingredient in a Latte?</p>
        <button class="quiz-option" data-answer="wrong">Water</button>
        <button class="quiz-option" data-answer="correct">Milk</button>
        <button class="quiz-option" data-answer="wrong">Tea</button>
        <p id="quizFeedback"></p>
    `;
    
    document.body.appendChild(quizContainer);

    document.querySelectorAll(".quiz-option").forEach(button => {
        button.addEventListener("click", function() {
            const feedback = document.getElementById("quizFeedback");
            if (this.dataset.answer === "correct") {
                feedback.textContent = "Correct! A Latte is made with espresso and steamed milk.";
                feedback.style.color = "green";
            } else {
                feedback.textContent = "Wrong answer. Try again!";
                feedback.style.color = "red";
            }
        });
    });
});
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});