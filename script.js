var userForm = document.getElementById("userForm");
var successMessage = document.getElementById("successMessage");
var name_ = document.getElementById("name");
var nameError = document.getElementById("nameError");
var age = document.getElementById("age");
var ageError = document.getElementById("ageError");
var usersTable = document.getElementById("usersTable");
var tBody = document.getElementById("tableBody");

let userCount = 0;

// Validation functions
function validateName(name) {
  return name.trim().length >= 3;
}

function validateAge(age) {
  return age >= 18 && age <= 80;
}

function showError(field, show) {
  const input = document.getElementById(field);
  const error = document.getElementById(field + "Error");

  if (show) {
    input.classList.add("error");
    error.classList.add("show");
  } else {
    input.classList.remove("error");
    error.classList.remove("show");
  }
}

function addUser() {
  const isNameValid = validateName(name_.value);
  const isAgeValid = validateAge(age.value);

  if (isNameValid && isAgeValid) {
    userCount++;
    addToTable(userCount, name_.value, age.value);
    showSuccessMessage();
    resetForm();
  } else {
    showError("name", !isNameValid);
    showError("age", !isAgeValid);
  }
}

function addToTable(id, name, age) {
  var row = document.createElement("tr");
  row.innerHTML = `
                <td>${id}</td>
                <td>${name}</td>
                <td>${age}</td>
            `;

  tBody.appendChild(row);
}

function resetForm() {
  userForm.reset();

  showError("name", false);
  showError("age", false);
}

function showSuccessMessage() {
  successMessage.classList.add("show");

  setTimeout(() => {
    successMessage.classList.remove("show");
  }, 3000);
}

name_.addEventListener("input", function () {
  if (this.value.length > 0) {
    showError("name", !validateName(this.value));
  } else {
    showError("name", false);
  }
});

age.addEventListener("input", function () {
  if (this.value.length > 0) {
    showError("age", !validateAge(this.value));
  } else {
    showError("age", false);
  }
});
