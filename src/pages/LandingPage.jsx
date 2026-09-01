import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Settings,
  Building2,
  Users,
  Warehouse,
  Store,
  BarChart3,
  Boxes,
} from 'lucide-react';

import './LandingPage.css';

const modules = [
  {
    id: 'system-config',
    name: 'System Config',
    icon: Settings,
    path: '/system-config',
  },
  {
    id: 'hq-operations',
    name: 'HQ Operations',
    icon: Building2,
    path: '/hq-operations',
  },
  {
    id: 'vendor-management',
    name: 'Vendor Management',
    icon: Users,
    path: '/vendor-management',
  },
  {
    id: 'warehouse-management',
    name: 'Warehouse Management',
    icon: Warehouse,
    path: '/warehouse-management',
  },
  {
    id: 'store-operations',
    name: 'Store Operations',
    icon: Store,
    path: '/store-operations',
  },
  {
    id: 'reports-analytics',
    name: 'Reports & Analytics',
    icon: BarChart3,
    path: '/reports-analytics',
  }
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15, scale: 0.98 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { 
      type: 'spring', 
      stiffness: 120, 
      damping: 15 
    }
  },
};

const headerVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' }
  },
};

export default function LandingPage() {
  return (
    <div className="landing-page">
      {/* Animated Mesh Background */}
      <div className="landing-page__bg" aria-hidden="true">
        <div className="landing-page__mesh-blob landing-page__mesh-blob--1" />
        <div className="landing-page__mesh-blob landing-page__mesh-blob--2" />
        <div className="landing-page__mesh-blob landing-page__mesh-blob--3" />
        <div className="landing-page__noise" />
      </div>

      <div className="landing-page__content">
        {/* Compact Header */}
        <motion.header 
          className="landing-page__header"
          initial="hidden"
          animate="visible"
          variants={headerVariants}
        >
          <div className="landing-page__logo-badge">
            <Boxes className="landing-page__logo-icon" size={16} strokeWidth={2} />
            <span>TeCMi™ OS</span>
          </div>
          <h1 className="landing-page__title">
            <span className="landing-page__title-accent">Vyapti Next-Gen</span>
          </h1>
        </motion.header>

        {/* 3x2 Grid */}
        <motion.nav 
          className="module-grid" 
          aria-label="Application modules"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {modules.map((module) => {
            const IconComponent = module.icon;
            return (
              <motion.div
                key={module.id}
                variants={itemVariants}
                className={`module-card module-card--${module.id}`}
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link to={module.path} className="module-card__link">
                  <div className="module-card__glow-orb" />
                  <div className="module-card__content">
                    <div className="module-card__icon-wrapper">
                      <IconComponent size={32} strokeWidth={1.5} />
                    </div>
                    <h2 className="module-card__title">{module.name}</h2>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.nav>

        {/* Compact Footer */}
        <motion.footer 
          className="landing-page__footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <p>© {new Date().getFullYear()} Markss Infotech Ltd. Version 2.0.</p>
        </motion.footer>
      </div>
    </div>
  );
}
