/**
 * app.js — Application shell for Eventify
 * Handles navbar, sidebar, footer, theme toggle, and page initialization.
 * @file app.js
 */

// ─────────────────────────────────────────────────────────────
// Theme Management
// ─────────────────────────────────────────────────────────────

function initTheme() {
  const saved = localStorage.getItem('eventify_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('eventify_theme', next);
  // Update toggle icon
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.innerHTML = next === 'dark' ? ICONS.sun() : ICONS.moon();
}

// ─────────────────────────────────────────────────────────────
// Navbar
// ─────────────────────────────────────────────────────────────

function renderNavbar() {
  const base = getBasePath();
  const user = getCurrentUser();
  const theme = localStorage.getItem('eventify_theme') || 'light';
  const path = window.location.pathname;

  const isActive = (page) => {
    if (page === 'index.html') return path.endsWith('index.html') || path.endsWith('/') || path === '';
    return path.includes(page);
  };

  let menuItems = `
    <li><a class="navbar-link ${isActive('index.html') ? 'active' : ''}" href="${base}index.html">Home</a></li>
    <li><a class="navbar-link ${isActive('events.html') ? 'active' : ''}" href="${base}pages/events.html">Events</a></li>
  `;
  if (user) {
    menuItems += `<li><a class="navbar-link ${isActive('dashboard.html') ? 'active' : ''}" href="${base}pages/dashboard.html">Dashboard</a></li>`;
    if (user.role === 'admin') {
      menuItems += `<li><a class="navbar-link ${isActive('admin.html') ? 'active' : ''}" href="${base}pages/admin.html">Admin</a></li>`;
    }
  }

  let actions = `
    <button class="theme-toggle" id="theme-toggle" title="Toggle theme">
      ${theme === 'dark' ? ICONS.sun() : ICONS.moon()}
    </button>
  `;

  if (user) {
    const initial = user.name.charAt(0).toUpperCase();
    actions += `
      <div style="position:relative">
        <button class="profile-btn" id="profile-btn" title="Profile">${initial}</button>
        <div class="profile-dropdown" id="profile-dropdown">
          <div class="dropdown-header">
            <div class="dropdown-avatar">${initial}</div>
            <div class="dropdown-info">
              <div class="name">${user.name}</div>
              <div class="email">${user.email}</div>
            </div>
          </div>
          <a class="dropdown-item" href="${base}pages/dashboard.html">${ICONS.grid()} Dashboard</a>
          <a class="dropdown-item" href="${base}pages/my-registrations.html">${ICONS.list()} My Registrations</a>
          <a class="dropdown-item" href="${base}pages/profile.html">${ICONS.user()} Profile</a>
          <div style="height:1px;background:var(--border-color);margin:4px 0"></div>
          <a class="dropdown-item danger" id="logout-btn">${ICONS.logOut()} Logout</a>
        </div>
      </div>
    `;
  } else {
    actions += `
      <a class="btn btn-ghost btn-sm" href="${base}pages/login.html">Login</a>
      <a class="btn btn-primary btn-sm" href="${base}pages/register.html">Sign Up</a>
    `;
  }

  const navbar = `
    <nav class="navbar" id="navbar">
      <div class="navbar-container container">
        <a class="navbar-brand" href="${base}index.html">Eventify</a>
        <button class="hamburger" id="hamburger" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
        <ul class="navbar-menu" id="navbar-menu">${menuItems}</ul>
        <div class="navbar-actions">${actions}</div>
      </div>
    </nav>
  `;

  const container = document.getElementById('navbar-container');
  if (container) {
    container.innerHTML = navbar;
  } else {
    document.body.insertAdjacentHTML('afterbegin', navbar);
  }

  // — Event listeners —
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navbar-menu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  const profileBtn = document.getElementById('profile-btn');
  const profileDropdown = document.getElementById('profile-dropdown');
  if (profileBtn && profileDropdown) {
    profileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      profileDropdown.classList.toggle('active');
    });
    document.addEventListener('click', () => profileDropdown.classList.remove('active'));
    profileDropdown.addEventListener('click', (e) => e.stopPropagation());
  }

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
  }
}

// ─────────────────────────────────────────────────────────────
// Sidebar
// ─────────────────────────────────────────────────────────────

