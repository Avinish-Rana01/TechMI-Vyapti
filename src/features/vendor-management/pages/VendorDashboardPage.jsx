import { motion } from 'framer-motion';
import { Plus, Download, RefreshCw } from 'lucide-react';

import VendorNavbar from '../components/VendorNavbar';
import VendorMetrics from '../components/VendorMetrics';
import WorkOrdersTable from '../components/WorkOrdersTable';
import './VendorDashboardPage.css';

export default function VendorDashboardPage() {
  return (
    <div className="vms-page-container">
      {/* Top Navbar matching the 4 tabs */}
      <VendorNavbar activePage="Vendor Dashboard" />

      {/* Main Container */}
      <main className="vms-main-content">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Dashboard Title Banner matching legacy layout */}
          <div className="vms-banner">
            <h1 className="vms-banner__title">VENDOR MANAGEMENT DASHBOARD</h1>
            <div className="vms-banner__actions">
              <button className="vms-banner-btn vms-banner-btn--secondary">
                <RefreshCw size={13} />
                <span>Sync RFID</span>
              </button>
              <button className="vms-banner-btn vms-banner-btn--secondary">
                <Download size={13} />
                <span>Export Report</span>
              </button>
              <button className="vms-banner-btn vms-banner-btn--primary">
                <Plus size={13} />
                <span>Create ASN</span>
              </button>
            </div>
          </div>

          {/* Key WMS Metrics */}
          <VendorMetrics />

          {/* Work Orders Interactive Table */}
          <WorkOrdersTable />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="vms-page-footer">
        <p>Copyright © {new Date().getFullYear()} | Design &amp; Developed by Markss Infotech Limited</p>
        <p>Version 1.0</p>
      </footer>
    </div>
  );
}
