import { Link } from 'react-router-dom';
import { Users } from 'lucide-react';

import { SectionNavLink, NavbarSession } from '../../../components/ModuleNav';
import { AccessToast } from '../../../components/AccessToast';
import { useAccessDeniedToast } from '../../../hooks/useAccessDeniedToast';
import logoImg from '../../../assets/vyapti_logo.png';
import '../../vendor-management/components/VendorNavbar.css'; // Reusing the same CSS for consistency

const MODULE_ID = 'system-config';

const NAV_ITEMS = [
  { sectionId: 'user-master', icon: Users },
];

export default function SystemConfigNavbar({ activePage = 'User Master' }) {
  const [deniedMsg, showDenied] = useAccessDeniedToast();

  return (
    <header className="vms-header-container">
      <AccessToast message={deniedMsg} />
      {/* Primary Navigation */}
      <div className="vms-navbar">
        <div className="vms-navbar__left">
          <Link to="/" title="Return to Module Selector">
            <img src={logoImg} alt="TeCMi Vyapti" className="vms-navbar__logo" />
          </Link>

          <nav className="vms-nav-links" aria-label="System Config Sub-modules">
            {NAV_ITEMS.map((item) => (
              <SectionNavLink
                key={item.sectionId}
                moduleId={MODULE_ID}
                sectionId={item.sectionId}
                icon={item.icon}
                onDenied={showDenied}
              />
            ))}
          </nav>
        </div>

        {/* Right: User Info & Sign Out */}
        <NavbarSession />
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
