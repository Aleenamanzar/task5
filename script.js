// Smooth scroll for navigation
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').slice(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Contact form validation
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formSuccess = document.getElementById('formSuccess');

function validateName(name) {
    // Only alphabets, at least 3 letters
    return /^[A-Za-z]{3,}$/.test(name.trim());
}

function validateEmail(email) {
    // Simple email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateMessage(msg) {
    return msg.trim().length >= 10;
}

nameInput.addEventListener('input', function() {
    if (!validateName(nameInput.value)) {
        nameError.textContent = 'Name must be at least 3 letters and only alphabets.';
    } else {
        nameError.textContent = '';
    }
});

emailInput.addEventListener('input', function() {
    if (!validateEmail(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email address.';
    } else {
        emailError.textContent = '';
    }
});

messageInput.addEventListener('input', function() {
    if (!validateMessage(messageInput.value)) {
        messageError.textContent = 'Message must be at least 10 characters.';
    } else {
        messageError.textContent = '';
    }
});

form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    formSuccess.textContent = '';

    if (!validateName(nameInput.value)) {
        nameError.textContent = 'Name must be at least 3 letters and only alphabets.';
        valid = false;
    }
    if (!validateEmail(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email address.';
        valid = false;
    }
    if (!validateMessage(messageInput.value)) {
        messageError.textContent = 'Message must be at least 10 characters.';
        valid = false;
    }
    if (valid) {
        formSuccess.textContent = 'Thanks for contacting me!';
        form.reset();
        setTimeout(() => {
            formSuccess.textContent = '';
        }, 4000);
    }
});
