/**
 * utils.js — Utility module for Eventify Event Registration System
 * 
 * Provides:
 *  - getBasePath()       — resolves relative paths for multi-page site
 *  - ICONS               — SVG icon string helpers (Feather-style, 24×24)
 *  - API                 — simulated async localStorage CRUD
 *  - Auth helpers         — getCurrentUser, isLoggedIn, isAdmin, logout
 *  - UI helpers           — showToast, showModal, showConfirmDialog, showLoading, hideLoading
 *  - Formatters           — formatDate, formatTime, formatDateTime
 *  - Form utilities       — validateEmail, validateForm
 *  - Pagination           — paginate, renderPagination
 *  - debounce
 *
 * All functions are in global scope for use with plain <script> tags.
 * @file utils.js
 */

// ─────────────────────────────────────────────────────────────
// Path helper
// ─────────────────────────────────────────────────────────────

/**
 * Returns '' if the current page is at the project root (e.g. index.html),
 * or '../' if the page lives inside the /pages/ subdirectory.
 * @returns {string}
 */
const getBasePath = () => {
  const path = window.location.pathname;
  return path.includes('/pages/') ? '../' : '';
};

// ─────────────────────────────────────────────────────────────
// SVG Icons (Feather-style, 24×24, stroke-based)
// ─────────────────────────────────────────────────────────────

