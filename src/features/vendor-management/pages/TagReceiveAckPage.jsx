import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle } from 'lucide-react';

import VendorNavbar from '../components/VendorNavbar';
import CustomDropdown from '../../../components/CustomDropdown';
import './VendorDashboardPage.css';

// ── Mock Data ──────────────────────────────────────────────────────
const WORK_ORDERS = [
  { woNo: 'WO-1001' }, { woNo: 'WO-1002' }, { woNo: 'WO-1003' }, { woNo: 'WO-1004' },
  { woNo: 'WO-1005' }, { woNo: 'WO-1006' }, { woNo: 'WO-1007' }, { woNo: 'WO-1008' },
];

const CHALLANS = {
  'WO-1001': ['CHL-5001', 'CHL-5002'],
  'WO-1002': ['CHL-5003'],
  'WO-1003': ['CHL-5004', 'CHL-5005'],
  'WO-1004': ['CHL-5006'],
  'WO-1005': ['CHL-5007'],
  'WO-1006': ['CHL-5008', 'CHL-5009'],
  'WO-1007': ['CHL-5010'],
  'WO-1008': ['CHL-5011'],
};

const CHALLAN_GRID = {
  'CHL-5001': {
    challan: [
      { challanNo: 'CHL-5001', vendor: 'Apex Logistics Global', woNo: 'WO-1001', woDate: '2026-08-25', poNo: 'PO-2026-8812', poDt: '2026-08-20', poTagQty: 500, tagReceivedQty: 490 },
    ],
    invoice: [
      { grnNo: 'GRN-7001', poNo: 'PO-2026-8812', invoiceNo: 'INV-AX-001', invoiceAmt: '₹1,24,500', invoiceDate: '2026-08-24', lineItem: 'Round Neck T-Shirt', lineQty: 500, lineAmt: '₹1,00,000', invoiceQty: 490, transporter: 'BlueDart Express', vehicleNo: 'MH12AB1234', createdBy: 'Admin', createdAt: '2026-08-25 10:30' },
    ],
  },
  'CHL-5002': {
    challan: [
      { challanNo: 'CHL-5002', vendor: 'Apex Logistics Global', woNo: 'WO-1001', woDate: '2026-08-25', poNo: 'PO-2026-8813', poDt: '2026-08-21', poTagQty: 300, tagReceivedQty: 300 },
    ],
    invoice: [
      { grnNo: 'GRN-7002', poNo: 'PO-2026-8813', invoiceNo: 'INV-AX-002', invoiceAmt: '₹72,000', invoiceDate: '2026-08-25', lineItem: 'Cargo Pant — Khaki', lineQty: 300, lineAmt: '₹72,000', invoiceQty: 300, transporter: 'DTDC Logistics', vehicleNo: 'MH14CD5678', createdBy: 'Admin', createdAt: '2026-08-25 14:00' },
    ],
  },
  'CHL-5003': {
    challan: [
      { challanNo: 'CHL-5003', vendor: 'Starlight Manufacturing Ltd', woNo: 'WO-1002', woDate: '2026-08-27', poNo: 'PO-2026-8815', poDt: '2026-08-22', poTagQty: 150, tagReceivedQty: 148 },
    ],
    invoice: [
      { grnNo: 'GRN-7003', poNo: 'PO-2026-8815', invoiceNo: 'INV-SL-001', invoiceAmt: '₹89,400', invoiceDate: '2026-08-26', lineItem: 'Formal Shirt — Blue', lineQty: 150, lineAmt: '₹89,400', invoiceQty: 148, transporter: 'FedEx Cargo', vehicleNo: 'DL05EF9012', createdBy: 'Operator1', createdAt: '2026-08-27 09:15' },
    ],
  },
  'CHL-5004': { challan: [{ challanNo: 'CHL-5004', vendor: 'Nordic Supply Chain Partners', woNo: 'WO-1003', woDate: '2026-08-28', poNo: 'PO-2026-8819', poDt: '2026-08-23', poTagQty: 250, tagReceivedQty: 250 }], invoice: [{ grnNo: 'GRN-7004', poNo: 'PO-2026-8819', invoiceNo: 'INV-NS-001', invoiceAmt: '₹1,87,500', invoiceDate: '2026-08-27', lineItem: 'Denim Jacket', lineQty: 250, lineAmt: '₹1,87,500', invoiceQty: 250, transporter: 'DHL Express', vehicleNo: 'KA03GH3456', createdBy: 'Admin', createdAt: '2026-08-28 11:00' }] },
  'CHL-5005': { challan: [{ challanNo: 'CHL-5005', vendor: 'Nordic Supply Chain Partners', woNo: 'WO-1003', woDate: '2026-08-28', poNo: 'PO-2026-8820', poDt: '2026-08-23', poTagQty: 100, tagReceivedQty: 98 }], invoice: [] },
  'CHL-5006': { challan: [{ challanNo: 'CHL-5006', vendor: 'OmniPack Industrial Solutions', woNo: 'WO-1004', woDate: '2026-08-29', poNo: 'PO-2026-8824', poDt: '2026-08-24', poTagQty: 400, tagReceivedQty: 400 }], invoice: [{ grnNo: 'GRN-7005', poNo: 'PO-2026-8824', invoiceNo: 'INV-OP-001', invoiceAmt: '₹48,000', invoiceDate: '2026-08-28', lineItem: 'Sports Shorts — Black', lineQty: 400, lineAmt: '₹48,000', invoiceQty: 400, transporter: 'Ecom Express', vehicleNo: 'TN07IJ7890', createdBy: 'Operator2', createdAt: '2026-08-29 08:45' }] },
  'CHL-5007': { challan: [{ challanNo: 'CHL-5007', vendor: 'Zephyr Textiles Corp', woNo: 'WO-1005', woDate: '2026-09-01', poNo: 'PO-2026-8825', poDt: '2026-08-25', poTagQty: 1200, tagReceivedQty: 1195 }], invoice: [{ grnNo: 'GRN-7006', poNo: 'PO-2026-8825', invoiceNo: 'INV-ZT-001', invoiceAmt: '₹1,43,400', invoiceDate: '2026-08-30', lineItem: 'Cotton Socks', lineQty: 1200, lineAmt: '₹1,44,000', invoiceQty: 1195, transporter: 'FedEx Cargo', vehicleNo: 'GJ01KL1234', createdBy: 'Admin', createdAt: '2026-09-01 10:15' }] },
  'CHL-5008': { challan: [{ challanNo: 'CHL-5008', vendor: 'Pioneer Global Sourcing', woNo: 'WO-1006', woDate: '2026-09-02', poNo: 'PO-2026-8827', poDt: '2026-08-26', poTagQty: 600, tagReceivedQty: 600 }], invoice: [{ grnNo: 'GRN-7007', poNo: 'PO-2026-8827', invoiceNo: 'INV-PG-001', invoiceAmt: '₹3,60,000', invoiceDate: '2026-08-31', lineItem: 'Winter Beanie', lineQty: 600, lineAmt: '₹3,60,000', invoiceQty: 600, transporter: 'DHL Express', vehicleNo: 'DL04MN5678', createdBy: 'Operator1', createdAt: '2026-09-02 11:30' }] },
  'CHL-5009': { challan: [{ challanNo: 'CHL-5009', vendor: 'Pioneer Global Sourcing', woNo: 'WO-1006', woDate: '2026-09-02', poNo: 'PO-2026-8831', poDt: '2026-08-28', poTagQty: 300, tagReceivedQty: 290 }], invoice: [] },
  'CHL-5010': { challan: [{ challanNo: 'CHL-5010', vendor: 'BlueWave Apparel', woNo: 'WO-1007', woDate: '2026-09-05', poNo: 'PO-2026-8832', poDt: '2026-08-30', poTagQty: 450, tagReceivedQty: 450 }], invoice: [{ grnNo: 'GRN-7008', poNo: 'PO-2026-8832', invoiceNo: 'INV-BW-001', invoiceAmt: '₹2,02,500', invoiceDate: '2026-09-04', lineItem: 'Swim Trunks — Blue', lineQty: 450, lineAmt: '₹2,02,500', invoiceQty: 450, transporter: 'BlueDart Express', vehicleNo: 'MH02OP9012', createdBy: 'Admin', createdAt: '2026-09-05 14:45' }] },
  'CHL-5011': { challan: [{ challanNo: 'CHL-5011', vendor: 'Horizon Retail Suppliers', woNo: 'WO-1008', woDate: '2026-09-08', poNo: 'PO-2026-8834', poDt: '2026-09-02', poTagQty: 250, tagReceivedQty: 248 }], invoice: [{ grnNo: 'GRN-7009', poNo: 'PO-2026-8834', invoiceNo: 'INV-HR-001', invoiceAmt: '₹3,72,000', invoiceDate: '2026-09-07', lineItem: 'Leather Belt — Brown', lineQty: 250, lineAmt: '₹3,75,000', invoiceQty: 248, transporter: 'DTDC Logistics', vehicleNo: 'KA01QR3456', createdBy: 'Operator2', createdAt: '2026-09-08 09:20' }] },
};
// ──────────────────────────────────────────────────────────────────

