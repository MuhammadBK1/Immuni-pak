import { Routes, Route } from 'react-router-dom';
import WorkerDashboard from './worker/WorkerDashboard';
import PatientRecords from './worker/PatientRecords';
import RecordVaccination from './worker/RecordVaccination';
import Reports from './worker/Reports';
import DailySchedule from './worker/DailySchedule';
import QRScanner from './worker/QRScanner';
import CentersNearby from './worker/CentersNearby';
import WorkerBottomNavigation from '../components/WorkerBottomNavigation';
import AccessibilityMenu from '../components/AccessibilityMenu';
import './WorkerPortal.css';

function WorkerPortal() {
  return (
    <div className="worker-portal">
      <div className="worker-portal-content">
        <Routes>
          <Route path="dashboard" element={<WorkerDashboard />} />
          <Route path="schedule" element={<DailySchedule />} />
          <Route path="patients" element={<PatientRecords />} />
          <Route path="centers-nearby" element={<CentersNearby />} />
          <Route path="record-vaccination" element={<RecordVaccination />} />
          <Route path="qr-scanner" element={<QRScanner />} />
          <Route path="reports" element={<Reports />} />
          <Route path="*" element={<WorkerDashboard />} />
        </Routes>
      </div>
      <WorkerBottomNavigation />
      <AccessibilityMenu />
    </div>
  );
}

export default WorkerPortal;

