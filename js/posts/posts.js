import { apiRequest } from '../api/client.js';

/**
 * Gets all posts, newest first, including the author data
 */
export async function getPosts() {
  const result = await apiRequest('/social/posts?_author=true');
  return result.data;
}

/**
 * Create a new post
 */
export async function createPost(title, body) {
  const result = await apiRequest('/social/posts', {
    method: 'POST',
    body: JSON.stringify({ title, body }),
  });
  return result.data;
}

/**
 * Gets a single post by ids, including the author data
 */
export async function getPostById(id) {
  const result = await apiRequest(`/social/posts/${id}?_author=true`);
  return result.data;
}

/**
 * Search posts by title or body
 */
export async function searchPosts(query) {
  const result = await apiRequest(
    `/social/posts/search?q=${encodeURIComponent(query)}&_author=true`,
  );
  return result.data;
}

/**
 * Updates the title and body of a post
 * @param {string} id - The ID of the post to update
 * @param {string} title - The new title of the post
 * @param {string} body - The new body of the post
 * @returns {Promise<Object>} The updated post data
 * @throws {Error} If the update fails
 */
export async function updatePost(id, title, body) {
  const result = await apiRequest(`/social/posts/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ title, body }),
  });
  return result.data;
}

/**
 * Delete a post
 * @param {string} id - The ID of the post to delete
 * @returns {Promise<void>} 
 * @throws {Error} If the delete fails
 */
export async function deletePost(id) {
  await apiRequest(`/social/posts/${id}`, {
    method: 'DELETE',
  });
}
