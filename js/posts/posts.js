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
