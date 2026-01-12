import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './RoleSelection.css';

function RoleSelection() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleRoleSelect = (role) => {
    login(role);
    if (role === 'parent') {
      navigate('/parent/dashboard');
    } else if (role === 'worker') {
      navigate('/worker/dashboard');
    } else if (role === 'supervisor') {
      navigate('/supervisor/dashboard');
    }
  };

  return (
    <div className="role-selection">
      <div className="role-selection-container">
        <div className="app-header">
          <div className="shield-icon">🛡️</div>
          <h1 className="app-title">Immuni-Pak</h1>
          <p className="app-subtitle">Select your role to continue</p>
        </div>

        <div className="role-cards">
          <div className="role-card">
            <div className="role-icon">👨‍👩‍👧</div>
            <h2 className="role-title">Parent Portal</h2>
            <p className="role-description">
              Track your child's vaccination schedule and health records
            </p>
            <button 
              className="role-button"
              onClick={() => handleRoleSelect('parent')}
            >
              Login as Parent
            </button>
          </div>

          <div className="role-card">
            <div className="role-icon">🩺</div>
            <h2 className="role-title">Worker Portal</h2>
            <p className="role-description">
              Manage patient records and vaccination schedules
            </p>
            <button 
              className="role-button"
              onClick={() => handleRoleSelect('worker')}
            >
              Login as Worker
            </button>
          </div>

          <div className="role-card">
            <div className="role-icon">👔</div>
            <h2 className="role-title">Supervisor Portal</h2>
            <p className="role-description">
              Monitor vaccination campaigns and manage workers
            </p>
            <button 
              className="role-button"
              onClick={() => handleRoleSelect('supervisor')}
            >
              Login as Supervisor
            </button>
          </div>
        </div>

        <div className="app-footer">
          <p>Powered by Immuni-Pak Healthcare System</p>
        </div>
      </div>
    </div>
  );
}

export default RoleSelection;

