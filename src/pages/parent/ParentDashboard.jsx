import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import apiService from '../../services/api';
import notificationService from '../../services/notificationService';
import VaccinationTimeline from '../../components/VaccinationTimeline';
import './ParentDashboard.css';

function ParentDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [vaccinations, setVaccinations] = useState([]);
  const [patientInfo, setPatientInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [vaccinationsData, patientData] = await Promise.all([
        apiService.getVaccinations(1),
        apiService.getPatientInfo(1),
      ]);
      
      const formattedVaccinations = vaccinationsData.map(v => ({
        ...v,
        dateGiven: v.dateGiven ? new Date(v.dateGiven).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : null,
        nextDueDate: v.nextDueDate ? (v.nextDueDate === 'Complete' ? 'Complete' : new Date(v.nextDueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })) : 'N/A',
      }));
      
      setVaccinations(formattedVaccinations);
      setPatientInfo(patientData);
      
      // Schedule reminders for upcoming vaccinations
      notificationService.scheduleUpcomingReminders(formattedVaccinations);
    } catch (err) {
      setError('Failed to load dashboard data. Please try again.');
      console.error('Error loading dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const completedCount = vaccinations.filter(v => v.status === 'Completed').length;
  const upcomingCount = vaccinations.filter(v => v.status === 'Upcoming').length;
  const nextVaccination = vaccinations.find(v => v.status === 'Upcoming');
  const completionRate = vaccinations.length > 0 
    ? Math.round((completedCount / vaccinations.length) * 100) 
    : 0;

  if (loading) {
    return (
      <div className="parent-dashboard-page">
        <div className="page-header">
          <div className="page-title">
            <span className="title-icon">📊</span>
            <h1>Dashboard</h1>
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

  return (
    <div className="parent-dashboard-page">
      <div className="page-header">
        <div className="page-title">
          <span className="title-icon">📊</span>
          <h1>Dashboard</h1>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="dashboard-content">
        {error && (
          <div className="error-message">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {patientInfo && (
          <div className="welcome-section">
            <h2 className="welcome-title">
              Welcome, {patientInfo.parentName || 'Parent'}!
            </h2>
            <p className="welcome-subtitle">
              {patientInfo.name ? `Tracking vaccinations for ${patientInfo.name}` : 'View your child\'s vaccination status'}
            </p>
          </div>
        )}

        <div className="status-cards">
          <div className="status-card completed">
            <div className="card-icon">✅</div>
            <div className="card-content">
              <p className="card-label">Completed</p>
              <p className="card-value">{completedCount}</p>
            </div>
          </div>

          <div className="status-card upcoming">
            <div className="card-icon">⏰</div>
            <div className="card-content">
              <p className="card-label">Upcoming</p>
              <p className="card-value">{upcomingCount}</p>
            </div>
          </div>

          <div className="status-card progress">
            <div className="card-icon">📈</div>
            <div className="card-content">
              <p className="card-label">Progress</p>
              <p className="card-value">{completionRate}%</p>
            </div>
          </div>
        </div>

        {nextVaccination && (
          <div className="next-vaccination-card">
            <h3 className="card-title">Next Vaccination Due</h3>
            <div className="next-vaccination-info">
              <div className="vaccine-name">{nextVaccination.name}</div>
              <div className="vaccine-details">
                <span className="detail-item">
                  <span className="detail-label">Due Date:</span>
                  <span className="detail-value">{nextVaccination.nextDueDate}</span>
                </span>
                <span className="detail-item">
                  <span className="detail-label">Dose:</span>
                  <span className="detail-value">{nextVaccination.dose}</span>
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="timeline-section">
          <h3 className="section-title">Vaccination Timeline</h3>
          <VaccinationTimeline vaccinations={vaccinations} />
        </div>

        <div className="quick-actions">
          <h3 className="section-title">Quick Actions</h3>
          <div className="action-buttons">
            <button 
              className="action-button"
              onClick={() => navigate('/parent/vaccination-history')}
            >
              <span className="action-icon">📋</span>
              <span className="action-label">View History</span>
            </button>
            <button 
              className="action-button"
              onClick={() => navigate('/parent/centers-nearby')}
            >
              <span className="action-icon">📍</span>
              <span className="action-label">Find Centers</span>
            </button>
            <button 
              className="action-button"
              onClick={() => navigate('/parent/patient-info')}
            >
              <span className="action-icon">👤</span>
              <span className="action-label">Patient Info</span>
            </button>
          </div>
        </div>

        {nextVaccination && (
          <div className="reminder-section">
            <h3 className="section-title">Upcoming Reminder</h3>
            <div className="reminder-card">
              <div className="reminder-icon">⏰</div>
              <div className="reminder-content">
                <p className="reminder-text">
                  <strong>{nextVaccination.name}</strong> is due on {nextVaccination.nextDueDate}
                </p>
                <p className="reminder-hint">You'll receive a notification reminder</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ParentDashboard;