const ICONS = {
  calendar: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,

  clock: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,

  mapPin: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,

  users: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,

  search: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,

  sun: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,

  moon: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,

  chevronDown: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>`,

  chevronRight: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`,

  chevronLeft: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>`,

  x: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,

  check: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,

  edit: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`,

  trash: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`,

  plus: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,

  filter: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>`,

  eye: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,

  user: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,

  logOut: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>`,

  settings: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,

  home: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`,

  grid: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>`,

  list: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>`,

  heart: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,

  bell: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>`,

  mail: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,

  phone: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,

  externalLink: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,

  alertCircle: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`,

  checkCircle: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`,

  xCircle: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,

  alertTriangle: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,

  info: () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
};


// ─────────────────────────────────────────────────────────────
// Simulated API (localStorage-backed, 300 ms delay)
// ─────────────────────────────────────────────────────────────

const API = {
  // ── Events ──────────────────────────────────────────────

  /** Fetch all events */
  getEvents() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const events = JSON.parse(localStorage.getItem('eventify_events') || '[]');
          resolve(events);
        } catch (err) {
          reject(err.message || 'Failed to fetch events');
        }
      }, 300);
    });
  },

  /** Fetch a single event by ID */
  getEvent(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const events = JSON.parse(localStorage.getItem('eventify_events') || '[]');
          const event = events.find(e => e.id === parseInt(id, 10));
          if (!event) {
            reject('Event not found');
            return;
          }
          resolve(event);
        } catch (err) {
          reject(err.message || 'Failed to fetch event');
        }
      }, 300);
    });
  },

  /** Fetch featured events */
  getFeaturedEvents() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const events = JSON.parse(localStorage.getItem('eventify_events') || '[]');
          resolve(events.filter(e => e.featured === true));
        } catch (err) {
          reject(err.message || 'Failed to fetch featured events');
        }
      }, 300);
    });
  },

  /** Fetch events by category */
  getEventsByCategory(categoryId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const events = JSON.parse(localStorage.getItem('eventify_events') || '[]');
          resolve(events.filter(e => e.categoryId === parseInt(categoryId, 10)));
        } catch (err) {
          reject(err.message || 'Failed to fetch events by category');
        }
      }, 300);
    });
  },

  /** Search events by query (title, description, category, venue) */
  searchEvents(query) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const events = JSON.parse(localStorage.getItem('eventify_events') || '[]');
          if (!query || !query.trim()) {
            resolve(events);
            return;
          }
          const q = query.toLowerCase().trim();
          const results = events.filter(e =>
            (e.title && e.title.toLowerCase().includes(q)) ||
            (e.description && e.description.toLowerCase().includes(q)) ||
            (e.category && e.category.toLowerCase().includes(q)) ||
            (e.venue && e.venue.toLowerCase().includes(q))
          );
          resolve(results);
        } catch (err) {
          reject(err.message || 'Search failed');
        }
      }, 300);
    });
  },

  /** Create a new event */
  createEvent(eventData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const events = JSON.parse(localStorage.getItem('eventify_events') || '[]');
          const nextId = parseInt(localStorage.getItem('eventify_next_event_id') || '1', 10);
          const newEvent = {
            id: nextId,
            title: '',
            description: '',
            category: '',
            categoryId: null,
            date: '',
            time: '',
            endTime: '',
            venue: '',
            organizer: '',
            totalSeats: 0,
            registeredSeats: 0,
            price: 0,
            image: 'event-tech.webp',
            featured: false,
            speakers: [],
            agenda: [],
            status: 'upcoming',
            ...eventData
          };
          events.push(newEvent);
          localStorage.setItem('eventify_events', JSON.stringify(events));
          localStorage.setItem('eventify_next_event_id', String(nextId + 1));
          resolve(newEvent);
        } catch (err) {
          reject(err.message || 'Failed to create event');
        }
      }, 300);
    });
  },

  /** Update an existing event */
  updateEvent(id, data) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const events = JSON.parse(localStorage.getItem('eventify_events') || '[]');
          const idx = events.findIndex(e => e.id === parseInt(id, 10));
          if (idx === -1) {
            reject('Event not found');
            return;
          }
          Object.assign(events[idx], data);
          localStorage.setItem('eventify_events', JSON.stringify(events));
          resolve(events[idx]);
        } catch (err) {
          reject(err.message || 'Failed to update event');
        }
      }, 300);
    });
  },

  /** Delete an event and its related registrations */
  deleteEvent(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const numId = parseInt(id, 10);
          let events = JSON.parse(localStorage.getItem('eventify_events') || '[]');
          const idx = events.findIndex(e => e.id === numId);
          if (idx === -1) {
            reject('Event not found');
            return;
          }
          events.splice(idx, 1);
          localStorage.setItem('eventify_events', JSON.stringify(events));

          // Remove related registrations
          let regs = JSON.parse(localStorage.getItem('eventify_registrations') || '[]');
          regs = regs.filter(r => r.eventId !== numId);
          localStorage.setItem('eventify_registrations', JSON.stringify(regs));

          resolve({ success: true });
        } catch (err) {
          reject(err.message || 'Failed to delete event');
        }
      }, 300);
    });
  },

  // ── Users ───────────────────────────────────────────────

  /** Fetch all users */
  getUsers() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const users = JSON.parse(localStorage.getItem('eventify_users') || '[]');
          resolve(users);
        } catch (err) {
          reject(err.message || 'Failed to fetch users');
        }
      }, 300);
    });
  },

  /** Fetch a single user by ID */
  getUser(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const users = JSON.parse(localStorage.getItem('eventify_users') || '[]');
          const user = users.find(u => u.id === parseInt(id, 10));
          if (!user) {
            reject('User not found');
            return;
          }
          resolve(user);
        } catch (err) {
          reject(err.message || 'Failed to fetch user');
        }
      }, 300);
    });
  },

  /** Authenticate user (email + password) */
  login(email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const users = JSON.parse(localStorage.getItem('eventify_users') || '[]');
          const user = users.find(u =>
            u.email.toLowerCase() === email.toLowerCase() && u.password === password
          );
          if (!user) {
            reject('Invalid email or password');
            return;
          }
          localStorage.setItem('eventify_current_user', JSON.stringify(user));
          resolve(user);
        } catch (err) {
          reject(err.message || 'Login failed');
        }
      }, 300);
    });
  },

  /** Register a new user */
  register(userData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const users = JSON.parse(localStorage.getItem('eventify_users') || '[]');

          // Check for duplicate email
          if (users.some(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
            reject('Email already registered');
            return;
          }

          const nextId = parseInt(localStorage.getItem('eventify_next_user_id') || '1', 10);
          const newUser = {
            id: nextId,
            name: userData.name || '',
            email: userData.email || '',
            password: userData.password || '',
            role: 'user',
            phone: userData.phone || '',
            bio: '',
            avatar: '',
            joinedDate: new Date().toISOString().split('T')[0]
          };
          users.push(newUser);
          localStorage.setItem('eventify_users', JSON.stringify(users));
          localStorage.setItem('eventify_next_user_id', String(nextId + 1));
          resolve(newUser);
        } catch (err) {
          reject(err.message || 'Registration failed');
        }
      }, 300);
    });
  },

  /** Update user data */
  updateUser(id, data) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const numId = parseInt(id, 10);
          const users = JSON.parse(localStorage.getItem('eventify_users') || '[]');
          const idx = users.findIndex(u => u.id === numId);
          if (idx === -1) {
            reject('User not found');
            return;
          }
          Object.assign(users[idx], data);
          localStorage.setItem('eventify_users', JSON.stringify(users));

          // If this is the currently logged-in user, update that too
          const current = getCurrentUser();
          if (current && current.id === numId) {
            localStorage.setItem('eventify_current_user', JSON.stringify(users[idx]));
          }
          resolve(users[idx]);
        } catch (err) {
          reject(err.message || 'Failed to update user');
        }
      }, 300);
    });
  },

  // ── Registrations ──────────────────────────────────────

  /** Get registrations for a specific user, enriched with event data */
  getRegistrations(userId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const numId = parseInt(userId, 10);
          const regs = JSON.parse(localStorage.getItem('eventify_registrations') || '[]');
          const events = JSON.parse(localStorage.getItem('eventify_events') || '[]');

          const userRegs = regs
            .filter(r => r.userId === numId)
            .map(r => ({
              ...r,
              event: events.find(e => e.id === r.eventId) || null
            }));

          resolve(userRegs);
        } catch (err) {
          reject(err.message || 'Failed to fetch registrations');
        }
      }, 300);
    });
  },

  /** Get ALL registrations enriched with event + user data */
  getAllRegistrations() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const regs = JSON.parse(localStorage.getItem('eventify_registrations') || '[]');
          const events = JSON.parse(localStorage.getItem('eventify_events') || '[]');
          const users = JSON.parse(localStorage.getItem('eventify_users') || '[]');

          const enriched = regs.map(r => ({
            ...r,
            event: events.find(e => e.id === r.eventId) || null,
            user: users.find(u => u.id === r.userId) || null
          }));

          resolve(enriched);
        } catch (err) {
          reject(err.message || 'Failed to fetch all registrations');
        }
      }, 300);
    });
  },

  /** Register current user for an event */
  registerForEvent(eventId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const currentUser = getCurrentUser();
          if (!currentUser) {
            reject('Please log in to register for events');
            return;
          }

          const numEventId = parseInt(eventId, 10);
          const regs = JSON.parse(localStorage.getItem('eventify_registrations') || '[]');
          const events = JSON.parse(localStorage.getItem('eventify_events') || '[]');

          // Check if already registered (active registration)
          const existing = regs.find(r =>
            r.userId === currentUser.id &&
            r.eventId === numEventId &&
            r.status !== 'cancelled'
          );
          if (existing) {
            reject('You are already registered for this event');
            return;
          }

          // Check seat availability
          const event = events.find(e => e.id === numEventId);
          if (!event) {
            reject('Event not found');
            return;
          }
          if (event.registeredSeats >= event.totalSeats) {
            reject('No seats available for this event');
            return;
          }

          // Create registration
          const nextId = parseInt(localStorage.getItem('eventify_next_reg_id') || '1', 10);
          const newReg = {
            id: nextId,
            userId: currentUser.id,
            eventId: numEventId,
            registeredAt: new Date().toISOString(),
            status: 'confirmed'
          };

          regs.push(newReg);
          localStorage.setItem('eventify_registrations', JSON.stringify(regs));
          localStorage.setItem('eventify_next_reg_id', String(nextId + 1));

          // Increment seat count
          event.registeredSeats += 1;
          localStorage.setItem('eventify_events', JSON.stringify(events));

          resolve(newReg);
        } catch (err) {
          reject(err.message || 'Registration failed');
        }
      }, 300);
    });
  },

  /** Cancel a registration */
  cancelRegistration(regId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const numId = parseInt(regId, 10);
          const regs = JSON.parse(localStorage.getItem('eventify_registrations') || '[]');
          const events = JSON.parse(localStorage.getItem('eventify_events') || '[]');

          const regIdx = regs.findIndex(r => r.id === numId);
          if (regIdx === -1) {
            reject('Registration not found');
            return;
          }

          regs[regIdx].status = 'cancelled';

          // Decrement seat count
          const event = events.find(e => e.id === regs[regIdx].eventId);
          if (event && event.registeredSeats > 0) {
            event.registeredSeats -= 1;
          }

          localStorage.setItem('eventify_registrations', JSON.stringify(regs));
          localStorage.setItem('eventify_events', JSON.stringify(events));
          resolve(regs[regIdx]);
        } catch (err) {
          reject(err.message || 'Failed to cancel registration');
        }
      }, 300);
    });
  },

  // ── Categories ─────────────────────────────────────────

  /** Fetch all categories */
  getCategories() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const cats = JSON.parse(localStorage.getItem('eventify_categories') || '[]');
          resolve(cats);
        } catch (err) {
          reject(err.message || 'Failed to fetch categories');
        }
      }, 300);
    });
  }
};


// ─────────────────────────────────────────────────────────────
// Auth helpers
// ─────────────────────────────────────────────────────────────

/**
 * Reads the currently logged-in user from localStorage.
 * @returns {Object|null} parsed user object, or null
 */
const getCurrentUser = () => {
  try {
    const raw = localStorage.getItem('eventify_current_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

/** @returns {boolean} true if a user session exists */
const isLoggedIn = () => getCurrentUser() !== null;

/** @returns {boolean} true if the current user is an admin */
const isAdmin = () => {
  const user = getCurrentUser();
  return user !== null && user.role === 'admin';
};

/** Clear session and redirect to the home page */
const logout = () => {
  localStorage.removeItem('eventify_current_user');
  window.location.href = getBasePath() + 'index.html';
};


// ─────────────────────────────────────────────────────────────
// Toast Notifications
// ─────────────────────────────────────────────────────────────

/**
 * Show a toast notification.
 * @param {string}  message  — text to display
 * @param {'info'|'success'|'error'|'warning'} type — visual style
 * @param {number}  duration — auto-dismiss ms (default 4 000)
 */
const showToast = (message, type = 'info', duration = 4000) => {
  // Ensure container exists
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  // Pick icon & title
  const iconMap = {
    success: ICONS.checkCircle(),
    error: ICONS.xCircle(),
    warning: ICONS.alertTriangle(),
    info: ICONS.info()
  };
  const titleMap = {
    success: 'Success',
    error: 'Error',
    warning: 'Warning',
    info: 'Info'
  };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-icon">${iconMap[type] || iconMap.info}</div>
    <div class="toast-content">
      <div class="toast-title">${titleMap[type] || 'Info'}</div>
      <p class="toast-message">${message}</p>
    </div>
    <button class="toast-close" aria-label="Close">${ICONS.x()}</button>
  `;

  container.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => toast.classList.add('show'));

  /** Remove the toast (with exit animation) */
  const removeToast = () => {
    toast.classList.add('removing');
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  };

  // Close button
  toast.querySelector('.toast-close').addEventListener('click', removeToast);

  // Auto-dismiss
  setTimeout(removeToast, duration);
};


