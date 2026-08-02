/**
 * events.js — Events browsing, filtering, and event detail logic for Eventify.
 * Handles both events.html (browse) and event-details.html (single event).
 * @file events.js
 */

// ── Reusable event card (global so home page script can call it too) ──
if (typeof renderEventCard === 'undefined') {
  window.renderEventCard = function(event, basePath) {
    basePath = basePath || getBasePath();
    const seatsLeft = event.totalSeats - event.registeredSeats;
    return `
      <article class="event-card animate-fadeInUp">
        <div class="event-card-image">
          <img src="${basePath}assets/images/${event.image}" alt="${event.title}" loading="lazy">
          <span class="event-card-badge badge badge-primary">${event.category}</span>
        </div>
        <div class="event-card-content">
          <h3 class="event-card-title">${event.title}</h3>
          <p class="event-card-organizer">by ${event.organizer}</p>
          <div class="event-card-meta">
            <div class="event-card-meta-item">${ICONS.calendar()} ${formatDate(event.date)}</div>
            <div class="event-card-meta-item">${ICONS.clock()} ${formatTime(event.time)}</div>
            <div class="event-card-meta-item">${ICONS.mapPin()} ${event.venue}</div>
            <div class="event-card-meta-item">${ICONS.users()} ${seatsLeft} seats left</div>
          </div>
          <div class="event-card-footer">
            <a href="${basePath}pages/event-details.html?id=${event.id}" class="btn btn-outline btn-sm">View Details</a>
            <button class="btn btn-primary btn-sm" onclick="handleQuickRegister(${event.id})">Register</button>
          </div>
        </div>
      </article>`;
  };
}

if (typeof handleQuickRegister === 'undefined') {
  window.handleQuickRegister = async function(eventId) {
    if (!isLoggedIn()) {
      showToast('Please login to register for events', 'warning');
      setTimeout(() => window.location.href = getBasePath() + 'pages/login.html', 1000);
      return;
    }
    try {
      await API.registerForEvent(eventId);
      showToast('Successfully registered for event!', 'success');
      // Refresh current page content
      if (window.location.pathname.includes('events.html') && typeof loadEventsPage === 'function') loadEventsPage();
      if (window.location.pathname.includes('event-details.html') && typeof loadEventDetails === 'function') loadEventDetails();
    } catch (err) {
      showToast(err, 'error');
    }
  };
}

// ─────────────────────────────────────────────────────────────
// Events Browse Page
// ─────────────────────────────────────────────────────────────

let allEvents = [];
let filteredEvents = [];
let currentPage = 1;
const EVENTS_PER_PAGE = 6;

async function initEventsPage() {
  // Load categories for filter panel
  const categories = await API.getCategories();
  const catContainer = document.getElementById('category-filters');
  if (catContainer) {
    catContainer.innerHTML = categories.map(c => `
      <label class="filter-checkbox">
        <input type="checkbox" value="${c.id}" class="category-checkbox">
        <span>${c.icon} ${c.name}</span>
      </label>
    `).join('');
  }

  // Load all events
  allEvents = await API.getEvents();
  filteredEvents = [...allEvents];

  // Check URL params
  const params = new URLSearchParams(window.location.search);
  const searchParam = params.get('search');
  const categoryParam = params.get('category');

  if (searchParam) {
    const searchInput = document.getElementById('events-search');
    if (searchInput) searchInput.value = searchParam;
  }
  if (categoryParam) {
    const checkbox = document.querySelector(`.category-checkbox[value="${categoryParam}"]`);
    if (checkbox) checkbox.checked = true;
  }

  applyFilters();
  attachFilterListeners();
}

