function validateForm() {

  let password =
    document.getElementById("password").value;

  let confirmPassword =
    document.getElementById("confirmPassword").value;

  let pattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&*!]).{8,}$/;

  if (!pattern.test(password)) {
    alert(
      "Password must contain:\n\n" +
      "• Minimum 8 characters\n" +
      "• One uppercase letter\n" +
      "• One lowercase letter\n" +
      "• One number\n" +
      "• One special character"
    );
    return;
  }

  if (password !== confirmPassword) {
    document.getElementById("message").innerHTML =
      "❌ Passwords do not match";
    return;
  }

  document.getElementById("message").innerHTML =
    "✅ Password Matched";

  alert("Validation Form Submitted Successfully!");
}