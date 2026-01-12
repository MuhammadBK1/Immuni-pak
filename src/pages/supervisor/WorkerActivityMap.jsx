import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import apiService from '../../services/api';
import './WorkerActivityMap.css';

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom icon for workers
const createWorkerIcon = (status) => {
  const color = status === 'active' ? 'blue' : 'gray';
  return new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    iconRetinaUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
};

function MapUpdater({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

function WorkerActivityMap() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [mapCenter, setMapCenter] = useState([24.8607, 67.0011]); // Default to Karachi
  const [mapZoom, setMapZoom] = useState(11);

  useEffect(() => {
    loadWorkers();
  }, []);

  const loadWorkers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getAllWorkers();
      setWorkers(data);
      
      // Center map on first worker or default location
      if (data.length > 0 && data[0].location) {
        setMapCenter([data[0].location.lat, data[0].location.lng]);
      }
    } catch (err) {
      setError('Failed to load worker data. Please try again.');
      console.error('Error loading workers:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleWorkerClick = (worker) => {
    setSelectedWorker(worker);
    if (worker.location) {
      setMapCenter([worker.location.lat, worker.location.lng]);
      setMapZoom(13);
    }
  };

  const formatLastActive = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);

    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    return 'More than 24 hours ago';
  };

  if (loading) {
    return (
      <div className="worker-activity-map-page">
        <div className="page-header">
          <div className="header-left">
            <button className="back-button" onClick={() => navigate('/supervisor/dashboard')}>
              <span className="back-icon">←</span>
              <span>Back</span>
            </button>
            <div className="page-title">
              <span className="title-icon">🗺️</span>
              <h1>Worker Activity Map</h1>
            </div>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <span>Logout</span>
            <span className="logout-icon">→</span>
          </button>
        </div>
        <div className="loading-container">
          <p>Loading worker locations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="worker-activity-map-page">
      <div className="page-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/supervisor/dashboard')}>
            <span className="back-icon">←</span>
            <span>Back</span>
          </button>
          <div className="page-title">
            <span className="title-icon">🗺️</span>
            <h1>Worker Activity Map</h1>
          </div>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="map-content">
        <div className="map-section">
          <MapContainer
            center={mapCenter}
            zoom={mapZoom}
            style={{ height: '500px', width: '100%', borderRadius: '8px' }}
            key={`${mapCenter[0]}-${mapCenter[1]}`}
          >
            <MapUpdater center={mapCenter} zoom={mapZoom} />
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {workers.map((worker) => (
              worker.location && (
                <Marker
                  key={worker.id}
                  position={[worker.location.lat, worker.location.lng]}
                  icon={createWorkerIcon(worker.status)}
                >
                  <Popup>
                    <div className="worker-popup">
                      <strong>{worker.name}</strong>
                      <br />
                      <span>Area: {worker.assignedArea}</span>
                      <br />
                      <span>Status: {worker.status}</span>
                      <br />
                      <span>Completed Today: {worker.completedToday}</span>
                      <br />
                      <span>Last Active: {formatLastActive(worker.lastActive)}</span>
                    </div>
                  </Popup>
                </Marker>
              )
            ))}
          </MapContainer>
        </div>

        <div className="workers-list-section">
          <h3 className="section-title">Workers on Map</h3>
          <div className="workers-list">
            {workers.length === 0 ? (
              <div className="empty-state">
                <p>No workers found.</p>
              </div>
            ) : (
              workers.map((worker) => (
                <div
                  key={worker.id}
                  className={`worker-item ${selectedWorker?.id === worker.id ? 'selected' : ''}`}
                  onClick={() => handleWorkerClick(worker)}
                >
                  <div className="worker-item-header">
                    <h4 className="worker-item-name">{worker.name}</h4>
                    <span className={`status-indicator ${worker.status}`}>
                      {worker.status === 'active' ? '🟢' : '🟡'}
                    </span>
                  </div>
                  <div className="worker-item-details">
                    <span className="worker-area">📍 {worker.assignedArea}</span>
                    <span className="worker-stats">
                      💉 {worker.completedToday} today | ⏰ {worker.pendingVisits} pending
                    </span>
                    <span className="worker-last-active">
                      Last active: {formatLastActive(worker.lastActive)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default WorkerActivityMap;

