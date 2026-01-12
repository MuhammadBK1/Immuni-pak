import { Routes, Route } from 'react-router-dom';
import SupervisorDashboard from './supervisor/SupervisorDashboard';
import WorkerManagement from './supervisor/WorkerManagement';
import SupervisorReports from './supervisor/SupervisorReports';
import WorkerActivityMap from './supervisor/WorkerActivityMap';
import SupervisorBottomNavigation from '../components/SupervisorBottomNavigation';
import AccessibilityMenu from '../components/AccessibilityMenu';
import './SupervisorPortal.css';

function SupervisorPortal() {
  return (
    <div className="supervisor-portal">
      <div className="supervisor-portal-content">
        <Routes>
          <Route path="dashboard" element={<SupervisorDashboard />} />
          <Route path="workers" element={<WorkerManagement />} />
          <Route path="reports" element={<SupervisorReports />} />
          <Route path="map" element={<WorkerActivityMap />} />
          <Route path="*" element={<SupervisorDashboard />} />
        </Routes>
      </div>
      <SupervisorBottomNavigation />
      <AccessibilityMenu />
    </div>
  );
}

export default SupervisorPortal;

