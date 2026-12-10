import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  CalendarDays,
  Menu,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import heroFoodImg from '../../assets/images/hero-feast.jpg';
import './Hero.css';

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Hero({ onOpenReservation }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const handleBookClick = () => {
    setIsMobileMenuOpen(false);
    if (typeof onOpenReservation === 'function') {
      onOpenReservation();
    }
  };

  return (
    <section id="hero" className="dam-hero">
      {/* Full-bleed background photography & readability overlay */}
      <div className="dam-hero__backdrop" aria-hidden="true">
        <img
          src={heroFoodImg}
          alt="Traditional Moroccan feast with tagine, saffron couscous, and glowing brass lanterns"
          className="dam-hero__image"
          decoding="sync"
          fetchPriority="high"
        />
        <div className="dam-hero__overlay" />
        <div className="dam-hero__vignette" />
      </div>

      {/* Integrated Navigation Bar */}
      <header
        className={`dam-hero__header ${isScrolled ? 'dam-hero__header--scrolled' : ''}`}
      >
        <div className="dam-hero__nav-container">
          <a href="#hero" className="dam-hero__brand" aria-label="DAR AL MAGHRIB Home">
            <span className="dam-hero__emblem" aria-hidden="true">
              ✦
            </span>
            <span className="dam-hero__brand-copy">
              <span className="dam-hero__brand-name">DAR AL MAGHRIB</span>
              <span className="dam-hero__brand-tag">Moroccan Culinary House</span>
            </span>
          </a>

          <nav className="dam-hero__nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="dam-hero__nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="dam-hero__nav-actions">
            <button
              type="button"
              className="dam-hero__nav-cta"
              onClick={handleBookClick}
            >
              <CalendarDays size={15} />
              <span>Book a Table</span>
            </button>

            <button
              type="button"
              className="dam-hero__menu-toggle"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (rendered outside header so backdrop-filter does not trap position:fixed) */}
      <div
        className={`dam-hero__drawer ${isMobileMenuOpen ? 'is-open' : ''}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <nav className="dam-hero__drawer-nav" aria-label="Mobile Navigation">
          <span className="dam-hero__drawer-title">DAR AL MAGHRIB</span>
          <ul className="dam-hero__drawer-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="dam-hero__drawer-link"
                  onClick={handleNavClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="dam-hero__btn dam-hero__btn--gold"
            onClick={handleBookClick}
          >
            <CalendarDays size={16} />
            <span>Book a Table</span>
          </button>
        </nav>
      </div>

      {/* Main Hero Centerpiece */}
      <div className="dam-hero__content">
        <div className="dam-hero__eyebrow-group">
          <span className="dam-hero__ornament-line" aria-hidden="true" />
          <span className="dam-hero__restaurant-name">DAR AL MAGHRIB</span>
          <span className="dam-hero__ornament-line" aria-hidden="true" />
        </div>

        <h1 className="dam-hero__headline">Authentic Moroccan Cuisine</h1>

        <p className="dam-hero__subtitle">
          Discover the taste of Moroccan tradition
        </p>

        <div className="dam-hero__cta-group">
          <a href="#menu" className="dam-hero__btn dam-hero__btn--gold">
            <UtensilsCrossed size={17} />
            <span>Explore Our Menu</span>
          </a>

          <button
            type="button"
            className="dam-hero__btn dam-hero__btn--outline"
            onClick={handleBookClick}
          >
            <CalendarDays size={17} />
            <span>Book a Table</span>
          </button>
        </div>

        <div className="dam-hero__pillars" aria-label="Culinary highlights">
          <span>Saffron &amp; Atlas Spices</span>
          <span className="dam-hero__dot" aria-hidden="true">
            ◆
          </span>
          <span>Slow-Simmered Clay Tagines</span>
          <span className="dam-hero__dot" aria-hidden="true">
            ◆
          </span>
          <span>Ceremonial Mint Tea</span>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <a
        href="#about"
        className="dam-hero__scroll"
        aria-label="Scroll down to About section"
      >
        <span className="dam-hero__scroll-text">Scroll</span>
        <span className="dam-hero__scroll-circle" aria-hidden="true">
          <ArrowDown size={15} />
        </span>
      </a>
    </section>
  );
}

export default Hero;
