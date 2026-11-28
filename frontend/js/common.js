// ---- Config and shared data ----
const API = 'http://localhost:5000/api';

const CATEGORIES = ['Technology', 'Lifestyle', 'Education', 'Travel', 'Food', 'Sports', 'Fashion', 'Entertainment', 'Health', 'Other'];

const CATEGORY_IMAGE = {
  Technology: 'images/technology.jpg',
  Lifestyle: 'images/lifestyle.jpg',
  Education: 'images/education.jpg',
  Travel: 'images/travel.jpg',
  Food: 'images/food.jpg',
  Sports: 'images/sports.jpg',
  Fashion: 'images/fashion.jpg',
  Entertainment: 'images/entertainment.jpg',
  Health: 'images/health.jpg',
  Other: 'images/other.jpg',
};

// ---- Icons (Feather-style inline SVG, no external library) ----
const ICONS = {
  feather: '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>',
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  layout: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  'plus-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  'log-in': '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>',
  'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
  'user-plus': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/>',
  tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
  type: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',
  'align-left': '<line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/>',
  send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
};

function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

// Replaces every <span data-icon="name"></span> on the page with its SVG
function hydrateIcons() {
  document.querySelectorAll('[data-icon]').forEach((el) => {
    el.innerHTML = icon(el.dataset.icon);
  });
}

// ---- Session helpers ----
const getToken = () => localStorage.getItem('token');
const getUser = () => JSON.parse(localStorage.getItem('user') || 'null');

function saveSession(data) {
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
}
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  location.href = 'index.html';
}
function requireLogin() {
  if (!getToken()) location.href = 'login.html';
}

// ---- API wrapper ----
async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (getToken()) headers.Authorization = 'Bearer ' + getToken();
  const res = await fetch(API + path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

// ---- Text helpers ----
// Escapes user text so it cannot inject HTML
function esc(text) {
  const d = document.createElement('div');
  d.textContent = text;
  return d.innerHTML;
}
const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

// Each category uses its own local image
function blogImage(b) {
  return CATEGORY_IMAGE[b.category] || CATEGORY_IMAGE.Other;
}

// ---- Blog card ----
function blogCard(b, withDelete = false) {
  const text = b.content.length > 160 ? b.content.slice(0, 160) + '…' : b.content;
  return `
    <article class="card">
      <img class="card-img" src="${blogImage(b)}" alt="${esc(b.category || 'Other')}" loading="lazy" />
      <div class="card-body">
        <span class="badge">${icon('tag')} ${esc(b.category || 'Other')}</span>
        <h3>${esc(b.title)}</h3>
        <div class="meta">${icon('user')} ${esc(b.authorName)} ${icon('calendar')} ${fmtDate(b.createdAt)}</div>
        <p>${esc(text)}</p>
        ${withDelete ? `<div class="actions"><button class="btn danger small" onclick="deleteBlog('${b.id}')">${icon('trash')} Delete</button></div>` : ''}
      </div>
    </article>`;
}

// ---- Theme (light / dark) ----
function applyTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
}
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  localStorage.setItem('theme', current === 'dark' ? 'light' : 'dark');
  applyTheme();
  renderNav();
}

// ---- Navbar (logo, search, links, theme toggle) ----
function renderNav() {
  const el = document.getElementById('nav');
  if (!el) return;

  const user = getUser();
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const q = new URLSearchParams(location.search).get('q') || '';

  const links = user
    ? `
      <a href="index.html">${icon('home')}<span>Home</span></a>
      <a href="dashboard.html">${icon('layout')}<span>Dashboard</span></a>
      <a href="create-blog.html">${icon('plus-circle')}<span>Create Blog</span></a>
      <span class="user-chip">${icon('user')} ${esc(user.name)}</span>
      <button class="link" onclick="logout()">${icon('log-out')}<span>Logout</span></button>`
    : `
      <a href="index.html">${icon('home')}<span>Home</span></a>
      <a href="login.html">${icon('log-in')}<span>Login</span></a>
      <a class="btn small" href="register.html">${icon('user-plus')}<span>Register</span></a>`;

  const toggle = `<button class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle theme">${icon(isDark ? 'sun' : 'moon')}</button>`;

  el.innerHTML = `
    <div class="navbar">
      <div class="inner">
        <a class="logo" href="index.html">${icon('feather')}<span>BlogSpace</span></a>
        <form class="nav-search" action="index.html" method="get">
          ${icon('search')}
          <input type="search" name="q" placeholder="Search blogs..." value="${esc(q)}" />
        </form>
        <nav class="nav-links">${links}${toggle}</nav>
      </div>
    </div>`;
}

applyTheme();
document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  hydrateIcons();
});