import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';

import VendorNavbar from '../components/VendorNavbar';
import CustomDropdown from '../../../components/CustomDropdown';
import './VendorDashboardPage.css';

// ── Mock Data ──────────────────────────────────────────────────────
const WORK_ORDERS = [
  { woNo: 'WO-1001', vendor: 'Apex Logistics Global' },
  { woNo: 'WO-1002', vendor: 'Starlight Manufacturing Ltd' },
  { woNo: 'WO-1003', vendor: 'Nordic Supply Chain Partners' },
  { woNo: 'WO-1004', vendor: 'OmniPack Industrial Solutions' },
  { woNo: 'WO-1005', vendor: 'Zephyr Textiles Corp' },
  { woNo: 'WO-1006', vendor: 'Pioneer Global Sourcing' },
  { woNo: 'WO-1007', vendor: 'BlueWave Apparel' },
  { woNo: 'WO-1008', vendor: 'Horizon Retail Suppliers' },
];

const WO_LINES = {
  'WO-1001': [
    { srNo: 1, vendor: 'Apex Logistics Global', woDate: '2026-08-25', lineItem: 'Round Neck T-Shirt — Navy', ean: '8901234567890', qty: 500 },
    { srNo: 2, vendor: 'Apex Logistics Global', woDate: '2026-08-25', lineItem: 'Cargo Pant — Khaki', ean: '8901234567891', qty: 300 },
    { srNo: 3, vendor: 'Apex Logistics Global', woDate: '2026-08-25', lineItem: 'Polo Shirt — White', ean: '8901234567892', qty: 200 },
  ],
  'WO-1002': [
    { srNo: 1, vendor: 'Starlight Manufacturing Ltd', woDate: '2026-08-27', lineItem: 'Formal Shirt — Blue', ean: '8901234568001', qty: 150 },
    { srNo: 2, vendor: 'Starlight Manufacturing Ltd', woDate: '2026-08-27', lineItem: 'Blazer — Charcoal', ean: '8901234568002', qty: 80 },
  ],
  'WO-1003': [
    { srNo: 1, vendor: 'Nordic Supply Chain Partners', woDate: '2026-08-28', lineItem: 'Denim Jacket — Dark Blue', ean: '8901234568101', qty: 250 },
  ],
  'WO-1004': [
    { srNo: 1, vendor: 'OmniPack Industrial Solutions', woDate: '2026-08-29', lineItem: 'Sports Shorts — Black', ean: '8901234568201', qty: 400 },
    { srNo: 2, vendor: 'OmniPack Industrial Solutions', woDate: '2026-08-29', lineItem: 'Track Pant — Grey', ean: '8901234568202', qty: 350 },
  ],
  'WO-1005': [
    { srNo: 1, vendor: 'Zephyr Textiles Corp', woDate: '2026-09-01', lineItem: 'Cotton Socks (Pack of 3)', ean: '8901234568301', qty: 1200 },
    { srNo: 2, vendor: 'Zephyr Textiles Corp', woDate: '2026-09-01', lineItem: 'Ankle Socks (Pack of 3)', ean: '8901234568302', qty: 800 },
  ],
  'WO-1006': [
    { srNo: 1, vendor: 'Pioneer Global Sourcing', woDate: '2026-09-02', lineItem: 'Winter Beanie — Black', ean: '8901234568401', qty: 600 },
    { srNo: 2, vendor: 'Pioneer Global Sourcing', woDate: '2026-09-02', lineItem: 'Thermal Gloves', ean: '8901234568402', qty: 600 },
    { srNo: 3, vendor: 'Pioneer Global Sourcing', woDate: '2026-09-02', lineItem: 'Scarf — Plaid Red', ean: '8901234568403', qty: 300 },
  ],
  'WO-1007': [
    { srNo: 1, vendor: 'BlueWave Apparel', woDate: '2026-09-05', lineItem: 'Swim Trunks — Blue', ean: '8901234568501', qty: 450 },
  ],
  'WO-1008': [
    { srNo: 1, vendor: 'Horizon Retail Suppliers', woDate: '2026-09-08', lineItem: 'Leather Belt — Brown', ean: '8901234568601', qty: 250 },
    { srNo: 2, vendor: 'Horizon Retail Suppliers', woDate: '2026-09-08', lineItem: 'Leather Belt — Black', ean: '8901234568602', qty: 250 },
  ],
};
// ──────────────────────────────────────────────────────────────────

export default function WorkOrderDetailsPage() {
  const [selectedWO, setSelectedWO] = useState('');
  const lines = selectedWO ? (WO_LINES[selectedWO] || []) : [];

  return (
    <div className="vms-page-container">
      <VendorNavbar activePage="Work Order Details" />

      <main className="vms-main-content">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

          {/* Banner */}
          <div className="vms-banner">
            <h1 className="vms-banner__title">WORK ORDER DETAILS</h1>
          </div>

          {/* WO Selector */}
          <div className="vms-filter-card">
            <div className="vms-field-group">
              <label className="vms-field-label" htmlFor="wo-select">Work Order No</label>
              <CustomDropdown
                id="wo-select"
                value={selectedWO}
                onChange={(e) => setSelectedWO(e.target.value)}
                options={WORK_ORDERS.map(w => ({ label: w.woNo, value: w.woNo }))}
                placeholder="-- Select Work Order --"
              />
            </div>
          </div>

          {/* Results Table */}
          <div className="vms-table-card">
            <div className="vms-table-card__header">
              <span className="vms-table-card__title">Work Order Line Items</span>
              {lines.length > 0 && (
                <span className="vms-table-card__count">{lines.length} record{lines.length !== 1 ? 's' : ''}</span>
              )}
            </div>
            <div className="vms-table-scroll">
              <table className="vms-table">
                <thead>
                  <tr>
                    <th>Sr. No</th>
                    <th>Vendor Name</th>
                    <th>WO Date</th>
                    <th>WO Line Item</th>
                    <th>EAN</th>
                    <th style={{ textAlign: 'right' }}>WO Line Item Qty</th>
                  </tr>
                </thead>
                <tbody>
                  {lines.length > 0 ? (
                    lines.map((row) => (
                      <tr key={row.srNo}>
                        <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-mute)' }}>{row.srNo}</td>
                        <td style={{ fontWeight: 600 }}>{row.vendor}</td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{row.woDate}</td>
                        <td>{row.lineItem}</td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{row.ean}</td>
                        <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{row.qty.toLocaleString()}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="vms-table__empty">
                        {selectedWO ? 'No line items found for this Work Order.' : 'Select a Work Order to view details.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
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
