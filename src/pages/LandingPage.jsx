import { Link } from 'react-router-dom';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import {
  Settings,
  Building2,
  Users,
  Warehouse,
  Store,
  BarChart3,
  ArrowRight,
  Radio,
  Boxes
} from 'lucide-react';

import './LandingPage.css';
import logoImg from '../assets/vyapti_logo_white.png';
import warehouseBg from '../assets/warehouse_bg.jpg';

const modules = [
  {
    id: 'system-config',
    bay: 'BAY-01',
    zone: 'GLOBAL CONFIG',
    name: 'System Configuration',
    telemetry: 'ROLES & POLICIES',
    icon: Settings,
    path: '/system-config',
  },
  {
    id: 'hq-operations',
    bay: 'BAY-02',
    zone: 'CENTRAL HQ',
    name: 'HQ Operations',
    telemetry: 'CENTRAL GOVERNANCE',
    icon: Building2,
    path: '/hq-operations',
  },
  {
    id: 'vendor-management',
    bay: 'BAY-03',
    zone: 'INBOUND VENDORS',
    name: 'Vendor Management System',
    telemetry: 'SUPPLIER & PO PIPELINE',
    icon: Users,
    path: '/vendor-management',
  },
  {
    id: 'warehouse-management',
    bay: 'BAY-04',
    zone: 'LOGISTICS & WMS',
    name: 'Warehouse Management System',
    telemetry: 'INVENTORY & FULFILLMENT',
    icon: Warehouse,
    path: '/warehouse-management',
  },
  {
    id: 'store-operations',
    bay: 'BAY-05',
    zone: 'OUTBOUND STORES',
    name: 'Store Operations',
    telemetry: 'POS & DISPATCH FLEET',
    icon: Store,
    path: '/store-operations',
  },
  {
    id: 'reports-analytics',
    bay: 'BAY-06',
    zone: 'ANALYTICS ENGINE',
    name: 'Reports & Analytics',
    telemetry: 'LIVE METRICS & KPIS',
    icon: BarChart3,
    path: '/reports-analytics',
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
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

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
          </motion.div>

          {/* Module Grid (3x2 Strict Layout) */}
          <motion.div 
            className="module-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {modules.map((m) => {
              const IconComponent = m.icon;
              return (
                <motion.div key={m.id} variants={itemVariants} style={{ display: 'flex', flexDirection: 'column' }}>
                  <Link to={m.path} className="card">
                    {/* Industrial Caution / Hazard Bar */}
                    <span className="card__caution-bar" />
                    
                    <div className="card__header">
                      <div className="card__icon-wrapper">
                        <IconComponent className="card__icon" strokeWidth={1.75} />
                      </div>
                      <span className="card__bay-tag">{m.bay} // {m.zone}</span>
                    </div>

                    <div className="card__footer">
                      <div>
                        <h2 className="card__title">{m.name}</h2>
                        <div className="card__telemetry-sub">
                          <span className="card__telemetry-dot" />
                          <span>{m.telemetry}</span>
                        </div>
                      </div>
                      
                      <span className="card__action" aria-label="Open Module">
                        <ArrowRight className="card__action-icon" strokeWidth={2} />
                      </span>
                    </div>
                  </Link>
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
