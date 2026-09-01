import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';

// Vendor Management Module Pages
import {
  VendorDashboardPage,
  WorkOrderDetailsPage,
  TagReceiveAckPage,
  ASNDetailsPage,
} from './features/vendor-management';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main 3x2 Module Selector Console */}
        <Route path="/" element={<LandingPage />} />

        {/* Unified Sign In Page */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/login/:moduleId" element={<LoginPage />} />

        {/* Vendor Management System Module */}
        <Route path="/vendor-management" element={<VendorDashboardPage />} />
        <Route path="/vendor-management/dashboard" element={<VendorDashboardPage />} />
        <Route path="/vendor-management/work-orders" element={<WorkOrderDetailsPage />} />
        <Route path="/vendor-management/tag-acknowledgement" element={<TagReceiveAckPage />} />
        <Route path="/vendor-management/asn-details" element={<ASNDetailsPage />} />

        {/* Other Module Sign In Routes (until their features are built) */}
        <Route path="/system-config" element={<LoginPage />} />
        <Route path="/hq-operations" element={<LoginPage />} />
        <Route path="/warehouse-management" element={<LoginPage />} />
        <Route path="/store-operations" element={<LoginPage />} />
        <Route path="/reports-analytics" element={<LoginPage />} />

        {/* Catch-all fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
