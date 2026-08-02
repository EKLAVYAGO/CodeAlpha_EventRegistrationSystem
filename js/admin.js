/**
 * admin.js — Admin Dashboard: analytics, event CRUD, registrations management.
 * @file admin.js
 */

let adminEvents = [];
let adminPage = 1;
const ADMIN_PER_PAGE = 8;

document.addEventListener('DOMContentLoaded', () => {
  if (!isLoggedIn() || !isAdmin()) {
    window.location.href = getCurrentUser() ? 'dashboard.html' : 'login.html';
    return;
  }
  initAdmin();
});

// ═════════════════════════════════════════════════════════════
//  INIT
// ═════════════════════════════════════════════════════════════

async function initAdmin() {
  const main = document.getElementById('admin-main');
  if (!main) return;

  const events = await API.getEvents();
  const registrations = await API.getAllRegistrations();
  const users = await API.getUsers();
  const categories = await API.getCategories();
  adminEvents = events;

  const totalSeats = events.reduce((s, e) => s + e.totalSeats, 0);
  const filledSeats = events.reduce((s, e) => s + e.registeredSeats, 0);
  const fillRate = totalSeats > 0 ? Math.round((filledSeats / totalSeats) * 100) : 0;

  main.innerHTML = `
    <!-- Stats -->
    <div class="admin-stats animate-fadeIn">
      <div class="stats-card">
        <div class="stats-card-icon" style="background:rgba(99,91,255,0.12);color:var(--primary);">${ICONS.calendar()}</div>
        <div class="stats-card-info">
          <h3>${events.length}</h3>
          <p>Total Events</p>
        </div>
      </div>
      <div class="stats-card">
        <div class="stats-card-icon" style="background:rgba(16,185,129,0.12);color:var(--success);">${ICONS.users()}</div>
        <div class="stats-card-info">
          <h3>${registrations.length}</h3>
          <p>Total Registrations</p>
        </div>
      </div>
      <div class="stats-card">
        <div class="stats-card-icon" style="background:rgba(59,130,246,0.12);color:var(--info);">${ICONS.user()}</div>
        <div class="stats-card-info">
          <h3>${users.length}</h3>
          <p>Active Users</p>
        </div>
      </div>
      <div class="stats-card">
        <div class="stats-card-icon" style="background:rgba(245,158,11,0.12);color:var(--warning);">${ICONS.check()}</div>
        <div class="stats-card-info">
          <h3>${fillRate}%</h3>
          <p>Average Fill Rate</p>
        </div>
      </div>
    </div>

    <!-- Events Management -->
    <div class="card animate-fadeInUp">
      <div class="card-header">
        <h3 style="font-size:1.1rem;">Manage Events</h3>
        <button class="btn btn-primary btn-sm" onclick="openAddEventModal()">${ICONS.plus()} Add New Event</button>
      </div>
      <div class="card-body" style="padding:0;">
        <!-- Filters -->
        <div class="admin-filters" style="padding:16px 20px;">
          <input type="text" class="form-input" id="admin-search" placeholder="Search events..." style="max-width:260px;">
          <select class="form-select" id="admin-category-filter" style="width:auto;min-width:180px;">
            <option value="">All Categories</option>
            ${categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
          </select>
        </div>
        <!-- Table -->
        <div class="table-container" style="border:none;border-radius:0;">
          <table class="table" id="admin-events-table">
            <thead>
              <tr>
                <th style="cursor:pointer;" onclick="sortAdminTable('title')">Event ↕</th>
                <th>Category</th>
                <th style="cursor:pointer;" onclick="sortAdminTable('date')">Date ↕</th>
                <th>Venue</th>
                <th>Seats</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="admin-table-body"></tbody>
          </table>
        </div>
        <div style="padding:16px 20px;" id="admin-pagination"></div>
      </div>
    </div>
  `;

  renderAdminTable();
  attachAdminFilterListeners();
}

// ═════════════════════════════════════════════════════════════
//  TABLE RENDERING
// ═════════════════════════════════════════════════════════════

function getFilteredAdminEvents() {
  let results = [...adminEvents];

  const query = (document.getElementById('admin-search')?.value || '').trim().toLowerCase();
  if (query) {
    results = results.filter(e =>
      e.title.toLowerCase().includes(query) ||
      e.venue.toLowerCase().includes(query) ||
      e.organizer.toLowerCase().includes(query)
    );
  }

  const catId = document.getElementById('admin-category-filter')?.value;
  if (catId) {
    results = results.filter(e => e.categoryId === parseInt(catId));
  }

  return results;
}

