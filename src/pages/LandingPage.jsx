import { useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import {
  ArrowRight,
  LogOut,
  BarChart3,
  Building2,
  Lock,
  Radio,
  Settings,
  Store,
  Users,
  Warehouse,
  ShieldCheck,
  Cpu,
  Sliders,
  Database,
  Globe2,
  Network,
  Layers,
  FileCheck2,
  Truck,
  FileSpreadsheet,
  Tag,
  PackageCheck,
  Boxes,
  ScanLine,
  QrCode,
  ShoppingBag,
  Receipt,
  CreditCard,
  TrendingUp,
  PieChart,
  Activity,
  Gauge
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';
import { useAccessDeniedToast } from '../hooks/useAccessDeniedToast';
import { AccessToast } from '../components/AccessToast';

import logoImg from '../assets/vyapti_logo.png';
import warehouseBg from '../assets/warehouse_bg.jpg';
import './LandingPage.css';

const modules = [
  {
    id: 'system-config',
    bay: 'BAY-01',
    zone: 'GLOBAL CONFIG',
    name: 'System Configuration',
    telemetry: 'ROLES & POLICIES',
    icon: Settings,
    path: '/system-config',
    watermarkIcon: Cpu,
    features: [
      { icon: ShieldCheck, label: 'Roles & Security' },
      { icon: Sliders, label: 'Parameters' },
      { icon: Database, label: 'Audit Logs' },
    ],
  },
  {
    id: 'hq-operations',
    bay: 'BAY-02',
    zone: 'CENTRAL HQ',
    name: 'HQ Operations',
    telemetry: 'CENTRAL GOVERNANCE',
    icon: Building2,
    path: '/hq-operations',
    watermarkIcon: Network,
    features: [
      { icon: Globe2, label: 'Multi-Facility' },
      { icon: Layers, label: 'Master Catalog' },
      { icon: FileCheck2, label: 'Directives' },
    ],
  },
  {
    id: 'vendor-management',
    bay: 'BAY-03',
    zone: 'INBOUND VENDORS',
    name: 'Vendor Management System',
    telemetry: 'SUPPLIER & PO PIPELINE',
    icon: Users,
    path: '/vendor-management',
    watermarkIcon: Truck,
    features: [
      { icon: FileSpreadsheet, label: 'Work Orders' },
      { icon: Tag, label: 'Tag Creation' },
      { icon: PackageCheck, label: 'Inbound ASN' },
    ],
  },
  {
    id: 'warehouse-management',
    bay: 'BAY-04',
    zone: 'LOGISTICS & WMS',
    name: 'Warehouse Management System',
    telemetry: 'INVENTORY & FULFILLMENT',
    icon: Warehouse,
    path: '/warehouse-management',
    watermarkIcon: Boxes,
    features: [
      { icon: Boxes, label: 'Bin Putaway' },
      { icon: ScanLine, label: 'RFID Inbound' },
      { icon: QrCode, label: 'Pick & Pack' },
    ],
  },
  {
    id: 'store-operations',
    bay: 'BAY-05',
    zone: 'OUTBOUND STORES',
    name: 'Store Operations',
    telemetry: 'POS & DISPATCH FLEET',
    icon: Store,
    path: '/store-operations',
    watermarkIcon: ShoppingBag,
    features: [
      { icon: Store, label: 'POS Terminal' },
      { icon: Receipt, label: 'Store GRN' },
      { icon: CreditCard, label: 'Store Restock' },
    ],
  },
  {
    id: 'reports-analytics',
    bay: 'BAY-06',
    zone: 'ANALYTICS ENGINE',
    name: 'Reports & Analytics',
    telemetry: 'LIVE METRICS & KPIS',
    icon: BarChart3,
    path: '/reports-analytics',
    watermarkIcon: TrendingUp,
    features: [
      { icon: Activity, label: 'Throughput KPIs' },
      { icon: PieChart, label: 'SLA Tracking' },
      { icon: Gauge, label: 'SP Data Feeds' },
    ],
  },
];

// Framer Motion Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 140,
      damping: 16
    }
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' }
  },
};

