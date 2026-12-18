import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowRight, ShieldCheck, Radio } from 'lucide-react';

import { useAuth } from '../hooks/useAuth';
import { DEMO_ACCOUNTS } from '../services/authService';
import './LoginPage.css';
import logoImg from '../assets/vyapti_logo.png';
import warehouseBg from '../assets/warehouse_bg.jpg';

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const redirectTo = location.state?.from?.pathname || '/';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authSuccess, setAuthSuccess] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated && !authSuccess) {
    return <Navigate to={redirectTo} replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await login(username, password);
      setAuthSuccess(true);
      setTimeout(() => navigate(redirectTo, { replace: true }), 500);
    } catch (err) {
      setError(err.message || 'Sign in failed');
    } finally {
      setIsSubmitting(false);
    }
  }

  function fillDemo(account) {
    setUsername(account.username);
    setPassword(account.password);
    setError('');
  }

  return (
    <div className="login-split-page">
      {/* LEFT PANE: Common Auth Console */}
      <div className="login-left-pane">
        <div className="login-left-header">
          <img src={logoImg} alt="TeCMi Vyapti" className="login-left-logo" />
        </div>

        <motion.div
          className="login-form-container"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <h1 className="login-module-title">ENTERPRISE CONSOLE</h1>

          <div className="login-signin-divider">
            <span className="login-signin-text">SIGN IN</span>
          </div>

          {authSuccess ? (
            <div className="login-success">
              <div className="login-success__icon">
                <ShieldCheck size={40} />
              </div>
              <h2 className="login-success__title">AUTHENTICATION VERIFIED</h2>
              <p className="login-success__sub">LOADING YOUR PERMITTED MODULES...</p>
            </div>
          ) : (
            <form className="login-form-fields" onSubmit={handleSubmit}>
              <div className="login-input-group">
                <label className="login-input-label" htmlFor="username">User Name</label>
                <input
                  id="username"
                  type="text"
                  className="login-text-input"
                  placeholder="Enter User Name"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                  autoFocus
                />
              </div>

              <div className="login-input-group">
                <label className="login-input-label" htmlFor="password">Password</label>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className="login-text-input"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>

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

              {error && (
                <div className="login-error" role="alert">
                  <AlertCircle size={14} />
                  <span>{error}</span>
                </div>
              )}

              <button type="submit" className="login-action-btn" disabled={isSubmitting}>
                <span>{isSubmitting ? 'VERIFYING...' : 'SIGN IN'}</span>
                {!isSubmitting && <ArrowRight size={16} />}
              </button>

              {/* UI phase only — remove once the real API is connected */}
              <div className="login-demo">
                <span className="login-demo__title">DEMO ACCOUNTS (UI PREVIEW)</span>
                <div className="login-demo__list">
                  {DEMO_ACCOUNTS.map((acc) => (
                    <button
                      key={acc.username}
                      type="button"
                      className="login-demo__chip"
                      onClick={() => fillDemo(acc)}
                      title={`${acc.username} / ${acc.password}`}
                    >
                      <strong>{acc.username}</strong>
                      <span>{acc.role}</span>
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}
        </motion.div>

        <footer className="login-left-footer">
          <p>Copyright © {new Date().getFullYear()} | V 1.0 | Design &amp; Developed by Markss Infotech Limited</p>
        </footer>
      </div>

      {/* RIGHT PANE: Visual Showcase */}
      <div className="login-right-pane">
        <div className="login-right-photo" style={{ backgroundImage: `url(${warehouseBg})` }} />
        <div className="login-right-grid" />
        <div className="login-right-crosshairs" />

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
            <h2 className="login-right-card-title">UNIFIED ACCESS GATEWAY</h2>
            <p className="login-right-card-desc">
              One sign-in for every TeCMi Vyapti module. Your role decides which modules and
              features you can open across System Configuration, HQ, Vendor, Warehouse, Store
              and Analytics.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