export default function TagReceiveAckPage() {
  const [selectedWO, setSelectedWO] = useState('');
  const [selectedChallan, setSelectedChallan] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const challans = selectedWO ? (CHALLANS[selectedWO] || []) : [];
  const gridData = selectedChallan ? CHALLAN_GRID[selectedChallan] : null;
  const canConfirm = !!gridData && !confirmed;

  function handleWOChange(e) {
    setSelectedWO(e.target.value);
    setSelectedChallan('');
    setConfirmed(false);
  }

  function handleChallanChange(e) {
    setSelectedChallan(e.target.value);
    setConfirmed(false);
  }

  function handleConfirm() {
    setConfirmed(true);
  }

  return (
    <div className="vms-page-container">
      <VendorNavbar activePage="Tag Receive Acknowledgement" />

      <main className="vms-main-content">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

          {/* Banner */}
          <div className="vms-banner">
            <h1 className="vms-banner__title">TAG RECEIVE ACKNOWLEDGEMENT</h1>
          </div>

          {/* Cascading Dropdowns */}
          <div className="vms-filter-card">
            <div className="vms-field-group">
              <label className="vms-field-label" htmlFor="wo-select">Work Order No</label>
              <CustomDropdown
                id="wo-select"
                value={selectedWO}
                onChange={handleWOChange}
                options={WORK_ORDERS.map(w => ({ label: w.woNo, value: w.woNo }))}
                placeholder="-- Select Work Order --"
              />
            </div>

            <div className="vms-field-group">
              <label className="vms-field-label" htmlFor="challan-select">Challan No</label>
              <CustomDropdown
                id="challan-select"
                value={selectedChallan}
                onChange={handleChallanChange}
                disabled={!selectedWO}
                options={challans.map(c => ({ label: c, value: c }))}
                placeholder="-- Select Challan --"
              />
            </div>
          </div>

          {/* Success Alert */}
          {confirmed && (
            <motion.div className="vms-alert vms-alert--success" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>
              <CheckCircle2 size={20} style={{ flexShrink: 0, marginTop: '1px' }} />
              <div>
                <p className="vms-alert__title">Tag Receipt Confirmed — {selectedChallan}</p>
                <p>Tags for Challan <strong>{selectedChallan}</strong> have been successfully acknowledged. Confirmation recorded.</p>
              </div>
            </motion.div>
          )}

          {/* Grid 1: Challan Details */}
          <div className="vms-table-card">
            <div className="vms-table-card__header">
              <span className="vms-table-card__title">Challan Details</span>
              {gridData && <span className="vms-table-card__count">{gridData.challan.length} record(s)</span>}
            </div>
            <div className="vms-table-scroll">
              <table className="vms-table">
                <thead>
                  <tr>
                    <th>Challan No</th>
                    <th>Vendor Name</th>
                    <th>WO No</th>
                    <th>WO Date</th>
                    <th>PO No</th>
                    <th>PO Date</th>
                    <th style={{ textAlign: 'right' }}>PO Tag Qty</th>
                    <th style={{ textAlign: 'right' }}>Tag Received Qty</th>
                  </tr>
                </thead>
                <tbody>
                  {gridData?.challan.length > 0 ? (
                    gridData.challan.map((row, i) => (
                      <tr key={i}>
                        <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{row.challanNo}</td>
                        <td style={{ fontWeight: 600 }}>{row.vendor}</td>
                        <td style={{ fontFamily: 'var(--font-mono)' }}>{row.woNo}</td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{row.woDate}</td>
                        <td style={{ fontFamily: 'var(--font-mono)' }}>{row.poNo}</td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{row.poDt}</td>
                        <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{row.poTagQty.toLocaleString()}</td>
                        <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 700, color: row.tagReceivedQty < row.poTagQty ? '#b45309' : '#047857' }}>{row.tagReceivedQty.toLocaleString()}</td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="8" className="vms-table__empty">{selectedChallan ? 'No challan data found.' : 'Select a Challan to view details.'}</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Grid 2: Final Invoice Details */}
          <div className="vms-table-card">
            <div className="vms-table-card__header">
              <span className="vms-table-card__title">Final Invoice Details</span>
              {gridData && <span className="vms-table-card__count">{gridData.invoice.length} record(s)</span>}
            </div>
            <div className="vms-table-scroll">
              <table className="vms-table">
                <thead>
                  <tr>
                    <th>GRN No</th>
                    <th>PO No</th>
                    <th>Invoice Number</th>
                    <th>Invoice Amount</th>
                    <th>Invoice Date</th>
                    <th>PO Line Item</th>
                    <th style={{ textAlign: 'right' }}>PO Line Item Qty</th>
                    <th>PO Line Item Amt</th>
                    <th style={{ textAlign: 'right' }}>Invoice Qty</th>
                    <th>Transporter</th>
                    <th>Vehicle No</th>
                    <th>Created By</th>
                    <th>Created Date/Time</th>
                  </tr>
                </thead>
                <tbody>
                  {gridData?.invoice.length > 0 ? (
                    gridData.invoice.map((row, i) => (
                      <tr key={i}>
                        <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{row.grnNo}</td>
                        <td style={{ fontFamily: 'var(--font-mono)' }}>{row.poNo}</td>
                        <td style={{ fontFamily: 'var(--font-mono)' }}>{row.invoiceNo}</td>
                        <td style={{ fontWeight: 600 }}>{row.invoiceAmt}</td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{row.invoiceDate}</td>
                        <td>{row.lineItem}</td>
                        <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{row.lineQty}</td>
                        <td>{row.lineAmt}</td>
                        <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{row.invoiceQty}</td>
                        <td>{row.transporter}</td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{row.vehicleNo}</td>
                        <td>{row.createdBy}</td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-mute)' }}>{row.createdAt}</td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="13" className="vms-table__empty">{selectedChallan ? 'No invoice records found for this Challan.' : 'Select a Challan to view invoice details.'}</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Large Confirmation Button */}
          <button
            className="vms-confirm-btn"
            disabled={!canConfirm}
            onClick={handleConfirm}
          >
            <CheckCircle2 size={18} />
            <span>TAG RECEIVED CONFIRMATION</span>
          </button>

        </motion.div>
      </main>

      <footer className="vms-page-footer">
        <p>Copyright © {new Date().getFullYear()} | Design &amp; Developed by Markss Infotech Limited</p>
        <p>Version 1.0</p>
      </footer>
    </div>
  );
}
