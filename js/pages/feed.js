import { getPosts } from '../posts/posts.js';
import { createPostCard } from '../ui/renderPost.js';

const container = document.querySelector('#posts-container');

getPosts().then((posts) => {
  container.append(createPostCard(posts[0]));
});
