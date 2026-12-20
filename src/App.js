import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { PopularDishes } from './components/PopularDishes/PopularDishes';
import { Menu } from './components/Menu/Menu';
import { Gallery } from './components/Gallery/Gallery';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { ReservationModal } from './components/ReservationModal/ReservationModal';
import { PublicMenuPage } from './components/PublicMenuPage/PublicMenuPage';
import { AdminDashboard } from './components/AdminDashboard/AdminDashboard';

function HomePage() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  const openReservation = () => setIsReservationOpen(true);
  const closeReservation = () => setIsReservationOpen(false);

  return (
    <div className="dz-app">
      <main>
        <Hero onOpenReservation={openReservation} />
        <About />
        <PopularDishes />
        <Menu />
        <Gallery />
        <Contact />
      </main>

      <Footer />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={closeReservation}
      />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<PublicMenuPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/qr-menu" element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
