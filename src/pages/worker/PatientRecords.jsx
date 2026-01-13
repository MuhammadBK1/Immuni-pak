import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import apiService from '../../services/api';
import './PatientRecords.css';

function PatientRecords() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPatientId, setExpandedPatientId] = useState(null);

  useEffect(() => {
    loadPatients();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadPatients();
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const loadPatients = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getAllPatients(searchQuery);
      setPatients(data);
    } catch (err) {
      setError('Failed to load patients. Please try again.');
      console.error('Error loading patients:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleViewDetails = (patientId) => {
    if (expandedPatientId === patientId) {
      setExpandedPatientId(null);
    } else {
      setExpandedPatientId(patientId);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'On Track':
        return 'success';
      case 'Due Soon':
        return 'warning';
      case 'Overdue':
        return 'error';
      default:
        return 'info';
    }
  };

  return (
    <div className="patient-records-page">
      <div className="page-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/worker/dashboard')}>
            <span className="back-icon">←</span>
            <span>Back</span>
          </button>
          <div className="page-title">
            <span className="title-icon">📋</span>
            <h1>Patient Records</h1>
          </div>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="patient-records-content">
        <div className="search-section">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by name, parent name, or contact..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <button className="add-patient-button" onClick={() => navigate('/worker/add-patient')}>
            <span>+</span>
            <span>Add Patient</span>
          </button>
        </div>

        {loading && (
          <div className="loading-container">
            <p>Loading patients...</p>
          </div>
        )}

        {error && !loading && (
          <div className="error-container">
            <p>{error}</p>
            <button onClick={loadPatients}>Retry</button>
          </div>
        )}

        {!loading && !error && (
          <div className="patients-list">
            {patients.length === 0 ? (
              <div className="empty-state">
                <p>No patients found.</p>
              </div>
            ) : (
              patients.map((patient) => {
                const isExpanded = expandedPatientId === patient.id;
                return (
                  <div key={patient.id} className={`patient-card ${isExpanded ? 'expanded' : ''}`}>
                    <div className="patient-info">
                      <div className="patient-header">
                        <h3 className="patient-name">{patient.name}</h3>
                        <span className={`status-badge ${getStatusColor(patient.vaccinationStatus)}`}>
                          {patient.vaccinationStatus}
                        </span>
                      </div>
                      
                      <div className="patient-basic-info">
                        <div className="detail-row">
                          <span className="detail-label">Parent/Guardian:</span>
                          <span className="detail-value">{patient.parentName}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Contact:</span>
                          <span className="detail-value">{patient.contact}</span>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="patient-details-expanded">
                          <div className="detail-row">
                            <span className="detail-label">Date of Birth:</span>
                            <span className="detail-value">
                              {new Date(patient.dateOfBirth).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                          <div className="detail-row">
                            <span className="detail-label">Gender:</span>
                            <span className="detail-value">{patient.gender}</span>
                          </div>
                          <div className="detail-row">
                            <span className="detail-label">Address:</span>
                            <span className="detail-value">{patient.address}</span>
                          </div>
                          <div className="detail-row">
                            <span className="detail-label">Last Vaccination:</span>
                            <span className="detail-value">
                              {patient.lastVaccination
                                ? new Date(patient.lastVaccination).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric',
                                  })
                                : 'None'}
                            </span>
                          </div>
                          <div className="detail-row">
                            <span className="detail-label">Total Vaccinations:</span>
                            <span className="detail-value">{patient.totalVaccinations}</span>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="patient-actions">
                      <button
                        className="view-button"
                        onClick={() => handleViewDetails(patient.id)}
                      >
                        {isExpanded ? 'Hide Details' : 'View Details'}
                      </button>
                      <button
                        className="vaccinate-button"
                        onClick={() => navigate(`/worker/record-vaccination?patientId=${patient.id}`)}
                      >
                        Record Vaccination
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default PatientRecords;

