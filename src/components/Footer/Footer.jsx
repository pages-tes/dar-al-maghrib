import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

function InstagramIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4l16 16" />
      <path d="M20 4L4 20" />
    </svg>
  );
}

const QUICK_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer id="footer" className="dam-footer">
      <div className="container">
        <div className="dam-footer__grid">
          {/* Column 1: Brand */}
          <div className="dam-footer__brand">
            <a href="#hero" className="dam-footer__logo">
              <span className="dam-footer__emblem" aria-hidden="true">
                ✦
              </span>
              <strong>DAR AL MAGHRIB</strong>
            </a>
            <p className="dam-footer__headline">Authentic Moroccan Cuisine.</p>
            <p className="dam-footer__tagline">A taste of Moroccan tradition.</p>

            <div className="dam-footer__socials" aria-label="Social channels">
              <span
                className="dam-footer__social-btn"
                role="img"
                aria-label="Instagram (connected at launch)"
                title="Instagram profile connected at launch"
              >
                <InstagramIcon />
              </span>
              <span
                className="dam-footer__social-btn"
                role="img"
                aria-label="Facebook (connected at launch)"
                title="Facebook page connected at launch"
              >
                <FacebookIcon />
              </span>
              <span
                className="dam-footer__social-btn"
                role="img"
                aria-label="X (connected at launch)"
                title="X profile connected at launch"
              >
                <XIcon />
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="dam-footer__col">
            <h3 className="dam-footer__heading">Quick Links</h3>
            <ul className="dam-footer__links">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="dam-footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="dam-footer__col">
            <h3 className="dam-footer__heading">Contact</h3>
            <ul className="dam-footer__info-list">
              <li>
                <MapPin size={15} aria-hidden="true" />
                <span>Ben Slimane, Morocco</span>
              </li>
              <li>
                <Phone size={15} aria-hidden="true" />
                <span>Phone: +212 6 00 00 00 00</span>
              </li>
              <li>
                <Mail size={15} aria-hidden="true" />
                <span>Email: demo@daralmaghrib.example</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Opening Hours */}
          <div className="dam-footer__col">
            <h3 className="dam-footer__heading">Opening Hours</h3>
            <div className="dam-footer__hours">
              <div className="dam-footer__hours-row">
                <Clock size={15} aria-hidden="true" />
                <div>
                  <strong>Monday – Sunday</strong>
                  <p>12:00 PM – 11:00 PM</p>
                </div>
              </div>
              <p className="dam-footer__demo-caption">
                Presentation demo — contact details shown are placeholders.
              </p>
            </div>
          </div>
        </div>

        <div className="dam-footer__bottom">
          <p>© 2026 DAR AL MAGHRIB. All Rights Reserved.</p>
          <div className="dam-footer__bottom-meta">
            <span className="dam-footer__origin">Ben Slimane · Morocco</span>
            <Link to="/admin" className="dam-footer__admin-link">
              Admin · QR Menu
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
