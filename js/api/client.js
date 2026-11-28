'use strict';

import { getToken, getApiKey } from '../utils/storage.js';

const BASE_URL = 'https://v2.api.noroff.dev';

export async function apiRequest(endpoint, options = {}) {
  const headers = { 'Content-Type': 'application/json' };

  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const apiKey = getApiKey();
  if (apiKey) {
    headers['X-Noroff-API-Key'] = apiKey;
  }

  const response = await fetch(BASE_URL + endpoint, { ...options, headers });

  // DELETE returns 204 (success with no body), so there is no JSON to read
  if (response.status === 204) {
    return null;
  }

  const result = await response.json();

  if (!response.ok) {
    const message = result.errors?.[0]?.message || 'Something went wrong.';
    throw new Error(message);
  }

  return result;
}
