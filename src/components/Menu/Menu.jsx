import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../../data/menuData';
import { SectionHeader } from '../UI/SectionHeader';
import { MenuCard } from './MenuCard';
import './Menu.css';

export function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');

  const displayedItems =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const activeCategoryObj = MENU_CATEGORIES.find(
    (category) => category.id === activeCategory
  );

  return (
    <section id="menu" className="section section--cream dam-menu zellij-pattern-bg">
      <div className="container">
        <SectionHeader
          eyebrow="DAR AL MAGHRIB · Digital Menu"
          title="Curated Flavors of Morocco"
          subtitle="Crafted with heirloom Atlas spices, preserved lemons, and wildflower honey—explore our signature dishes by course."
          theme="light"
        />

        {/* Category Navigation */}
        <div
          className="dam-menu__nav"
          role="tablist"
          aria-label="Digital Menu Categories"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`dam-menu__tab ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Summary */}
        <div className="dam-menu__summary">
          <span className="dam-menu__summary-label">
            <Sparkles size={14} aria-hidden="true" />
            <span>{activeCategoryObj ? activeCategoryObj.label : 'All Dishes'}</span>
          </span>
          <span className="dam-menu__summary-count">
            {displayedItems.length} {displayedItems.length === 1 ? 'Selection' : 'Selections'}
          </span>
        </div>

        {/* Dish Cards Grid — keyed by activeCategory for smooth category transitions */}
        <div
          key={activeCategory}
          className="dam-menu__grid"
          role="tabpanel"
          aria-label={activeCategoryObj ? activeCategoryObj.label : 'Menu Items'}
        >
          {displayedItems.map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Menu;
