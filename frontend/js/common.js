// ---- Config and shared data ----
const API = '/api';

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
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  alert: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
  'arrow-right': '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  'eye-off': '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',
  sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
  bold: '<path d="M6 4h8a4 4 0 0 1 0 8H6z"/><path d="M6 12h9a4 4 0 0 1 0 8H6z"/>',
  italic: '<line x1="19" y1="4" x2="10" y2="4"/><line x1="14" y1="20" x2="5" y2="20"/><line x1="15" y1="4" x2="9" y2="20"/>',
  list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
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
  if (!getToken()) {
    location.replace('login.html');
    throw new Error('Not logged in: redirecting to login');
  }
}

async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (getToken()) headers.Authorization = 'Bearer ' + getToken();

  let res;
  try {
    res = await fetch(API + path, { ...options, headers });
  } catch (e) {
    throw new Error('Cannot reach the server. Is the backend running?');
  }

  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    // Server sent HTML or plain text (for example a 404 page)
    throw new Error(`Request failed (${res.status}): route not found or server error`);
  }

  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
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


// Safe markdown renderer: escapes HTML first, then converts simple markers
function renderMarkdown(src) {
  let html = esc(src);
  html = html.replace(/!\[([^\]]*)\]\((https?:\/\/[^\s)"]+)\)/g, '<img src="$2" alt="$1" loading="lazy" onerror="this.onerror=null;this.alt=\'Image could not be loaded\';this.removeAttribute(\'src\');" />');
 html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)"]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer nofollow ugc">$1</a>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

  const out = [];
  let list = null; // 'ul' or 'ol' when inside a list

  const closeList = () => {
    if (list) { out.push(`</${list}>`); list = null; }
  };

  for (const line of html.split('\n')) {
    const bullet = line.match(/^- (.*)$/);
    const numbered = line.match(/^\d+\. (.*)$/);

    if (bullet || numbered) {
      const type = bullet ? 'ul' : 'ol';
      if (list !== type) { closeList(); out.push(`<${type}>`); list = type; }
      out.push(`<li>${(bullet || numbered)[1]}</li>`);
    } else {
      closeList();
      if (line.trim() === '') continue; // blank line = paragraph break
      out.push(`<p>${line}</p>`);
    }
  }
  closeList();
  return out.join('');
}

// New blogs are HTML from the editor. Old test blogs are markdown.
function renderContent(src) {
  if (/<\/?[a-z][\s\S]*>/i.test(src)) {
    if (!window.DOMPurify) return esc(src);
    if (!window._linkHookAdded) {
      DOMPurify.addHook('afterSanitizeAttributes', (node) => {
        if (node.tagName === 'A') {
          node.setAttribute('target', '_blank');
          node.setAttribute('rel', 'noopener noreferrer nofollow ugc');
        }
      });
      window._linkHookAdded = true;
    }
    return DOMPurify.sanitize(src);
  }
  return renderMarkdown(src);
}
// Plain-text preview for cards. Works for both HTML (new blogs) and markdown (old test blogs).
function plainPreview(src, max = 160) {
  const spaced = String(src).replace(/<br\s*\/?>|<\/(p|li|div)>/gi, ' ');
  let text = new DOMParser().parseFromString(spaced, 'text/html').body.textContent || '';
  text = text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*|\*/g, '')
    .replace(/^- /gm, '')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > max ? text.slice(0, max) + '…' : text;
}

// Shows a spinner on the "Read more" link while the next page opens
function markLoading(el) {
  const target = el.querySelector('.read-more');
  if (!target || target.classList.contains('is-loading')) return;
  target.classList.add('is-loading');
  target.textContent = 'Opening…';
}

