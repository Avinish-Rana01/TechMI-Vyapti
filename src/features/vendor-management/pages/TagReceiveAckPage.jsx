import { motion } from 'framer-motion';
import { CheckCircle2, QrCode, Search, Check } from 'lucide-react';

import VendorNavbar from '../components/VendorNavbar';
import './VendorDashboardPage.css';

const TAG_BATCHES = [
  {
    batchId: 'TAG-BATCH-8820',
    poNumber: 'PO-2026-8815',
    vendor: 'Starlight Manufacturing Ltd',
    qtyTags: '450 RFID Tags',
    generatedDate: '2026-09-01 09:30',
    status: 'PENDING ACKNOWLEDGEMENT',
  },
  {
    batchId: 'TAG-BATCH-8821',
    poNumber: 'PO-2026-8830',
    vendor: 'Titan Cargo Freight Co.',
    qtyTags: '150 RFID Tags',
    generatedDate: '2026-08-31 16:45',
    status: 'PENDING ACKNOWLEDGEMENT',
  },
  {
    batchId: 'TAG-BATCH-8818',
    poNumber: 'PO-2026-8812',
    vendor: 'Apex Logistics Global',
    qtyTags: '1,200 RFID Tags',
    generatedDate: '2026-08-31 11:20',
    status: 'ACKNOWLEDGED',
  },
];

export default function TagReceiveAckPage() {
  return (
    <div className="vms-page-container">
      <VendorNavbar activePage="Tag Receive Acknowledgement" />

      <main className="vms-main-content">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="vms-banner">
            <h1 className="vms-banner__title">TAG RECEIVE ACKNOWLEDGEMENT</h1>
            <div className="vms-banner__actions">
              <button className="vms-banner-btn vms-banner-btn--primary">
                <QrCode size={13} />
                <span>Scan Batch QR</span>
              </button>
            </div>
          </div>

          <div className="vms-table-container">
            <div className="vms-table-toolbar">
              <div className="vms-table-search">
                <Search size={15} className="vms-table-search__icon" />
                <input
                  type="text"
                  className="vms-table-search__input"
                  placeholder="Search Tag Batch or PO #..."
                />
              </div>
            </div>

            <div className="vms-table-responsive">
              <table className="vms-data-table">
                <thead>
                  <tr>
                    <th>Batch ID</th>
                    <th>PO Reference</th>
                    <th>Vendor Name</th>
                    <th>Tag Quantity</th>
                    <th>Timestamp</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {TAG_BATCHES.map((b) => (
                    <tr key={b.batchId}>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                        {b.batchId}
                      </td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>{b.poNumber}</td>
                      <td style={{ fontWeight: 600 }}>{b.vendor}</td>
                      <td>{b.qtyTags}</td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-mute)' }}>
                        {b.generatedDate}
                      </td>
                      <td>
                        <span
                          className={`vms-tag ${
                            b.status === 'ACKNOWLEDGED'
                              ? 'vms-tag--verified'
                              : 'vms-tag--pending'
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        {b.status === 'ACKNOWLEDGED' ? (
                          <span style={{ fontSize: '11.5px', color: '#047857', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                            <Check size={13} /> Done
                          </span>
                        ) : (
                          <button className="vms-table-action-btn" style={{ borderColor: 'var(--color-safety)', color: 'var(--color-ink)' }}>
                            <CheckCircle2 size={13} />
                            <span>Acknowledge</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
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
