var signinNameInput = document.getElementById("signinName");
var signinEmailInput = document.getElementById("signinEmail");
var signinPasswordInput = document.getElementById("signinPassword");
var signupMessage = document.getElementById("signupMessage");

var users = [];
if (localStorage.getItem("users") != null) {
  users = JSON.parse(localStorage.getItem("users"));
}

function validate(element) {
  var regex = {
    signinName: /^[A-Za-z ]{3,30}$/,
    signinEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    signinPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  };

  if (element.value.trim() === "") {
    element.classList.remove("is-valid", "is-invalid");
    element.nextElementSibling.classList.add("d-none");
    return;
  }

  if (regex[element.id].test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    element.nextElementSibling.classList.remove("d-none");
  }
}

function signup() {
  validate(signinNameInput);
  validate(signinEmailInput);
  validate(signinPasswordInput);

  if (
    signinNameInput.classList.contains("is-valid") &&
    signinEmailInput.classList.contains("is-valid") &&
    signinPasswordInput.classList.contains("is-valid")
  ) {
    for (var i = 0; i < users.length; i++) {
      if (users[i].Email.toLowerCase() === signinEmailInput.value.toLowerCase()) {
        signupMessage.textContent = "Email already exists.";
        signupMessage.classList.remove("text-success");
        signupMessage.classList.add("text-danger");
        return;
      }
    }

    var NewUser = {
      Name: signinNameInput.value,
      Email: signinEmailInput.value,
      Password: signinPasswordInput.value
    };

    users.push(NewUser);
    localStorage.setItem("users", JSON.stringify(users));

    signupMessage.textContent = "Signup successful!";
    signupMessage.classList.remove("text-danger");
    signupMessage.classList.add("text-success");

    setTimeout(function () {
      window.location.href = "./../index.html";
    }, 1000);
  } else {
    signupMessage.textContent = "Please fill out all fields correctly.";
    signupMessage.classList.remove("text-success");
    signupMessage.classList.add("text-danger");
  }
}
document.addEventListener("DOMContentLoaded", function () {
  if (signinNameInput && signinEmailInput && signinPasswordInput) {
    validate(signinNameInput);
    validate(signinEmailInput);
    validate(signinPasswordInput);
  }
});