function attachFilterListeners() {
  // Search
  const searchInput = document.getElementById('events-search');
  if (searchInput) {
    searchInput.addEventListener('input', debounce(() => {
      currentPage = 1;
      applyFilters();
    }, 300));
  }

  // Category checkboxes
  document.querySelectorAll('.category-checkbox').forEach(cb => {
    cb.addEventListener('change', () => {
      currentPage = 1;
      applyFilters();
    });
  });

  // Date filter
  const dateFilter = document.getElementById('date-filter');
  if (dateFilter) {
    dateFilter.addEventListener('change', () => {
      currentPage = 1;
      applyFilters();
    });
  }

  // Sort
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      currentPage = 1;
      applyFilters();
    });
  }

  // Reset
  const resetBtn = document.getElementById('reset-filters');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const searchInput = document.getElementById('events-search');
      if (searchInput) searchInput.value = '';
      document.querySelectorAll('.category-checkbox').forEach(cb => cb.checked = false);
      const dateFilter = document.getElementById('date-filter');
      if (dateFilter) dateFilter.value = '';
      const sortSelect = document.getElementById('sort-select');
      if (sortSelect) sortSelect.value = 'date-asc';
      currentPage = 1;
      applyFilters();
    });
  }
}

function applyFilters() {
  let results = [...allEvents];

  // Search filter
  const query = (document.getElementById('events-search')?.value || '').trim().toLowerCase();
  if (query) {
    results = results.filter(e =>
      e.title.toLowerCase().includes(query) ||
      e.venue.toLowerCase().includes(query) ||
      e.category.toLowerCase().includes(query) ||
      e.organizer.toLowerCase().includes(query)
    );
  }

  // Category filter
  const selectedCats = Array.from(document.querySelectorAll('.category-checkbox:checked')).map(cb => parseInt(cb.value));
  if (selectedCats.length > 0) {
    results = results.filter(e => selectedCats.includes(e.categoryId));
  }

  // Date filter
  const dateVal = document.getElementById('date-filter')?.value;
  if (dateVal) {
    const now = new Date();
    const eventDate = (d) => new Date(d);
    if (dateVal === 'this-month') {
      results = results.filter(e => {
        const d = eventDate(e.date);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      });
    } else if (dateVal === 'next-month') {
      const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
      results = results.filter(e => {
        const d = eventDate(e.date);
        return d.getMonth() === nextMonth.getMonth() && d.getFullYear() === nextMonth.getFullYear();
      });
    } else if (dateVal === 'next-3-months') {
      const threeMonths = new Date(now.getFullYear(), now.getMonth() + 3, now.getDate());
      results = results.filter(e => eventDate(e.date) <= threeMonths && eventDate(e.date) >= now);
    }
  }

  // Sort
  const sortVal = document.getElementById('sort-select')?.value || 'date-asc';
  switch (sortVal) {
    case 'date-asc': results.sort((a, b) => new Date(a.date) - new Date(b.date)); break;
    case 'date-desc': results.sort((a, b) => new Date(b.date) - new Date(a.date)); break;
    case 'title-asc': results.sort((a, b) => a.title.localeCompare(b.title)); break;
    case 'title-desc': results.sort((a, b) => b.title.localeCompare(a.title)); break;
    case 'seats': results.sort((a, b) => (b.totalSeats - b.registeredSeats) - (a.totalSeats - a.registeredSeats)); break;
  }

  filteredEvents = results;
  renderEventsGrid();
}

function renderEventsGrid() {
  const grid = document.getElementById('events-grid');
  const empty = document.getElementById('events-empty');
  const countEl = document.getElementById('results-count');
  const pagContainer = document.getElementById('events-pagination');

  if (!grid) return;

  if (filteredEvents.length === 0) {
    grid.innerHTML = '';
    grid.classList.add('hidden');
    empty?.classList.remove('hidden');
    if (pagContainer) pagContainer.innerHTML = '';
    if (countEl) countEl.textContent = 'No events found';
    return;
  }

  grid.classList.remove('hidden');
  empty?.classList.add('hidden');

  const pageData = paginate(filteredEvents, currentPage, EVENTS_PER_PAGE);
  if (countEl) countEl.textContent = `Showing ${pageData.items.length} of ${pageData.totalItems} events`;

  grid.innerHTML = pageData.items.map(e => renderEventCard(e)).join('');

  if (pagContainer) {
    renderPagination(pagContainer, pageData, (page) => {
      currentPage = page;
      renderEventsGrid();
      window.scrollTo({ top: grid.offsetTop - 100, behavior: 'smooth' });
    });
  }
}

window.loadEventsPage = function() {
  currentPage = 1;
  API.getEvents().then(events => {
    allEvents = events;
    applyFilters();
  });
};

// ─────────────────────────────────────────────────────────────
// Event Details Page
// ─────────────────────────────────────────────────────────────

