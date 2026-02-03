const validationRules = {
    name: {
        regex: /^[A-Za-z\s]+$/,
        message: 'Name is required and must contain only alphabets.',
    },

    email: {
        regex: /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.(com|edu|in)$/,
        message: 'Email must be valid and end with .com, .edu, or .in.',
    },
};

function validate(fieldId) {
    if (fieldId === 'name' || fieldId === 'email') {
        const value = document.getElementById(fieldId).value.trim();
        const rule = validationRules[fieldId];

        if (value === '' || !rule.regex.test(value)) {
            console.log(`Field ${fieldId} failed validation.`);
            return false;
        }
    } else if (fieldId === 'gender') {
        const genderSelected = document.querySelector('input[name="gender"]:checked');
        if (!genderSelected) {
            console.log("Gender not selected.");
            return false;
        }
    } else if (fieldId === 'course') {
        const course = document.getElementById('course').value;
        if (course === '') {
            console.log("Course not selected.");
            return false;
        }
    }
    return true;
}

function display() {
    const fieldsToCheck = ['name', 'email'];
    for (const fieldId of fieldsToCheck) {
        const value = document.getElementById(fieldId).value.trim();
        const rule = validationRules[fieldId];

        if (value === '' || !rule.regex.test(value)) {
            alert(`🛑 Validation Error for ${fieldId.toUpperCase()}: ${rule.message}`);
            return;
        }
    }

    const genderRadio = document.querySelector('input[name="gender"]:checked');
    const gender = genderRadio ? genderRadio.value : '';

    if (gender === '') {
        alert('🛑 Validation Error: Gender is a required field.');
        return;
    }

    const course = document.getElementById('course').value;
    if (course === '') {
        alert('🛑 Validation Error: Course is a required field.');
        return;
    }

    const hobbyCheckboxes = document.querySelectorAll('input[name="hobby"]:checked');
    const hobbies = Array.from(hobbyCheckboxes).map(cb => cb.value).join(', ');

    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        gender: gender,
        course: course,
        hobbies: hobbies || 'None selected'
    };

    const dataString = JSON.stringify(formData);
    sessionStorage.setItem('submittedFormData', dataString);

    window.location.href = 'display.html';
}

function resetForm() {
    document.getElementById('registrationForm').reset();
}