import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './SectionHeader.css';

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
}) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <header
      ref={ref}
      className={`dz-section-header dz-section-header--${align} dz-section-header--${theme} reveal ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {eyebrow && <span className="dz-section-header__eyebrow">{eyebrow}</span>}
      <h2 className="dz-section-header__title">{title}</h2>
      <div className="dz-section-header__ornament" aria-hidden="true">
        <span className="dz-section-header__line" />
        <span className="dz-section-header__diamond" />
        <span className="dz-section-header__line" />
      </div>
      {subtitle && <p className="dz-section-header__subtitle">{subtitle}</p>}
    </header>
  );
}
