import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import ModulePlaceholderPage from './pages/ModulePlaceholderPage';

import {
  VendorDashboardPage,
  WorkOrderDetailsPage,
  TagReceiveAckPage,
  ASNDetailsPage,
  TagCreationPage,
} from './features/vendor-management';

import UserMasterPage from './features/system-config/pages/UserMasterPage';

import { AuthProvider } from './context/AuthProvider';
import { RequireAuth, RequireAccess, ModuleEntryRedirect } from './components/RouteGuards';

import './App.css';

const VMS = 'vendor-management';
const SYS = 'system-config';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Common Sign In (public) */}
          <Route path="/login" element={<LoginPage />} />

          {/* Module Console — tiles gated by allowed modules */}
          <Route path="/" element={<RequireAuth><LandingPage /></RequireAuth>} />

          {/* Vendor Management System — sections gated by allowed sections */}
          <Route path="/vendor-management" element={<ModuleEntryRedirect moduleId={VMS} />} />
          <Route path="/vendor-management/dashboard" element={<RequireAccess moduleId={VMS} sectionId="dashboard"><VendorDashboardPage /></RequireAccess>} />
          <Route path="/vendor-management/work-orders" element={<RequireAccess moduleId={VMS} sectionId="work-orders"><WorkOrderDetailsPage /></RequireAccess>} />
          <Route path="/vendor-management/tag-acknowledgement" element={<RequireAccess moduleId={VMS} sectionId="tag-acknowledgement"><TagReceiveAckPage /></RequireAccess>} />
          <Route path="/vendor-management/asn-details" element={<RequireAccess moduleId={VMS} sectionId="asn-details"><ASNDetailsPage /></RequireAccess>} />
          <Route path="/vendor-management/tag-creation" element={<RequireAccess moduleId={VMS} sectionId="tag-creation"><TagCreationPage /></RequireAccess>} />

          {/* System Configuration */}
          <Route path="/system-config" element={<ModuleEntryRedirect moduleId={SYS} />} />
          <Route path="/system-config/user-master" element={<RequireAccess moduleId={SYS} sectionId="user-master"><UserMasterPage /></RequireAccess>} />

          {/* Modules not built yet — module-level gate only */}
          {['hq-operations', 'warehouse-management', 'store-operations', 'reports-analytics'].map((id) => (
            <Route
              key={id}
              path={`/${id}`}
              element={<RequireAccess moduleId={id}><ModulePlaceholderPage moduleId={id} /></RequireAccess>}
            />
          ))}

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
