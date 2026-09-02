import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardList,
  CheckCircle2,
  Truck,
  Tag,
  LogOut,
} from 'lucide-react';

import './VendorNavbar.css';
import logoImg from '../../../assets/vyapti_logo.png';

export default function VendorNavbar({ activePage = 'Vendor Dashboard' }) {
  return (
    <header className="vms-header-container">
      {/* Primary Navigation */}
      <div className="vms-navbar">
        <div className="vms-navbar__left">
          <Link to="/" title="Return to Module Selector">
            <img src={logoImg} alt="TeCMi Vyapti" className="vms-navbar__logo" />
          </Link>

          <nav className="vms-nav-links" aria-label="Vendor Sub-modules">
            <NavLink
              to="/vendor-management/dashboard"
              className={({ isActive }) => `vms-nav-link ${isActive ? 'vms-nav-link--active' : ''}`}
            >
              <LayoutDashboard className="vms-nav-icon" />
              <span>Dashboard</span>
            </NavLink>

            <NavLink
              to="/vendor-management/work-orders"
              className={({ isActive }) => `vms-nav-link ${isActive ? 'vms-nav-link--active' : ''}`}
            >
              <ClipboardList className="vms-nav-icon" />
              <span>Work Order Details</span>
            </NavLink>

            <NavLink
              to="/vendor-management/tag-acknowledgement"
              className={({ isActive }) => `vms-nav-link ${isActive ? 'vms-nav-link--active' : ''}`}
            >
              <CheckCircle2 className="vms-nav-icon" />
              <span>Tag Receive Acknowledgement</span>
            </NavLink>

            <NavLink
              to="/vendor-management/asn-details"
              className={({ isActive }) => `vms-nav-link ${isActive ? 'vms-nav-link--active' : ''}`}
            >
              <Truck className="vms-nav-icon" />
              <span>ASN Details</span>
            </NavLink>

            <NavLink
              to="/vendor-management/tag-creation"
              className={({ isActive }) => `vms-nav-link ${isActive ? 'vms-nav-link--active' : ''}`}
            >
              <Tag className="vms-nav-icon" />
              <span>Tag Creation</span>
            </NavLink>
          </nav>
        </div>

        {/* Right: User Info & Sign Out */}
        <div className="vms-navbar__right">
          <div className="vms-user-profile">
            <div className="vms-user-avatar">V2</div>
            <div className="vms-user-text">
              <span className="vms-user-welcome">Welcome, V2</span>
              <span className="vms-user-role">VENDOR LOGISTICS // OP-88204</span>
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
          <span className="vms-breadcrumb__module">Vendor Management System</span>
          <span className="vms-breadcrumb__sep">|</span>
          <span className="vms-breadcrumb__page">{activePage}</span>
        </div>

        <div className="vms-subbar__meta">
          <div className="vms-status-chip">
            <span className="vms-status-chip__dot" />
            <span>RFID SYNC ACTIVE</span>
          </div>
          <span>STATION: <strong>GATE-03 // INBOUND DOCK</strong></span>
          <span>SLA: <strong>99.9%</strong></span>
        </div>
      </div>
    </header>
  );
}
