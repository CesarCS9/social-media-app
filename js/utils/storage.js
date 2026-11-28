'use strict';

const TOKEN_KEY = 'token';
const NAME_KEY = 'name';
const API_KEY_KEY = 'apiKey';

/**
 * Saves the user session in localStorage
 * @param {string} token - the access token returned by the API
 * @param {string} name - The username
 * */

export function saveSession(token, name) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(NAME_KEY, name);
}

/**
 * Save the API key in localStorage
 * @param {string} key - The API key returned by the API.
 */

export function saveApiKey(key) {
  localStorage.setItem(API_KEY_KEY, key);
}

/**
 * Gets the saved API key.
 * @returns {string|null} The API key, or null if there is none.
 */
export function getApiKey() {
  return localStorage.getItem(API_KEY_KEY);
}

/**
 * Gets the saved access token
 * @returns {string|null} The token or null if there is no session
 */

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Gets the saved username.
 * @returns {string|null} The username, or null if there is no session.
 */
export function getName() {
  return localStorage.getItem(NAME_KEY);
}

/**
 * Check whether a user is logged in
 * @returns {boolean} True if there is a token saved
 */

export function isLoggedIn() {
  return getToken() !== null;
}

/**
 * Removes all session data (When user logout)
 */

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(NAME_KEY);
  localStorage.removeItem(API_KEY_KEY);
}
