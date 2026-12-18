import { NavLink, useNavigate } from 'react-router-dom';
import { Lock, LogOut } from 'lucide-react';

import { useAuth } from '../hooks/useAuth';
import { getSection } from '../utils/accessRegistry';
import './AccessControl.css';

/**
 * Inner-module nav item. Renders a normal NavLink when the user has the section,
 * otherwise a blurred, locked button that triggers the "no access" toast.
 */
export function SectionNavLink({ moduleId, sectionId, icon: Icon, onDenied }) {
  const { hasSectionAccess } = useAuth();
  const section = getSection(moduleId, sectionId);
  if (!section) return null;

  if (!hasSectionAccess(moduleId, sectionId)) {
    return (
      <button
        type="button"
        className="vms-nav-link vms-nav-link--locked"
        aria-disabled="true"
        title="You don't have access"
        onClick={() => onDenied?.()}
      >
        <Icon className="vms-nav-icon" />
        <span>{section.label}</span>
        <Lock className="vms-nav-lock" />
      </button>
    );
  }

  return (
    <NavLink
      to={section.path}
      className={({ isActive }) => `vms-nav-link ${isActive ? 'vms-nav-link--active' : ''}`}
    >
      <Icon className="vms-nav-icon" />
      <span>{section.label}</span>
    </NavLink>
  );
}

/** Signed-in user chip + Sign Out, shared by all module navbars. */
export function NavbarSession() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initials = (user?.displayName || user?.username || '?')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  function handleSignOut() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="vms-navbar__right">
      <div className="vms-user-profile">
        <div className="vms-user-avatar">{initials}</div>
        <div className="vms-user-text">
          <span className="vms-user-welcome">Welcome, {user?.displayName}</span>
          <span className="vms-user-role">{user?.role} // {user?.userId}</span>
        </div>
      </div>

      <button type="button" className="vms-logout-btn" title="Sign Out" onClick={handleSignOut}>
        <LogOut size={13} />
        <span>Sign Out</span>
      </button>
    </div>
  );
}
