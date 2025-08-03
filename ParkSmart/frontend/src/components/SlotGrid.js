import React, { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { PARKING_SPOTS } from '../data/parkingData';
import './SlotGrid.css';

// Dummy slot status generator
const generateSlots = (total, available) => {
  const slots = [];
  for (let i = 1; i <= total; i++) {
    let status = 'occupied';
    if (i <= available) status = 'available';
    else if (i === available + 1) status = 'reserved';
    slots.push({ id: i, status });
  }
  return slots;
};

function SlotGrid() {
  const { locationId } = useParams();
  const query = new URLSearchParams(useLocation().search);
  const spotId = query.get('spot') || (PARKING_SPOTS[locationId]?.[0]?.id);
  const spot = PARKING_SPOTS[locationId]?.find(s => s.id === spotId);
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  if (!spot) return <div className="slotgrid-container">Parking spot not found.</div>;

  const twoWheelerSlots = generateSlots(spot.slots.twoWheeler.total, spot.slots.twoWheeler.available);
  const fourWheelerSlots = generateSlots(spot.slots.fourWheeler.total, spot.slots.fourWheeler.available);

  const handleSelect = (type, slot) => {
    if (slot.status !== 'available') return;
    setSelected({ type, slot: slot.id });
  };

  const handleProceed = () => {
    if (selected) {
      navigate(`/booking/${locationId}/${spotId}?type=${selected.type}&slot=${selected.slot}`);
    }
  };

  return (
    <div className="slotgrid-container">
      <h2>{spot.name} - Select a Slot</h2>
      <div className="slot-section">
        <h3>🛵 2-Wheeler Slots</h3>
        <div className="slot-grid">
          {twoWheelerSlots.map(slot => (
            <div
              key={slot.id}
              className={`slot-box ${slot.status} ${selected?.type === '2w' && selected.slot === slot.id ? 'selected' : ''}`}
              onClick={() => handleSelect('2w', slot)}
            >
              {slot.id}
            </div>
          ))}
        </div>
      </div>
      <div className="slot-section">
        <h3>🚗 4-Wheeler Slots</h3>
        <div className="slot-grid">
          {fourWheelerSlots.map(slot => (
            <div
              key={slot.id}
              className={`slot-box ${slot.status} ${selected?.type === '4w' && selected.slot === slot.id ? 'selected' : ''}`}
              onClick={() => handleSelect('4w', slot)}
            >
              {slot.id}
            </div>
          ))}
        </div>
      </div>
      <div className="slot-legend">
        <span className="slot-box available"></span> Available
        <span className="slot-box occupied"></span> Occupied
        <span className="slot-box reserved"></span> Reserved
        <span className="slot-box selected"></span> Selected
      </div>
      <button className="park-btn" disabled={!selected} onClick={handleProceed} style={{marginTop: '2em'}}>Proceed to Book</button>
    </div>
  );
}

export default SlotGrid; 