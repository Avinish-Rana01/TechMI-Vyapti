import { motion } from 'framer-motion';
import { Plus, Filter, Download } from 'lucide-react';

import VendorNavbar from '../components/VendorNavbar';
import WorkOrdersTable from '../components/WorkOrdersTable';
import './VendorDashboardPage.css';

export default function WorkOrderDetailsPage() {
  return (
    <div className="vms-page-container">
      <VendorNavbar activePage="Work Order Details" />

      <main className="vms-main-content">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="vms-banner">
            <h1 className="vms-banner__title">WORK ORDER DETAILS</h1>
            <div className="vms-banner__actions">
              <button className="vms-banner-btn vms-banner-btn--secondary">
                <Download size={13} />
                <span>Export CSV</span>
              </button>
              <button className="vms-banner-btn vms-banner-btn--primary">
                <Plus size={13} />
                <span>New Work Order</span>
              </button>
            </div>
          </div>

          <WorkOrdersTable />
        </motion.div>
      </main>

      <footer className="vms-page-footer">
        <p>Copyright © {new Date().getFullYear()} | Design &amp; Developed by Markss Infotech Limited</p>
        <p>Version 1.0</p>
      </footer>
    </div>
  );
}
