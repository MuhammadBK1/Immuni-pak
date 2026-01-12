import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import apiService from '../../services/api';
import { downloadCertificate } from '../../utils/pdfGenerator';
import './VaccinationHistory.css';

function VaccinationHistory() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [vaccinations, setVaccinations] = useState([]);
  const [patientInfo, setPatientInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadVaccinations();
    loadPatientInfo();
  }, []);

  const loadPatientInfo = async () => {
    try {
      const data = await apiService.getPatientInfo(1);
      setPatientInfo(data);
    } catch (err) {
      console.error('Error loading patient info:', err);
    }
  };

  const loadVaccinations = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getVaccinations(1); // In production, use actual patient ID
      // Format dates for display
      const formattedData = data.map(v => ({
        ...v,
        dateGiven: v.dateGiven ? new Date(v.dateGiven).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : null,
        nextDueDate: v.nextDueDate ? (v.nextDueDate === 'Complete' ? 'Complete' : new Date(v.nextDueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })) : 'N/A',
      }));
      setVaccinations(formattedData);
    } catch (err) {
      setError('Failed to load vaccination history. Please try again.');
      console.error('Error loading vaccinations:', err);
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

  if (loading) {
    return (
      <div className="vaccination-history-page">
        <div className="page-header">
          <div className="page-title">
            <span className="title-icon">📋</span>
            <h1>Vaccination History</h1>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <span>Logout</span>
            <span className="logout-icon">→</span>
          </button>
        </div>
        <div className="loading-container">
          <p>Loading vaccination history...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="vaccination-history-page">
        <div className="page-header">
          <div className="page-title">
            <span className="title-icon">📋</span>
            <h1>Vaccination History</h1>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <span>Logout</span>
            <span className="logout-icon">→</span>
          </button>
        </div>
        <div className="error-container">
          <p>{error}</p>
          <button onClick={loadVaccinations}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="vaccination-history-page">
      <div className="page-header">
        <div className="page-title">
          <span className="title-icon">📋</span>
          <h1>Vaccination History</h1>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="vaccination-history-content">
        <div className="summary-cards">
          <div className="summary-card completed">
            <div className="summary-content">
              <div>
                <p className="summary-label">Completed Vaccines</p>
                <p className="summary-value">{completedCount}</p>
              </div>
              <div className="summary-icon">✓</div>
            </div>
          </div>

          <div className="summary-card upcoming">
            <div className="summary-content">
              <div>
                <p className="summary-label">Upcoming Vaccines</p>
                <p className="summary-value">{upcomingCount}</p>
              </div>
              <div className="summary-icon">⏰</div>
            </div>
          </div>
        </div>

        <div className="records-section">
          <h2 className="section-title">All Vaccination Records</h2>
          <div className="vaccination-records">
            {vaccinations.map((vaccination) => (
              <div key={vaccination.id} className="vaccination-record">
                <div className="record-header">
                  <div>
                    <h3 className="vaccine-name">{vaccination.name}</h3>
                    <p className="vaccine-description">{vaccination.description}</p>
                  </div>
                  <span className={`status-badge ${vaccination.status.toLowerCase()}`}>
                    {vaccination.status === 'Completed' && '✓ '}
                    {vaccination.status}
                  </span>
                </div>
                <div className="record-details">
                  <div className="detail-item">
                    <span className="detail-label">Date Given:</span>
                    <span className="detail-value">
                      {vaccination.dateGiven || 'Not yet given'}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Dose:</span>
                    <span className="detail-value">{vaccination.dose}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Next Due Date:</span>
                    <span className="detail-value">{vaccination.nextDueDate}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Status:</span>
                    <span className="detail-value">{vaccination.status}</span>
                  </div>
                </div>
                {vaccination.status === 'Completed' && (
                  <div className="record-actions">
                    <button
                      className="download-certificate-button"
                      onClick={() => downloadCertificate(vaccination, patientInfo)}
                    >
                      <span>📄</span>
                      <span>Download Certificate</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default VaccinationHistory;

