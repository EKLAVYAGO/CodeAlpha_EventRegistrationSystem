/**
 * dashboard.js — User Dashboard, My Registrations, and Profile logic.
 * Detects which page is active and initialises accordingly.
 * @file dashboard.js
 */

document.addEventListener('DOMContentLoaded', () => {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
    return;
  }

  const path = window.location.pathname;
  if (path.includes('dashboard.html'))        initDashboard();
  else if (path.includes('my-registrations')) initMyRegistrations();
  else if (path.includes('profile.html'))     initProfile();
});

// ═════════════════════════════════════════════════════════════
//  DASHBOARD PAGE
// ═════════════════════════════════════════════════════════════

async function initDashboard() {
  const main = document.getElementById('dashboard-main');
  if (!main) return;

  const user = getCurrentUser();
  const registrations = await API.getRegistrations(user.id);
  const confirmed = registrations.filter(r => r.status === 'confirmed');
  const cancelled = registrations.filter(r => r.status === 'cancelled');
  const upcoming = confirmed.filter(r => r.event && new Date(r.event.date) >= new Date());
  const past = confirmed.filter(r => r.event && new Date(r.event.date) < new Date());

  main.innerHTML = `
    <!-- Welcome Card -->
    <div class="welcome-card animate-fadeIn">
      <h2>Welcome back, ${user.name}! 👋</h2>
      <p>Here's what's happening with your events.</p>
      <div class="welcome-card-shape"></div>
      <div class="welcome-card-shape" style="width:80px;height:80px;right:60px;bottom:40px;"></div>
    </div>

    <!-- Stats -->
    <div class="dashboard-grid animate-fadeInUp">
      <div class="stats-card">
        <div class="stats-card-icon" style="background:rgba(99,91,255,0.12);color:var(--primary);">${ICONS.calendar()}</div>
        <div class="stats-card-info">
          <h3>${registrations.length}</h3>
          <p>Total Registrations</p>
        </div>
      </div>
      <div class="stats-card">
        <div class="stats-card-icon" style="background:rgba(16,185,129,0.12);color:var(--success);">${ICONS.clock()}</div>
        <div class="stats-card-info">
          <h3>${upcoming.length}</h3>
          <p>Upcoming Events</p>
        </div>
      </div>
      <div class="stats-card">
        <div class="stats-card-icon" style="background:rgba(139,92,246,0.12);color:#8b5cf6;">${ICONS.check()}</div>
        <div class="stats-card-info">
          <h3>${past.length}</h3>
          <p>Past Events</p>
        </div>
      </div>
      <div class="stats-card">
        <div class="stats-card-icon" style="background:rgba(239,68,68,0.12);color:var(--danger);">${ICONS.x()}</div>
        <div class="stats-card-info">
          <h3>${cancelled.length}</h3>
          <p>Cancelled</p>
        </div>
      </div>
    </div>

    <!-- Content Grid -->
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:24px;" class="animate-fadeInUp" id="dash-content-grid">
      <!-- Upcoming Events -->
      <div class="card">
        <div class="card-header">
          <h3 style="font-size:1.1rem;">Upcoming Events</h3>
          <a href="my-registrations.html" class="btn btn-ghost btn-sm">View All</a>
        </div>
        <div class="card-body" id="dash-upcoming">
          ${upcoming.length > 0 ? upcoming.slice(0, 5).map(r => `
            <div style="display:flex;gap:16px;padding:12px 0;border-bottom:1px solid var(--border-color);align-items:center;">
              <img src="../assets/images/${r.event.image}" alt="" style="width:56px;height:56px;border-radius:var(--radius-sm);object-fit:cover;">
              <div style="flex:1;min-width:0;">
                <div style="font-weight:600;margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${r.event.title}</div>
                <div style="font-size:0.8rem;color:var(--text-muted);display:flex;gap:12px;flex-wrap:wrap;">
                  <span>${ICONS.calendar()} ${formatDate(r.event.date)}</span>
                  <span>${ICONS.mapPin()} ${r.event.venue.split(',')[0]}</span>
                </div>
              </div>
              <a href="event-details.html?id=${r.event.id}" class="btn btn-outline btn-sm">View</a>
            </div>
          `).join('') : `
            <div class="empty-state" style="padding:40px 20px;">
              <div class="empty-state-icon">📅</div>
              <h3 class="empty-state-title">No Upcoming Events</h3>
              <p class="empty-state-text">Browse events and register for something exciting!</p>
              <a href="events.html" class="btn btn-primary btn-sm">Browse Events</a>
            </div>
          `}
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="card">
        <div class="card-header">
          <h3 style="font-size:1.1rem;">Recent Activity</h3>
        </div>
        <div class="card-body">
          <div class="activity-feed">
            ${registrations.slice(0, 6).map(r => {
              const isCancel = r.status === 'cancelled';
              const eventTitle = r.event ? r.event.title : 'Unknown Event';
              return `
                <div class="activity-item">
                  <div class="activity-dot" style="background:${isCancel ? 'var(--danger)' : 'var(--success)'}"></div>
                  <div>
                    <div style="font-size:0.9rem;">${isCancel ? 'Cancelled registration for' : 'Registered for'} <strong>${eventTitle}</strong></div>
                    <div style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">${formatDateTime(r.registeredAt)}</div>
                  </div>
                </div>`;
            }).join('')}
            ${registrations.length === 0 ? '<p style="color:var(--text-muted);text-align:center;padding:20px;">No activity yet.</p>' : ''}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ═════════════════════════════════════════════════════════════
//  MY REGISTRATIONS PAGE
// ═════════════════════════════════════════════════════════════

let regFilter = 'all';

async function initMyRegistrations() {
  const main = document.getElementById('registrations-main');
  if (!main) return;

  const user = getCurrentUser();
  const registrations = await API.getRegistrations(user.id);

  main.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;flex-wrap:wrap;gap:12px;">
      <div>
        <h1 style="font-size:1.5rem;margin-bottom:4px;">My Registrations</h1>
        <p style="color:var(--text-secondary);margin:0;">${registrations.length} total registration${registrations.length !== 1 ? 's' : ''}</p>
      </div>
      <a href="events.html" class="btn btn-primary btn-sm">${ICONS.plus()} Browse Events</a>
    </div>

    <div style="display:flex;gap:8px;margin-bottom:24px;" id="reg-tabs">
      <button class="btn btn-secondary btn-sm reg-tab active" data-filter="all">All (${registrations.length})</button>
      <button class="btn btn-ghost btn-sm reg-tab" data-filter="confirmed">Confirmed (${registrations.filter(r => r.status === 'confirmed').length})</button>
      <button class="btn btn-ghost btn-sm reg-tab" data-filter="cancelled">Cancelled (${registrations.filter(r => r.status === 'cancelled').length})</button>
    </div>

    <div id="reg-list"></div>
  `;

  renderRegistrations(registrations);
  attachRegTabListeners(registrations);
}

