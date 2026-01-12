import { Routes, Route } from 'react-router-dom';
import ParentDashboard from './parent/ParentDashboard';
import PatientInfo from './parent/PatientInfo';
import VaccinationHistory from './parent/VaccinationHistory';
import CentersNearby from './parent/CentersNearby';
import Chatbot from './parent/Chatbot';
import BottomNavigation from '../components/BottomNavigation';
import AccessibilityMenu from '../components/AccessibilityMenu';
import './ParentPortal.css';

function ParentPortal() {
  return (
    <div className="parent-portal">
      <div className="parent-portal-content">
        <Routes>
          <Route path="dashboard" element={<ParentDashboard />} />
          <Route path="patient-info" element={<PatientInfo />} />
          <Route path="vaccination-history" element={<VaccinationHistory />} />
          <Route path="centers-nearby" element={<CentersNearby />} />
          <Route path="chatbot" element={<Chatbot />} />
          <Route path="*" element={<ParentDashboard />} />
        </Routes>
      </div>
      <BottomNavigation />
      <AccessibilityMenu />
    </div>
  );
}

export default ParentPortal;

