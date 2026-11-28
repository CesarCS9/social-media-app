import { apiRequest } from '../api/client.js';
import { saveSession, saveApiKey, clearSession } from '../utils/storage.js';

/**
 * Registers a new user.
 * @param {string} name - The username (letters, numbers and underscore).
 * @param {string} email - The email (must end in @stud.noroff.no).
 * @param {string} password - The password (minimum 8 characters).
 * @returns {Promise<object>} The API response with the new user data.
 * @throws {Error} If the API rejects the registration.
 */

export async function registerUser(name, email, password) {
  return apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
}

/**
 * Logs in a user, saves the session and creates an API key.
 * @param {string} email - The user email.
 * @param {string} password - The user password.
 * @returns {Promise<void>}
 * @throws {Error} If the login fails.
 */

export async function loginUser(email, password) {
  const result = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  const { accessToken, name } = result.data;

  // Save the token first: the next request needs it
  saveSession(accessToken, name);

  const keyResult = await apiRequest('/auth/create-api-key', {
    method: 'POST',
    body: JSON.stringify({ name: 'VibeLine Key' }),
  });

  saveApiKey(keyResult.data.key);
}

/**
 * Logs out the user: clears the session and goes to the login page.
 */
export function logout() {
  clearSession();
  window.location.href = 'login.html';
}
