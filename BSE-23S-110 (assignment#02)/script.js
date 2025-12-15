
const form = document.getElementById('regForm');
const submitBtn = document.getElementById('submitBtn');

const fields = {
    firstName: document.getElementById('firstName'),
    email: document.getElementById('email'),
    password: document.getElementById('password'),
    confirmPassword: document.getElementById('confirmPassword'),
    country: document.getElementById('country'),
    terms: document.getElementById('terms')
};

function showError(input, message) {
    let error = input.nextElementSibling;
    if (!error || !error.classList.contains('error')) {
        error = document.createElement('div');
        error.classList.add('error');
        input.parentNode.insertBefore(error, input.nextSibling);
    }
    error.textContent = message;
}

function clearError(input) {
    let error = input.nextElementSibling;
    if (error && error.classList.contains('error')) {
        error.textContent = '';
    }
}

function validateForm() {
    let valid = true;

    if (fields.firstName.value.length < 5) {
        showError(fields.firstName, 'First name must be at least 5 characters');
        valid = false;
    } else clearError(fields.firstName);

    if (!fields.email.value.includes('@')) {
        showError(fields.email, 'Email must contain @');
        valid = false;
    } else clearError(fields.email);

    if (!(/^(?=.*[A-Z]).{8,}$/).test(fields.password.value)) {
        showError(fields.password, 'Password must be 8 characters and one uppercase');
        valid = false;
    } else clearError(fields.password);

    if (fields.confirmPassword.value !== fields.password.value) {
        showError(fields.confirmPassword, 'Passwords do not match');
        valid = false;
    } else clearError(fields.confirmPassword);

    const genderChecked = document.querySelector('input[name="gender"]:checked');
    if (!genderChecked) valid = false;

    if (fields.country.value === '') valid = false;
    if (!fields.terms.checked) valid = false;

    submitBtn.disabled = !valid;
    return valid;
}

form.addEventListener('input', validateForm);

form.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!validateForm()) return;

    const summary = document.getElementById('summary');
    summary.innerHTML = '';
    summary.classList.add('summary');

    const name = document.createElement('p');
    name.textContent = 'Name: ' + fields.firstName.value + ' ' + document.getElementById('lastName').value;

    const email = document.createElement('p');
    email.textContent = 'Email: ' + fields.email.value;

    const country = document.createElement('p');
    country.textContent = 'Country: ' + fields.country.value;

    const gender = document.createElement('p');
    gender.textContent = 'Gender: ' + document.querySelector('input[name="gender"]:checked').value;

    summary.appendChild(name);
    summary.appendChild(email);
    summary.appendChild(country);
    summary.appendChild(gender);
}); 
