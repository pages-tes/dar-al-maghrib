import React, { useEffect, useState } from 'react';
import { CalendarDays, CheckCircle2, Clock, Users, X } from 'lucide-react';
import { Button } from '../UI/Button';
import './ReservationModal.css';

const TIME_SLOTS = [
  '12:30',
  '13:30',
  '19:00',
  '19:45',
  '20:30',
  '21:15',
  '22:00',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  date: new Date().toISOString().split('T')[0],
  time: '20:30',
  guests: '2 Guests',
  seating: 'Courtyard Fountain',
  notes: '',
};

export function ReservationModal({ isOpen, onClose }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setForm(INITIAL_FORM);
    onClose();
  };

  return (
    <div
      className="dz-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={handleResetAndClose}
    >
      <div className="dz-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="dz-modal__close"
          aria-label="Close reservation dialog"
          onClick={handleResetAndClose}
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <>
            <div className="dz-modal__header">
              <span className="dz-modal__eyebrow">DAR AL MAGHRIB · Demo Concierge</span>
              <h2 id="reservation-modal-title" className="dz-modal__title">
                Reserve Your Table
              </h2>
              <p className="dz-modal__subtitle">
                Preview a table booking for Moroccan courtyard dining. This is a
                demonstration form — no live reservation is transmitted.
              </p>
            </div>

            <form className="dz-modal__form" onSubmit={handleSubmit}>
              <div className="dz-modal__row">
                <label className="dz-field">
                  <span>Full Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Amira Benali"
                    value={form.name}
                    onChange={handleChange}
                  />
                </label>
                <label className="dz-field">
                  <span>Email Address</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="amira@example.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <div className="dz-modal__row">
                <label className="dz-field">
                  <span>Phone Number</span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+212 6 00 00 00 00"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </label>
                <label className="dz-field">
                  <span>
                    <Users size={13} /> Party Size
                  </span>
                  <select name="guests" value={form.guests} onChange={handleChange}>
                    <option>2 Guests</option>
                    <option>3 Guests</option>
                    <option>4 Guests</option>
                    <option>6 Guests</option>
                    <option>8+ Private Salon</option>
                  </select>
                </label>
              </div>

              <div className="dz-modal__row">
                <label className="dz-field">
                  <span>
                    <CalendarDays size={13} /> Preferred Date
                  </span>
                  <input
                    type="date"
                    name="date"
                    required
                    min={INITIAL_FORM.date}
                    value={form.date}
                    onChange={handleChange}
                  />
                </label>
                <label className="dz-field">
                  <span>Seating Preference</span>
                  <select name="seating" value={form.seating} onChange={handleChange}>
                    <option>Courtyard Fountain</option>
                    <option>Emerald Zellij Salon</option>
                    <option>Rooftop Terrace</option>
                  </select>
                </label>
              </div>

              <div className="dz-field">
                <span>
                  <Clock size={13} /> Select Seating Time
                </span>
                <div className="dz-modal__slots">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={`dz-slot-btn ${form.time === slot ? 'is-selected' : ''}`}
                      onClick={() => setForm((prev) => ({ ...prev, time: slot }))}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <label className="dz-field">
                <span>Special Requests (Optional)</span>
                <textarea
                  name="notes"
                  rows="2"
                  placeholder="Anniversary celebration, vegetarian tasting, allergies..."
                  value={form.notes}
                  onChange={handleChange}
                />
              </label>

              <Button type="submit" variant="gold" size="lg" className="dz-modal__submit">
                Confirm Reservation Request
              </Button>
            </form>
          </>
        ) : (
          <div className="dz-modal__success">
            <span className="dz-modal__success-icon">
              <CheckCircle2 size={44} />
            </span>
            <span className="dz-modal__eyebrow">Marhaba · Demo Preview</span>
            <h2 className="dz-modal__title">Reservation Previewed</h2>
            <p className="dz-modal__subtitle">
              Thank you, <strong>{form.name}</strong>. This is a demonstration preview for{' '}
              <strong>{form.guests}</strong> on <strong>{form.date}</strong> at{' '}
              <strong>{form.time}</strong> ({form.seating}). No live booking has been sent
              or confirmed.
            </p>
            <Button variant="gold" size="md" onClick={handleResetAndClose}>
              Return to DAR AL MAGHRIB
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
