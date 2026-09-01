import { motion } from 'framer-motion';
import { Truck, Plus, Search, FileText } from 'lucide-react';

import VendorNavbar from '../components/VendorNavbar';
import './VendorDashboardPage.css';

const ASN_SHIPMENTS = [
  {
    asnNumber: 'ASN-88401',
    carrier: 'DHL Express Logistics',
    tracking: 'TRK-9920194',
    destDock: 'DOCK-A02 // NORTH',
    eta: 'Today, 14:30',
    totalPallets: '14 Pallets',
    status: 'IN TRANSIT',
  },
  {
    asnNumber: 'ASN-88402',
    carrier: 'BlueDart Freight Lines',
    tracking: 'TRK-9920195',
    destDock: 'DOCK-B04 // EAST',
    eta: 'Today, 17:00',
    totalPallets: '6 Pallets',
    status: 'SCHEDULED',
  },
  {
    asnNumber: 'ASN-88398',
    carrier: 'FedEx Cargo Distribution',
    tracking: 'TRK-9920182',
    destDock: 'DOCK-A01 // INBOUND',
    eta: 'Delivered 10:15',
    totalPallets: '28 Pallets',
    status: 'VERIFIED & DOCKED',
  },
];

export default function ASNDetailsPage() {
  return (
    <div className="vms-page-container">
      <VendorNavbar activePage="ASN Details" />

      <main className="vms-main-content">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="vms-banner">
            <h1 className="vms-banner__title">ADVANCED SHIPPING NOTICE (ASN) DETAILS</h1>
            <div className="vms-banner__actions">
              <button className="vms-banner-btn vms-banner-btn--primary">
                <Plus size={13} />
                <span>Create Inbound ASN</span>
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
                  placeholder="Search ASN # or Carrier..."
                />
              </div>
            </div>

            <div className="vms-table-responsive">
              <table className="vms-data-table">
                <thead>
                  <tr>
                    <th>ASN Number</th>
                    <th>Carrier / Freight</th>
                    <th>Tracking #</th>
                    <th>Destination Dock</th>
                    <th>Cargo Volume</th>
                    <th>Estimated Arrival</th>
                    <th>Shipment Status</th>
                    <th style={{ textAlign: 'right' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {ASN_SHIPMENTS.map((s) => (
                    <tr key={s.asnNumber}>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                        {s.asnNumber}
                      </td>
                      <td style={{ fontWeight: 600 }}>{s.carrier}</td>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>{s.tracking}</td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-mute)' }}>
                        {s.destDock}
                      </td>
                      <td>{s.totalPallets}</td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>{s.eta}</td>
                      <td>
                        <span
                          className={`vms-tag ${
                            s.status.includes('VERIFIED')
                              ? 'vms-tag--verified'
                              : s.status === 'IN TRANSIT'
                              ? 'vms-tag--transit'
                              : 'vms-tag--pending'
                          }`}
                        >
                          {s.status}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button className="vms-table-action-btn">
                          <FileText size={13} />
                          <span>Manifest</span>
                        </button>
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
