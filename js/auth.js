/**
 * auth.js — Authentication logic for Eventify login & register pages.
 * @file auth.js
 */

document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;

  // Redirect if already logged in
  if (isLoggedIn()) {
    const base = getBasePath();
    window.location.href = base + 'pages/dashboard.html';
    return;
  }

  if (path.includes('login.html')) initLogin();
  if (path.includes('register.html')) initRegister();
});

// ─────────────────────────────────────────────────────────────
// Login
// ─────────────────────────────────────────────────────────────

function initLogin() {
  const form = document.getElementById('login-form');
  if (!form) return;

  // Toggle password visibility
  const toggleBtn = document.getElementById('toggle-password');
  const passInput = document.getElementById('password');
  if (toggleBtn && passInput) {
    toggleBtn.addEventListener('click', () => {
      const type = passInput.type === 'password' ? 'text' : 'password';
      passInput.type = type;
      toggleBtn.innerHTML = type === 'password' ? ICONS.eye() : ICONS.x();
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm(form)) return;

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner" style="width:20px;height:20px;border-width:2px;"></span> Signing In...';

    try {
      const user = await API.login(email, password);
      showToast(`Welcome back, ${user.name}!`, 'success');
      setTimeout(() => {
        window.location.href = user.role === 'admin' ? 'admin.html' : 'dashboard.html';
      }, 800);
    } catch (err) {
      showToast(err, 'error');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sign In';
    }
  });
}

// ─────────────────────────────────────────────────────────────
// Register
// ─────────────────────────────────────────────────────────────

function initRegister() {
  const form = document.getElementById('register-form');
  if (!form) return;

  // Toggle password visibility
  document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.previousElementSibling;
      if (!input) return;
      const type = input.type === 'password' ? 'text' : 'password';
      input.type = type;
      btn.innerHTML = type === 'password' ? ICONS.eye() : ICONS.x();
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm(form)) return;

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    if (password !== confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }

    const terms = document.getElementById('terms');
    if (terms && !terms.checked) {
      showToast('Please accept the terms and conditions', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner" style="width:20px;height:20px;border-width:2px;"></span> Creating Account...';

    try {
      await API.register({ name, email, password });
      showToast('Account created successfully! Please sign in.', 'success');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1200);
    } catch (err) {
      showToast(err, 'error');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Create Account';
    }
  });
}