function renderRegistrations(registrations) {
  const filtered = regFilter === 'all' ? registrations : registrations.filter(r => r.status === regFilter);
  const container = document.getElementById('reg-list');
  if (!container) return;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📋</div>
        <h3 class="empty-state-title">No ${regFilter !== 'all' ? regFilter : ''} registrations</h3>
        <p class="empty-state-text">You haven't ${regFilter === 'cancelled' ? 'cancelled any' : 'registered for any'} events yet.</p>
        <a href="events.html" class="btn btn-primary btn-sm">Browse Events</a>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(r => {
    if (!r.event) return '';
    const isConfirmed = r.status === 'confirmed';
    return `
      <div class="card animate-fadeInUp" style="margin-bottom:16px;">
        <div style="display:flex;gap:20px;padding:20px;align-items:center;flex-wrap:wrap;">
          <img src="../assets/images/${r.event.image}" alt="${r.event.title}" style="width:80px;height:80px;border-radius:var(--radius-md);object-fit:cover;flex-shrink:0;">
          <div style="flex:1;min-width:200px;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap;">
              <h3 style="font-size:1rem;margin:0;">${r.event.title}</h3>
              <span class="badge ${isConfirmed ? 'badge-success' : 'badge-danger'}">${r.status}</span>
            </div>
            <div style="display:flex;gap:16px;font-size:0.85rem;color:var(--text-muted);flex-wrap:wrap;margin-top:8px;">
              <span style="display:flex;align-items:center;gap:4px;">${ICONS.calendar()} ${formatDate(r.event.date)}</span>
              <span style="display:flex;align-items:center;gap:4px;">${ICONS.clock()} ${formatTime(r.event.time)}</span>
              <span style="display:flex;align-items:center;gap:4px;">${ICONS.mapPin()} ${r.event.venue.split(',')[0]}</span>
            </div>
            <div style="font-size:0.8rem;color:var(--text-muted);margin-top:8px;">Registered: ${formatDateTime(r.registeredAt)}</div>
          </div>
          <div style="display:flex;gap:8px;flex-shrink:0;">
            <a href="event-details.html?id=${r.event.id}" class="btn btn-outline btn-sm">View Event</a>
            ${isConfirmed ? `<button class="btn btn-danger btn-sm" onclick="cancelReg(${r.id})">Cancel</button>` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function attachRegTabListeners(registrations) {
  document.querySelectorAll('.reg-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.reg-tab').forEach(t => { t.classList.remove('active'); t.classList.remove('btn-secondary'); t.classList.add('btn-ghost'); });
      tab.classList.add('active');
      tab.classList.remove('btn-ghost');
      tab.classList.add('btn-secondary');
      regFilter = tab.dataset.filter;
      renderRegistrations(registrations);
    });
  });
}

window.cancelReg = async function(regId) {
  showConfirmDialog('Are you sure you want to cancel this registration?', async () => {
    try {
      await API.cancelRegistration(regId);
      showToast('Registration cancelled successfully', 'success');
      initMyRegistrations();
    } catch (err) {
      showToast(err, 'error');
    }
  }, 'Cancel Registration');
};

// ═════════════════════════════════════════════════════════════
//  PROFILE PAGE
// ═════════════════════════════════════════════════════════════

function initProfile() {
  const main = document.getElementById('profile-main');
  if (!main) return;
  const user = getCurrentUser();
  const initial = user.name.charAt(0).toUpperCase();

  main.innerHTML = `
    <h1 style="font-size:1.5rem;margin-bottom:24px;">Profile Settings</h1>

    <!-- Avatar Section -->
    <div class="profile-avatar-section animate-fadeIn">
      <div class="profile-avatar">${initial}</div>
      <div>
        <h2 style="font-size:1.25rem;margin-bottom:4px;">${user.name}</h2>
        <p style="color:var(--text-muted);margin:0;font-size:0.9rem;">${user.email}</p>
        <p style="color:var(--text-muted);margin:4px 0 0;font-size:0.8rem;">Member since ${formatDate(user.joinedDate)}</p>
      </div>
    </div>

    <!-- Profile Form -->
    <div class="card animate-fadeInUp">
      <div class="card-header"><h3 style="font-size:1.1rem;">Personal Information</h3></div>
      <div class="card-body">
        <form id="profile-form" novalidate>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="prof-name">Full Name</label>
              <input class="form-input" type="text" id="prof-name" value="${user.name}" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="prof-email">Email Address</label>
              <input class="form-input" type="email" id="prof-email" value="${user.email}" required>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="prof-phone">Phone Number</label>
            <input class="form-input" type="tel" id="prof-phone" value="${user.phone || ''}" placeholder="+1 (555) 000-0000">
          </div>
          <div class="form-group">
            <label class="form-label" for="prof-bio">Bio</label>
            <textarea class="form-input form-textarea" id="prof-bio" rows="4" placeholder="Tell us about yourself...">${user.bio || ''}</textarea>
          </div>
          <button type="submit" class="btn btn-primary">Save Changes</button>
        </form>
      </div>
    </div>

    <!-- Change Password -->
    <div class="card animate-fadeInUp" style="margin-top:24px;">
      <div class="card-header"><h3 style="font-size:1.1rem;">Change Password</h3></div>
      <div class="card-body">
        <form id="password-form" novalidate>
          <div class="form-group">
            <label class="form-label" for="current-password">Current Password</label>
            <input class="form-input" type="password" id="current-password" required minlength="6">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="new-password">New Password</label>
              <input class="form-input" type="password" id="new-password" required minlength="6">
            </div>
            <div class="form-group">
              <label class="form-label" for="confirm-new-password">Confirm New Password</label>
              <input class="form-input" type="password" id="confirm-new-password" required minlength="6" data-match="new-password">
            </div>
          </div>
          <button type="submit" class="btn btn-outline">Update Password</button>
        </form>
      </div>
    </div>
  `;

  // Profile save
  document.getElementById('profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    if (!validateForm(form)) return;

    try {
      await API.updateUser(user.id, {
        name: document.getElementById('prof-name').value.trim(),
        email: document.getElementById('prof-email').value.trim(),
        phone: document.getElementById('prof-phone').value.trim(),
        bio: document.getElementById('prof-bio').value.trim()
      });
      showToast('Profile updated successfully', 'success');
      setTimeout(() => location.reload(), 800);
    } catch (err) {
      showToast(err, 'error');
    }
  });

  // Password change
  document.getElementById('password-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const currentPass = document.getElementById('current-password').value;
    const newPass = document.getElementById('new-password').value;
    const confirmPass = document.getElementById('confirm-new-password').value;

    if (currentPass !== user.password) {
      showToast('Current password is incorrect', 'error');
      return;
    }
    if (newPass.length < 6) {
      showToast('New password must be at least 6 characters', 'error');
      return;
    }
    if (newPass !== confirmPass) {
      showToast('Passwords do not match', 'error');
      return;
    }

    try {
      await API.updateUser(user.id, { password: newPass });
      showToast('Password updated successfully', 'success');
      e.target.reset();
    } catch (err) {
      showToast(err, 'error');
    }
  });
}
