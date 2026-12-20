import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin } from 'lucide-react';
import { Menu } from '../Menu/Menu';
import { RESTAURANT_INFO } from '../../data/restaurantConfig';
import './PublicMenuPage.css';

export function PublicMenuPage() {
  const [searchParams] = useSearchParams();
  const tableNumber = searchParams.get('table');

  useEffect(() => {
    if (typeof window.scrollTo === 'function') {
      try {
        window.scrollTo(0, 0);
      } catch {}
    }
  }, []);

  return (
    <div className="dam-public-menu">
      {/* Compact Luxury Header for QR Scan Mobile Visitors */}
      <header className="dam-public-menu__header">
        <div className="container dam-public-menu__header-inner">
          <Link to="/" className="dam-public-menu__brand">
            <span className="dam-public-menu__emblem" aria-hidden="true">
              ✦
            </span>
            <span className="dam-public-menu__brand-text">
              <strong>{RESTAURANT_INFO.name}</strong>
              <small>{RESTAURANT_INFO.tagline}</small>
            </span>
          </Link>

          <div className="dam-public-menu__header-actions">
            {tableNumber && (
              <span className="dam-public-menu__table-badge">
                Table {tableNumber}
              </span>
            )}
            <Link to="/" className="dam-public-menu__back-link">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Full Website</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Reuses Existing Digital Menu Component & Data */}
      <main className="dam-public-menu__main">
        <Menu />
      </main>

      <footer className="dam-public-menu__footer">
        <div className="container dam-public-menu__footer-inner">
          <div className="dam-public-menu__meta">
            <span>
              <MapPin size={14} aria-hidden="true" /> {RESTAURANT_INFO.address}
            </span>
            <span>
              <Clock size={14} aria-hidden="true" /> {RESTAURANT_INFO.hours}
            </span>
          </div>
          <p className="dam-public-menu__copy">
            © 2026 {RESTAURANT_INFO.name}. Digital Table Menu.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default PublicMenuPage;
