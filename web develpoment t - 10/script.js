const validationRules = {
    name: {
        regex: /^[A-Za-z\s]+$/,
        message: 'Name is required and must contain only alphabets.',
    },

    email: {
        regex: /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.(com|edu|in)$/,
        message: 'Email must be valid and end with .com, .edu, or .in.',
    },

    password: {
        regex: /^(?=.*\d).{6,}$/,
        message: 'Password requires minimum 6 characters and at least one number.',
    },

    mobile: {
        regex: /^\d{10}$/,
        message: 'Mobile Number must be exactly 10 digits.',
    },

    dob: {
        regex: /^.+$/,
        message: 'Date of Birth is required.',
    }
};

function updateValidationState(fieldId, isValid, errorMessage) {
    const input = document.getElementById(fieldId);
    const errorSpan = document.getElementById(fieldId + '-error');
    const iconSpan = document.getElementById(fieldId + '-icon');

    if (!input || !errorSpan || !iconSpan) return;

    input.classList.remove('error-input', 'success-input');
    iconSpan.classList.remove('error', 'success');
    errorSpan.textContent = '';
    
    if (isValid) {
        input.classList.add('success-input');
        iconSpan.classList.add('success'); 
    } else {
        input.classList.add('error-input');
        iconSpan.classList.add('error');
        errorSpan.textContent = errorMessage;
    }
}

function validateField(fieldId) {
    const input = document.getElementById(fieldId);
    const rule = validationRules[fieldId];
    const value = input.value.trim();

    let isValid = true;

    if (value === '') {
        isValid = false;
    } 

    else if (rule.regex && !rule.regex.test(value)) {
        isValid = false;
    }

    updateValidationState(fieldId, isValid, rule.message);
    return isValid;
}

function validateRadioOrCheckbox(groupName, containerId) {
    const inputs = document.querySelectorAll(`input[name="${groupName}"]`);
    const container = document.getElementById(containerId);
    const errorSpan = document.getElementById(groupName + '-error');

    let isChecked = Array.from(inputs).some(input => input.checked);

    container.classList.remove('error-input', 'success-input');
    errorSpan.textContent = '';

    if (isChecked) {
        container.classList.add('success-input');
        return true;
    } else {
        container.classList.add('error-input');
        errorSpan.textContent = `Please select at least one option for ${groupName}.`;
        return false;
    }
}

function getCurrentFormData() {
    const form = document.getElementById('surveyForm');
    const data = {};

    data.name = form.name.value;
    data.email = form.email.value;
    data.password = form.password.value;
    data.mobile = form.mobile.value;
    data.dob = form.dob.value;

    const ratingInput = document.querySelector('input[name="rating"]:checked');
    data.rating = ratingInput ? ratingInput.value : 'Not Selected';

    const interestsInputs = document.querySelectorAll('input[name="interests"]:checked');
    data.interests = Array.from(interestsInputs).map(cb => cb.value);

    return data;
}

function displayFormData() {
    const data = getCurrentFormData();
    
    let displayMessage = "--- Current Form Data ---\n\n";

    displayMessage += `Name: ${data.name || 'Not Entered'}\n`;
    displayMessage += `Email: ${data.email || 'Not Entered'}\n`;
    displayMessage += `Password: ${data.password ? 'Set (' + data.password.length + ' chars)' : 'Not Entered'}\n`;
    displayMessage += `Mobile: ${data.mobile || 'Not Entered'}\n`;
    displayMessage += `Date of Birth: ${data.dob || 'Not Selected'}\n`;
    displayMessage += `Rating: ${data.rating}${data.rating !== 'Not Selected' ? ' ⭐' : ''}\n`;
    displayMessage += `Interests: ${data.interests && data.interests.length > 0 ? data.interests.join(', ') : 'None Selected'}\n`;

    alert(displayMessage);
}

function handleReset() {
    document.getElementById('surveyForm').reset();

    const inputs = document.querySelectorAll('input[type="text"], input[type="email"], input[type="password"], input[type="tel"], input[type="date"]');
    const errorMessages = document.querySelectorAll('.error-message');
    const icons = document.querySelectorAll('.validation-icon');
    const groups = [document.getElementById('rating-group-outer'), document.getElementById('interests-group-outer')];

    inputs.forEach(input => input.classList.remove('error-input', 'success-input'));
    errorMessages.forEach(span => span.textContent = '');
    icons.forEach(span => span.classList.remove('error', 'success'));
    
    groups.forEach(group => {
        if (group) group.classList.remove('error-input', 'success-input');
    });
}

function handleSubmit() {
    let formValid = true;

    const fields = ['name', 'email', 'password', 'mobile', 'dob'];
    fields.forEach(field => {
        if (!validateField(field)) {
            formValid = false;
        }
    });

    if (!validateRadioOrCheckbox('rating', 'rating-group-outer')) formValid = false;
    if (!validateRadioOrCheckbox('interests', 'interests-group-outer')) formValid = false;

    if (formValid) {
        const data = getCurrentFormData();
        const summaryData = {
            name: data.name,
            email: data.email,
            rating: data.rating,
            interests: data.interests
        };
        localStorage.setItem('surveySummaryData', JSON.stringify(summaryData));

        window.location.href = 'success.html';

    } else {
        alert('Please correct all highlighted errors before submitting the form.');
    }
}
