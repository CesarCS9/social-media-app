import { protectPage, setupLogout } from '../ui/navigation.js';
import { getPostById, updatePost, deletePost } from '../posts/posts.js';
import { getName } from '../utils/storage.js';

protectPage();
setupLogout();

// ==================== DOM ELEMENTS ====================

const params = new URLSearchParams(window.location.search);
const postId = params.get('id');

const message = document.querySelector('#post-message');
const postElement = document.querySelector('#post');

const ownerActions = document.querySelector('#post-owner-actions');

const editButton = document.querySelector('#edit-button');
const editSection = document.querySelector('#edit-section');
const editTitleInput = document.querySelector('#edit-title');
const editBodyInput = document.querySelector('#edit-body');
const editMessage = document.querySelector('#edit-message');
const cancelButton = document.querySelector('#cancel-button');

const editForm = document.querySelector('#edit-form');
const saveButton = document.querySelector('#save-button');

const deleteButton = document.querySelector('#delete-button');

let currentPost = null;

// ==================== FUNCTIONS ====================

async function loadPost() {
  if (!postId) {
    message.textContent = 'Post ID is missing.';
    message.className = 'form-message form-message--error';
    return;
  }
  try {
    message.textContent = 'Loading post...';
    message.className = 'form-message';

    const post = await getPostById(postId);
    currentPost = post;

    const postTitle = document.getElementById('post-title');
    postTitle.textContent = post.title;

    const postBody = document.getElementById('post-body');
    postBody.textContent = post.body;

    const authorLink = document.getElementById('author-link');
    authorLink.textContent = post.author.name;
    authorLink.href = `profile.html?name=${post.author.name}`;

    const authorAvatar = document.getElementById('author-avatar');
    authorAvatar.src =
      post.author.avatar?.url || 'assets/images/default-avatar.png';

    const postDate = document.getElementById('post-date');
    postDate.textContent = new Date(post.created).toLocaleString('en-GB');

    if (post.author.name === getName()) {
      ownerActions.hidden = false;
    }

    message.textContent = '';
    postElement.hidden = false;
  } catch (error) {
    message.textContent = 'Failed to load post. ' + error.message;
    message.className = 'form-message form-message--error';
  }
}

function openEditForm() {
  editTitleInput.value = currentPost.title;
  editBodyInput.value = currentPost.body || '';
  editMessage.textContent = '';
  editSection.hidden = false;
}

function closeEditForm() {
  editSection.hidden = true;
}

async function handleDelete() {
  if (!confirm('Are you sure you want to delete this post?')) {
    return;
  }

  try {
    deleteButton.disabled = true;
    await deletePost(postId);
    window.location.href = 'index.html'; // Redirect to the main page after deletion
  } catch (error) {
    message.textContent = 'Failed to delete post. ' + error.message;
    message.className = 'form-message form-message--error';
    deleteButton.disabled = false;
  }
}

// ==================== EVENT LISTENERS ====================

editButton.addEventListener('click', openEditForm);
cancelButton.addEventListener('click', closeEditForm);

deleteButton.addEventListener('click', handleDelete);

editForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const title = editTitleInput.value.trim();
  const body = editBodyInput.value.trim();

  try {
    saveButton.disabled = true;
    editMessage.textContent = 'Saving...';
    editMessage.className = 'form-message';

    await updatePost(postId, title, body);
    closeEditForm();
    await loadPost();
  } catch (error) {
    editMessage.textContent = 'Failed to save post. ' + error.message;
    editMessage.className = 'form-message form-message--error';
  } finally {
    saveButton.disabled = false;
  }
});

loadPost();