// ─────────────────────────────────────────────────────────────
// Modal
// ─────────────────────────────────────────────────────────────

/**
 * Show a modal dialog.
 * @param {Object}  opts
 * @param {string}  opts.title   — modal heading
 * @param {string}  opts.content — HTML for .modal-body
 * @param {string}  opts.footer  — HTML for .modal-footer
 * @param {'default'|'large'|'small'} opts.size
 * @returns {{ close: Function }}
 */
const showModal = ({ title = '', content = '', footer = '', size = 'default' } = {}) => {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';

  const sizeClass = size !== 'default' ? ` modal-${size}` : '';

  overlay.innerHTML = `
    <div class="modal${sizeClass}">
      <div class="modal-header">
        <h3>${title}</h3>
        <button class="modal-close" aria-label="Close modal">${ICONS.x()}</button>
      </div>
      <div class="modal-body">${content}</div>
      ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
    </div>
  `;

  document.body.appendChild(overlay);

  // Animate in
  requestAnimationFrame(() => overlay.classList.add('active'));

  /** Close & clean up */
  const close = () => {
    overlay.classList.remove('active');
    setTimeout(() => {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }, 300);
    document.removeEventListener('keydown', escHandler);
  };

  // Close triggers
  overlay.querySelector('.modal-close').addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  const escHandler = (e) => {
    if (e.key === 'Escape') close();
  };
  document.addEventListener('keydown', escHandler);

  return { close };
};


