import { loginUser } from '../auth/auth.js';

const form = document.getElementById('login-form');
const message = document.getElementById('login-message');
const button = document.getElementById('login-button');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const email = form.email.value.trim();
  const password = form.password.value;

  try {
    // Disable the button so the user can't submit twice while the request is running
    button.disabled = true;
    message.textContent = 'Logging in...';
    message.className = 'form-message';

    await loginUser(email, password);
    window.location.href = 'index.html';
  } catch (error) {
    message.textContent = 'Login failed: ' + error.message;
    message.className = 'form-message form-message--error';
    // Enable the button again so the user can try again if something goes wrong
    button.disabled = false;
  }
});
