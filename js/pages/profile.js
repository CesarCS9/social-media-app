import { protectPage, setupLogout } from '../ui/navigation.js';
import { getName } from '../utils/storage.js';
import {
  getProfile,
  getProfilePosts,
  followProfile,
  unfollowProfile,
} from '../profiles/profiles.js';
import { createPostCard } from '../ui/renderPost.js';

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

const tabPostsButton = document.getElementById('tab-posts');
const tabBioButton = document.getElementById('tab-about');
const panelPosts = document.querySelector('#panel-posts');
const panelAbout = document.querySelector('#panel-about');

const followButton = document.getElementById('follow-button');

let isFollowing = false;

// ==================== FUNCTIONS ====================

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

    if (profileName !== getName()) {
      followButton.hidden = false;
      isFollowing =
        profile.followers?.some((follower) => follower.name === getName()) ||
        false;
      updateFollowButton();
    }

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
      posts.forEach((post) => {
        profilePosts.appendChild(createPostCard(post));
      });
    }
  } catch (error) {
    postsMessage.textContent = 'Failed to load posts. ' + error.message;
    postsMessage.className = 'form-message form-message--error';
  }
}

function updateFollowButton() {
  if (isFollowing) {
    followButton.textContent = 'Unfollow';
  } else {
    followButton.textContent = 'Follow';
  }
  followButton.setAttribute('aria-pressed', isFollowing);
}

async function handleFollowClick() {
  try {
    followButton.disabled = true;

    if (isFollowing) {
      await unfollowProfile(profileName);
    } else {
      await followProfile(profileName);
    }
    await loadProfile();
  } catch (error) {
    profileMessage.textContent =
      'Failed to update follow status. ' + error.message;
    profileMessage.className = 'form-message form-message--error';
  } finally {
    followButton.disabled = false;
  }
}

function showPostsTab() {
  panelPosts.hidden = false;
  panelAbout.hidden = true;

  tabPostsButton.classList.add('tabs__button--active');
  tabBioButton.classList.remove('tabs__button--active');

  tabPostsButton.setAttribute('aria-selected', 'true');
  tabBioButton.setAttribute('aria-selected', 'false');
}

function showBioTab() {
  panelPosts.hidden = true;
  panelAbout.hidden = false;

  tabPostsButton.classList.remove('tabs__button--active');
  tabBioButton.classList.add('tabs__button--active');
  tabPostsButton.setAttribute('aria-selected', 'false');
  tabBioButton.setAttribute('aria-selected', 'true');
}

// ==================== EVENT LISTENERS ====================

followButton.addEventListener('click', handleFollowClick);

tabPostsButton.addEventListener('click', showPostsTab);
tabBioButton.addEventListener('click', showBioTab);

loadProfile();
loadProfilePosts();
