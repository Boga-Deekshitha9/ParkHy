import React from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { PARKING_SPOTS } from '../data/parkingData';
import './PaymentSuccess.css';

const PAYMENT_LABELS = {
  upi: 'UPI',
  phonepe: 'PhonePe',
  paytm: 'Paytm',
  card: 'Credit/Debit Card',
};

function PaymentSuccess() {
  const { locationId, slotId } = useParams();
  const query = new URLSearchParams(useLocation().search);
  const type = query.get('type');
  const slot = query.get('slot');
  const mode = query.get('mode');
  const spot = PARKING_SPOTS[locationId]?.find(s => s.id === slotId);
  const navigate = useNavigate();
  const now = new Date();

  if (!spot) return <div className="success-container">Parking spot not found.</div>;

  return (
    <div className="success-container">
      <div className="success-icon">✅</div>
      <h2>Payment Successful!</h2>
      <div className="payment-slip card">
        <div><b>Location:</b> {spot.name}</div>
        <div><b>Type:</b> {type === '2w' ? '2-Wheeler' : '4-Wheeler'}</div>
        <div><b>Slot Number:</b> {slot}</div>
        <div><b>Date & Time:</b> {now.toLocaleString()}</div>
        <div><b>Payment Mode:</b> {PAYMENT_LABELS[mode]}</div>
      </div>
      <button className="park-btn" onClick={() => navigate('/')}>Back to Home</button>
    </div>
  );
}

export default PaymentSuccess; 