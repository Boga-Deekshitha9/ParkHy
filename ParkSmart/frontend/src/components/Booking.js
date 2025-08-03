import React from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { PARKING_SPOTS } from '../data/parkingData';
import './Booking.css';

function Booking() {
  const { locationId, slotId } = useParams();
  const query = new URLSearchParams(useLocation().search);
  const type = query.get('type');
  const slot = query.get('slot');
  const spot = PARKING_SPOTS[locationId]?.find(s => s.id === slotId);
  const navigate = useNavigate();

  if (!spot) return <div className="booking-container">Parking spot not found.</div>;

  return (
    <div className="booking-container">
      <h2>Confirm Your Booking</h2>
      <div className="booking-details card">
        <div><b>Location:</b> {spot.name}</div>
        <div><b>Type:</b> {type === '2w' ? '2-Wheeler' : '4-Wheeler'}</div>
        <div><b>Slot Number:</b> {slot}</div>
        <div><b>Parking:</b> {spot.type}</div>
      </div>
      <button className="park-btn" onClick={() => navigate(`/payment/${locationId}/${slotId}?type=${type}&slot=${slot}`)}>
        Proceed to Payment
      </button>
    </div>
  );
}

export default Booking; 