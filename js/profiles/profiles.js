import { apiRequest } from '../api/client.js';

/**
 * Gets a profile by name, including its followers
 * @param {string} name - The profile username
 * @returns {Promise<Object>} The profile data
 * @throws {Error} If the profile does not exist or request fails
 */
export async function getProfile(name) {
  const result = await apiRequest(`/social/profiles/${name}?_followers=true`);
  return result.data;
}

/**
 * Gets all the posts written by a profile, including the author data
 * @param {string} name - The profile username
 * @returns {Promise<Array>} The list of posts
 * @throws {Error} If the request fails
 */
export async function getProfilePosts(name) {
  const result = await apiRequest(
    `/social/profiles/${name}/posts?_author=true`,
  );
  return result.data;
}
