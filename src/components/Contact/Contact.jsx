import React, { useState } from 'react';
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import { SectionHeader } from '../UI/SectionHeader';
import { Button } from '../UI/Button';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Contact.css';

const RESERVATION_TIMES = [
  '12:30',
  '13:30',
  '14:30',
  '19:00',
  '20:00',
  '21:00',
  '22:00',
];

const GUEST_OPTIONS = [
  '1 Guest',
  '2 Guests',
  '3 Guests',
  '4 Guests',
  '5 Guests',
  '6 Guests',
  '8+ Guests',
];

const INITIAL_VALUES = {
  fullName: '',
  phone: '',
  email: '',
  date: '',
  time: '',
  guests: '',
  specialRequests: '',
};

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function validateReservation(values) {
  const errors = {};
  const today = getTodayDateString();

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim() || digitsOnly.length < 8) {
    errors.phone = 'Please enter a valid phone number (at least 8 digits).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.date) {
    errors.date = 'Please select a reservation date.';
  } else if (values.date < today) {
    errors.date = 'Reservation date cannot be in the past.';
  }

  if (!values.time) {
    errors.time = 'Please choose a reservation time.';
  }

  if (!values.guests) {
    errors.guests = 'Please select the number of guests.';
  }

  return errors;
}

export function Contact() {
  const [formValues, setFormValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const [infoRef, infoVisible] = useScrollReveal();
  const [formRef, formVisible] = useScrollReveal();

  const todayMin = getTodayDateString();

  const whatsappMessage = encodeURIComponent(
    'Hello DAR AL MAGHRIB (Demo), I would like to inquire about a table reservation.'
  );
  const whatsappUrl = `https://wa.me/212600000000?text=${whatsappMessage}`;

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateReservation(formValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData({ ...formValues });
  };

  const handleResetDemo = () => {
    setSubmittedData(null);
    setFormValues(INITIAL_VALUES);
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="section section--dark dam-contact zellij-pattern-bg"
    >
      <div className="container">
        <SectionHeader
          eyebrow="DAR AL MAGHRIB · Reservations &amp; Concierge"
          title="Contact &amp; Table Reservations"
          subtitle="Plan your visit to Dar Al Maghrib. All contact details and booking confirmations below are demonstration placeholders."
          theme="dark"
        />

        <div className="dam-contact__grid">
          {/* Column 1: Contact Information */}
          <div
            ref={infoRef}
            className={`dam-contact__panel dam-contact__panel--info reveal ${
              infoVisible ? 'is-visible' : ''
            }`}
          >
            <div className="dam-contact__panel-head">
              <span className="dam-contact__tag">Guest Concierge</span>
              <h3 className="dam-contact__panel-title">Visit Us</h3>
              <p className="dam-contact__lead">
                <strong>DAR AL MAGHRIB</strong> welcomes guests for lunch, mint tea
                gatherings, and candlelit Moroccan dinners.
              </p>
            </div>

            <ul className="dam-contact__details">
              <li className="dam-contact__detail">
                <span className="dam-contact__icon" aria-hidden="true">
                  <MapPin size={19} />
                </span>
                <div>
                  <strong>Address</strong>
                  <p>Ben Slimane, Morocco</p>
                </div>
              </li>

              <li className="dam-contact__detail">
                <span className="dam-contact__icon" aria-hidden="true">
                  <Phone size={19} />
                </span>
                <div>
                  <strong>Phone</strong>
                  <p>+212 6 00 00 00 00</p>
                </div>
              </li>

              <li className="dam-contact__detail">
                <span className="dam-contact__icon" aria-hidden="true">
                  <Clock size={19} />
                </span>
                <div>
                  <strong>Opening Hours</strong>
                  <p>Monday – Sunday · 12:00 PM – 11:00 PM</p>
                </div>
              </li>
            </ul>

            {/* Google Maps Placeholder */}
            <div className="dam-contact__map-box">
              <div className="dam-contact__map-header">
                <span>Location Map</span>
                <span className="dam-contact__map-badge">Ben Slimane</span>
              </div>
              <div className="dam-contact__map-canvas">
                <iframe
                  title="DAR AL MAGHRIB Ben Slimane Morocco Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-7.1450%2C33.6000%2C-7.0950%2C33.6350&layer=mapnik&marker=33.6180%2C-7.1200"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="dam-contact__map-footer">
                <span>Ben Slimane, Morocco · Placeholder Pin</span>
                <a
                  href="https://maps.google.com/?q=Ben+Slimane+Morocco"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Google Maps →
                </a>
              </div>
            </div>

            {/* WhatsApp Contact Button */}
            <div className="dam-contact__whatsapp-wrap">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dam-contact__whatsapp-btn"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <p className="dam-contact__demo-note">
                <Info size={14} aria-hidden="true" />
                <span>
                  Presentation demo: Phone (+212 6 00 00 00 00) and address are
                  placeholder values.
                </span>
              </p>
            </div>
          </div>

          {/* Column 2: Reservation Form */}
          <div
            ref={formRef}
            className={`dam-contact__panel dam-contact__panel--form reveal reveal-delay-2 ${
              formVisible ? 'is-visible' : ''
            }`}
          >
            {!submittedData ? (
              <>
                <div className="dam-contact__panel-head">
                  <span className="dam-contact__tag dam-contact__tag--light">
                    Table Reservation
                  </span>
                  <h3 className="dam-contact__panel-title dam-contact__panel-title--dark">
                    Book Your Table
                  </h3>
                  <p className="dam-contact__lead dam-contact__lead--dark">
                    Complete the fields below to preview a table reservation at{' '}
                    <strong>DAR AL MAGHRIB</strong>.
                  </p>
                </div>

                <form
                  className="dam-contact__form"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="dam-contact__row">
                    <div className="dam-form-group">
                      <label htmlFor="res-fullName">
                        Full Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="res-fullName"
                        name="fullName"
                        type="text"
                        placeholder="Salma El Amrani"
                        value={formValues.fullName}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? 'err-fullName' : undefined
                        }
                        required
                      />
                      {errors.fullName && (
                        <span id="err-fullName" className="dam-field-error" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.fullName}
                        </span>
                      )}
                    </div>

                    <div className="dam-form-group">
                      <label htmlFor="res-phone">
                        Phone Number <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="res-phone"
                        name="phone"
                        type="tel"
                        placeholder="+212 6 00 00 00 00"
                        value={formValues.phone}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'err-phone' : undefined}
                        required
                      />
                      {errors.phone && (
                        <span id="err-phone" className="dam-field-error" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="dam-form-group">
                    <label htmlFor="res-email">
                      <Mail size={13} aria-hidden="true" />
                      <span>
                        Email <span aria-hidden="true">*</span>
                      </span>
                    </label>
                    <input
                      id="res-email"
                      name="email"
                      type="email"
                      placeholder="guest@example.com"
                      value={formValues.email}
                      onChange={handleFieldChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                      required
                    />
                    {errors.email && (
                      <span id="err-email" className="dam-field-error" role="alert">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="dam-contact__row">
                    <div className="dam-form-group">
                      <label htmlFor="res-date">
                        <CalendarDays size={13} aria-hidden="true" />
                        <span>
                          Reservation Date <span aria-hidden="true">*</span>
                        </span>
                      </label>
                      <input
                        id="res-date"
                        name="date"
                        type="date"
                        min={todayMin}
                        value={formValues.date}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'err-date' : undefined}
                        required
                      />
                      {errors.date && (
                        <span id="err-date" className="dam-field-error" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.date}
                        </span>
                      )}
                    </div>

                    <div className="dam-form-group">
                      <label htmlFor="res-time">
                        <Clock size={13} aria-hidden="true" />
                        <span>
                          Reservation Time <span aria-hidden="true">*</span>
                        </span>
                      </label>
                      <select
                        id="res-time"
                        name="time"
                        value={formValues.time}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(errors.time)}
                        aria-describedby={errors.time ? 'err-time' : undefined}
                        required
                      >
                        <option value="">Select time</option>
                        {RESERVATION_TIMES.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <span id="err-time" className="dam-field-error" role="alert">
                          <AlertCircle size={14} aria-hidden="true" />
                          {errors.time}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="dam-form-group">
                    <label htmlFor="res-guests">
                      <Users size={13} aria-hidden="true" />
                      <span>
                        Number of Guests <span aria-hidden="true">*</span>
                      </span>
                    </label>
                    <select
                      id="res-guests"
                      name="guests"
                      value={formValues.guests}
                      onChange={handleFieldChange}
                      aria-invalid={Boolean(errors.guests)}
                      aria-describedby={errors.guests ? 'err-guests' : undefined}
                      required
                    >
                      <option value="">Select number of guests</option>
                      {GUEST_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.guests && (
                      <span id="err-guests" className="dam-field-error" role="alert">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.guests}
                      </span>
                    )}
                  </div>

                  <div className="dam-form-group">
                    <label htmlFor="res-requests">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      id="res-requests"
                      name="specialRequests"
                      rows="3"
                      placeholder="Dietary preferences, celebration notes, terrace seating..."
                      value={formValues.specialRequests}
                      onChange={handleFieldChange}
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="gold"
                    size="lg"
                    className="dam-contact__submit"
                  >
                    Confirm Reservation
                  </Button>

                  <p className="dam-contact__form-disclaimer">
                    Demo Notice: Submitting this form validates inputs locally and
                    displays a preview only. No reservation is sent or confirmed.
                  </p>
                </form>
              </>
            ) : (
              <div className="dam-contact__success" role="status" aria-live="polite">
                <span className="dam-contact__success-icon" aria-hidden="true">
                  <CheckCircle2 size={46} />
                </span>
                <span className="dam-contact__tag dam-contact__tag--light">
                  Demonstration Preview Only
                </span>
                <h3 className="dam-contact__success-title">
                  Reservation Request Previewed
                </h3>
                <p className="dam-contact__success-copy">
                  Thank you, <strong>{submittedData.fullName}</strong>. Because this
                  is a demonstration website, your reservation has{' '}
                  <strong>not</strong> been transmitted or confirmed with a live
                  booking system.
                </p>

                <dl className="dam-contact__summary-card">
                  <div>
                    <dt>Date &amp; Time</dt>
                    <dd>
                      {submittedData.date} at {submittedData.time}
                    </dd>
                  </div>
                  <div>
                    <dt>Party Size</dt>
                    <dd>{submittedData.guests}</dd>
                  </div>
                  <div>
                    <dt>Contact</dt>
                    <dd>
                      {submittedData.phone} · {submittedData.email}
                    </dd>
                  </div>
                  {submittedData.specialRequests.trim() && (
                    <div>
                      <dt>Special Requests</dt>
                      <dd>{submittedData.specialRequests}</dd>
                    </div>
                  )}
                </dl>

                <div className="dam-contact__success-actions">
                  <Button variant="dark" size="md" onClick={handleResetDemo}>
                    Make Another Demo Entry
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
