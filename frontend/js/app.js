/**
 * TaskPilot Enterprise — Shared UI Framework
 */

document.addEventListener('DOMContentLoaded', () => {
  // Check session on page load
  if (!window.location.pathname.endsWith('login.html') && !window.location.pathname.endsWith('index.html')) {
    auth.checkSession();
    initializeShellComponents();
  }
});

async function initializeShellComponents() {
  await loadSidebar();
  await loadNavbar();
  restoreThemePreference();
}

async function loadSidebar() {
  const container = document.getElementById('sidebar-container');
  if (!container) return;

  try {
    const response = await fetch('components/sidebar.html');
    const html = await response.text();
    container.innerHTML = html;

    const user = auth.getCurrentUser();
    if (user) {
      document.getElementById('nav-username').innerText = user.name;
      document.getElementById('nav-userrole').innerText = user.role === 'admin' ? 'Administrator' : 'Employee';
      document.getElementById('nav-avatar').innerText = getInitials(user.name);

      renderSidebarLinks(user.role);
    }
  } catch (err) {
    console.error('Failed to load sidebar template:', err);
  }
}

async function loadNavbar() {
  const container = document.getElementById('navbar-container');
  if (!container) return;

  try {
    const response = await fetch('components/navbar.html');
    const html = await response.text();
    container.innerHTML = html;
  } catch (err) {
    console.error('Failed to load navbar template:', err);
  }
}

function renderSidebarLinks(role) {
  const menu = document.getElementById('sidebar-menu-items');
  if (!menu) return;

  let links = '';
  if (role === 'admin') {
    links = `
      <div class="menu-label">Console</div>
      <a class="sidebar-link" href="admin-dashboard.html" id="link-admin-dashboard">
        <i class="ti ti-smart-home"></i>
        <span>Dashboard</span>
      </a>
      <a class="sidebar-link" href="task-management.html" id="link-task-management">
        <i class="ti ti-checkbox"></i>
        <span>Tasks</span>
      </a>
      <a class="sidebar-link" href="employee-management.html" id="link-employee-management">
        <i class="ti ti-users"></i>
        <span>Employees</span>
      </a>
      <div class="menu-label">Reports & Profile</div>
      <a class="sidebar-link" href="reports.html" id="link-reports">
        <i class="ti ti-chart-bar"></i>
        <span>Reports</span>
      </a>
      <a class="sidebar-link" href="profile.html" id="link-profile">
        <i class="ti ti-settings"></i>
        <span>Profile</span>
      </a>
    `;
  } else {
    links = `
      <div class="menu-label">My Space</div>
      <a class="sidebar-link" href="employee-dashboard.html" id="link-employee-dashboard">
        <i class="ti ti-checkbox"></i>
        <span>My Tasks</span>
      </a>
      <div class="menu-label">Management</div>
      <a class="sidebar-link" href="task-management.html" id="link-task-management">
        <i class="ti ti-checkbox"></i>
        <span>Tasks</span>
      </a>
      <a class="sidebar-link" href="employee-management.html" id="link-employee-management">
        <i class="ti ti-users"></i>
        <span>Employees</span>
      </a>
      <div class="menu-label">Settings</div>
      <a class="sidebar-link" href="profile.html" id="link-profile">
        <i class="ti ti-settings"></i>
        <span>My Profile</span>
      </a>
    `;
  }

  menu.innerHTML = links;
  highlightActiveSidebarLink();
}

function highlightActiveSidebarLink() {
  const path = window.location.pathname;
  const pageName = path.substring(path.lastIndexOf('/') + 1);
  
  // Strip extension
  const idStr = pageName.replace('.html', '');
  const element = document.getElementById(`link-${idStr}`);
  
  if (element) {
    element.classList.add('active');
  }
}

function toggleMobileSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.classList.toggle('mobile-active');
}

function handleLogout() {
  auth.handleLogout();
}

// Theme Controls
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const target = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', target);
  localStorage.setItem('tp_theme', target);

  const icon = document.getElementById('theme-icon');
  if (icon) icon.className = target === 'dark' ? 'ti ti-moon' : 'ti ti-sun';
}

function restoreThemePreference() {
  const saved = localStorage.getItem('tp_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  const icon = document.getElementById('theme-icon');
  if (icon) icon.className = saved === 'dark' ? 'ti ti-moon' : 'ti ti-sun';
}

// Toast alerts
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = 'ti-info-circle';
  if (type === 'success') icon = 'ti-circle-check';
  else if (type === 'warning') icon = 'ti-alert-circle';
  else if (type === 'danger') icon = 'ti-alert-triangle';

  toast.innerHTML = `
    <i class="ti ${icon} toast-icon"></i>
    <div class="toast-message">${message}</div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => {
      container.removeChild(toast);
    }, 300);
  }, 3000);
}

function getInitials(name) {
  if (!name) return 'TP';
  return name.split(' ').map(p => p[0]).join('').substring(0, 2).toUpperCase();
}

function getEmptyStateHTML(title, desc, icon = 'ti-database-off') {
  return `
    <div class="empty-state">
      <div class="empty-state-icon"><i class="ti ${icon}"></i></div>
      <div class="empty-state-title">${title}</div>
      <div class="empty-state-desc">${desc}</div>
    </div>
  `;
}
