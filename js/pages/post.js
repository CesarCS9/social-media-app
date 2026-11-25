import { protectPage, setupLogout } from '../ui/navigation.js';
import { getPostById } from '../posts/posts.js';

protectPage();
setupLogout();

const params = new URLSearchParams(window.location.search);
const postId = params.get('id');

const message = document.querySelector('#post-message');
const postElement = document.querySelector('#post');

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

    message.textContent = '';
    postElement.hidden = false;
  } catch (error) {
    message.textContent = 'Failed to load post. ' + error.message;
    message.className = 'form-message form-message--error';
  }
}

loadPost();
