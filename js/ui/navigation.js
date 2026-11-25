import { isLoggedIn } from '../utils/storage.js';
import { logout } from '../auth/auth.js';

/**
 * Redirects to the login page if there is no active session
 */
export function protectPage() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
  }
}

/**
 * Makes the logout button work
 */
export function setupLogout() {
  const logoutButton = document.querySelector('#logout');
  if (logoutButton) {
    logoutButton.addEventListener('click', () => {
      logout();
    });
  }
}
