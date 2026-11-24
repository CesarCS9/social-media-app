
import { registerUser } from "../auth/auth.js";

const form = document.querySelector("#register-form");
const message = document.querySelector("#register-message");
const button = document.querySelector('#register-button');

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value.trim();
  const confirmPassword = form.confirmPassword.value;

  if (password !== confirmPassword) {
    message.textContent = "Passwords do not match.";
    message.className = "form-message form-message--error";
    return;
  }

  try {
    await registerUser(name, email, password);

    // Disable button prevents duplicate submissions during the redirect delay
    button.disabled = true;
    message.textContent = "Account created! Redirecting to log in...";
    message.className = "form-message form-message--success";

    setTimeout(() => {
      window.location.href = "login.html";
    }, 2000);

  } catch (error) {
    message.textContent = error.message;
    message.className = "form-message form-message--error";
  }
});
