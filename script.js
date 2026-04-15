
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("signupForm");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const inputs = document.querySelectorAll("input");
    const password = inputs[2].value;
    const confirmPassword = inputs[3].value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Go to next page
    window.location.href = "success.html";
  });
});