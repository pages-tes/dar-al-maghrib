import React from 'react';
import { Clock, Sparkles } from 'lucide-react';
import { POPULAR_DISHES } from '../../data/dishesData';
import { SectionHeader } from '../UI/SectionHeader';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './PopularDishes.css';

function DishCard({ dish, index }) {
  const [ref, isVisible] = useScrollReveal();
  const delayClass = `reveal-delay-${(index % 4) + 1}`;

  return (
    <article
      ref={ref}
      className={`dz-dish-card reveal ${delayClass} ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="dz-dish-card__media">
        <img
          src={dish.image}
          alt={`${dish.name} — ${dish.category} at DAR AL MAGHRIB`}
          loading="lazy"
          decoding="async"
        />
        <span className="dz-dish-card__badge">
          <Sparkles size={12} />
          {dish.category}
        </span>
      </div>

      <div className="dz-dish-card__body">
        <div className="dz-dish-card__top">
          <h3 className="dz-dish-card__title">{dish.name}</h3>
          <span className="dz-dish-card__price">{dish.price}</span>
        </div>

        <p className="dz-dish-card__desc">{dish.description}</p>

        <div className="dz-dish-card__meta">
          <Clock size={14} />
          <span>{dish.prepNote}</span>
        </div>
      </div>
    </article>
  );
}

export function PopularDishes() {
  return (
    <section id="popular-dishes" className="section section--warm dz-popular">
      <div className="container">
        <SectionHeader
          eyebrow="Chef's Selections"
          title="Popular Signature Dishes"
          subtitle="Beloved classics crafted from heirloom family recipes, slow-cooked in clay vessels and finished tableside."
        />

        <div className="dz-popular__grid">
          {POPULAR_DISHES.map((dish, index) => (
            <DishCard key={dish.id} dish={dish} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
