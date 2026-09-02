import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, X, CheckCircle2 } from 'lucide-react';

import VendorNavbar from '../components/VendorNavbar';
import CustomDropdown from '../../../components/CustomDropdown';
import './VendorDashboardPage.css';

// ── Mock Data ──────────────────────────────────────────────────────
const WORK_ORDERS = [
  { woNo: 'WO-1001' },
  { woNo: 'WO-1002' },
  { woNo: 'WO-1003' },
  { woNo: 'WO-1004' },
  { woNo: 'WO-1005' },
  { woNo: 'WO-1006' },
  { woNo: 'WO-1007' },
  { woNo: 'WO-1008' },
];

const LINE_ITEMS = {
  'WO-1001': [
    { lineItem: 'Round Neck T-Shirt — Navy', ean: '8901234567890', woQty: 500, remaining: 10 },
    { lineItem: 'Cargo Pant — Khaki',        ean: '8901234567891', woQty: 300, remaining: 0  },
    { lineItem: 'Polo Shirt — White',         ean: '8901234567892', woQty: 200, remaining: 45 },
  ],
  'WO-1002': [
    { lineItem: 'Formal Shirt — Blue',  ean: '8901234568001', woQty: 150, remaining: 2  },
    { lineItem: 'Blazer — Charcoal',    ean: '8901234568002', woQty: 80,  remaining: 0  },
  ],
  'WO-1003': [
    { lineItem: 'Denim Jacket — Dark Blue', ean: '8901234568101', woQty: 250, remaining: 75 },
  ],
  'WO-1004': [
    { lineItem: 'Sports Shorts — Black', ean: '8901234568201', woQty: 400, remaining: 0  },
    { lineItem: 'Track Pant — Grey',     ean: '8901234568202', woQty: 350, remaining: 120 },
  ],
  'WO-1005': [
    { lineItem: 'Cotton Socks (Pack of 3)', ean: '8901234568301', woQty: 1200, remaining: 1200 },
    { lineItem: 'Ankle Socks (Pack of 3)', ean: '8901234568302', woQty: 800, remaining: 800 },
  ],
  'WO-1006': [
    { lineItem: 'Winter Beanie — Black', ean: '8901234568401', woQty: 600, remaining: 300 },
    { lineItem: 'Thermal Gloves', ean: '8901234568402', woQty: 600, remaining: 0 },
    { lineItem: 'Scarf — Plaid Red', ean: '8901234568403', woQty: 300, remaining: 300 },
  ],
  'WO-1007': [
    { lineItem: 'Swim Trunks — Blue', ean: '8901234568501', woQty: 450, remaining: 50 },
  ],
  'WO-1008': [
    { lineItem: 'Leather Belt — Brown', ean: '8901234568601', woQty: 250, remaining: 250 },
    { lineItem: 'Leather Belt — Black', ean: '8901234568602', woQty: 250, remaining: 100 },
  ],
};
// ──────────────────────────────────────────────────────────────────

