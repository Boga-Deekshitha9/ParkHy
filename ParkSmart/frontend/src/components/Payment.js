import React, { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { PARKING_SPOTS } from '../data/parkingData';
import './Payment.css';

const PAYMENT_OPTIONS = [
  { id: 'upi', label: 'UPI', icon: '💸' },
  { id: 'phonepe', label: 'PhonePe', icon: '📱' },
  { id: 'paytm', label: 'Paytm', icon: '💳' },
  { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
];

function Payment() {
  const { locationId, slotId } = useParams();
  const query = new URLSearchParams(useLocation().search);
  const type = query.get('type');
  const slot = query.get('slot');
  const spot = PARKING_SPOTS[locationId]?.find(s => s.id === slotId);
  const [selected, setSelected] = useState(null);
  const [paying, setPaying] = useState(false);
  const navigate = useNavigate();

  if (!spot) return <div className="payment-container">Parking spot not found.</div>;

  const handlePay = () => {
    if (!selected) return;
    setPaying(true);
    setTimeout(() => {
      navigate(`/success/${locationId}/${slotId}?type=${type}&slot=${slot}&mode=${selected}`);
    }, 1200);
  };

  return (
    <div className="payment-container">
      <h2>Choose Payment Method</h2>
      <div className="payment-options">
        {PAYMENT_OPTIONS.map(opt => (
          <button
            key={opt.id}
            className={`payment-btn${selected === opt.id ? ' selected' : ''}`}
            onClick={() => setSelected(opt.id)}
            disabled={paying}
          >
            <span className="icon">{opt.icon}</span> {opt.label}
          </button>
        ))}
      </div>
      <button className="park-btn" style={{marginTop: '2em'}} disabled={!selected || paying} onClick={handlePay}>
        {paying ? 'Processing...' : 'Pay'}
      </button>
    </div>
  );
}

export default Payment; 