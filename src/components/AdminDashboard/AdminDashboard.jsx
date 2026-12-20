import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  LayoutDashboard,
  QrCode,
  UtensilsCrossed,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../../data/restaurantConfig';
import { MENU_CATEGORIES, MENU_ITEMS } from '../../data/menuData';
import { QRCodeMenu } from './QRCodeMenu';
import './AdminDashboard.css';

const ADMIN_TABS = [
  { id: 'qr-menu', label: 'QR Code Menu', icon: QrCode },
  { id: 'overview', label: 'Menu Overview', icon: UtensilsCrossed },
];

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('qr-menu');

  return (
    <div className="dam-admin">
      <header className="dam-admin__topbar">
        <div className="container dam-admin__topbar-inner">
          <div className="dam-admin__brand">
            <span className="dam-admin__emblem" aria-hidden="true">
              <LayoutDashboard size={18} />
            </span>
            <div>
              <strong>{RESTAURANT_INFO.name}</strong>
              <small>Admin Dashboard</small>
            </div>
          </div>

          <Link to="/" className="dam-admin__home-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Website</span>
          </Link>
        </div>
      </header>

      <div className="container dam-admin__layout">
        <aside className="dam-admin__sidebar" aria-label="Admin Navigation">
          <p className="dam-admin__sidebar-label">Management</p>
          <nav className="dam-admin__nav">
            {ADMIN_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`dam-admin__nav-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="dam-admin__content">
          {activeTab === 'qr-menu' ? (
            <QRCodeMenu />
          ) : (
            <section className="dam-admin-overview">
              <span className="dam-qr-section__eyebrow">Catalog Summary</span>
              <h2 className="dam-qr-section__title">Menu Overview</h2>
              <p className="dam-qr-section__subtitle">
                Live summary of the public digital menu items loaded from{' '}
                <code>menuData.js</code>.
              </p>

              <div className="dam-admin-overview__stats">
                <div className="dam-admin-stat">
                  <strong>{MENU_CATEGORIES.length - 1}</strong>
                  <span>Menu Categories</span>
                </div>
                <div className="dam-admin-stat">
                  <strong>{MENU_ITEMS.length}</strong>
                  <span>Published Dishes &amp; Drinks</span>
                </div>
                <div className="dam-admin-stat">
                  <strong>{RESTAURANT_INFO.publicMenuPath}</strong>
                  <span>Public Customer Route</span>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