// ---- Blog card ----
function blogCard(b, withDelete = false) {
  const isDraft = b.status === 'draft';
    const badge = `<span class="badge">${icon('tag')} ${esc(b.category || 'Other')}</span>`;


  const stats = isDraft ? '' : `
            <span>${icon('eye')} ${b.views || 0}</span>
            <span>${icon('heart')} ${b.likesCount || 0}</span>`;

  const readMore = isDraft
    ? ''
    : `<span class="read-more">Read more ${icon('arrow-right')}</span>`;

  const draftCorner = isDraft
    ? `<span class="draft-corner">${icon('file-text')} Draft</span>`
    : '';

  const link = isDraft
    ? `<div class="card-link">`
    : `<a class="card-link" href="blog.html?id=${encodeURIComponent(b.id)}" onclick="markLoading(this)">`;
  const linkEnd = isDraft ? `</div>` : `</a>`;

  const actions = withDelete
    ? `<div class="card-actions">
         ${isDraft ? `<a class="btn small" href="edit-blog.html?id=${encodeURIComponent(b.id)}">${icon('send')} Publish</a>` : `<a class="btn outline small" href="edit-blog.html?id=${encodeURIComponent(b.id)}">${icon('pencil')} Edit</a>`}
         <button class="btn danger small" onclick="deleteBlog('${b.id}')">${icon('trash')} Delete</button>
       </div>`
    : '';

  return `
    <article class="card">
      ${link}
        <img class="card-img" src="${b.featuredImage || blogImage(b)}" alt="${esc(b.title)}" loading="lazy" />
        ${draftCorner}
        <div class="card-body">
          ${badge}
          <h3>${esc(b.title)}</h3>
          <div class="meta">
            <span>${icon('user')} ${esc(b.authorName)}</span>
            <span>${icon('calendar')} ${fmtDate(b.publishedAt || b.createdAt)}</span>
          </div>
            <p>${esc(plainPreview(b.content))}</p>
          ${readMore}
        </div>
      ${linkEnd}
      ${actions}
    </article>`;
}

// Puts a button into a loading state (spinner, disabled) and back
function setLoading(btn, on) {
  if (!btn) return;
  btn.classList.toggle('is-loading', on);
  btn.disabled = on;
}

// Shows a "Remove image" button when the mouse hovers over an inserted image
function setupImageRemoval(editor) {
  let tip = null;
  let target = null;
  let hideTimer = null;

  function ensureTip() {
    if (tip) return tip;
    tip = document.createElement('button');
    tip.type = 'button';
    tip.className = 'img-remove';
       tip.textContent = 'Remove image';
    tip.addEventListener('mouseenter', () => clearTimeout(hideTimer));
    tip.addEventListener('mouseleave', scheduleHide);
    tip.addEventListener('mousedown', (ev) => ev.preventDefault());
    tip.addEventListener('click', () => {
      if (target) {
        target.remove();
        editor.dispatchEvent(new Event('input'));
      }
      hide();
    });
    document.body.appendChild(tip);
    hydrateIcons();
    return tip;
  }

  function show(img) {
    clearTimeout(hideTimer);
    const t = ensureTip();
    target = img;
    const r = img.getBoundingClientRect();
    t.style.top = `${window.scrollY + r.top + 8}px`;
    t.style.left = `${window.scrollX + r.left + 8}px`;
    t.hidden = false;
  }

  function hide() {
    if (tip) tip.hidden = true;
    target = null;
  }

  function scheduleHide() {
    hideTimer = setTimeout(hide, 200);
  }

  editor.addEventListener('mouseover', (e) => {
    const img = e.target.closest && e.target.closest('img');
    if (img && editor.contains(img)) show(img);
  });
  editor.addEventListener('mouseleave', scheduleHide);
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
// Same footer text on every page
function renderFooter() {
  document.querySelectorAll('footer').forEach((f) => {
    f.innerHTML = `
      <div class="footer-copy">© 2026 BlogSpace</div>
      <div class="footer-credit">Created by <span class="footer-name">Nasfa Hathun J</span></div>`;
  });
}

// A spacer in the normal page flow, the same height as the fixed navbar
function syncNavSpacer() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  let spacer = document.getElementById('nav-spacer');
  if (!spacer) {
    spacer = document.createElement('div');
    spacer.id = 'nav-spacer';
    document.getElementById('nav').after(spacer);
  }
  spacer.style.height = nav.getBoundingClientRect().height + 'px';
}
window.addEventListener('resize', syncNavSpacer);
window.addEventListener('load', syncNavSpacer);

// Navbar avatar: picture if set, otherwise the first letter of the user's name
function navAvatarHtml(name, avatar) {
  if (avatar) return `<img class="nav-avatar" src="${avatar}" alt="Profile" />`;
  const initial = (name || '?').trim().charAt(0).toUpperCase();
  return `<span class="nav-avatar nav-avatar-initial">${esc(initial)}</span>`;
}

