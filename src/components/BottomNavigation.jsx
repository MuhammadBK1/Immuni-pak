import { useNavigate, useLocation } from 'react-router-dom';
import './BottomNavigation.css';

function BottomNavigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/parent/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/parent/vaccination-history', icon: '📋', label: 'History' },
    { path: '/parent/centers-nearby', icon: '📍', label: 'Centers' },
    { path: '/parent/chatbot', icon: '💬', label: 'Chatbot' },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="bottom-navigation">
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

export default BottomNavigation;

