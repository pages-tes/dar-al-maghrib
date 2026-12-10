import React, { memo } from 'react';
import './MenuCard.css';

export const MenuCard = memo(function MenuCard({ item, index }) {
  return (
    <article
      className="dam-menu-card"
      style={{ '--card-index': index }}
    >
      <div className="dam-menu-card__media">
        <img
          src={item.image}
          alt={`${item.name} — ${item.categoryLabel} at DAR AL MAGHRIB`}
          className="dam-menu-card__image"
          loading="lazy"
          decoding="async"
        />
        <span className="dam-menu-card__category-badge">{item.categoryLabel}</span>
      </div>

      <div className="dam-menu-card__body">
        <div className="dam-menu-card__header">
          <h3 className="dam-menu-card__title">{item.name}</h3>
          <span className="dam-menu-card__price">{item.price}</span>
        </div>

        <p className="dam-menu-card__description">{item.description}</p>

        <div className="dam-menu-card__footer">
          <span className="dam-menu-card__accent" aria-hidden="true" />
          <span className="dam-menu-card__tag">{item.tag}</span>
        </div>
      </div>
    </article>
  );
});

export default MenuCard;