// ─────────────────────────────────────────────────────────────
// Confirm Dialog
// ─────────────────────────────────────────────────────────────

/**
 * Show a confirmation dialog.
 * @param {string}   message   — prompt text
 * @param {Function} onConfirm — called when the user clicks "Confirm"
 * @param {string}   title     — dialog heading (default 'Confirm Action')
 */
const showConfirmDialog = (message, onConfirm, title = 'Confirm Action') => {
  const modal = showModal({
    title,
    content: `<p>${message}</p>`,
    footer: `
      <button class="btn btn-secondary" id="confirm-cancel">Cancel</button>
      <button class="btn btn-danger" id="confirm-ok">Confirm</button>
    `
  });

  // Attach button handlers after next tick (element is now in DOM)
  requestAnimationFrame(() => {
    const cancelBtn = document.getElementById('confirm-cancel');
    const okBtn = document.getElementById('confirm-ok');
    if (cancelBtn) cancelBtn.addEventListener('click', () => modal.close());
    if (okBtn) {
      okBtn.addEventListener('click', () => {
        if (typeof onConfirm === 'function') onConfirm();
        modal.close();
      });
    }
  });
};


// ─────────────────────────────────────────────────────────────
// Loading Overlay
// ─────────────────────────────────────────────────────────────

/** Show a full-screen loading spinner */
const showLoading = () => {
  let overlay = document.querySelector('.loading-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'loading-overlay';
    overlay.innerHTML = `
      <div class="loading-spinner">
        <div class="spinner"></div>
        <p>Loading…</p>
      </div>
    `;
    document.body.appendChild(overlay);
  }
  overlay.style.display = 'flex';
};

