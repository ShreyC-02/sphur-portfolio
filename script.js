// Handle login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (username === "shreya" && password === "1234") {
      sessionStorage.setItem("loggedIn", "true"); // Save session
      window.location.href = "dashboard.html";    // Redirect
    } else {
      error.textContent = "Invalid username or password!";
    }
  });
}

// Protect dashboard
if (window.location.pathname.includes("dashboard.html")) {
  if (sessionStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
  }
}

// Logout
function logout() {
  sessionStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}
