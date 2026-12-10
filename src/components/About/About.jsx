import React from 'react';
import { ArrowRight, Award, Flame, Leaf } from 'lucide-react';
import riadInteriorImg from '../../assets/images/riad-interior.jpg';
import { SectionHeader } from '../UI/SectionHeader';
import { Button } from '../UI/Button';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './About.css';

const ABOUT_HIGHLIGHTS = [
  {
    icon: Flame,
    title: 'Authentic Moroccan Recipes',
    detail:
      'Time-honored culinary traditions slow-simmered in artisanal clay vessels with balanced spices.',
  },
  {
    icon: Leaf,
    title: 'Fresh Local Ingredients',
    detail:
      'Taliouine saffron, preserved lemons, Atlas herbs, and seasonal produce selected daily.',
  },
  {
    icon: Award,
    title: 'Traditional Moroccan Hospitality',
    detail:
      'Gracious, unhurried service inspired by the timeless warmth of Moroccan riad dining.',
  },
];

export function About() {
  const [mediaRef, mediaVisible] = useScrollReveal();
  const [contentRef, contentVisible] = useScrollReveal();

  return (
    <section id="about" className="section section--cream dam-about zellij-pattern-bg">
      <div className="container dam-about__grid">
        {/* Left Column — Traditional Moroccan Restaurant Interior */}
        <div
          ref={mediaRef}
          className={`dam-about__media reveal ${mediaVisible ? 'is-visible' : ''}`}
        >
          <div className="dam-about__frame-accent" aria-hidden="true" />
          <div className="dam-about__arch-frame">
            <img
              src={riadInteriorImg}
              alt="Traditional Moroccan restaurant interior at Dar Al Maghrib with emerald zellij arches and brass lanterns"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="dam-about__badge-card">
            <span className="dam-about__badge-eyebrow">Dar Al Maghrib</span>
            <p className="dam-about__badge-quote">
              “Where every meal is a celebration of heritage &amp; warmth.”
            </p>
          </div>
        </div>

        {/* Right Column — Brand Story, Highlights & CTA */}
        <div
          ref={contentRef}
          className={`dam-about__content reveal reveal-delay-2 ${
            contentVisible ? 'is-visible' : ''
          }`}
        >
          <SectionHeader
            eyebrow="OUR STORY"
            title="A Taste of Moroccan Heritage"
            align="left"
          />

          <p className="dam-about__description">
            At Dar Al Maghrib, we celebrate the richness of Moroccan cuisine and
            hospitality. Every dish tells a story, combining authentic recipes,
            traditional ingredients and the warmth of Moroccan culture.
          </p>

          <ul className="dam-about__highlights" aria-label="Our culinary values">
            {ABOUT_HIGHLIGHTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className="dam-about__highlight"
                  style={{ '--item-delay': `${(index + 1) * 90}ms` }}
                >
                  <span className="dam-about__highlight-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <div className="dam-about__highlight-copy">
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="dam-about__actions">
            <Button variant="dark" size="lg" href="#menu" className="dam-about__cta">
              <span>Discover Our Menu</span>
              <ArrowRight size={17} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
