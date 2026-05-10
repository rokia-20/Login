
var loginEmailInput = document.getElementById("loginEmail");
var loginPasswordInput = document.getElementById("loginPassword");
var loginMessage = document.getElementById("loginMessage");

function login() {
  var email = loginEmailInput.value.trim();
  var password = loginPasswordInput.value.trim();

  var users = [];
  if (localStorage.getItem("users") != null) {
    users = JSON.parse(localStorage.getItem("users"));
  }

  var foundUser = users.find(function (user) {
    return user.Email.toLowerCase() === email.toLowerCase() && user.Password === password;
  });

  if (foundUser) {
    loginMessage.textContent = "Login successful!";
    loginMessage.classList.remove("text-danger");
    loginMessage.classList.add("text-success");

    localStorage.setItem("loggedInUser", JSON.stringify(foundUser));

    setTimeout(function () {
      window.location.href = "./pages/welcome.html";
    }, 1000);
  } else {
    loginMessage.textContent = "Invalid email or password.";
    loginMessage.classList.remove("text-success");
    loginMessage.classList.add("text-danger");
  }
}