/** Hide the loading spinner */
const hideLoading = () => {
  const overlay = document.querySelector('.loading-overlay');
  if (overlay) overlay.parentNode.removeChild(overlay);
};


// ─────────────────────────────────────────────────────────────
// Date / Time Formatters
// ─────────────────────────────────────────────────────────────

/**
 * '2026-08-15' → 'Aug 15, 2026'
 * @param {string} dateStr — YYYY-MM-DD
 * @returns {string}
 */
const formatDate = (dateStr) => {
  if (!dateStr) return '';
  try {
    // Append T00:00 so the Date is parsed in local tz
    const d = new Date(dateStr + 'T00:00:00');
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return dateStr;
  }
};

/**
 * '09:00' → '9:00 AM', '18:00' → '6:00 PM'
 * @param {string} timeStr — HH:MM (24-h)
 * @returns {string}
 */
const formatTime = (timeStr) => {
  if (!timeStr) return '';
  try {
    const [hStr, mStr] = timeStr.split(':');
    let h = parseInt(hStr, 10);
    const m = mStr || '00';
    const ampm = h >= 12 ? 'PM' : 'AM';
    if (h === 0) h = 12;
    else if (h > 12) h -= 12;
    return `${h}:${m} ${ampm}`;
  } catch {
    return timeStr;
  }
};

/**
 * '2026-07-10T14:30:00' → 'Jul 10, 2026, 2:30 PM'
 * @param {string} dateTimeStr — ISO datetime
 * @returns {string}
 */
const formatDateTime = (dateTimeStr) => {
  if (!dateTimeStr) return '';
  try {
    const d = new Date(dateTimeStr);
    if (isNaN(d.getTime())) return dateTimeStr;
    return d.toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    }) + ', ' + d.toLocaleTimeString('en-US', {
      hour: 'numeric', minute: '2-digit', hour12: true
    });
  } catch {
    return dateTimeStr;
  }
};


// ─────────────────────────────────────────────────────────────
// Validation
// ─────────────────────────────────────────────────────────────

/**
 * Basic email-format check.
 * @param {string} email
 * @returns {boolean}
 */
const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

/**
 * Validate every [required] field inside a form element.
 * Adds `.error` class + `.form-error` message spans on failure.
 * @param {HTMLFormElement} formElement
 * @returns {boolean} true when the form is valid
 */
