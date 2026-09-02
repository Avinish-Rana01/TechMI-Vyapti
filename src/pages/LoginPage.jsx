import { useState } from 'react';
import { useSearchParams, useParams, useLocation, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ShieldCheck, Warehouse, Boxes, Radio } from 'lucide-react';

import './LoginPage.css';
import logoImg from '../assets/vyapti_logo.png';
import warehouseBg from '../assets/warehouse_bg.jpg';
import systemConfigBg from '../assets/system_config_bg.jpg';
import vendorManagementBg from '../assets/vendor_management_bg.png';

const MODULE_REGISTRY = {
  'system-config': {
    id: 'system-config',
    bay: 'BAY-01',
    zone: 'GLOBAL CONFIG',
    name: 'SYSTEM CONFIGURATION',
    desc: 'Centralized environment parameters, user permissions, and enterprise access governance.',
    bgImage: systemConfigBg,
  },
  'hq-operations': {
    id: 'hq-operations',
    bay: 'BAY-02',
    zone: 'CENTRAL HQ',
    name: 'HQ OPERATIONS',
    desc: 'Executive approvals, global purchasing, pricing management, and cross-facility control.',
  },
  'vendor-management': {
    id: 'vendor-management',
    bay: 'BAY-03',
    zone: 'INBOUND VENDORS',
    name: 'VENDOR MANAGEMENT SYSTEM',
    desc: 'Supplier relationship gateway, inbound purchase orders, item catalogs, and vendor compliance.',
    bgImage: vendorManagementBg,
  },
  'vendor-management-system': {
    id: 'vendor-management',
    bay: 'BAY-03',
    zone: 'INBOUND VENDORS',
    name: 'VENDOR MANAGEMENT SYSTEM',
    desc: 'Supplier relationship gateway, inbound purchase orders, item catalogs, and vendor compliance.',
    bgImage: vendorManagementBg,
  },
  'warehouse-management': {
    id: 'warehouse-management',
    bay: 'BAY-04',
    zone: 'LOGISTICS & WMS',
    name: 'WAREHOUSE MANAGEMENT SYSTEM',
    desc: 'Live inventory tracking, bin location management, receiving, dispatch, and dock fulfillment.',
  },
  'warehouse-management-system': {
    id: 'warehouse-management',
    bay: 'BAY-04',
    zone: 'LOGISTICS & WMS',
    name: 'WAREHOUSE MANAGEMENT SYSTEM',
    desc: 'Live inventory tracking, bin location management, receiving, dispatch, and dock fulfillment.',
  },
  'store-operations': {
    id: 'store-operations',
    bay: 'BAY-05',
    zone: 'OUTBOUND STORES',
    name: 'STORE OPERATIONS',
    desc: 'Point of sale, local stock replenishment, daily sales audit, and retail store management.',
  },
  'reports-analytics': {
    id: 'reports-analytics',
    bay: 'BAY-06',
    zone: 'ANALYTICS ENGINE',
    name: 'REPORTS & ANALYTICS',
    desc: 'Real-time KPI telemetry, inventory turnover forecasting, and enterprise audit reports.',
  },
};

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const params = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const pathModule = location.pathname.replace('/', '');
  const moduleKey = searchParams.get('module') || params.moduleId || (pathModule !== 'login' ? pathModule : '') || 'vendor-management';
  const activeModule = MODULE_REGISTRY[moduleKey] || MODULE_REGISTRY['vendor-management'];

  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authSuccess, setAuthSuccess] = useState(false);

  function handleSubmit(e) {
    if (e) e.preventDefault();

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setAuthSuccess(true);
      setTimeout(() => {
        if (moduleKey === 'system-config') {
          navigate('/system-config/user-master');
        } else if (moduleKey === 'vendor-management') {
          navigate('/vendor-management/dashboard');
        } else {
          // Fallback for unimplemented modules
          navigate('/');
        }
      }, 500);
    }, 500);
  }

  return (
    <div className="login-split-page">
      {/* ========================================
          LEFT PANE: Full-Height Auth Console
          ======================================== */}
      <div className="login-left-pane">
        {/* Top-Left Logo (Exact Same Position) */}
        <div className="login-left-header">
          <Link to="/" title="Return to Console">
            <img src={logoImg} alt="TeCMi Vyapti" className="login-left-logo" />
          </Link>
        </div>

        {/* Center Form Section */}
        <motion.div 
          className="login-form-container"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          {/* Dynamic Module Title */}
          <h1 className="login-module-title">{activeModule.name}</h1>

          {/* SIGN IN Divider */}
          <div className="login-signin-divider">
            <span className="login-signin-text">SIGN IN</span>
          </div>

          {authSuccess ? (
            <div style={{ textAlign: 'center', padding: '1.5rem 0', width: '100%' }}>
              <div style={{ display: 'inline-flex', padding: '0.85rem', borderRadius: '50%', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981', marginBottom: '0.75rem' }}>
                <ShieldCheck size={40} />
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 800, color: 'var(--color-ink)' }}>
                AUTHENTICATION VERIFIED
              </h2>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--color-mute)', marginTop: '0.35rem' }}>
                INITIALIZING {activeModule.name}...
              </p>
            </div>
          ) : (
            <form className="login-form-fields" onSubmit={handleSubmit}>
              {/* User Name Input */}
              <div className="login-input-group">
                <label className="login-input-label" htmlFor="username">
                  User Name
                </label>
                <input
                  id="username"
                  type="text"
                  className="login-text-input"
                  placeholder="Enter User Name"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  autoFocus
                />
              </div>

              {/* Password Input */}
              <div className="login-input-group">
                <label className="login-input-label" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className="login-text-input"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {/* Show Password Toggle Checkbox */}
              <div className="login-options-row">
                <label className="login-checkbox-label">
                  <input
                    type="checkbox"
                    className="login-checkbox-input"
                    checked={showPassword}
                    onChange={(e) => setShowPassword(e.target.checked)}
                  />
                  <span>Show Password</span>
                </label>
              </div>

              {/* Full Width SIGN IN Button */}
              <button
                type="submit"
                className="login-action-btn"
                disabled={isSubmitting}
              >
                <span>{isSubmitting ? 'VERIFYING...' : 'SIGN IN'}</span>
                {!isSubmitting && <ArrowRight size={16} />}
              </button>

              {/* Navigation Back Link */}
              <div style={{ textAlign: 'center' }}>
                <Link to="/" className="login-back-console-link">
                  <ArrowLeft size={13} />
                  <span>Return to Module Selector</span>
                </Link>
              </div>
            </form>
          )}
        </motion.div>

        {/* Bottom Left Copyright Footer */}
        <footer className="login-left-footer">
          <p>Copyright © {new Date().getFullYear()} | V 1.0 | Design &amp; Developed by Markss Infotech Limited</p>
        </footer>
      </div>

      {/* ========================================
          RIGHT PANE: Warehouse Visual Showcase
          ======================================== */}
      <div className="login-right-pane">
        {/* Background Photo & Grid */}
        <div 
          className="login-right-photo" 
          style={{ backgroundImage: `url(${activeModule.bgImage || warehouseBg})` }} 
        />
        <div className="login-right-grid" />
        <div className="login-right-crosshairs" />

        {/* Right Side Overlay Content */}
        <div className="login-right-content">
          <div className="login-right-badge">
            <Radio size={12} color="var(--color-safety)" />
            <span>FACILITY STATUS: OPERATIONAL</span>
          </div>

          <motion.div 
            className="login-right-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <h2 className="login-right-card-title">{activeModule.name}</h2>
            <p className="login-right-card-desc">{activeModule.desc}</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
