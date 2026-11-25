import { protectPage, setupLogout } from '../ui/navigation.js';
import { getPosts } from '../posts/posts.js';
import { createPostCard } from '../ui/renderPost.js';

protectPage();
setupLogout();

const container = document.querySelector('#posts-container');
const feedMessage = document.querySelector('#feed-message');

async function loadPosts() {
  try {
    feedMessage.textContent = 'Loading posts...';

    const posts = await getPosts();
    container.innerHTML = '';
    if (posts.length === 0) {
      feedMessage.textContent = 'No posts available.';
    } else {
      feedMessage.textContent = '';
      posts.forEach((post) => {
        const postCard = createPostCard(post);
        container.appendChild(postCard);
      });
    }
  } catch (error) {
    feedMessage.textContent = error.message + ' Please try again later.';
  }
}

loadPosts();