export default function ASNDetailsPage() {
  const [selectedWO, setSelectedWO] = useState('');
  const [selectedLine, setSelectedLine] = useState('');
  const [asnQty, setAsnQty] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [error, setError] = useState('');

  const lineItems = selectedWO ? (LINE_ITEMS[selectedWO] || []) : [];
  const activeItem = lineItems.find((l) => l.lineItem === selectedLine) || null;

  function handleWOChange(e) {
    setSelectedWO(e.target.value);
    setSelectedLine('');
    setAsnQty('');
    setSuccessMsg('');
    setError('');
  }

  function handleLineChange(e) {
    setSelectedLine(e.target.value);
    setAsnQty('');
    setSuccessMsg('');
    setError('');
  }

  function handleSubmit() {
    if (!selectedWO || !selectedLine || !asnQty) {
      setError('Please select Work Order, Line Item, and enter ASN Qty before submitting.');
      return;
    }
    const qty = parseInt(asnQty, 10);
    if (isNaN(qty) || qty <= 0) {
      setError('ASN Qty must be a positive number.');
      return;
    }
    if (qty > (activeItem?.remaining ?? 0)) {
      setError(`ASN Qty (${qty}) cannot exceed Remaining Qty (${activeItem?.remaining}).`);
      return;
    }
    const ref = `ASN-${Date.now().toString().slice(-6)}`;
    setSuccessMsg(`ASN submitted successfully. Reference: ${ref}. Qty: ${qty} units for "${selectedLine}".`);
    setError('');
    setAsnQty('');
  }

  function handleClear() {
    setSelectedWO('');
    setSelectedLine('');
    setAsnQty('');
    setSuccessMsg('');
    setError('');
  }

  return (
    <div className="vms-page-container">
      <VendorNavbar activePage="ASN Details" />

      <main className="vms-main-content">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

          {/* Banner */}
          <div className="vms-banner">
            <h1 className="vms-banner__title">ASN DETAILS</h1>
          </div>

          {/* Alerts */}
          {successMsg && (
            <motion.div className="vms-alert vms-alert--success" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>
              <CheckCircle2 size={20} style={{ flexShrink: 0, marginTop: '1px' }} />
              <div>
                <p className="vms-alert__title">ASN Submitted Successfully</p>
                <p>{successMsg}</p>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div className="vms-alert vms-alert--error" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>
              <div>
                <p className="vms-alert__title">Validation Error</p>
                <p>{error}</p>
              </div>
            </motion.div>
          )}

          {/* Cascading Dropdowns */}
          <div className="vms-filter-card">
            <div className="vms-field-group">
              <label className="vms-field-label" htmlFor="asn-wo">Work Order No</label>
              <CustomDropdown
                id="asn-wo"
                value={selectedWO}
                onChange={handleWOChange}
                options={WORK_ORDERS.map(w => ({ label: w.woNo, value: w.woNo }))}
                placeholder="-- Select Work Order --"
              />
            </div>

            <div className="vms-field-group" style={{ flex: 2 }}>
              <label className="vms-field-label" htmlFor="asn-line">Line Item</label>
              <CustomDropdown
                id="asn-line"
                value={selectedLine}
                onChange={handleLineChange}
                disabled={!selectedWO}
                options={lineItems.map(l => ({ label: l.lineItem, value: l.lineItem }))}
                placeholder="-- Select Line Item --"
              />
            </div>
          </div>

          {/* Auto-filled Read-Only Info */}
          <div className="vms-section-header">
            <span className="vms-section-title">Item Information</span>
            <span className="vms-section-line" />
          </div>

          <div className="vms-info-grid" style={{ marginBottom: '1.25rem' }}>
            <div className="vms-info-field">
              <span className="vms-info-field__label">EAN</span>
              <div className="vms-info-field__value" style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
                {activeItem?.ean || '—'}
              </div>
            </div>
            <div className="vms-info-field">
              <span className="vms-info-field__label">WO Line Item Qty</span>
              <div className="vms-info-field__value" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                {activeItem ? activeItem.woQty.toLocaleString() : '—'}
              </div>
            </div>
            <div className="vms-info-field">
              <span className="vms-info-field__label">Remaining Qty</span>
              <div
                className="vms-info-field__value"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  color: activeItem && activeItem.remaining === 0 ? '#047857' : activeItem ? '#b45309' : 'inherit',
                }}
              >
                {activeItem ? activeItem.remaining.toLocaleString() : '—'}
                {activeItem?.remaining === 0 && <span style={{ marginLeft: '0.5rem', fontSize: '10px' }}>✓ COMPLETE</span>}
              </div>
            </div>
          </div>

          {/* ASN Qty Entry */}
          <div className="vms-section-header">
            <span className="vms-section-title">ASN Entry</span>
            <span className="vms-section-line" />
          </div>

          <div className="vms-filter-card">
            <div className="vms-field-group">
              <label className="vms-field-label" htmlFor="asn-qty">ASN Qty</label>
              <input
                id="asn-qty"
                type="number"
                min="1"
                className="vms-input"
                placeholder="Enter ASN Quantity"
                value={asnQty}
                onChange={(e) => { setAsnQty(e.target.value); setError(''); setSuccessMsg(''); }}
                disabled={!activeItem}
              />
            </div>
          </div>

          {/* Submit & Clear */}
          <div className="vms-action-row">
            <button className="vms-confirm-btn" disabled={!activeItem || !asnQty} onClick={handleSubmit}>
              <Send size={16} />
              <span>SUBMIT</span>
            </button>
            <button className="vms-confirm-btn vms-confirm-btn--danger" onClick={handleClear} style={{ maxWidth: '180px' }}>
              <X size={16} />
              <span>CLEAR</span>
            </button>
          </div>

        </motion.div>
      </main>

      <footer className="vms-page-footer">
        <p>Copyright © {new Date().getFullYear()} | Design &amp; Developed by Markss Infotech Limited</p>
        <p>Version 1.0</p>
      </footer>
    </div>
  );
}
