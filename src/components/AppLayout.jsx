import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

function AppLayout() {
  const { tasks } = useTasks();
  const { user, storageType, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const menuBtnRef = useRef(null);

  const totalCount = tasks.length;
  const closedCount = tasks.filter((t) => t.status === 'Closed').length;

  const closeSidebar = () => setSidebarOpen(false);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSidebarOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [sidebarOpen]);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const initials = (user?.name || user?.username || 'U')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  return (
    <div className="workspace">
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      <aside
        id="workspace-sidebar"
        className={sidebarOpen ? 'sidebar open' : 'sidebar'}
      >
        <div className="sidebar-brand">
          <div className="brand-badge" aria-hidden="true">TF</div>
          <div>
            <p className="brand-name">TaskFlow</p>
            <p className="brand-meta">Protected Workspace</p>
          </div>
          <button
            type="button"
            className="sidebar-close"
            aria-label="Close navigation menu"
            onClick={closeSidebar}
          >
            &times;
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <p className="nav-section-label">Workspace</p>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
            onClick={closeSidebar}
          >
            <span>Dashboard</span>
          </NavLink>
          <NavLink
            to="/tasks"
            end
            className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
            onClick={closeSidebar}
          >
            <span>All Tasks</span>
            <span className="nav-count">{totalCount}</span>
          </NavLink>
          <NavLink
            to="/tasks/add"
            className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
            onClick={closeSidebar}
          >
            <span>Add Task</span>
          </NavLink>
          <NavLink
            to="/tasks/completed"
            className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
            onClick={closeSidebar}
          >
            <span>Completed Tasks</span>
            <span className="nav-count">{closedCount}</span>
          </NavLink>

          <p className="nav-section-label nav-section-spaced">Security</p>
          <NavLink
            to="/session"
            className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
            onClick={closeSidebar}
          >
            <span>JWT Session</span>
            <span className="jwt-dot" aria-hidden="true" />
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="user-card">
            <div className="user-row">
              <div className="user-avatar" aria-hidden="true">{initials}</div>
              <div className="user-info">
                <p className="user-name">{user?.name || user?.username}</p>
                <p className="user-role">{user?.role}</p>
              </div>
            </div>
            <p className="storage-pill">
              Stored in <strong>{storageType}</strong>
            </p>
            <button
              type="button"
              className="btn btn-sm btn-logout btn-full"
              onClick={handleLogout}
            >
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      <div className="workspace-main">
        <header className="topbar">
          <button
            ref={menuBtnRef}
            type="button"
            className="menu-btn"
            aria-expanded={sidebarOpen}
            aria-controls="workspace-sidebar"
            aria-label="Open navigation menu"
            onClick={() => setSidebarOpen(true)}
          >
            &#9776;
          </button>
          <p className="topbar-note">
            Authenticated Session &middot; Simulated JWT Protection
          </p>
          <div className="topbar-right">
            <NavLink to="/session" className="topbar-session-link">
              Inspect JWT
            </NavLink>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </header>

        <main className="page-container">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