const validateForm = (formElement) => {
  if (!formElement) return false;

  // ── Clean up previous errors ──
  formElement.querySelectorAll('.form-error').forEach(el => el.remove());
  formElement.querySelectorAll('.error').forEach(el => el.classList.remove('error'));

  let valid = true;

  /**
   * Attach an error message after a field.
   * @param {HTMLElement} field
   * @param {string} msg
   */
  const addError = (field, msg) => {
    valid = false;
    field.classList.add('error');
    const span = document.createElement('span');
    span.className = 'form-error';
    span.textContent = msg;
    // Insert after the field (or after its parent .input-group if present)
    const parent = field.closest('.input-group') || field;
    parent.insertAdjacentElement('afterend', span);
  };

  const fields = formElement.querySelectorAll('[required]');

  fields.forEach(field => {
    const value = field.value.trim();

    // Required check
    if (!value) {
      addError(field, 'This field is required');
      return; // skip further checks for this field
    }

    // Email format
    if (field.type === 'email' && !validateEmail(value)) {
      addError(field, 'Please enter a valid email address');
      return;
    }

    // Min-length
    const minLen = field.getAttribute('minlength');
    if (minLen && value.length < parseInt(minLen, 10)) {
      addError(field, `Minimum ${minLen} characters required`);
      return;
    }

    // Password match (data-match="#password")
    const matchSelector = field.getAttribute('data-match');
    if (matchSelector) {
      const otherField = formElement.querySelector(matchSelector);
      if (otherField && value !== otherField.value) {
        addError(field, 'Passwords do not match');
      }
    }
  });

  return valid;
};


// ─────────────────────────────────────────────────────────────
// Pagination
// ─────────────────────────────────────────────────────────────

/**
 * Slice an array into a page.
 * @param {Array}  items
 * @param {number} page   — 1-based page number
 * @param {number} perPage
 * @returns {{ items: Array, currentPage: number, totalPages: number, totalItems: number }}
 */
const paginate = (items, page, perPage = 6) => {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const start = (currentPage - 1) * perPage;
  const sliced = items.slice(start, start + perPage);
  return { items: sliced, currentPage, totalPages, totalItems };
};

/**
 * Render pagination buttons into a container.
 * @param {HTMLElement}  container
 * @param {{ currentPage: number, totalPages: number }} meta
 * @param {Function}     onPageChange — receives the page number
 */
const renderPagination = (container, { currentPage, totalPages }, onPageChange) => {
  if (!container) return;
  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  const pag = document.createElement('div');
  pag.className = 'pagination';

  // Previous button
  const prevBtn = document.createElement('button');
  prevBtn.className = 'pagination-btn';
  prevBtn.innerHTML = `${ICONS.chevronLeft()} Prev`;
  prevBtn.disabled = currentPage === 1;
  prevBtn.addEventListener('click', () => onPageChange(currentPage - 1));
  pag.appendChild(prevBtn);

  /**
   * Helper — create a page number button.
   * @param {number} n
   */
  const addPageBtn = (n) => {
    const btn = document.createElement('button');
    btn.className = `pagination-btn${n === currentPage ? ' active' : ''}`;
    btn.textContent = n;
    btn.addEventListener('click', () => onPageChange(n));
    pag.appendChild(btn);
  };

  /** Add ellipsis span */
  const addEllipsis = () => {
    const span = document.createElement('span');
    span.className = 'pagination-ellipsis';
    span.textContent = '…';
    pag.appendChild(span);
  };

  // Page numbers with ellipsis logic
  if (totalPages <= 7) {
    // Show all pages
    for (let i = 1; i <= totalPages; i++) addPageBtn(i);
  } else {
    // Always show first
    addPageBtn(1);

    if (currentPage > 3) addEllipsis();

    // Pages around current
    const rangeStart = Math.max(2, currentPage - 1);
    const rangeEnd = Math.min(totalPages - 1, currentPage + 1);
    for (let i = rangeStart; i <= rangeEnd; i++) addPageBtn(i);

    if (currentPage < totalPages - 2) addEllipsis();

    // Always show last
    addPageBtn(totalPages);
  }

  // Next button
  const nextBtn = document.createElement('button');
  nextBtn.className = 'pagination-btn';
  nextBtn.innerHTML = `Next ${ICONS.chevronRight()}`;
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.addEventListener('click', () => onPageChange(currentPage + 1));
  pag.appendChild(nextBtn);

  container.innerHTML = '';
  container.appendChild(pag);
};


// ─────────────────────────────────────────────────────────────
// Debounce
// ─────────────────────────────────────────────────────────────

/**
 * Standard debounce.
 * @param {Function} fn
 * @param {number}   delay — milliseconds (default 300)
 * @returns {Function}
 */
const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
};
