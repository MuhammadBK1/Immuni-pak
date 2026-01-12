import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import apiService from '../../services/api';
import './WorkerManagement.css';

function WorkerManagement() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [alertMessage, setAlertMessage] = useState('');
  const [showAlertModal, setShowAlertModal] = useState(false);

  useEffect(() => {
    loadWorkers();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery) {
        filterWorkers();
      } else {
        loadWorkers();
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const loadWorkers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getAllWorkers();
      setWorkers(data);
    } catch (err) {
      setError('Failed to load workers. Please try again.');
      console.error('Error loading workers:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterWorkers = () => {
    const filtered = workers.filter(worker =>
      worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      worker.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      worker.assignedArea.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setWorkers(filtered);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSendAlert = async (workerId) => {
    if (!alertMessage.trim()) {
      alert('Please enter an alert message');
      return;
    }

    try {
      await apiService.sendAlertToWorker(workerId, alertMessage);
      alert('Alert sent successfully!');
      setShowAlertModal(false);
      setAlertMessage('');
      setSelectedWorker(null);
    } catch (err) {
      alert('Failed to send alert. Please try again.');
      console.error('Error sending alert:', err);
    }
  };

  const openAlertModal = (worker) => {
    setSelectedWorker(worker);
    setShowAlertModal(true);
  };

  const getStatusColor = (status) => {
    return status === 'active' ? 'success' : 'warning';
  };

  const getCompletionColor = (rate) => {
    if (rate >= 90) return 'excellent';
    if (rate >= 75) return 'good';
    if (rate >= 60) return 'fair';
    return 'poor';
  };

  const formatLastActive = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    return `${diffDays} days ago`;
  };

  return (
    <div className="worker-management-page">
      <div className="page-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/supervisor/dashboard')}>
            <span className="back-icon">←</span>
            <span>Back</span>
          </button>
          <div className="page-title">
            <span className="title-icon">👥</span>
            <h1>Worker Management</h1>
          </div>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="worker-management-content">
        <div className="search-section">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by name, email, or area..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {loading ? (
          <div className="loading-container">
            <p>Loading workers...</p>
          </div>
        ) : error ? (
          <div className="error-container">
            <p>{error}</p>
            <button onClick={loadWorkers}>Retry</button>
          </div>
        ) : (
          <div className="workers-list">
            {workers.length === 0 ? (
              <div className="empty-state">
                <p>No workers found.</p>
              </div>
            ) : (
              workers.map((worker) => (
                <div key={worker.id} className="worker-card">
                  <div className="worker-header">
                    <div className="worker-info-main">
                      <h3 className="worker-name">{worker.name}</h3>
                      <span className={`status-badge ${getStatusColor(worker.status)}`}>
                        {worker.status === 'active' ? '🟢 Active' : '🟡 Inactive'}
                      </span>
                    </div>
                    <div className="completion-badge">
                      <span className={`completion-rate ${getCompletionColor(worker.completionRate)}`}>
                        {worker.completionRate}%
                      </span>
                    </div>
                  </div>

                  <div className="worker-details">
                    <div className="detail-row">
                      <span className="detail-icon">📧</span>
                      <span className="detail-text">{worker.email}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-icon">📞</span>
                      <span className="detail-text">{worker.phone}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-icon">📍</span>
                      <span className="detail-text">{worker.assignedArea}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-icon">👥</span>
                      <span className="detail-text">{worker.totalPatients} patients assigned</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-icon">💉</span>
                      <span className="detail-text">{worker.completedToday} completed today</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-icon">⏰</span>
                      <span className="detail-text">{worker.pendingVisits} pending visits</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-icon">🕐</span>
                      <span className="detail-text">Last active: {formatLastActive(worker.lastActive)}</span>
                    </div>
                  </div>

                  <div className="worker-actions">
                    <button
                      className="alert-button"
                      onClick={() => openAlertModal(worker)}
                    >
                      <span>📢</span>
                      <span>Send Alert</span>
                    </button>
                    <button
                      className="view-button"
                      onClick={() => navigate(`/supervisor/worker/${worker.id}`)}
                    >
                      <span>👁️</span>
                      <span>View Details</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {showAlertModal && selectedWorker && (
        <div className="modal-overlay" onClick={() => setShowAlertModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Send Alert to {selectedWorker.name}</h3>
              <button className="modal-close" onClick={() => setShowAlertModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <textarea
                className="alert-textarea"
                placeholder="Enter alert message..."
                value={alertMessage}
                onChange={(e) => setAlertMessage(e.target.value)}
                rows="5"
              />
            </div>
            <div className="modal-actions">
              <button className="cancel-button" onClick={() => setShowAlertModal(false)}>
                Cancel
              </button>
              <button className="send-button" onClick={() => handleSendAlert(selectedWorker.id)}>
                Send Alert
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default WorkerManagement;

