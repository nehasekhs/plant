// src/utils/userId.js
export function getUserId() {
  let uid = localStorage.getItem('uid');
  if (!uid) {
    uid = 'u_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem('uid', uid);
  }
  return uid;
}
