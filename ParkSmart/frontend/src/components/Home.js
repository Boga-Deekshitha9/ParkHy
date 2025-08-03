import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <header className="home-header">
        <img src={process.env.PUBLIC_URL + '/hypark-logo.png'} alt="HyPARK Logo" className="hypark-logo large" />
      </header>
      <div className="home-options">
        <button className="park-btn" onClick={() => navigate('/search')}>
          <span role="img" aria-label="location">📍</span> Search Parking by Location
        </button>
        <button className="park-btn" onClick={() => navigate('/slots/ameerpet')}>
          <span role="img" aria-label="gps">🛰️</span> Find Parking Near Me
        </button>
      </div>
      <div className="home-graphics">
        <span className="icon">🚗</span>
        <span className="icon">🅿️</span>
        <span className="icon">🛣️</span>
        <span className="icon">🛵</span>
      </div>
    </div>
  );
}

export default Home; 