async function initEventDetails() {
  const params = new URLSearchParams(window.location.search);
  const eventId = parseInt(params.get('id'));

  if (!eventId) {
    showToast('Event not found', 'error');
    return;
  }

  try {
    const event = await API.getEvent(eventId);
    if (!event) throw 'Event not found';

    document.title = `${event.title} — Eventify`;
    renderEventBanner(event);
    renderEventTabs(event);
    renderEventSidebar(event);
    attachTabListeners();
    loadSimilarEvents(event);
  } catch (err) {
    showToast('Event not found', 'error');
  }
}

function renderEventBanner(event) {
  const banner = document.getElementById('event-banner');
  if (!banner) return;
  const base = getBasePath();
  banner.innerHTML = `
    <img src="${base}assets/images/${event.image}" alt="${event.title}">
    <div class="event-banner-overlay"></div>
    <div class="event-banner-content">
      <span class="badge badge-primary" style="margin-bottom:12px;">${event.category}</span>
      <h1 style="font-size:2rem;font-weight:700;margin-bottom:8px;">${event.title}</h1>
      <p style="opacity:0.9;font-size:1rem;">by ${event.organizer}</p>
    </div>
  `;
}

function renderEventTabs(event) {
  // About tab
  const about = document.getElementById('tab-about');
  if (about) {
    about.innerHTML = `
      <h3 style="margin-bottom:16px;">About This Event</h3>
      <p style="line-height:1.8;color:var(--text-secondary);margin-bottom:24px;">${event.description}</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;">
        <div class="card" style="padding:16px;text-align:center;">
          <div style="color:var(--primary);margin-bottom:8px;">${ICONS.calendar()}</div>
          <div style="font-weight:600;">${formatDate(event.date)}</div>
          <div style="font-size:0.85rem;color:var(--text-muted);">Date</div>
        </div>
        <div class="card" style="padding:16px;text-align:center;">
          <div style="color:var(--primary);margin-bottom:8px;">${ICONS.clock()}</div>
          <div style="font-weight:600;">${formatTime(event.time)} – ${formatTime(event.endTime)}</div>
          <div style="font-size:0.85rem;color:var(--text-muted);">Time</div>
        </div>
        <div class="card" style="padding:16px;text-align:center;">
          <div style="color:var(--primary);margin-bottom:8px;">${ICONS.mapPin()}</div>
          <div style="font-weight:600;">${event.venue}</div>
          <div style="font-size:0.85rem;color:var(--text-muted);">Venue</div>
        </div>
      </div>
    `;
  }

  // Agenda tab
  const agenda = document.getElementById('tab-agenda');
  if (agenda) {
    if (event.agenda && event.agenda.length > 0) {
      agenda.innerHTML = `
        <h3 style="margin-bottom:16px;">Event Agenda</h3>
        <div class="agenda-list">
          ${event.agenda.map(a => `
            <div class="agenda-item">
              <div class="agenda-time">${a.time}</div>
              <div class="agenda-details">
                <h4>${a.title}</h4>
                <p>${a.description || ''}</p>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      agenda.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📋</div><p>Agenda will be announced soon.</p></div>';
    }
  }

  // Speakers tab
  const speakers = document.getElementById('tab-speakers');
  if (speakers) {
    if (event.speakers && event.speakers.length > 0) {
      speakers.innerHTML = `
        <h3 style="margin-bottom:16px;">Speakers</h3>
        <div class="speakers-grid">
          ${event.speakers.map(s => `
            <div class="speaker-card">
              <div class="speaker-avatar">${s.name.charAt(0)}</div>
              <div class="speaker-name">${s.name}</div>
              <div class="speaker-role">${s.role}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      speakers.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🎤</div><p>Speakers will be announced soon.</p></div>';
    }
  }
}

