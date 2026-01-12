import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import apiService from '../../services/api';
import './WorkerDashboard.css';

function WorkerDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardStats();
  }, []);

  const loadDashboardStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getDashboardStats();
      setStats(data);
    } catch (err) {
      setError('Failed to load dashboard statistics. Please try again.');
      console.error('Error loading stats:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleFeatureClick = (feature) => {
    if (feature === 'patients') {
      navigate('/worker/patients');
    } else if (feature === 'vaccinations') {
      navigate('/worker/record-vaccination');
    } else if (feature === 'reports') {
      navigate('/worker/reports');
    } else if (feature === 'schedule') {
      navigate('/worker/schedule');
    }
  };

  if (loading) {
    return (
      <div className="worker-dashboard-page">
        <div className="page-header">
          <div className="header-left">
            <button className="back-button" onClick={() => navigate('/')}>
              <span className="back-icon">←</span>
              <span>Back</span>
            </button>
            <div className="page-title">
              <span className="title-icon">🩺</span>
              <h1>Worker Portal</h1>
            </div>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <span>Logout</span>
            <span className="logout-icon">→</span>
          </button>
        </div>
        <div className="loading-container">
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="worker-dashboard-page">
        <div className="page-header">
          <div className="header-left">
            <button className="back-button" onClick={() => navigate('/')}>
              <span className="back-icon">←</span>
              <span>Back</span>
            </button>
            <div className="page-title">
              <span className="title-icon">🩺</span>
              <h1>Worker Portal</h1>
            </div>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <span>Logout</span>
            <span className="logout-icon">→</span>
          </button>
        </div>
        <div className="error-container">
          <p>{error}</p>
          <button onClick={loadDashboardStats}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="worker-dashboard-page">
      <div className="page-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/')}>
            <span className="back-icon">←</span>
            <span>Back</span>
          </button>
          <div className="page-title">
            <span className="title-icon">🩺</span>
            <h1>Worker Portal</h1>
          </div>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="worker-dashboard-content">
        <div className="dashboard-stats">
          <h2 className="section-title">Dashboard Overview</h2>
          <div className="stats-grid">
            <div className="stat-card primary">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <p className="stat-label">Total Patients</p>
                <p className="stat-value">{stats?.totalPatients || 0}</p>
              </div>
            </div>
            <div className="stat-card success">
              <div className="stat-icon">💉</div>
              <div className="stat-content">
                <p className="stat-label">Vaccinated Today</p>
                <p className="stat-value">{stats?.vaccinatedToday || 0}</p>
              </div>
            </div>
            <div className="stat-card warning">
              <div className="stat-icon">⏰</div>
              <div className="stat-content">
                <p className="stat-label">Upcoming Vaccinations</p>
                <p className="stat-value">{stats?.upcomingVaccinations || 0}</p>
              </div>
            </div>
            <div className="stat-card info">
              <div className="stat-icon">✅</div>
              <div className="stat-content">
                <p className="stat-label">Completed Vaccinations</p>
                <p className="stat-value">{stats?.completedVaccinations || 0}</p>
              </div>
            </div>
            <div className="stat-card polio">
              <div className="stat-icon">🦠</div>
              <div className="stat-content">
                <p className="stat-label">Polio Vaccinations</p>
                <p className="stat-value">{stats?.polioVaccinations || 0}</p>
              </div>
            </div>
            <div className="stat-card pending">
              <div className="stat-icon">📋</div>
              <div className="stat-content">
                <p className="stat-label">Pending Records</p>
                <p className="stat-value">{stats?.pendingRecords || 0}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-features">
          <h2 className="section-title">Quick Actions</h2>
          <div className="features-grid">
            <div className="feature-card" onClick={() => handleFeatureClick('patients')}>
              <span className="feature-icon">📋</span>
              <h3>Patient Records</h3>
              <p>View and manage patient information</p>
              <button className="feature-button">View Patients →</button>
            </div>
            <div className="feature-card" onClick={() => handleFeatureClick('vaccinations')}>
              <span className="feature-icon">💉</span>
              <h3>Record Vaccination</h3>
              <p>Record new vaccinations for patients</p>
              <button className="feature-button">Record Now →</button>
            </div>
            <div className="feature-card" onClick={() => handleFeatureClick('schedule')}>
              <span className="feature-icon">📅</span>
              <h3>Daily Schedule</h3>
              <p>View today's vaccination visits and tasks</p>
              <button className="feature-button">View Schedule →</button>
            </div>
            <div className="feature-card" onClick={() => handleFeatureClick('reports')}>
              <span className="feature-icon">📊</span>
              <h3>Reports & Analytics</h3>
              <p>View vaccination statistics and reports</p>
              <button className="feature-button">View Reports →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WorkerDashboard;
