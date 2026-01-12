import { useNavigate, useLocation } from 'react-router-dom';
import './WorkerBottomNavigation.css';

function WorkerBottomNavigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/worker/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/worker/patients', icon: '📋', label: 'Patients' },
    { path: '/worker/record-vaccination', icon: '💉', label: 'Record' },
    { path: '/worker/reports', icon: '📈', label: 'Reports' },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="worker-bottom-navigation">
      {navItems.map((item) => (
        <button
          key={item.path}
          className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
          onClick={() => navigate(item.path)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </button>
      ))}
    </div>
  );
}

export default WorkerBottomNavigation;