function renderEventSidebar(event) {
  const sidebar = document.getElementById('event-sidebar');
  if (!sidebar) return;

  const seatsLeft = event.totalSeats - event.registeredSeats;
  const fillPercent = Math.round((event.registeredSeats / event.totalSeats) * 100);

  // Check if user is registered
  let regButton = '';
  if (isLoggedIn()) {
    const regs = JSON.parse(localStorage.getItem('eventify_registrations') || '[]');
    const user = getCurrentUser();
    const existingReg = regs.find(r => r.userId === user.id && r.eventId === event.id && r.status === 'confirmed');

    if (existingReg) {
      regButton = `
        <button class="btn btn-danger btn-block btn-lg" onclick="cancelEventReg(${existingReg.id})">Cancel Registration</button>
        <p style="text-align:center;font-size:0.85rem;color:var(--success);margin-top:8px;">${ICONS.check()} You are registered</p>
      `;
    } else if (seatsLeft > 0) {
      regButton = `<button class="btn btn-primary btn-block btn-lg" onclick="handleQuickRegister(${event.id})">Register Now</button>`;
    } else {
      regButton = `<button class="btn btn-outline btn-block btn-lg" disabled>Event Full</button>`;
    }
  } else {
    regButton = `<a href="login.html" class="btn btn-primary btn-block btn-lg">Login to Register</a>`;
  }

  sidebar.innerHTML = `
    <div class="event-sidebar-card">
      <h4 style="margin-bottom:16px;">Event Information</h4>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;gap:10px;color:var(--text-secondary);font-size:0.9rem;">
          ${ICONS.calendar()} <span>${formatDate(event.date)}</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;color:var(--text-secondary);font-size:0.9rem;">
          ${ICONS.clock()} <span>${formatTime(event.time)} – ${formatTime(event.endTime)}</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;color:var(--text-secondary);font-size:0.9rem;">
          ${ICONS.mapPin()} <span>${event.venue}</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;color:var(--text-secondary);font-size:0.9rem;">
          ${ICONS.users()} <span>${event.totalSeats} total seats</span>
        </div>
      </div>
    </div>

    <div class="event-sidebar-card">
      <div class="seat-counter">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="font-weight:600;">${seatsLeft} seats left</span>
          <span style="color:var(--text-muted);font-size:0.85rem;">${fillPercent}% filled</span>
        </div>
        <div class="seat-progress">
          <div class="seat-progress-bar" style="width:${fillPercent}%;background:${fillPercent > 80 ? 'var(--danger)' : 'var(--primary)'};"></div>
        </div>
      </div>
      ${regButton}
    </div>

    <div class="event-sidebar-card">
      <h4 style="margin-bottom:12px;">Organizer</h4>
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--accent));color:#fff;display:flex;align-items:center;justify-content:center;font-weight:600;">${event.organizer.charAt(0)}</div>
        <div>
          <div style="font-weight:600;">${event.organizer}</div>
          <div style="font-size:0.8rem;color:var(--text-muted);">Event Organizer</div>
        </div>
      </div>
    </div>
  `;
}

window.cancelEventReg = async function(regId) {
  showConfirmDialog('Are you sure you want to cancel your registration?', async () => {
    try {
      await API.cancelRegistration(regId);
      showToast('Registration cancelled', 'success');
      loadEventDetails();
    } catch (err) {
      showToast(err, 'error');
    }
  }, 'Cancel Registration');
};

function attachTabListeners() {
  document.querySelectorAll('.event-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.event-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.event-tab-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(`tab-${tab.dataset.tab}`);
      if (target) target.classList.add('active');
    });
  });
}

async function loadSimilarEvents(event) {
  const allEvts = await API.getEvents();
  const similar = allEvts.filter(e => e.categoryId === event.categoryId && e.id !== event.id).slice(0, 3);
  const container = document.getElementById('similar-events');
  if (container) {
    if (similar.length > 0) {
      container.innerHTML = similar.map(e => renderEventCard(e)).join('');
    } else {
      container.innerHTML = '<p style="color:var(--text-muted);">No similar events found.</p>';
    }
  }
}

window.loadEventDetails = async function() {
  const params = new URLSearchParams(window.location.search);
  const eventId = parseInt(params.get('id'));
  if (!eventId) return;
  const event = await API.getEvent(eventId);
  if (event) {
    renderEventBanner(event);
    renderEventTabs(event);
    renderEventSidebar(event);
  }
};

// ─────────────────────────────────────────────────────────────
// Init
// ─────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;
  if (path.includes('events.html') && !path.includes('event-details')) {
    initEventsPage();
  } else if (path.includes('event-details.html')) {
    initEventDetails();
  }
});
