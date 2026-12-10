import React, { useState } from 'react';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { PopularDishes } from './components/PopularDishes/PopularDishes';
import { Menu } from './components/Menu/Menu';
import { Gallery } from './components/Gallery/Gallery';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { ReservationModal } from './components/ReservationModal/ReservationModal';

export function App() {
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

export default App;
