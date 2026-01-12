import { Routes, Route } from 'react-router-dom';
import WorkerDashboard from './worker/WorkerDashboard';
import PatientRecords from './worker/PatientRecords';
import RecordVaccination from './worker/RecordVaccination';
import Reports from './worker/Reports';
import WorkerBottomNavigation from '../components/WorkerBottomNavigation';
import './WorkerPortal.css';

function WorkerPortal() {
  return (
    <div className="worker-portal">
      <div className="worker-portal-content">
        <Routes>
          <Route path="dashboard" element={<WorkerDashboard />} />
          <Route path="patients" element={<PatientRecords />} />
          <Route path="record-vaccination" element={<RecordVaccination />} />
          <Route path="reports" element={<Reports />} />
          <Route path="*" element={<WorkerDashboard />} />
        </Routes>
      </div>
      <WorkerBottomNavigation />
    </div>
  );
}

export default WorkerPortal;

