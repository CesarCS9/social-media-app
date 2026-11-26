import { getProfile, getProfilePosts } from '../profiles/profiles.js';

getProfile('JayDuv').then(console.log);
getProfilePosts('JayDuv').then(console.log);