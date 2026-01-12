import { useNavigate, useLocation } from 'react-router-dom';
import './SupervisorBottomNavigation.css';

function SupervisorBottomNavigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/supervisor/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/supervisor/workers', icon: '👥', label: 'Workers' },
    { path: '/supervisor/reports', icon: '📈', label: 'Reports' },
    { path: '/supervisor/map', icon: '🗺️', label: 'Map' },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="supervisor-bottom-navigation">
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

export default SupervisorBottomNavigation;

