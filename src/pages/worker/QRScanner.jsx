import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import './QRScanner.css';

function QRScanner() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [scannedCode, setScannedCode] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [error, setError] = useState(null);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleScan = () => {
    if (!scannedCode.trim()) {
      setError('Please enter a QR code or scan one');
      return;
    }

    // Simulate QR code scanning and lookup
    // In production, this would use a camera API or QR scanner library
    try {
      // Mock patient lookup based on QR code
      const mockPatient = {
        id: scannedCode,
        name: 'Ahmed Ali',
        dateOfBirth: '2023-01-15',
        parentName: 'Ali Khan',
        contact: '+92 300 1234567',
        vaccinationStatus: 'On Track',
        lastVaccination: '2024-03-20',
      };

      setScanResult(mockPatient);
      setError(null);
    } catch (err) {
      setError('Failed to scan QR code. Please try again.');
      console.error('QR scan error:', err);
    }
  };

  const handleViewPatient = () => {
    if (scanResult) {
      navigate(`/worker/patients`);
    }
  };

  const handleRecordVaccination = () => {
    if (scanResult) {
      navigate(`/worker/record-vaccination?patientId=${scanResult.id}`);
    }
  };

  return (
    <div className="qr-scanner-page">
      <div className="page-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/worker/dashboard')}>
            <span className="back-icon">←</span>
            <span>Back</span>
          </button>
          <div className="page-title">
            <span className="title-icon">📷</span>
            <h1>QR Code Scanner</h1>
          </div>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="qr-scanner-content">
        <div className="scanner-section">
          <div className="scanner-placeholder">
            <div className="scanner-icon">📷</div>
            <h2>QR Code Scanner</h2>
            <p>Scan a QR code to quickly access patient information</p>
            <div className="scanner-frame">
              <div className="scanner-overlay">
                <div className="scanner-corner top-left"></div>
                <div className="scanner-corner top-right"></div>
                <div className="scanner-corner bottom-left"></div>
                <div className="scanner-corner bottom-right"></div>
              </div>
            </div>
            <p className="scanner-hint">Point camera at QR code</p>
          </div>

          <div className="manual-input-section">
            <h3>Or Enter QR Code Manually</h3>
            <div className="input-group">
              <input
                type="text"
                className="qr-input"
                placeholder="Enter QR code or patient ID"
                value={scannedCode}
                onChange={(e) => {
                  setScannedCode(e.target.value);
                  setError(null);
                  setScanResult(null);
                }}
              />
              <button className="scan-button" onClick={handleScan}>
                Scan
              </button>
            </div>
            {error && (
              <div className="error-message">
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            )}
          </div>
        </div>

        {scanResult && (
          <div className="scan-result">
            <h3 className="result-title">Patient Found</h3>
            <div className="patient-card">
              <div className="patient-header">
                <div className="patient-avatar">👤</div>
                <div>
                  <h4 className="patient-name">{scanResult.name}</h4>
                  <p className="patient-id">ID: {scanResult.id}</p>
                </div>
              </div>
              <div className="patient-details">
                <div className="detail-item">
                  <span className="detail-label">Parent/Guardian:</span>
                  <span className="detail-value">{scanResult.parentName}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Contact:</span>
                  <span className="detail-value">{scanResult.contact}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Status:</span>
                  <span className={`status-badge ${scanResult.vaccinationStatus.toLowerCase().replace(' ', '-')}`}>
                    {scanResult.vaccinationStatus}
                  </span>
                </div>
              </div>
              <div className="result-actions">
                <button className="view-button" onClick={handleViewPatient}>
                  View Patient
                </button>
                <button className="vaccinate-button" onClick={handleRecordVaccination}>
                  Record Vaccination
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default QRScanner;

