import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import RoleSelection from './pages/RoleSelection';
import ParentPortal from './pages/ParentPortal';
import WorkerPortal from './pages/WorkerPortal';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<RoleSelection />} />
            <Route path="/parent/*" element={<ParentPortal />} />
            <Route path="/worker/*" element={<WorkerPortal />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
