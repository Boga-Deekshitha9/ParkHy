import React, { useState } from 'react';
import { LOCATIONS, PARKING_SPOTS } from '../data/parkingData';
import './AdminPanel.css';

function AdminPanel() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selected, setSelected] = useState('ameerpet');
  const [slots, setSlots] = useState(() => JSON.parse(JSON.stringify(PARKING_SPOTS)));

  const handleLogin = e => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') setLoggedIn(true);
  };

  const handleToggle = (locId, spotId, type, slotIdx) => {
    setSlots(prev => {
      const updated = { ...prev };
      const spot = updated[locId].find(s => s.id === spotId);
      if (spot) {
        if (type === '2w') {
          spot.slots.twoWheeler.available = spot.slots.twoWheeler.available === 0 ? spot.slots.twoWheeler.total : 0;
        } else {
          spot.slots.fourWheeler.available = spot.slots.fourWheeler.available === 0 ? spot.slots.fourWheeler.total : 0;
        }
      }
      return updated;
    });
  };

  if (!loggedIn) {
    return (
      <div className="admin-container">
        <h2>Admin Login</h2>
        <form className="admin-login" onSubmit={handleLogin}>
          <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
          <button className="park-btn" type="submit">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <h2>Admin Panel</h2>
      <div className="dropdown-row">
        <label htmlFor="admin-location">Select Location:</label>
        <select id="admin-location" value={selected} onChange={e => setSelected(e.target.value)}>
          {LOCATIONS.map(loc => (
            <option key={loc.id} value={loc.id}>{loc.name}</option>
          ))}
        </select>
      </div>
      <div className="admin-spots-list">
        {slots[selected].map(spot => (
          <div className="admin-spot-card card" key={spot.id}>
            <div className="card-title">{spot.name}</div>
            <div className="admin-slot-row">
              <span>🛵 2W Slots:</span>
              <input type="checkbox" checked={spot.slots.twoWheeler.available > 0} onChange={() => handleToggle(selected, spot.id, '2w')} />
              <span>{spot.slots.twoWheeler.available} / {spot.slots.twoWheeler.total}</span>
            </div>
            <div className="admin-slot-row">
              <span>🚗 4W Slots:</span>
              <input type="checkbox" checked={spot.slots.fourWheeler.available > 0} onChange={() => handleToggle(selected, spot.id, '4w')} />
              <span>{spot.slots.fourWheeler.available} / {spot.slots.fourWheeler.total}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminPanel; 