function renderSidebar() {
  const path = window.location.pathname;
  const dashPages = ['dashboard.html', 'my-registrations.html', 'profile.html'];
  const isAdminPage = path.includes('admin.html');
  const isDashPage = dashPages.some(p => path.includes(p));

  if (!isDashPage && !isAdminPage) return;

  const isActive = (page) => path.includes(page);
  let links = '';

  if (isAdminPage) {
    links = `
      <div class="sidebar-header">Admin Panel</div>
      <a class="sidebar-link active" href="admin.html">${ICONS.grid()} <span>Dashboard</span></a>
      <div class="sidebar-divider"></div>
      <div class="sidebar-header">Navigation</div>
      <a class="sidebar-link" href="dashboard.html">${ICONS.home()} <span>User Dashboard</span></a>
      <a class="sidebar-link" href="events.html">${ICONS.calendar()} <span>Browse Events</span></a>
      <a class="sidebar-link" href="profile.html">${ICONS.settings()} <span>Settings</span></a>
    `;
  } else {
    links = `
      <div class="sidebar-header">Navigation</div>
      <a class="sidebar-link ${isActive('dashboard.html') ? 'active' : ''}" href="dashboard.html">${ICONS.grid()} <span>Dashboard</span></a>
      <a class="sidebar-link ${isActive('my-registrations') ? 'active' : ''}" href="my-registrations.html">${ICONS.list()} <span>My Registrations</span></a>
      <a class="sidebar-link ${isActive('events.html') ? 'active' : ''}" href="events.html">${ICONS.calendar()} <span>Browse Events</span></a>
      <div class="sidebar-divider"></div>
      <a class="sidebar-link ${isActive('profile.html') ? 'active' : ''}" href="profile.html">${ICONS.user()} <span>Profile</span></a>
      <a class="sidebar-link" href="#">${ICONS.settings()} <span>Settings</span></a>
    `;
  }

  const sidebar = `<aside class="sidebar" id="sidebar">${links}</aside>`;
  const container = document.getElementById('sidebar-container');
  if (container) {
    container.innerHTML = sidebar;
  } else {
    const layout = document.querySelector('.dashboard-layout');
    if (layout) layout.insertAdjacentHTML('afterbegin', sidebar);
  }

  // Mobile sidebar toggle
  const dashContent = document.querySelector('.dashboard-content');
  if (dashContent && window.innerWidth <= 768) {
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'btn btn-ghost btn-icon sidebar-toggle';
    toggleBtn.innerHTML = ICONS.grid();
    toggleBtn.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:950;background:var(--primary);color:#fff;border-radius:50%;width:48px;height:48px;box-shadow:var(--shadow-lg);';
    document.body.appendChild(toggleBtn);

    toggleBtn.addEventListener('click', () => {
      const sb = document.getElementById('sidebar');
      if (sb) sb.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      const sb = document.getElementById('sidebar');
      if (sb && sb.classList.contains('active') && !sb.contains(e.target) && e.target !== toggleBtn) {
        sb.classList.remove('active');
      }
    });
  }
}

// ─────────────────────────────────────────────────────────────
// Footer
// ─────────────────────────────────────────────────────────────

function renderFooter() {
  const path = window.location.pathname;
  const dashPages = ['dashboard.html', 'my-registrations.html', 'profile.html', 'admin.html'];
  if (dashPages.some(p => path.includes(p))) return;
  if (path.includes('login.html') || path.includes('register.html')) return;

  const base = getBasePath();
  const footer = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-brand">Eventify</div>
            <p class="footer-description">Your one-stop platform for discovering and registering for amazing events. Connect, learn, and grow with your community.</p>
            <div class="footer-social">
              <a href="#" aria-label="Twitter"><svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg></a>
              <a href="#" aria-label="LinkedIn"><svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></a>
              <a href="#" aria-label="GitHub"><svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.17c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.08-.73.08-.73 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.28-1.23 3.28-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.81 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.19.7.8.58A12 12 0 0 0 12 0z"/></svg></a>
              <a href="#" aria-label="Instagram"><svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
            </div>
          </div>
          <div>
            <h4 class="footer-title">Quick Links</h4>
            <ul class="footer-links">
              <li><a href="${base}index.html">Home</a></li>
              <li><a href="${base}pages/events.html">Events</a></li>
              <li><a href="${base}pages/dashboard.html">Dashboard</a></li>
              <li><a href="#">About Us</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-title">Categories</h4>
            <ul class="footer-links">
              <li><a href="#">Technology</a></li>
              <li><a href="#">Business</a></li>
              <li><a href="#">Arts &amp; Culture</a></li>
              <li><a href="#">Education</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-title">Contact</h4>
            <ul class="footer-links">
              <li>${ICONS.mail()} hello@eventify.com</li>
              <li>${ICONS.phone()} +1 (555) 123-4567</li>
              <li>${ICONS.mapPin()} San Francisco, CA</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2026 Eventify. All rights reserved.</p>
          <div>
            <a href="#">Privacy Policy</a> &middot; <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  `;

  const container = document.getElementById('footer-container');
  if (container) {
    container.innerHTML = footer;
  } else {
    document.body.insertAdjacentHTML('beforeend', footer);
  }
}

// ─────────────────────────────────────────────────────────────
// Init on DOM ready
// ─────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderNavbar();
  renderSidebar();
  renderFooter();
});