function renderAdminTable() {
  const filtered = getFilteredAdminEvents();
  const tbody = document.getElementById('admin-table-body');
  const pagContainer = document.getElementById('admin-pagination');
  if (!tbody) return;

  const pageData = paginate(filtered, adminPage, ADMIN_PER_PAGE);

  if (pageData.items.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--text-muted);">No events found</td></tr>`;
    if (pagContainer) pagContainer.innerHTML = '';
    return;
  }

  tbody.innerHTML = pageData.items.map(e => {
    const seatsLeft = e.totalSeats - e.registeredSeats;
    const fillPct = Math.round((e.registeredSeats / e.totalSeats) * 100);
    return `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:12px;">
            <img src="../assets/images/${e.image}" alt="" style="width:40px;height:40px;border-radius:var(--radius-sm);object-fit:cover;">
            <div>
              <div style="font-weight:600;color:var(--text-primary);">${e.title}</div>
              <div style="font-size:0.8rem;color:var(--text-muted);">${e.organizer}</div>
            </div>
          </div>
        </td>
        <td><span class="badge badge-primary">${e.category}</span></td>
        <td>${formatDate(e.date)}</td>
        <td style="max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${e.venue}</td>
        <td>
          <div style="font-size:0.85rem;">${seatsLeft}/${e.totalSeats}</div>
          <div style="width:60px;height:4px;background:var(--border-color);border-radius:2px;margin-top:4px;">
            <div style="width:${fillPct}%;height:100%;background:${fillPct > 80 ? 'var(--danger)' : 'var(--primary)'};border-radius:2px;"></div>
          </div>
        </td>
        <td>
          <div class="table-actions">
            <button class="btn btn-ghost btn-sm btn-icon" title="View Registrations" onclick="viewRegistrations(${e.id})">${ICONS.eye()}</button>
            <button class="btn btn-ghost btn-sm btn-icon" title="Edit Event" onclick="openEditEventModal(${e.id})">${ICONS.edit()}</button>
            <button class="btn btn-ghost btn-sm btn-icon" title="Delete Event" style="color:var(--danger);" onclick="deleteEvent(${e.id})">${ICONS.trash()}</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  if (pagContainer) {
    renderPagination(pagContainer, pageData, (page) => {
      adminPage = page;
      renderAdminTable();
    });
  }
}

function attachAdminFilterListeners() {
  const search = document.getElementById('admin-search');
  if (search) {
    search.addEventListener('input', debounce(() => {
      adminPage = 1;
      renderAdminTable();
    }, 300));
  }

  const catFilter = document.getElementById('admin-category-filter');
  if (catFilter) {
    catFilter.addEventListener('change', () => {
      adminPage = 1;
      renderAdminTable();
    });
  }
}

let adminSortField = '';
let adminSortDir = 'asc';

window.sortAdminTable = function(field) {
  if (adminSortField === field) {
    adminSortDir = adminSortDir === 'asc' ? 'desc' : 'asc';
  } else {
    adminSortField = field;
    adminSortDir = 'asc';
  }

  adminEvents.sort((a, b) => {
    let va, vb;
    if (field === 'title') { va = a.title.toLowerCase(); vb = b.title.toLowerCase(); }
    else if (field === 'date') { va = new Date(a.date); vb = new Date(b.date); }
    else return 0;
    if (va < vb) return adminSortDir === 'asc' ? -1 : 1;
    if (va > vb) return adminSortDir === 'asc' ? 1 : -1;
    return 0;
  });

  renderAdminTable();
};

// ═════════════════════════════════════════════════════════════
//  EVENT CRUD MODALS
// ═════════════════════════════════════════════════════════════

function getEventFormHTML(event = null) {
  const isEdit = !!event;
  const images = ['event-tech.webp', 'event-business.webp', 'event-art.webp', 'event-sports.webp'];

  return `
    <form id="event-form" novalidate>
      <div class="form-group">
        <label class="form-label">Event Title</label>
        <input class="form-input" id="ef-title" value="${isEdit ? event.title : ''}" required placeholder="Event title">
      </div>
      <div class="form-group">
        <label class="form-label">Description</label>
        <textarea class="form-input form-textarea" id="ef-description" required placeholder="Describe the event...">${isEdit ? event.description : ''}</textarea>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Category</label>
          <select class="form-select" id="ef-category" required>
            <option value="">Select Category</option>
            ${CATEGORIES.map(c => `<option value="${c.id}" ${isEdit && event.categoryId === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Organizer</label>
          <input class="form-input" id="ef-organizer" value="${isEdit ? event.organizer : ''}" required placeholder="Organizer name">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Date</label>
          <input class="form-input" type="date" id="ef-date" value="${isEdit ? event.date : ''}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Start Time</label>
          <input class="form-input" type="time" id="ef-time" value="${isEdit ? event.time : ''}" required>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">End Time</label>
          <input class="form-input" type="time" id="ef-end-time" value="${isEdit ? event.endTime : ''}">
        </div>
        <div class="form-group">
          <label class="form-label">Total Seats</label>
          <input class="form-input" type="number" id="ef-seats" value="${isEdit ? event.totalSeats : ''}" required min="1" placeholder="100">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Venue</label>
        <input class="form-input" id="ef-venue" value="${isEdit ? event.venue : ''}" required placeholder="Event venue">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Image</label>
          <select class="form-select" id="ef-image">
            ${images.map(img => `<option value="${img}" ${isEdit && event.image === img ? 'selected' : ''}>${img.replace('event-', '').replace('.webp', '')}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Featured</label>
          <select class="form-select" id="ef-featured">
            <option value="false" ${isEdit && !event.featured ? 'selected' : ''}>No</option>
            <option value="true" ${isEdit && event.featured ? 'selected' : ''}>Yes</option>
          </select>
        </div>
      </div>
    </form>
  `;
}

function getFormData() {
  const catId = parseInt(document.getElementById('ef-category').value);
  const cat = CATEGORIES.find(c => c.id === catId);
  return {
    title: document.getElementById('ef-title').value.trim(),
    description: document.getElementById('ef-description').value.trim(),
    categoryId: catId,
    category: cat ? cat.name : '',
    organizer: document.getElementById('ef-organizer').value.trim(),
    date: document.getElementById('ef-date').value,
    time: document.getElementById('ef-time').value,
    endTime: document.getElementById('ef-end-time').value,
    totalSeats: parseInt(document.getElementById('ef-seats').value) || 0,
    venue: document.getElementById('ef-venue').value.trim(),
    image: document.getElementById('ef-image').value,
    featured: document.getElementById('ef-featured').value === 'true',
    speakers: [],
    agenda: [],
    status: 'upcoming',
    registeredSeats: 0,
    price: 0
  };
}

window.openAddEventModal = function() {
  const modal = showModal({
    title: 'Add New Event',
    content: getEventFormHTML(),
    footer: `
      <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').querySelector('.modal-close').click()">Cancel</button>
      <button class="btn btn-primary" id="save-event-btn">Create Event</button>
    `
  });

  setTimeout(() => {
    document.getElementById('save-event-btn')?.addEventListener('click', async () => {
      const form = document.getElementById('event-form');
      if (!validateForm(form)) return;

      try {
        await API.createEvent(getFormData());
        modal.close();
        showToast('Event created successfully!', 'success');
        adminEvents = await API.getEvents();
        renderAdminTable();
      } catch (err) {
        showToast(err, 'error');
      }
    });
  }, 100);
};

window.openEditEventModal = async function(eventId) {
  const event = await API.getEvent(eventId);
  if (!event) return;

  const modal = showModal({
    title: 'Edit Event',
    content: getEventFormHTML(event),
    footer: `
      <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').querySelector('.modal-close').click()">Cancel</button>
      <button class="btn btn-primary" id="update-event-btn">Update Event</button>
    `
  });

  setTimeout(() => {
    document.getElementById('update-event-btn')?.addEventListener('click', async () => {
      const form = document.getElementById('event-form');
      if (!validateForm(form)) return;

      const data = getFormData();
      data.registeredSeats = event.registeredSeats;
      data.speakers = event.speakers;
      data.agenda = event.agenda;

      try {
        await API.updateEvent(eventId, data);
        modal.close();
        showToast('Event updated successfully!', 'success');
        adminEvents = await API.getEvents();
        renderAdminTable();
      } catch (err) {
        showToast(err, 'error');
      }
    });
  }, 100);
};

window.deleteEvent = function(eventId) {
  const event = adminEvents.find(e => e.id === eventId);
  if (!event) return;

  showConfirmDialog(
    `Are you sure you want to delete "${event.title}"? This action cannot be undone.`,
    async () => {
      try {
        await API.deleteEvent(eventId);
        showToast('Event deleted successfully', 'success');
        adminEvents = await API.getEvents();
        adminPage = 1;
        renderAdminTable();
      } catch (err) {
        showToast(err, 'error');
      }
    },
    'Delete Event'
  );
};

// ═════════════════════════════════════════════════════════════
//  VIEW REGISTRATIONS
// ═════════════════════════════════════════════════════════════

window.viewRegistrations = async function(eventId) {
  const allRegs = await API.getAllRegistrations();
  const eventRegs = allRegs.filter(r => r.eventId === eventId);
  const event = adminEvents.find(e => e.id === eventId);

  const content = eventRegs.length > 0 ? `
    <div class="table-container" style="max-height:400px;overflow-y:auto;">
      <table class="table">
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Registered</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${eventRegs.map(r => `
            <tr>
              <td style="font-weight:500;">${r.user ? r.user.name : 'Unknown'}</td>
              <td>${r.user ? r.user.email : '-'}</td>
              <td>${formatDateTime(r.registeredAt)}</td>
              <td><span class="badge ${r.status === 'confirmed' ? 'badge-success' : 'badge-danger'}">${r.status}</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  ` : '<div class="empty-state"><div class="empty-state-icon">📋</div><p class="empty-state-text">No registrations for this event yet.</p></div>';

  showModal({
    title: `Registrations — ${event ? event.title : 'Event'}`,
    content: `<p style="color:var(--text-muted);margin-bottom:16px;">${eventRegs.length} registration${eventRegs.length !== 1 ? 's' : ''}</p>${content}`,
    footer: `<button class="btn btn-ghost" onclick="this.closest('.modal-overlay').querySelector('.modal-close').click()">Close</button>`
  });
};
