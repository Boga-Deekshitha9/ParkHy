import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import {
  Home,
  LocationSearch,
  SlotGrid,
  Booking,
  Payment,
  PaymentSuccess,
  AdminPanel
} from './components';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<LocationSearch />} />
        <Route path="/slots/:locationId" element={<SlotGrid />} />
        <Route path="/booking/:locationId/:slotId" element={<Booking />} />
        <Route path="/payment/:locationId/:slotId" element={<Payment />} />
        <Route path="/success/:locationId/:slotId" element={<PaymentSuccess />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </Router>
  );
}

export default App;
