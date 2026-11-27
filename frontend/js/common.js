// ---- Shared helpers used by every page ----
const API = 'http://localhost:5000/api';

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

// Wrapper around fetch: adds JSON headers + token, throws readable errors
async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (getToken()) headers.Authorization = 'Bearer ' + getToken();
  const res = await fetch(API + path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

// Prevent XSS when inserting user text into HTML
function esc(text) {
  const d = document.createElement('div');
  d.textContent = text;
  return d.innerHTML;
}
const fmtDate = (iso) => new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

function blogCard(b, withDelete = false) {
  return `
    <article class="card">
      <h3>${esc(b.title)}</h3>
      <div class="meta">By ${esc(b.authorName)} • ${fmtDate(b.createdAt)}</div>
      <p>${esc(b.content.length > 220 ? b.content.slice(0, 220) + '…' : b.content)}</p>
      ${withDelete ? `<div class="actions"><button class="btn danger small" onclick="deleteBlog('${b.id}')">Delete</button></div>` : ''}
    </article>`;
}

// ---- Theme (light / dark) ----
function applyTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
}
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', next);
  applyTheme();
  renderNav();
}
const ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

function renderNav() {
  const user = getUser();
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  let links;

  if (user) {
    links = `
      <a href="index.html">Home</a>
      <a href="dashboard.html">Dashboard</a>
      <a href="create-blog.html">Create Blog</a>
      <button class="link" onclick="logout()">Logout (${esc(user.name)})</button>`;
  } else {
    links = `
      <a href="index.html">Home</a>
      <a href="login.html">Login</a>
      <a class="btn small" href="register.html">Register</a>`;
  }

  const toggle = `<button class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle theme">${isDark ? ICON_SUN : ICON_MOON}</button>`;

  document.getElementById('nav').innerHTML =
    `<div class="navbar"><div class="inner"><a class="logo" href="index.html">✍️ BlogSpace</a><nav class="nav-links">${links}${toggle}</nav></div></div>`;
}

applyTheme();
document.addEventListener('DOMContentLoaded', renderNav);
