import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LOCATIONS, PARKING_SPOTS } from '../data/parkingData';
import './LocationSearch.css';

function DummyMapModal({ spot, onClose }) {
  const [started, setStarted] = useState(false);
  return (
    <div className="map-modal-overlay" onClick={onClose}>
      <div className="map-modal" onClick={e => e.stopPropagation()}>
        <h3>Route to {spot.name}</h3>
        <div className="dummy-map-svg-container">
          <svg viewBox="0 0 340 180" className="dummy-map-svg">
            {/* Background map grid */}
            <rect x="0" y="0" width="340" height="180" rx="16" fill="#e3f0ff" />
            {/* Route line */}
            <polyline points="60,140 170,60 280,40" fill="none" stroke="#2d7cff" strokeWidth="6" strokeLinecap="round" />
            {/* Your location marker */}
            <circle cx="60" cy="140" r="14" fill="#e23c3c" stroke="#fff" strokeWidth="4" />
            <text x="60" y="175" textAnchor="middle" fontSize="15" fill="#222">You</text>
            {/* Destination marker */}
            <circle cx="280" cy="40" r="14" fill="#e23c3c" stroke="#fff" strokeWidth="4" />
            <text x="280" y="30" textAnchor="middle" fontSize="13" fill="#222">{spot.name.split(' ')[0]}</text>
            <text x="280" y="60" textAnchor="middle" fontSize="11" fill="#222">Dest</text>
            {/* City landmarks and buildings */}
            {/* Mall */}
            <rect x="110" y="110" width="28" height="18" fill="#b3c6e0" stroke="#888" strokeWidth="1.5" rx="3" />
            <text x="124" y="125" textAnchor="middle" fontSize="10" fill="#333">Mall</text>
            {/* Park */}
            <ellipse cx="220" cy="120" rx="18" ry="10" fill="#a8e6a3" stroke="#5cb85c" strokeWidth="1.5" />
            <text x="220" y="125" textAnchor="middle" fontSize="10" fill="#2d7cff">Park</text>
            {/* Metro */}
            <rect x="40" y="40" width="22" height="14" fill="#ffe082" stroke="#bfa600" strokeWidth="1.5" rx="2" />
            <text x="51" y="53" textAnchor="middle" fontSize="9" fill="#bfa600">Metro</text>
            {/* Hospital */}
            <rect x="250" y="90" width="24" height="16" fill="#fff" stroke="#e23c3c" strokeWidth="1.5" rx="3" />
            <text x="262" y="102" textAnchor="middle" fontSize="9" fill="#e23c3c">Hospital</text>
            {/* Lake/Water */}
            <ellipse cx="170" cy="170" rx="40" ry="8" fill="#b3e5fc" stroke="#2d7cff" strokeWidth="1" />
            <text x="170" y="178" textAnchor="middle" fontSize="9" fill="#2d7cff">Lake</text>
            {/* Road names */}
            <text x="120" y="80" fontSize="8" fill="#888">Main Rd</text>
            <text x="200" y="50" fontSize="8" fill="#888">Ring Rd</text>
          </svg>
        </div>
        <div className="map-note">(This is a simulated route for demo purposes)</div>
        {!started ? (
          <button className="park-btn" onClick={() => setStarted(true)} style={{marginTop: '1.5em'}}>Start</button>
        ) : null}
        <button className="close-btn" onClick={onClose} style={{marginTop: '1em'}}>Close</button>
      </div>
    </div>
  );
}

function LocationSearch() {
  const [selected, setSelected] = useState('ameerpet');
  const [showMap, setShowMap] = useState(null); // spot id or null
  const navigate = useNavigate();
  const spots = PARKING_SPOTS[selected] || [];
  const spotForMap = spots.find(s => s.id === showMap);

  return (
    <div className="location-search-container">
      <h2>Search Parking by Location</h2>
      <div className="dropdown-row">
        <label htmlFor="location-select">Choose Location:</label>
        <select
          id="location-select"
          value={selected}
          onChange={e => setSelected(e.target.value)}
        >
          {LOCATIONS.map(loc => (
            <option key={loc.id} value={loc.id}>{loc.name}</option>
          ))}
        </select>
      </div>
      <div className="parking-list">
        {spots.map(spot => (
          <div className="card parking-card" key={spot.id}>
            <div className="card-title">{spot.name}</div>
            <div className="card-type">{spot.type === 'Free' ? '🆓 Free' : '💰 Paid'}</div>
            <div className="card-slots">
              <span>🛵 2W: {spot.slots.twoWheeler.available}/{spot.slots.twoWheeler.total}</span>
              <span>🚗 4W: {spot.slots.fourWheeler.available}/{spot.slots.fourWheeler.total}</span>
            </div>
            <div className="card-distance">📏 {spot.distance} km</div>
            <div className="card-actions">
              <button className="park-btn" onClick={() => navigate(`/slots/${selected}?spot=${spot.id}`)}>
                Book Slot
              </button>
              <button className="track-btn" onClick={() => setShowMap(spot.id)}>
                Track Location
              </button>
            </div>
          </div>
        ))}
      </div>
      {showMap && spotForMap && (
        <DummyMapModal spot={spotForMap} onClose={() => setShowMap(null)} />
      )}
    </div>
  );
}

export default LocationSearch; 