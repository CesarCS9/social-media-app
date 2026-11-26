import { protectPage, setupLogout } from '../ui/navigation.js';
import { createPostCard } from '../ui/renderPost.js';
import { createPost, getPosts, searchPosts } from '../posts/posts.js';

protectPage();
setupLogout();

// ============== DOM Elements ==============

const container = document.querySelector('#posts-container');
const feedMessage = document.querySelector('#feed-message');

const postForm = document.querySelector('#post-form');
const postTitleInput = document.querySelector('#post-title');
const postContentInput = document.querySelector('#post-content');
const postMessage = document.querySelector('#post-message');
const postButton = document.querySelector('#post-button');

const searchForm = document.querySelector('#search-form');
const searchInput = document.querySelector('#search-input');

function renderPosts(posts) {
  container.replaceChildren();
  if (posts.length === 0) {
    feedMessage.textContent = 'No posts found.';
    return;
  }

  feedMessage.textContent = '';
  posts.forEach((post) => {
    const postCard = createPostCard(post);
    container.appendChild(postCard);
  });
}

async function loadPosts() {
  try {
    feedMessage.textContent = 'Loading posts...';
    feedMessage.className = 'form-message';

    const posts = await getPosts();
    renderPosts(posts);
  } catch (error) {
    feedMessage.textContent = error.message + ' Please try again later.';
    feedMessage.className = 'form-message form-message--error';
  }
}

loadPosts();

// ============== Event Listeners ==============

postForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const title = postTitleInput.value.trim();
  const body = postContentInput.value.trim();

  try {
    postMessage.textContent = 'Creating post...';
    postMessage.className = 'form-message';
    postButton.disabled = true;

    await createPost(title, body);
    postMessage.textContent = '';
    postForm.reset();
    await loadPosts();
  } catch (error) {
    postMessage.textContent = 'Failed to create post. ' + error.message;
    postMessage.className = 'form-message form-message--error';
  } finally {
    postButton.disabled = false;
  }
});

searchForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const query = searchInput.value.trim();
  if (!query) {
    loadPosts();
    return;
  }

  try {
    feedMessage.textContent = 'Searching posts...';
    feedMessage.className = 'form-message';

    const posts = await searchPosts(query);
    renderPosts(posts);
  } catch (error) {
    feedMessage.textContent = 'Failed to search posts. ' + error.message;
    feedMessage.className = 'form-message form-message--error';
  }
});
