import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, AlertTriangle, ShieldCheck } from 'lucide-react';

import SystemConfigNavbar from '../components/SystemConfigNavbar';
import CustomDropdown from '../../../components/CustomDropdown';
import './SystemConfig.css';

// ── Mock Data ──────────────────────────────────────────────────────
const ROLES = [
  { label: 'System Admin', value: 'Admin' },
  { label: 'Warehouse Manager', value: 'Manager' },
  { label: 'Dock Operator', value: 'Operator' },
  { label: 'Vendor Logistics', value: 'Vendor' },
];

const DEPARTMENTS = [
  { label: 'Information Technology', value: 'IT' },
  { label: 'Warehouse Operations', value: 'Operations' },
  { label: 'Supply Chain', value: 'SupplyChain' },
  { label: 'External Partners', value: 'External' },
];

const USER_TYPES = [
  { label: 'Internal Staff', value: 'Internal' },
  { label: 'External Vendor', value: 'External' },
];

const INITIAL_USERS = [
  { id: 1, name: 'Alex Mercer', username: 'alex.m', role: 'Admin', department: 'IT', mobile: '9876543210', email: 'alex@vyapti.local', perms: ['MDM', 'Procurement', 'WDM', 'Inbound Operations', 'Inventory Control', 'Outbound Operations', 'Internal Movement', 'Reverse Logistics'] },
  { id: 2, name: 'Sarah Connor', username: 'sconnor', role: 'Manager', department: 'Operations', mobile: '9876543211', email: 'sarah@vyapti.local', perms: ['WDM', 'Inbound Operations', 'Inventory Control', 'Outbound Operations'] },
  { id: 3, name: 'John Smith', username: 'vendor.js', role: 'Vendor', department: 'External', mobile: '9876543212', email: 'john@external.com', perms: ['Inbound Operations'] },
];

const ALL_PERMISSIONS = [
  'MDM', 'Procurement', 'WDM', 'Inbound Operations',
  'Inventory Control', 'Outbound Operations', 'Internal Movement', 'Reverse Logistics'
];
// ──────────────────────────────────────────────────────────────────

