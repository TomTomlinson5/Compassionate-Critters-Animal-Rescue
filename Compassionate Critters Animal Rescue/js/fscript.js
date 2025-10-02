// Function to validate the form on button click
function validateForm() {
    // Reset form validation state
    clearValidation();

    // Get form elements
    const firstName = document.getElementById('firstName');
    const surname = document.getElementById('surname');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const newsletter = document.getElementById('newsletter');

    // Validate First Name
    if (!firstName.value.trim()) {
        showValidationError(firstName, 'Please enter your first name.');
        return;
    }

    // Validate Surname
    if (!surname.value.trim()) {
        showValidationError(surname, 'Please enter your surname.');
        return;
    }

    // Validate Email
    if (!isValidEmail(email.value.trim())) {
        showValidationError(email, 'Please enter a valid email address.');
        return;
    }

    // Validate Subject
    if (!subject.value.trim()) {
        showValidationError(subject, 'Please enter a subject.');
        return;
    }

    // Validation successful, submit the form or perform additional actions
    alert('Form submitted successfully!');
}

// Function to show validation error for a specific field
function showValidationError(element, message) {
    element.classList.add('is-invalid');
    const feedback = element.nextElementSibling;
    feedback.innerText = message;
    feedback.style.display = 'block';
}

// Function to clear form validation states
function clearValidation() {
    const elements = document.getElementsByTagName('input');
    for (let i = 0; i < elements.length; i++) {
        elements[i].classList.remove('is-invalid');
        const feedback = elements[i].nextElementSibling;
        feedback.style.display = 'none';
    }
}

// Function to check if the email is valid using a basic regex pattern
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
