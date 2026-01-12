import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import apiService from '../../services/api';
import './DailySchedule.css';

function DailySchedule() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadSchedule();
  }, [selectedDate]);

  const loadSchedule = async () => {
    try {
      setLoading(true);
      setError(null);
      // Mock schedule data - in production, fetch from API
      const mockSchedule = [
        {
          id: 1,
          patientName: 'Ahmed Ali',
          address: 'House 123, Street 5, Gulshan-e-Iqbal',
          contact: '+92 300 1234567',
          vaccinationType: 'OPV Dose 2',
          scheduledTime: '09:00 AM',
          status: 'pending',
          lat: 24.9207,
          lng: 67.0651,
        },
        {
          id: 2,
          patientName: 'Fatima Hassan',
          address: 'House 456, Street 10, Bahria Town',
          contact: '+92 300 2345678',
          vaccinationType: 'DPT Dose 2',
          scheduledTime: '10:30 AM',
          status: 'pending',
          lat: 24.8007,
          lng: 67.1011,
        },
        {
          id: 3,
          patientName: 'Zain Malik',
          address: 'House 789, Street 15, Clifton',
          contact: '+92 300 3456789',
          vaccinationType: 'OPV Dose 1',
          scheduledTime: '02:00 PM',
          status: 'completed',
          lat: 24.8000,
          lng: 67.0300,
        },
      ];
      setSchedule(mockSchedule);
    } catch (err) {
      setError('Failed to load schedule. Please try again.');
      console.error('Error loading schedule:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleGetDirections = (visit) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${visit.lat},${visit.lng}`;
    window.open(url, '_blank');
  };

  const handleMarkComplete = (visitId) => {
    setSchedule(prev => prev.map(visit => 
      visit.id === visitId ? { ...visit, status: 'completed' } : visit
    ));
  };

  const pendingCount = schedule.filter(v => v.status === 'pending').length;
  const completedCount = schedule.filter(v => v.status === 'completed').length;

  return (
    <div className="daily-schedule-page">
      <div className="page-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/worker/dashboard')}>
            <span className="back-icon">←</span>
            <span>Back</span>
          </button>
          <div className="page-title">
            <span className="title-icon">📅</span>
            <h1>Daily Schedule</h1>
          </div>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="schedule-content">
        <div className="schedule-header">
          <div className="date-selector">
            <label htmlFor="schedule-date">Select Date:</label>
            <input
              type="date"
              id="schedule-date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>
          <div className="schedule-stats">
            <div className="stat-item pending">
              <span className="stat-label">Pending</span>
              <span className="stat-value">{pendingCount}</span>
            </div>
            <div className="stat-item completed">
              <span className="stat-label">Completed</span>
              <span className="stat-value">{completedCount}</span>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="loading-container">
            <p>Loading schedule...</p>
          </div>
        ) : error ? (
          <div className="error-container">
            <p>{error}</p>
            <button onClick={loadSchedule}>Retry</button>
          </div>
        ) : (
          <div className="schedule-list">
            {schedule.length === 0 ? (
              <div className="empty-state">
                <p>No visits scheduled for this date.</p>
              </div>
            ) : (
              schedule.map((visit) => (
                <div key={visit.id} className={`schedule-item ${visit.status}`}>
                  <div className="visit-header">
                    <div className="visit-time">{visit.scheduledTime}</div>
                    <span className={`status-badge ${visit.status}`}>
                      {visit.status === 'completed' ? '✓ Completed' : 'Pending'}
                    </span>
                  </div>
                  <div className="visit-content">
                    <h3 className="patient-name">{visit.patientName}</h3>
                    <div className="visit-details">
                      <div className="detail-row">
                        <span className="detail-icon">💉</span>
                        <span className="detail-text">{visit.vaccinationType}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-icon">📍</span>
                        <span className="detail-text">{visit.address}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-icon">📞</span>
                        <span className="detail-text">{visit.contact}</span>
                      </div>
                    </div>
                    <div className="visit-actions">
                      <button
                        className="directions-button"
                        onClick={() => handleGetDirections(visit)}
                      >
                        <span>📍</span>
                        <span>Get Directions</span>
                      </button>
                      {visit.status === 'pending' && (
                        <button
                          className="complete-button"
                          onClick={() => navigate(`/worker/record-vaccination?patientId=${visit.id}`)}
                        >
                          <span>💉</span>
                          <span>Record Vaccination</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default DailySchedule;

