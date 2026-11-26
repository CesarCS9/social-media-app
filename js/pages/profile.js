import { protectPage, setupLogout } from '../ui/navigation.js';
import { getName } from '../utils/storage.js';
import { getProfile, getProfilePosts } from '../profiles/profiles.js';
import { createPostCard  } from '../ui/renderPost.js';

protectPage();
setupLogout();

const params = new URLSearchParams(window.location.search);
const profileName = params.get('name') || getName();

// ============== DOM Elements ==============

const profileMessage = document.querySelector('#profile-message');
const profileInfo = document.querySelector('#profile-info');
const profileContent = document.querySelector('#profile-content');

const profileAvatar = document.querySelector('#profile-avatar');
const profileTitle = document.querySelector('#profile-name');
const profileUsername = document.querySelector('#profile-username');
const postsCount = document.querySelector('#posts-count');
const followingCount = document.querySelector('#following-count');
const followersCount = document.querySelector('#followers-count');
const profileBio = document.querySelector('#profile-bio');

const postsMessage = document.querySelector('#posts-message');
const profilePosts = document.querySelector('#profile-posts');

async function loadProfile() {
  try {
    profileMessage.textContent = 'Loading profile...';
    profileMessage.className = 'form-message';

    const profile = await getProfile(profileName);

    profileAvatar.src =
      profile.avatar?.url || 'assets/images/default-avatar.png';
    profileTitle.textContent = profile.name;
    profileUsername.textContent = '@' + profile.name;
    postsCount.textContent = profile._count.posts;
    followingCount.textContent = profile._count.following;
    followersCount.textContent = profile._count.followers;
    profileBio.textContent =
      profile.bio || 'This user has not written a bio yet.';

    profileMessage.textContent = '';

    profileInfo.hidden = false;
    profileContent.hidden = false;
  } catch (error) {
    profileMessage.textContent = 'Failed to load profile. ' + error.message;
    profileMessage.className = 'form-message form-message--error';
  }
}

async function loadProfilePosts() {
    try {
        postsMessage.textContent = 'Loading posts...';
        postsMessage.className = 'form-message';

        const posts = await getProfilePosts(profileName);

        profilePosts.innerHTML = '';
        if (posts.length === 0) {
            postsMessage.textContent = 'No posts found.';
            return;
        } else {
            postsMessage.textContent = '';
            posts.forEach(post => {
                profilePosts.appendChild(createPostCard(post));
            });
        }

    } catch (error) {
        postsMessage.textContent = 'Failed to load posts. ' + error.message;
        postsMessage.className = 'form-message form-message--error';
    }
}

loadProfile();
loadProfilePosts();
