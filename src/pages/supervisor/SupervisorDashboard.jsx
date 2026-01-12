import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import apiService from '../../services/api';
import './SupervisorDashboard.css';

function SupervisorDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getSupervisorStats();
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

  if (loading) {
    return (
      <div className="supervisor-dashboard-page">
        <div className="page-header">
          <div className="header-left">
            <button className="back-button" onClick={() => navigate('/')}>
              <span className="back-icon">←</span>
              <span>Back</span>
            </button>
            <div className="page-title">
              <span className="title-icon">📊</span>
              <h1>Supervisor Dashboard</h1>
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
      <div className="supervisor-dashboard-page">
        <div className="page-header">
          <div className="header-left">
            <button className="back-button" onClick={() => navigate('/')}>
              <span className="back-icon">←</span>
              <span>Back</span>
            </button>
            <div className="page-title">
              <span className="title-icon">📊</span>
              <h1>Supervisor Dashboard</h1>
            </div>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <span>Logout</span>
            <span className="logout-icon">→</span>
          </button>
        </div>
        <div className="error-container">
          <p>{error}</p>
          <button onClick={loadStats}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="supervisor-dashboard-page">
      <div className="page-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/')}>
            <span className="back-icon">←</span>
            <span>Back</span>
          </button>
          <div className="page-title">
            <span className="title-icon">📊</span>
            <h1>Supervisor Dashboard</h1>
          </div>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="dashboard-content">
        <div className="welcome-section">
          <h2 className="welcome-title">Campaign Overview</h2>
          <p className="welcome-subtitle">Monitor vaccination progress across all areas</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card primary">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <p className="stat-label">Completed</p>
              <p className="stat-value">{stats?.completed || 0}</p>
              <p className="stat-percentage">
                {stats ? ((stats.completed / stats.totalVaccinations) * 100).toFixed(1) : 0}%
              </p>
            </div>
          </div>

          <div className="stat-card warning">
            <div className="stat-icon">⏰</div>
            <div className="stat-content">
              <p className="stat-label">Pending</p>
              <p className="stat-value">{stats?.pending || 0}</p>
              <p className="stat-percentage">
                {stats ? ((stats.pending / stats.totalVaccinations) * 100).toFixed(1) : 0}%
              </p>
            </div>
          </div>

          <div className="stat-card error">
            <div className="stat-icon">❌</div>
            <div className="stat-content">
              <p className="stat-label">Missed</p>
              <p className="stat-value">{stats?.missed || 0}</p>
              <p className="stat-percentage">
                {stats ? ((stats.missed / stats.totalVaccinations) * 100).toFixed(1) : 0}%
              </p>
            </div>
          </div>

          <div className="stat-card info">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <p className="stat-label">Total Workers</p>
              <p className="stat-value">{stats?.totalWorkers || 0}</p>
              <p className="stat-subtext">{stats?.activeWorkers || 0} active</p>
            </div>
          </div>

          <div className="stat-card success">
            <div className="stat-icon">💉</div>
            <div className="stat-content">
              <p className="stat-label">Today's Vaccinations</p>
              <p className="stat-value">{stats?.todayVaccinations || 0}</p>
              <p className="stat-subtext">Recorded today</p>
            </div>
          </div>

          <div className="stat-card polio">
            <div className="stat-icon">🦠</div>
            <div className="stat-content">
              <p className="stat-label">Polio Vaccinations</p>
              <p className="stat-value">{stats?.polioVaccinations || 0}</p>
              <p className="stat-subtext">Total polio doses</p>
            </div>
          </div>
        </div>

        <div className="period-stats">
          <h3 className="section-title">Period Statistics</h3>
          <div className="period-cards">
            <div className="period-card">
              <p className="period-label">This Week</p>
              <p className="period-value">{stats?.thisWeekVaccinations || 0}</p>
            </div>
            <div className="period-card">
              <p className="period-label">This Month</p>
              <p className="period-value">{stats?.thisMonthVaccinations || 0}</p>
            </div>
            <div className="period-card">
              <p className="period-label">Completion Rate</p>
              <p className="period-value">{stats?.completionRate || 0}%</p>
            </div>
          </div>
        </div>

        <div className="quick-actions">
          <h3 className="section-title">Quick Actions</h3>
          <div className="action-buttons">
            <button 
              className="action-button"
              onClick={() => navigate('/supervisor/workers')}
            >
              <span className="action-icon">👥</span>
              <span className="action-label">Manage Workers</span>
            </button>
            <button 
              className="action-button"
              onClick={() => navigate('/supervisor/reports')}
            >
              <span className="action-icon">📈</span>
              <span className="action-label">View Reports</span>
            </button>
            <button 
              className="action-button"
              onClick={() => navigate('/supervisor/map')}
            >
              <span className="action-icon">🗺️</span>
              <span className="action-label">Worker Activity Map</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SupervisorDashboard;

