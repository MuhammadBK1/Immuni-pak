import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import apiService from '../../services/api';
import './Reports.css';

function Reports() {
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
      const data = await apiService.getDashboardStats();
      setStats(data);
    } catch (err) {
      setError('Failed to load reports. Please try again.');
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
      <div className="reports-page">
        <div className="page-header">
          <div className="header-left">
            <button className="back-button" onClick={() => navigate('/worker/dashboard')}>
              <span className="back-icon">←</span>
              <span>Back</span>
            </button>
            <div className="page-title">
              <span className="title-icon">📊</span>
              <h1>Reports & Analytics</h1>
            </div>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <span>Logout</span>
            <span className="logout-icon">→</span>
          </button>
        </div>
        <div className="loading-container">
          <p>Loading reports...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="reports-page">
        <div className="page-header">
          <div className="header-left">
            <button className="back-button" onClick={() => navigate('/worker/dashboard')}>
              <span className="back-icon">←</span>
              <span>Back</span>
            </button>
            <div className="page-title">
              <span className="title-icon">📊</span>
              <h1>Reports & Analytics</h1>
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

  const completionRate = stats ? ((stats.completedVaccinations / (stats.completedVaccinations + stats.upcomingVaccinations)) * 100).toFixed(1) : 0;
  const polioRate = stats ? ((stats.polioVaccinations / stats.totalPatients) * 100).toFixed(1) : 0;
  const todayRate = stats ? ((stats.vaccinatedToday / stats.totalPatients) * 100).toFixed(1) : 0;

  return (
    <div className="reports-page">
      <div className="page-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/worker/dashboard')}>
            <span className="back-icon">←</span>
            <span>Back</span>
          </button>
          <div className="page-title">
            <span className="title-icon">📊</span>
            <h1>Reports & Analytics</h1>
          </div>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="reports-content">
        <div className="reports-summary">
          <h2 className="section-title">Vaccination Statistics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-icon">👥</span>
                <h3>Total Patients</h3>
              </div>
              <p className="stat-value">{stats?.totalPatients || 0}</p>
              <p className="stat-description">Registered patients in system</p>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-icon">✅</span>
                <h3>Completed Vaccinations</h3>
              </div>
              <p className="stat-value">{stats?.completedVaccinations || 0}</p>
              <p className="stat-description">Total vaccinations completed</p>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-icon">🦠</span>
                <h3>Polio Vaccinations</h3>
              </div>
              <p className="stat-value">{stats?.polioVaccinations || 0}</p>
              <p className="stat-description">{polioRate}% of patients vaccinated</p>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-icon">💉</span>
                <h3>Vaccinated Today</h3>
              </div>
              <p className="stat-value">{stats?.vaccinatedToday || 0}</p>
              <p className="stat-description">{todayRate}% of total patients</p>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-icon">⏰</span>
                <h3>Upcoming Vaccinations</h3>
              </div>
              <p className="stat-value">{stats?.upcomingVaccinations || 0}</p>
              <p className="stat-description">Scheduled for next period</p>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-icon">📈</span>
                <h3>Completion Rate</h3>
              </div>
              <p className="stat-value">{completionRate}%</p>
              <p className="stat-description">Overall vaccination completion</p>
            </div>
          </div>
        </div>

        <div className="reports-actions">
          <h2 className="section-title">Export Reports</h2>
          <div className="export-buttons">
            <button className="export-button" onClick={() => alert('Export functionality would generate a PDF report')}>
              <span>📄</span>
              <span>Export PDF Report</span>
            </button>
            <button className="export-button" onClick={() => alert('Export functionality would generate an Excel file')}>
              <span>📊</span>
              <span>Export Excel Data</span>
            </button>
            <button className="export-button" onClick={() => alert('Print functionality would print the current report')}>
              <span>🖨️</span>
              <span>Print Report</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;

