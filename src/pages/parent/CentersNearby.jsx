import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import apiService from '../../services/api';
import './CentersNearby.css';

// Fix for default marker icons in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom icon for user location (blue marker)
const createUserLocationIcon = () => {
  return L.divIcon({
    className: 'user-location-marker',
    html: '<div style="background-color: #2563eb; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
};

// Component to update map center when location changes
function MapUpdater({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

// Function to calculate distance between two coordinates (Haversine formula)
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the Earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return distance;
}

function CentersNearby() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [locationLoading, setLocationLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [mapCenter, setMapCenter] = useState(null); // Will be set when location is obtained
  const [mapZoom, setMapZoom] = useState(12);
  const mapRef = useRef(null);

  useEffect(() => {
    getUserLocation();
  }, []);

  useEffect(() => {
    if (userLocation && mapCenter) {
      loadCenters();
    }
  }, [userLocation, mapCenter]);

  const getUserLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser. Please enable location services.');
      setLocationLoading(false);
      // Don't set default location - let user know they need to enable it
      return;
    }

    setLocationLoading(true);
    setError(null);
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        console.log('User location obtained:', location);
        setUserLocation(location);
        setMapCenter([location.lat, location.lng]);
        setMapZoom(13);
        setLocationLoading(false);
        setError(null);
      },
      (err) => {
        console.error('Geolocation error:', err);
        let errorMessage = 'Unable to get your location. ';
        switch (err.code) {
          case err.PERMISSION_DENIED:
            errorMessage += 'Please allow location access in your browser settings and click "Refresh Location".';
            break;
          case err.POSITION_UNAVAILABLE:
            errorMessage += 'Location information unavailable. Please check your device location settings.';
            break;
          case err.TIMEOUT:
            errorMessage += 'Location request timed out. Please try again.';
            break;
          default:
            errorMessage += 'Unknown error occurred. Please try again.';
            break;
        }
        setError(errorMessage);
        setLocationLoading(false);
        // Don't set default location - show error and let user retry
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000, // Accept cached location up to 1 minute old
      }
    );
  };

  const loadCenters = async () => {
    if (!userLocation) return;
    
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getVaccinationCenters(userLocation);
      
      // Calculate distances and sort by distance
      const centersWithDistance = data.map(center => ({
        ...center,
        distance: calculateDistance(
          userLocation.lat,
          userLocation.lng,
          center.lat,
          center.lng
        ),
      })).sort((a, b) => a.distance - b.distance);
      
      setCenters(centersWithDistance);
    } catch (err) {
      setError('Failed to load vaccination centers. Please try again.');
      console.error('Error loading centers:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefreshLocation = () => {
    getUserLocation();
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleDirections = (center) => {
    // Open Google Maps with directions from user location
    const origin = userLocation 
      ? `${userLocation.lat},${userLocation.lng}`
      : `${mapCenter[0]},${mapCenter[1]}`;
    const url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${center.lat},${center.lng}`;
    window.open(url, '_blank');
  };

  if (locationLoading) {
    return (
      <div className="centers-nearby-page">
        <div className="page-header">
          <div className="header-left">
            <button className="back-button" onClick={() => navigate('/parent/dashboard')}>
              <span className="back-icon">←</span>
              <span>Back</span>
            </button>
            <div className="page-title">
              <span className="title-icon">📍</span>
              <h1>Centers Nearby</h1>
            </div>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <span>Logout</span>
            <span className="logout-icon">→</span>
          </button>
        </div>
        <div className="loading-container">
          <p>Getting your location...</p>
          <p className="loading-hint">Please allow location access when prompted</p>
        </div>
      </div>
    );
  }

  if (!userLocation || !mapCenter) {
    return (
      <div className="centers-nearby-page">
        <div className="page-header">
          <div className="header-left">
            <button className="back-button" onClick={() => navigate('/parent/dashboard')}>
              <span className="back-icon">←</span>
              <span>Back</span>
            </button>
            <div className="page-title">
              <span className="title-icon">📍</span>
              <h1>Centers Nearby</h1>
            </div>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <span>Logout</span>
            <span className="logout-icon">→</span>
          </button>
        </div>
        <div className="error-container">
          <p>{error || 'Location is required to show nearby centers.'}</p>
          <button onClick={getUserLocation}>Get My Location</button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="centers-nearby-page">
        <div className="page-header">
          <div className="header-left">
            <button className="back-button" onClick={() => navigate('/parent/dashboard')}>
              <span className="back-icon">←</span>
              <span>Back</span>
            </button>
            <div className="page-title">
              <span className="title-icon">📍</span>
              <h1>Centers Nearby</h1>
            </div>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <span>Logout</span>
            <span className="logout-icon">→</span>
          </button>
        </div>
        <div className="loading-container">
          <p>Loading vaccination centers near you...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="centers-nearby-page">
      <div className="page-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/parent/dashboard')}>
            <span className="back-icon">←</span>
            <span>Back</span>
          </button>
          <div className="page-title">
            <span className="title-icon">📍</span>
            <h1>Centers Nearby</h1>
          </div>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="centers-nearby-content">
        <div className="map-section">
          <div className="map-header">
            <h3 className="map-title">Vaccination Centers Map</h3>
            <button className="refresh-location-button" onClick={handleRefreshLocation}>
              <span>🔄</span>
              <span>Refresh Location</span>
            </button>
          </div>
          {userLocation && (
            <div className="location-info">
              <span>📍</span>
              <span>Your Location: {userLocation.lat.toFixed(6)}, {userLocation.lng.toFixed(6)}</span>
            </div>
          )}
          {error && (
            <div className="location-warning">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}
          <MapContainer
            center={mapCenter}
            zoom={mapZoom}
            style={{ height: '400px', width: '100%', borderRadius: '8px' }}
            key={`${mapCenter[0]}-${mapCenter[1]}`}
            ref={mapRef}
          >
            <MapUpdater center={mapCenter} zoom={mapZoom} />
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {userLocation && (
              <Marker position={[userLocation.lat, userLocation.lng]} icon={createUserLocationIcon()}>
                <Popup>
                  <div>
                    <strong>📍 Your Location</strong>
                    <br />
                    <small>Lat: {userLocation.lat.toFixed(6)}, Lng: {userLocation.lng.toFixed(6)}</small>
                  </div>
                </Popup>
              </Marker>
            )}
            {centers.map((center) => (
              <Marker key={center.id} position={[center.lat, center.lng]}>
                <Popup>
                  <div>
                    <strong>{center.name}</strong>
                    <br />
                    {center.address}
                    <br />
                    {center.phone}
                    {center.distance && (
                      <>
                        <br />
                        <small>Distance: {center.distance.toFixed(2)} km</small>
                      </>
                    )}
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <div className="centers-list-section">
          <h2 className="section-title">
            Vaccination Centers {userLocation && <span className="distance-label">(Sorted by Distance)</span>}
          </h2>
          <div className="centers-list">
            {centers.length === 0 ? (
              <p>No vaccination centers found.</p>
            ) : (
              centers.map((center) => (
                <div key={center.id} className="center-card">
                  <div className="center-info">
                    <div className="center-header">
                      <h3 className="center-name">{center.name}</h3>
                      {center.distance && (
                        <span className="distance-badge">
                          {center.distance.toFixed(2)} km
                        </span>
                      )}
                    </div>
                    <div className="center-detail">
                      <span className="detail-icon">📍</span>
                      <span className="detail-text">{center.address}</span>
                    </div>
                    <div className="center-detail">
                      <span className="detail-icon">📞</span>
                      <span className="detail-text">{center.phone}</span>
                    </div>
                  </div>
                  <button
                    className="directions-button"
                    onClick={() => handleDirections(center)}
                  >
                    <span>Directions</span>
                    <span className="directions-icon">✈</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CentersNearby;