// Fetches the latest avatar from the server and updates the navbar circle
async function loadNavAvatar() {
  const slot = document.getElementById('nav-avatar-slot');
  if (!slot || !getToken()) return;
  try {
    const p = await api('/auth/me');
    slot.innerHTML = navAvatarHtml(p.name, p.avatar);
    const stored = getUser() || {};
    if (p.name && stored.name !== p.name) {
      localStorage.setItem('user', JSON.stringify({ ...stored, name: p.name }));
    }
  } catch (e) {
    // Keep the initial letter if the request fails
  }
}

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
      <a class="nav-avatar-link" href="profile.html" title="My profile" id="nav-avatar-slot">${navAvatarHtml(user.name, '')}</a>
      <button class="link" onclick="logout()">${icon('log-out')}<span>Logout</span></button>`
    : `
      <a href="index.html">${icon('home')}<span>Home</span></a>
      <a href="login.html">${icon('log-in')}<span>Login</span></a>
      <a class="btn small" href="register.html">${icon('user-plus')}<span>Register</span></a>`;

  const toggle = `<button class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle theme">${icon(isDark ? 'sun' : 'moon')}</button>`;
  const bell = user
    ? `<div class="notif-wrap">
         <button type="button" class="theme-toggle notif-btn" id="notif-btn" aria-label="Notifications">${icon('bell')}<span class="notif-dot" id="notif-dot" hidden></span></button>
         <div class="notif-panel" id="notif-panel" hidden>
           <div class="notif-head"><span>Notifications</span><button type="button" class="notif-mark" id="notif-mark">Mark all read</button></div>
           <div id="notif-list"><p class="notif-empty">Loading…</p></div>
         </div>
       </div>`
    : '';

  el.innerHTML = `
    <div class="navbar">
      <div class="inner">
        <a class="logo" href="index.html">${icon('feather')}<span>BlogSpace</span></a>
        <form class="nav-search" action="index.html" method="get">
          ${icon('search')}
          <input type="search" name="q" placeholder="Search blogs..." value="${esc(q)}" />
        </form>
        <nav class="nav-links">${links}${bell}${toggle}</nav>
      </div>
    </div>`;

  if (user) loadNavAvatar();
  syncNavSpacer();
  }



// ---- Notifications ----
async function loadNotifications() {
  const list = document.getElementById('notif-list');
  if (!getToken() || !list) return;
  try {
    const { unread, items } = await api('/blogs/notifications/mine');
    const dot = document.getElementById('notif-dot');
    if (dot) dot.hidden = unread === 0;

    list.innerHTML = items.length
      ? items.map((n) => `
          <a class="notif-item ${n.read ? '' : 'unread'}" href="blog.html?id=${encodeURIComponent(n.blogId)}">
            <span class="notif-text"><strong>${esc(n.actorName)}</strong> ${n.type === 'like' ? 'liked' : 'commented on'} <em>${esc(n.blogTitle)}</em></span>
            <span class="notif-time">${fmtDate(n.createdAt)}</span>
          </a>`).join('')
      : '<p class="notif-empty">No notifications yet.</p>';
  } catch (e) {
    list.innerHTML = `<p class="notif-empty">${esc(e.message)}</p>`;
  }
}

// Bell toggle and "Mark all read" (one delegated listener for the whole page)
document.addEventListener('click', async (e) => {
  const bell = e.target.closest('#notif-btn');
  const panel = document.getElementById('notif-panel');

  if (e.target.closest('#notif-mark')) {
    e.stopPropagation();
    try {
      await api('/blogs/notifications/read', { method: 'POST' });
      document.getElementById('notif-list').innerHTML =
        '<p class="notif-empty">No notifications yet.</p>';
      document.getElementById('notif-dot').hidden = true;
      document.getElementById('notif-panel').hidden = true;
    } catch (err) {
      document.getElementById('notif-list').innerHTML =
        `<p class="notif-empty">${esc(err.message)}</p>`;
    }
    return;
  }
  if (bell && panel) {
    e.stopPropagation();
    panel.hidden = !panel.hidden;
    return;
  }
  if (panel && !panel.hidden && !e.target.closest('#notif-panel')) {
    panel.hidden = true;
  }
});

applyTheme();

document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderFooter();
  syncNavSpacer();
  hydrateIcons();
  if (getUser()) loadNotifications();
});

// Adds an eye button to a password input so the user can show or hide it
function addPasswordToggle(input) {
  const wrap = input.parentElement;
  wrap.classList.add('pw-wrap');

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'pw-toggle';
  btn.setAttribute('aria-label', 'Show password');
  btn.innerHTML = icon('eye');
  wrap.appendChild(btn);

  btn.addEventListener('click', () => {
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.innerHTML = icon(show ? 'eye-off' : 'eye');
    btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  });
}
