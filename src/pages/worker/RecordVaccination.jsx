import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import apiService from '../../services/api';
import offlineService from '../../services/offlineService';
import './RecordVaccination.css';

function RecordVaccination() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [searchParams] = useSearchParams();
  const patientIdFromUrl = searchParams.get('patientId');

  const [formData, setFormData] = useState({
    patientId: patientIdFromUrl || '',
    vaccineType: '',
    dose: '',
    dateGiven: new Date().toISOString().split('T')[0],
    batchNumber: '',
    administeredBy: '',
    notes: '',
  });

  const [patients, setPatients] = useState([]);
  const [vaccineTypes, setVaccineTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    loadData();
    
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (formData.vaccineType) {
      const selectedVaccine = vaccineTypes.find(v => v.id === parseInt(formData.vaccineType));
      if (selectedVaccine) {
        const currentDose = formData.dose || '1';
        const maxDose = selectedVaccine.doses;
        if (parseInt(currentDose) > maxDose) {
          setFormData(prev => ({ ...prev, dose: '1' }));
        }
      }
    }
  }, [formData.vaccineType, vaccineTypes]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [patientsData, vaccinesData] = await Promise.all([
        apiService.getAllPatients(),
        apiService.getVaccineTypes(),
      ]);
      setPatients(patientsData);
      setVaccineTypes(vaccinesData);
    } catch (err) {
      setError('Failed to load data. Please try again.');
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    setError(null);
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Validation
    if (!formData.patientId) {
      setError('Please select a patient');
      return;
    }
    if (!formData.vaccineType) {
      setError('Please select a vaccine type');
      return;
    }
    if (!formData.dose) {
      setError('Please enter the dose number');
      return;
    }
    if (!formData.dateGiven) {
      setError('Please enter the date given');
      return;
    }

    try {
      setSubmitting(true);
      
      if (isOffline) {
        // Store locally when offline
        offlineService.storeLocally(`vaccination_${Date.now()}`, formData);
        offlineService.addToSyncQueue('recordVaccination', formData);
        setSuccess(true);
        setError(null);
        setTimeout(() => {
          navigate('/worker/patients');
        }, 2000);
      } else {
        await apiService.recordVaccination(formData.patientId, formData);
        setSuccess(true);
        setTimeout(() => {
          navigate('/worker/patients');
        }, 2000);
      }
    } catch (err) {
      setError('Failed to record vaccination. Please try again.');
      console.error('Error recording vaccination:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const selectedVaccine = vaccineTypes.find(v => v.id === parseInt(formData.vaccineType));
  const maxDose = selectedVaccine ? selectedVaccine.doses : 1;

  return (
    <div className="record-vaccination-page">
      <div className="page-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/worker/patients')}>
            <span className="back-icon">←</span>
            <span>Back</span>
          </button>
          <div className="page-title">
            <span className="title-icon">💉</span>
            <h1>Record Vaccination</h1>
          </div>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="record-vaccination-content">
        {loading && (
          <div className="loading-container">
            <p>Loading form data...</p>
          </div>
        )}

        {!loading && (
          <form onSubmit={handleSubmit} className="vaccination-form">
            {isOffline && (
              <div className="offline-notice">
                <span>📴</span>
                <span>You are offline. Data will be saved locally and synced when online.</span>
              </div>
            )}

            {error && (
              <div className="error-message">
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="success-message">
                <span>✅</span>
                <span>
                  {isOffline 
                    ? 'Vaccination saved locally! Will sync when online. Redirecting...'
                    : 'Vaccination recorded successfully! Redirecting...'}
                </span>
              </div>
            )}

            <div className="form-section">
              <h2 className="section-title">Patient Information</h2>
              <div className="form-group">
                <label htmlFor="patientId">Select Patient *</label>
                <select
                  id="patientId"
                  name="patientId"
                  value={formData.patientId}
                  onChange={handleInputChange}
                  required
                  disabled={!!patientIdFromUrl}
                >
                  <option value="">-- Select Patient --</option>
                  {patients.map(patient => (
                    <option key={patient.id} value={patient.id}>
                      {patient.name} - {patient.parentName} ({patient.contact})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-section">
              <h2 className="section-title">Vaccination Details</h2>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="vaccineType">Vaccine Type *</label>
                  <select
                    id="vaccineType"
                    name="vaccineType"
                    value={formData.vaccineType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">-- Select Vaccine --</option>
                    {vaccineTypes.map(vaccine => (
                      <option key={vaccine.id} value={vaccine.id}>
                        {vaccine.name} - {vaccine.description}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="dose">Dose Number *</label>
                  <select
                    id="dose"
                    name="dose"
                    value={formData.dose}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">-- Select Dose --</option>
                    {Array.from({ length: maxDose }, (_, i) => i + 1).map(dose => (
                      <option key={dose} value={dose}>
                        Dose {dose} of {maxDose}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="dateGiven">Date Given *</label>
                  <input
                    type="date"
                    id="dateGiven"
                    name="dateGiven"
                    value={formData.dateGiven}
                    onChange={handleInputChange}
                    required
                    max={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="batchNumber">Batch Number</label>
                  <input
                    type="text"
                    id="batchNumber"
                    name="batchNumber"
                    value={formData.batchNumber}
                    onChange={handleInputChange}
                    placeholder="Optional"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="administeredBy">Administered By *</label>
                <input
                  type="text"
                  id="administeredBy"
                  name="administeredBy"
                  value={formData.administeredBy}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="notes">Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Additional notes (optional)"
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="cancel-button"
                onClick={() => navigate('/worker/patients')}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="submit-button"
                disabled={submitting}
              >
                {submitting ? 'Recording...' : 'Record Vaccination'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default RecordVaccination;

