function showError(id, msg) {
    document.getElementById(id).style.color = "red";
    document.getElementById(id).textContent = msg;
}

function showSuccess(id) {
    document.getElementById(id).style.color = "green";
    document.getElementById(id).textContent = "✔";
}

function validateName() {
    let name = document.getElementById("name1").value.trim();
    let regex = /^[A-Za-z\s]+$/;
    if (name === "") {
        showError("nameError", "Name cannot be empty");
        return false;
    } else if (!regex.test(name)) {
        showError("nameError", "Only alphabets allowed");
        return false;
    } else {
        showSuccess("nameError");
        return true;
    }
}

function validateEmail() {
    let email = document.getElementById("email").value.trim();
    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|org)$/;
    if (!regex.test(email)) {
        showError("emailError", "Enter a valid email (.com or .org)");
        return false;
    } else {
        showSuccess("emailError");
        return true;
    }
}

function validateEmpId() {
    let eid = document.getElementById("eid").value.trim();
    let regex = /^\d{6}$/;
    if (!regex.test(eid)) {
        showError("eidError", "Employee ID must be exactly 6 digits");
        return false;
    } else {
        showSuccess("eidError");
        return true;
    }
}

function validateDept() {
    let dept = document.getElementById("dept").value;
    if (dept === "") {
        showError("deptError", "Select your department");
        return false;
    } else {
        showSuccess("deptError");
        return true;
    }
}

function validateSatisfaction() {
    let selected = document.querySelector('input[name="satisfaction"]:checked');
    if (!selected) {
        showError("satisfactionError", "Please rate your satisfaction");
        return false;
    } else {
        showSuccess("satisfactionError");
        return true;
    }
}

function resetForm() {
    document.querySelectorAll(".error").forEach(e => e.textContent = "");
}

function handleSubmit() {
    let valid =
        validateName() &&
        validateEmail() &&
        validateEmpId() &&
        validateDept() &&
        validateSatisfaction();

    if (!valid) return false;

    let name = document.getElementById("name1").value;
    let email = document.getElementById("email").value;
    let eid = document.getElementById("eid").value;
    let dept = document.getElementById("dept").value;
    let satisfaction = document.querySelector('input[name="satisfaction"]:checked').value;
    let comment = document.getElementById("comment").value;

    alert(`Employee Feedback:\n
Name: ${name}\n
Email: ${email}\n
Employee ID: ${eid}\n
Department: ${dept}\n
Satisfaction: ${satisfaction}⭐\n
Comments: ${comment}`);

    localStorage.setItem(
        "feedback",
        JSON.stringify({ name, email, eid, dept, satisfaction, comment })
    );

    window.location.href = "success.html";
    return false;
}