export default function UserMasterPage() {
  const [users, setUsers] = useState(INITIAL_USERS);
  
  // Form State
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    username: '',
    password: '',
    confirmPassword: '',
    role: '',
    department: '',
    userType: '',
    perms: [],
  });

  const [message, setMessage] = useState(null); // { type: 'success' | 'error', text: '' }

  function handleInputChange(field, value) {
    setFormData(prev => ({ ...prev, [field]: value }));
  }

  function togglePermission(perm) {
    setFormData(prev => {
      const perms = prev.perms.includes(perm)
        ? prev.perms.filter(p => p !== perm)
        : [...prev.perms, perm];
      return { ...prev, perms };
    });
  }

  function handleClear() {
    setEditingId(null);
    setFormData({
      name: '', email: '', mobile: '', username: '', password: '', confirmPassword: '',
      role: '', department: '', userType: '', perms: []
    });
    setMessage(null);
  }

  function handleEdit(user) {
    setEditingId(user.id);
    setFormData({
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      username: user.username,
      password: '', // Don't populate password on edit
      confirmPassword: '',
      role: user.role,
      department: user.department,
      userType: user.role === 'Vendor' ? 'External' : 'Internal',
      perms: user.perms || [],
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMessage(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    
    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match!' });
      return;
    }

    if (!formData.name || !formData.username || !formData.role) {
      setMessage({ type: 'error', text: 'Please fill out all required fields.' });
      return;
    }

    if (editingId) {
      // Update existing
      setUsers(users.map(u => u.id === editingId ? { ...u, ...formData } : u));
      setMessage({ type: 'success', text: `User ${formData.username} updated successfully.` });
    } else {
      // Create new
      if (!formData.password) {
        setMessage({ type: 'error', text: 'Password is required for new users.' });
        return;
      }
      const newUser = {
        id: Date.now(),
        ...formData
      };
      setUsers([...users, newUser]);
      setMessage({ type: 'success', text: `User ${formData.username} created successfully.` });
    }

    // Reset form but keep message
    setTimeout(() => {
      handleClear();
    }, 2000);
  }

  return (
    <div className="sys-page-container">
      <SystemConfigNavbar activePage="User Master" />

      <main className="sys-main-content">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          
          <div className="sys-banner">
            <h1 className="sys-banner__title">USER MASTER</h1>
          </div>

          {/* Messages */}
          {message && (
            <div className={`sys-message sys-message--${message.type}`} style={{ marginTop: '1rem' }}>
              {message.type === 'success' ? <Check size={18} /> : <AlertTriangle size={18} />}
              <span>{message.text}</span>
            </div>
          )}

          {/* Form Card */}
          <div className="sys-card" style={{ marginTop: message ? '0' : '1.5rem' }}>
            <h2 className="sys-card__title">{editingId ? 'Edit User' : 'Create New User'}</h2>
            
            <form onSubmit={handleSubmit}>
              <div className="sys-form-grid">
                
                {/* Name */}
                <div className="sys-field-group">
                  <label className="sys-field-label">Name *</label>
                  <input
                    type="text"
                    className="sys-text-input"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                  />
                </div>

                {/* Email */}
                <div className="sys-field-group">
                  <label className="sys-field-label">Email ID *</label>
                  <input
                    type="email"
                    className="sys-text-input"
                    placeholder="Enter Email ID"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                </div>

                {/* Mobile */}
                <div className="sys-field-group">
                  <label className="sys-field-label">Mobile No *</label>
                  <input
                    type="number"
                    className="sys-text-input"
                    placeholder="Enter Mobile No"
                    value={formData.mobile}
                    onChange={(e) => handleInputChange('mobile', e.target.value)}
                  />
                </div>

                {/* Username */}
                <div className="sys-field-group">
                  <label className="sys-field-label">Username *</label>
                  <input
                    type="text"
                    className="sys-text-input"
                    placeholder="Enter Username"
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    disabled={!!editingId} // Usually can't change username after creation
                  />
                </div>

                {/* Password */}
                <div className="sys-field-group">
                  <label className="sys-field-label">{editingId ? 'New Password' : 'Password *'}</label>
                  <input
                    type="password"
                    className="sys-text-input"
                    placeholder={editingId ? 'Leave blank to keep current' : 'Enter Password'}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                  />
                </div>

                {/* Confirm Password */}
                <div className="sys-field-group">
                  <label className="sys-field-label">{editingId ? 'Confirm New Password' : 'Confirm Password *'}</label>
                  <input
                    type="password"
                    className="sys-text-input"
                    placeholder={editingId ? 'Leave blank to keep current' : 'Enter Confirm Password'}
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  />
                </div>

                {/* Dropdowns */}
                <div className="sys-field-group">
                  <label className="sys-field-label">Role *</label>
                  <CustomDropdown
                    id="ddlRole"
                    value={formData.role}
                    onChange={(e) => handleInputChange('role', e.target.value)}
                    options={ROLES}
                    placeholder="Select Role"
                  />
                </div>

                <div className="sys-field-group">
                  <label className="sys-field-label">Department *</label>
                  <CustomDropdown
                    id="ddlDepartment"
                    value={formData.department}
                    onChange={(e) => handleInputChange('department', e.target.value)}
                    options={DEPARTMENTS}
                    placeholder="Select Department"
                  />
                </div>

                <div className="sys-field-group">
                  <label className="sys-field-label">User Type *</label>
                  <CustomDropdown
                    id="ddlUserType"
                    value={formData.userType}
                    onChange={(e) => handleInputChange('userType', e.target.value)}
                    options={USER_TYPES}
                    placeholder="Select User Type"
                  />
                </div>

              </div>

              {/* Permissions Matrix */}
              <div style={{ marginTop: '2rem' }}>
                <h3 className="sys-field-label" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <ShieldCheck size={14} /> Module Permissions (RBAC)
                </h3>
                <div className="sys-permissions-matrix">
                  {ALL_PERMISSIONS.map(perm => (
                    <label key={perm} className="sys-checkbox-label">
                      <input 
                        type="checkbox" 
                        checked={formData.perms.includes(perm)}
                        onChange={() => togglePermission(perm)}
                      />
                      <span>{perm}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="sys-actions-bar">
                <button type="button" className="sys-btn sys-btn--secondary" onClick={handleClear}>
                  CLEAR
                </button>
                <button type="submit" className="sys-btn sys-btn--primary">
                  {editingId ? 'UPDATE USER' : 'CREATE USER'}
                </button>
              </div>

            </form>
          </div>

          {/* Data Grid */}
          <div className="sys-card" style={{ marginTop: '2rem' }}>
            <h2 className="sys-card__title">Existing Users Directory</h2>
            <div className="sys-table-container">
              <table className="sys-table">
                <thead>
                  <tr>
                    <th style={{ width: '60px' }}>Sr.No</th>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Role</th>
                    <th>Department</th>
                    <th>Mobile</th>
                    <th>Email</th>
                    <th style={{ textAlign: 'right' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user, idx) => (
                    <tr key={user.id}>
                      <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-mute)' }}>{idx + 1}</td>
                      <td style={{ fontWeight: 600 }}>{user.name}</td>
                      <td>{user.username}</td>
                      <td>
                        <span style={{ 
                          backgroundColor: user.role === 'Admin' ? '#fef08a' : user.role === 'Manager' ? '#bae6fd' : '#f1f5f9',
                          color: user.role === 'Admin' ? '#854d0e' : user.role === 'Manager' ? '#0369a1' : '#475467',
                          padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700
                        }}>
                          {user.role}
                        </span>
                      </td>
                      <td>{user.department}</td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>{user.mobile}</td>
                      <td>{user.email}</td>
                      <td style={{ textAlign: 'right' }}>
                        <span className="sys-action-link" onClick={() => handleEdit(user)}>Edit</span>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan="8" style={{ textAlign: 'center', color: 'var(--color-mute)' }}>No users found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </motion.div>
      </main>

      <footer style={{ backgroundColor: '#ffffff', padding: '1rem 2rem', borderTop: '1px solid var(--color-line)', fontSize: '12px', color: 'var(--color-mute)', display: 'flex', justifyContent: 'space-between' }}>
        <span>Copyright © {new Date().getFullYear()} | Design &amp; Developed by Markss Infotech Limited</span>
        <span>Version 1.0</span>
      </footer>
    </div>
  );
}
