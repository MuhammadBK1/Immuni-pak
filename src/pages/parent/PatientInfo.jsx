import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import apiService from '../../services/api';
import './PatientInfo.css';

function PatientInfo() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    dateOfBirth: '',
    gender: '',
    parentName: '',
    contact: '',
    address: '',
    bloodType: '',
    allergies: '',
    medicalConditions: '',
    emergencyContact: '',
    emergencyContactPhone: '',
  });

  useEffect(() => {
    loadPatientInfo();
  }, []);

  const loadPatientInfo = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getPatientInfo(1);
      if (data) {
        setFormData({
          name: data.name || '',
          dateOfBirth: data.dateOfBirth || '',
          gender: data.gender || '',
          parentName: data.parentName || '',
          contact: data.contact || '',
          address: data.address || '',
          bloodType: data.bloodType || '',
          allergies: data.allergies || '',
          medicalConditions: data.medicalConditions || '',
          emergencyContact: data.emergencyContact || '',
          emergencyContactPhone: data.emergencyContactPhone || '',
        });
        setIsEditing(false);
      } else {
        setIsEditing(true);
      }
    } catch (err) {
      setError('Failed to load patient information. Please try again.');
      console.error('Error loading patient info:', err);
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
    if (!formData.name.trim()) {
      setError('Please enter the child\'s name');
      return;
    }
    if (!formData.dateOfBirth) {
      setError('Please enter the date of birth');
      return;
    }
    if (!formData.gender) {
      setError('Please select gender');
      return;
    }
    if (!formData.parentName.trim()) {
      setError('Please enter parent/guardian name');
      return;
    }
    if (!formData.contact.trim()) {
      setError('Please enter contact number');
      return;
    }

    try {
      setSaving(true);
      const savedData = await apiService.savePatientInfo(formData);
      setSuccess(true);
      setIsEditing(false);
      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (err) {
      setError('Failed to save patient information. Please try again.');
      console.error('Error saving patient info:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setSuccess(false);
  };

  const handleCancel = () => {
    loadPatientInfo();
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) {
    return (
      <div className="patient-info-page">
        <div className="page-header">
          <div className="page-title">
            <span className="title-icon">👤</span>
            <h1>Patient Info</h1>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <span>Logout</span>
            <span className="logout-icon">→</span>
          </button>
        </div>
        <div className="loading-container">
          <p>Loading patient information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="patient-info-page">
      <div className="page-header">
        <div className="page-title">
          <span className="title-icon">👤</span>
          <h1>Patient Info</h1>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="patient-info-content">
        {error && (
          <div className="error-message">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="success-message">
            <span>✅</span>
            <span>Patient information saved successfully!</span>
          </div>
        )}

        {!isEditing && formData.name && (
          <div className="patient-info-view">
            <div className="view-header">
              <div className="patient-avatar">
                <span>👤</span>
              </div>
              <div className="patient-header-info">
                <h2 className="patient-name-display">{formData.name}</h2>
                <p className="patient-subtitle">Patient Information</p>
              </div>
            </div>

            <div className="info-sections">
              <div className="info-section">
                <h3 className="info-section-title">Basic Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Date of Birth</span>
                    <span className="info-value">
                      {formData.dateOfBirth 
                        ? new Date(formData.dateOfBirth).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric',
                          })
                        : 'Not provided'}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Gender</span>
                    <span className="info-value">{formData.gender || 'Not provided'}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Blood Type</span>
                    <span className="info-value">{formData.bloodType || 'Not provided'}</span>
                  </div>
                </div>
              </div>

              <div className="info-section">
                <h3 className="info-section-title">Parent/Guardian Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Parent/Guardian Name</span>
                    <span className="info-value">{formData.parentName || 'Not provided'}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Contact Number</span>
                    <span className="info-value">{formData.contact || 'Not provided'}</span>
                  </div>
                  <div className="info-item full-width">
                    <span className="info-label">Address</span>
                    <span className="info-value">{formData.address || 'Not provided'}</span>
                  </div>
                </div>
              </div>

              {(formData.emergencyContact || formData.emergencyContactPhone) && (
                <div className="info-section">
                  <h3 className="info-section-title">Emergency Contact</h3>
                  <div className="info-grid">
                    <div className="info-item">
                      <span className="info-label">Emergency Contact Name</span>
                      <span className="info-value">{formData.emergencyContact || 'Not provided'}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Emergency Contact Phone</span>
                      <span className="info-value">{formData.emergencyContactPhone || 'Not provided'}</span>
                    </div>
                  </div>
                </div>
              )}

              {(formData.allergies || formData.medicalConditions) && (
                <div className="info-section">
                  <h3 className="info-section-title">Medical Information</h3>
                  <div className="info-grid">
                    {formData.allergies && (
                      <div className="info-item full-width">
                        <span className="info-label">Allergies</span>
                        <span className="info-value">{formData.allergies}</span>
                      </div>
                    )}
                    {formData.medicalConditions && (
                      <div className="info-item full-width">
                        <span className="info-label">Medical Conditions</span>
                        <span className="info-value">{formData.medicalConditions}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="view-actions">
                <button
                  type="button"
                  className="edit-button"
                  onClick={handleEdit}
                >
                  Edit Information
                </button>
              </div>
            </div>
          </div>
        )}

        {isEditing && (
          <form onSubmit={handleSubmit} className="patient-info-form">
          <div className="form-section">
            <h2 className="section-title">Basic Information</h2>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Child's Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  disabled={!isEditing}
                  placeholder="Enter child's full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="dateOfBirth">Date of Birth *</label>
                <input
                  type="date"
                  id="dateOfBirth"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  required
                  disabled={!isEditing}
                  max={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="gender">Gender *</label>
                <select
                  id="gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  required
                  disabled={!isEditing}
                >
                  <option value="">-- Select Gender --</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="bloodType">Blood Type</label>
                <select
                  id="bloodType"
                  name="bloodType"
                  value={formData.bloodType}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                >
                  <option value="">-- Select Blood Type --</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">Parent/Guardian Information</h2>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="parentName">Parent/Guardian Name *</label>
                <input
                  type="text"
                  id="parentName"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleInputChange}
                  required
                  disabled={!isEditing}
                  placeholder="Enter parent or guardian name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact">Contact Number *</label>
                <input
                  type="tel"
                  id="contact"
                  name="contact"
                  value={formData.contact}
                  onChange={handleInputChange}
                  required
                  disabled={!isEditing}
                  placeholder="+92 300 1234567"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="address">Address</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                disabled={!isEditing}
                placeholder="Enter full address"
              />
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">Emergency Contact</h2>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="emergencyContact">Emergency Contact Name</label>
                <input
                  type="text"
                  id="emergencyContact"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  placeholder="Enter emergency contact name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="emergencyContactPhone">Emergency Contact Phone</label>
                <input
                  type="tel"
                  id="emergencyContactPhone"
                  name="emergencyContactPhone"
                  value={formData.emergencyContactPhone}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  placeholder="+92 300 1234567"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">Medical Information</h2>
            <div className="form-group">
              <label htmlFor="allergies">Allergies</label>
              <textarea
                id="allergies"
                name="allergies"
                value={formData.allergies}
                onChange={handleInputChange}
                disabled={!isEditing}
                rows="3"
                placeholder="List any known allergies (e.g., Penicillin, Peanuts, etc.)"
              />
            </div>

            <div className="form-group">
              <label htmlFor="medicalConditions">Medical Conditions</label>
              <textarea
                id="medicalConditions"
                name="medicalConditions"
                value={formData.medicalConditions}
                onChange={handleInputChange}
                disabled={!isEditing}
                rows="3"
                placeholder="List any existing medical conditions"
              />
            </div>
          </div>

            <div className="form-actions">
              <button
                type="button"
                className="cancel-button"
                onClick={handleCancel}
                disabled={saving}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="save-button"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Information'}
              </button>
            </div>
          </form>
        )}

        {!isEditing && !formData.name && (
          <div className="empty-state">
            <div className="empty-state-icon">👤</div>
            <h2>No Patient Information</h2>
            <p>Start by adding your child's information</p>
            <button
              type="button"
              className="edit-button"
              onClick={handleEdit}
            >
              Add Information
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PatientInfo;
