import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';

import {
  VendorDashboardPage,
  WorkOrderDetailsPage,
  TagReceiveAckPage,
  ASNDetailsPage,
  TagCreationPage,
} from './features/vendor-management';

import UserMasterPage from './features/system-config/pages/UserMasterPage';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Console */}
        <Route path="/" element={<LandingPage />} />

        {/* Unified Sign In */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/login/:moduleId" element={<LoginPage />} />

        {/* Vendor Management System */}
        <Route path="/vendor-management" element={<VendorDashboardPage />} />
        <Route path="/vendor-management/dashboard" element={<VendorDashboardPage />} />
        <Route path="/vendor-management/work-orders" element={<WorkOrderDetailsPage />} />
        <Route path="/vendor-management/tag-acknowledgement" element={<TagReceiveAckPage />} />
        <Route path="/vendor-management/asn-details" element={<ASNDetailsPage />} />
        <Route path="/vendor-management/tag-creation" element={<TagCreationPage />} />

        {/* System Configuration */}
        <Route path="/system-config" element={<Navigate to="/system-config/user-master" replace />} />
        <Route path="/system-config/user-master" element={<UserMasterPage />} />

        {/* Other modules — sign in until built */}
        <Route path="/hq-operations" element={<LoginPage />} />
        <Route path="/warehouse-management" element={<LoginPage />} />
        <Route path="/store-operations" element={<LoginPage />} />
        <Route path="/reports-analytics" element={<LoginPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
