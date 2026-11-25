/**
 * Creates the HTML card for a post
 * @param {object} post - A post from the API with the author data
 * @returns {HTMLElement} The HTML element representing the post card
 */
export function createPostCard(post) {
  const card = document.createElement('article');
  card.className = 'post-card';

  const header = document.createElement('div');
  header.className = 'post-card__header';
  card.appendChild(header);

  const avatar = document.createElement('img');
  avatar.className = 'post-card__avatar';
  avatar.src = post.author.avatar?.url || 'assets/images/default-avatar.png';
  avatar.alt = `${post.author.name}'s avatar`;
  header.appendChild(avatar);

  const div = document.createElement('div');
  header.appendChild(div);

  const authorName = document.createElement('a');
  authorName.className = 'post-card__author-name';
  authorName.href = `profile.html?name=${post.author.name}`;
  authorName.textContent = post.author.name;
  div.appendChild(authorName);

  const cardDate = document.createElement('p');
  cardDate.className = 'post-card__date';
  cardDate.textContent = new Date(post.created).toLocaleDateString('en-GB');
  div.appendChild(cardDate);

  const title = document.createElement('h2');
  title.className = 'post-card__title';
  card.appendChild(title);

  const titleLink = document.createElement('a');
  titleLink.href = `post.html?id=${post.id}`;
  titleLink.textContent = post.title;
  title.appendChild(titleLink);

  const bodyText = document.createElement('p');
  bodyText.className = 'post-card__body';
  bodyText.textContent = post.body;
  card.appendChild(bodyText);

  return card;
}
