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

/**
 * Follows a profile.
 * @param {string} name - The username of the profile to follow.
 * @returns {Promise<object>} The API response.
 * @throws {Error} If the request fails.
 */
export async function followProfile(name) {
  const result = await apiRequest(`/social/profiles/${name}/follow`, {
    method: 'PUT',
  });
  return result.data;
}

/**
 * Unfollows a profile.
 * @param {string} name - The username of the profile to unfollow.
 * @returns {Promise<object>} The API response.
 * @throws {Error} If the request fails.
 */
export async function unfollowProfile(name) {
  const result = await apiRequest(`/social/profiles/${name}/unfollow`, {
    method: 'PUT',
  });
  return result.data;
}

/**
 * Updates the bio and, optionally, the avatar of a profile.
 * @param {string} name - The username of the profile to update.
 * @param {string} bio - The new bio of the profile.
 * @param {string} [avatarUrl] - The new avatar URL (empty to keep the current one).
 * @returns {Promise<object>} The updated profile data.
 * @throws {Error} If the request fails.
 */
export async function updateProfile(name, bio, avatarUrl) {
  const body = { bio };
  if (avatarUrl) {
    body.avatar = { url: avatarUrl, alt: `${name}'s avatar` };
  }
  const result = await apiRequest(`/social/profiles/${name}`, {
    method: 'PUT',
    body: JSON.stringify(body),
  });
  return result.data;
}