export default function LandingPage() {
  const { user, logout, hasModuleAccess } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [accessDeniedMsg, showAccessDenied] = useAccessDeniedToast();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const initials = (user?.displayName || user?.username || '?')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  // Redirected here from a module URL the user isn't permitted to open
  useEffect(() => {
    if (location.state?.accessDenied) {
      showAccessDenied();
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location.state, location.pathname, navigate, showAccessDenied]);

  function handleLockedClick() {
    showAccessDenied();
  }

  function handleSignOut() {
    logout();
    navigate('/login', { replace: true });
  }

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div className="landing-page" onMouseMove={handleMouseMove}>
      {/* Warehouse Atmospheric Photo & Blueprint Grid */}
      <div
        className="landing-page__bg-photo"
        style={{ backgroundImage: `url(${warehouseBg})` }}
      />
      <div className="landing-page__bg-grid" />
      <div className="landing-page__bg-crosshairs" />

      {/* Dynamic Mouse Spotlight */}
      <motion.div
        className="landing-page__spotlight"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(245, 158, 11, 0.07),
              transparent 80%
            )
          `
        }}
      />

      {/* Header */}
      <motion.header
        className="header"
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
      >
        <div className="header__brand">
          <img src={logoImg} alt="TeCMi Vyapti Logo" className="header__logo-img" />
        </div>

        {user && (
          <div className="header__session">
            <div className="header__user-avatar">{initials}</div>
            <div className="header__user-text">
              <span className="header__user-name">{user.displayName}</span>
              <span className="header__user-role">
                {user.role} // {user.isAdmin ? 'ALL MODULES' : `${user.allowedModules.length} OF ${modules.length} MODULES`}
              </span>
            </div>
            <button type="button" className="header__signout" onClick={handleSignOut} title="Sign Out">
              <LogOut size={13} />
              <span>Sign Out</span>
            </button>
          </div>
        )}
      </motion.header>

      {/* Main Content */}
      <main className="main">
        <div className="main__container">
          {/* Page Title */}
          <motion.div
            className="page-header"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div>
              <div className="page-header__meta">
                <span className="page-header__tag">LOGISTICS OS</span>
                <span className="page-header__subtext">FACILITY DISPATCH CONSOLE</span>
              </div>
              <h1 className="page-header__title">Select Operations Module</h1>
            </div>
            <div className="page-header__permission-note">
              Access Policy: Permitted modules only
            </div>
          </motion.div>

          <AccessToast message={accessDeniedMsg} />

          {/* Module Grid (3x2 Strict Layout) */}
          <motion.div
            className="module-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {modules.map((m) => {
              const IconComponent = m.icon;
              const WatermarkIcon = m.watermarkIcon;
              const hasAccess = hasModuleAccess(m.id);
              const cardContent = (
                <>
                    {/* Industrial Caution / Hazard Bar */}
                    <span className="card__caution-bar" />

                    {/* Decorative Gray Watermark SVG */}
                    <div className="card__watermark" aria-hidden="true">
                      <WatermarkIcon size={96} strokeWidth={1.25} />
                    </div>

                    <div className="card__header">
                      <div className="card__icon-wrapper">
                        <IconComponent className="card__icon" strokeWidth={1.75} />
                      </div>
                    </div>

                    {/* Gray SVG Topic Badges to fill white space */}
                    <div className="card__features-row">
                      {m.features.map((feat, idx) => {
                        const FeatIcon = feat.icon;
                        return (
                          <div key={idx} className="card__feature-chip">
                            <FeatIcon size={13} className="card__feature-icon" strokeWidth={1.75} />
                            <span>{feat.label}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="card__footer">
                      <div>
                        <h2 className="card__title">{m.name}</h2>
                        <div className="card__telemetry-sub">
                          <span className="card__telemetry-dot" />
                          <span>{m.telemetry}</span>
                        </div>
                      </div>

                      <span className="card__action" aria-label={hasAccess ? 'Open Module' : 'Access Restricted'}>
                        {hasAccess ? (
                          <ArrowRight className="card__action-icon" strokeWidth={2} />
                        ) : (
                          <Lock className="card__action-icon" strokeWidth={2} />
                        )}
                      </span>
                    </div>
                </>
              );

              return (
                <motion.div key={m.id} variants={itemVariants} style={{ display: 'flex', flexDirection: 'column' }}>
                  {hasAccess ? (
                    <Link to={m.path} className="card">
                      {cardContent}
                    </Link>
                  ) : (
                    <div
                      role="button"
                      tabIndex={0}
                      aria-disabled="true"
                      className="card card--locked"
                      onClick={handleLockedClick}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleLockedClick();
                        }
                      }}
                    >
                      <div className="card__locked-content" aria-hidden="true">
                        {cardContent}
                      </div>
                      <span className="card__lock-badge">
                        <Lock size={11} strokeWidth={2.5} />
                        <span>NO ACCESS</span>
                      </span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <div className="footer__indicator">
          <Radio size={12} color="var(--color-safety)" />
          <span>TeCMi Vyapti · Enterprise Logistics Platform</span>
        </div>
        <span>Version 1.0</span>
      </motion.footer>
    </div>
  );
}
