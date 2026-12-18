import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardList,
  CheckCircle2,
  Truck,
  Tag,
} from 'lucide-react';

import { SectionNavLink, NavbarSession } from '../../../components/ModuleNav';
import { AccessToast } from '../../../components/AccessToast';
import { useAccessDeniedToast } from '../../../hooks/useAccessDeniedToast';
import './VendorNavbar.css';
import logoImg from '../../../assets/vyapti_logo.png';

const MODULE_ID = 'vendor-management';

const NAV_ITEMS = [
  { sectionId: 'dashboard', icon: LayoutDashboard },
  { sectionId: 'work-orders', icon: ClipboardList },
  { sectionId: 'tag-acknowledgement', icon: CheckCircle2 },
  { sectionId: 'asn-details', icon: Truck },
  { sectionId: 'tag-creation', icon: Tag },
];

export default function VendorNavbar({ activePage = 'Vendor Dashboard' }) {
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

          <nav className="vms-nav-links" aria-label="Vendor Sub-modules">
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
