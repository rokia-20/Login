document.addEventListener("DOMContentLoaded", function () {
    var welcome = document.getElementById("hiUsername");
    var loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  
    if (loggedInUser && loggedInUser.Name) {
      welcome.textContent = "Welcome " + loggedInUser.Name + "!";
    } else {

      window.location.href = "./index.html";
    }
  });
  