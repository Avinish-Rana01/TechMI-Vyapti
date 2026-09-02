import { NavLink, Link } from 'react-router-dom';
import {
  Users,
  LogOut,
} from 'lucide-react';

import logoImg from '../../../assets/vyapti_logo.png';
import '../../vendor-management/components/VendorNavbar.css'; // Reusing the same CSS for consistency

export default function SystemConfigNavbar({ activePage = 'User Master' }) {
  return (
    <header className="vms-header-container">
      {/* Primary Navigation */}
      <div className="vms-navbar">
        <div className="vms-navbar__left">
          <Link to="/" title="Return to Module Selector">
            <img src={logoImg} alt="TeCMi Vyapti" className="vms-navbar__logo" />
          </Link>

          <nav className="vms-nav-links" aria-label="System Config Sub-modules">
            <NavLink
              to="/system-config/user-master"
              className={({ isActive }) => `vms-nav-link ${isActive ? 'vms-nav-link--active' : ''}`}
            >
              <Users className="vms-nav-icon" />
              <span>User Master</span>
            </NavLink>
          </nav>
        </div>

        {/* Right: User Info & Sign Out */}
        <div className="vms-navbar__right">
          <div className="vms-user-profile">
            <div className="vms-user-avatar" style={{ background: 'linear-gradient(135deg, #0b0f19, #8b5cf6)' }}>AD</div>
            <div className="vms-user-text">
              <span className="vms-user-welcome">Welcome, Admin</span>
              <span className="vms-user-role">GLOBAL ADMIN // SEC-001</span>
            </div>
          </div>

          <Link to="/" className="vms-logout-btn" title="Sign Out">
            <LogOut size={13} />
            <span>Sign Out</span>
          </Link>
        </div>
      </div>

      {/* Sub-header Breadcrumb Bar */}
      <div className="vms-subbar">
        <div className="vms-breadcrumb">
          <span className="vms-breadcrumb__module">System Configuration</span>
          <span className="vms-breadcrumb__sep">|</span>
          <span className="vms-breadcrumb__page">{activePage}</span>
        </div>

        <div className="vms-subbar__meta">
          <div className="vms-status-chip">
            <span className="vms-status-chip__dot" style={{ backgroundColor: '#3b82f6' }} />
            <span style={{ color: '#2563eb' }}>AUDIT LOG ACTIVE</span>
          </div>
          <span>NODE: <strong>CORE-SERVER // MAIN DB</strong></span>
          <span>UPTIME: <strong>99.99%</strong></span>
        </div>
      </div>
    </header>
  );
}
