import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/galleryData';
import { SectionHeader } from '../UI/SectionHeader';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Gallery.css';

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const [gridRef, gridVisible] = useScrollReveal();
  const closeButtonRef = useRef(null);

  const isOpen = activeIndex !== null;
  const activeItem = isOpen ? GALLERY_ITEMS[activeIndex] : null;

  const closeLightbox = useCallback(() => {
    if (activeIndex === null || isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      setActiveIndex(null);
      setIsClosing(false);
    }, 240);
  }, [activeIndex, isClosing]);

  const showPrevious = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    document.body.style.overflow = 'hidden';
    if (closeButtonRef.current) {
      closeButtonRef.current.focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeLightbox, showPrevious, showNext]);

  return (
    <section id="gallery" className="section section--cream dam-gallery zellij-pattern-bg">
      <div className="container">
        <SectionHeader
          eyebrow="DAR AL MAGHRIB · Gallery"
          title="A Glimpse of Morocco"
          subtitle="Discover our dishes, atmosphere and traditions."
          theme="light"
        />

        <div
          ref={gridRef}
          className={`dam-gallery__masonry reveal ${gridVisible ? 'is-visible' : ''}`}
        >
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`dam-gallery__card dam-gallery__card--${item.span}`}
              onClick={() => {
                setIsClosing(false);
                setActiveIndex(index);
              }}
              aria-label={`Open ${item.title} in gallery lightbox`}
            >
              <img
                src={item.image}
                alt={`${item.title} — ${item.caption}`}
                className="dam-gallery__image"
                loading="lazy"
                decoding="async"
              />
              <div className="dam-gallery__overlay">
                <span className="dam-gallery__category">{item.category}</span>
                <span className="dam-gallery__zoom" aria-hidden="true">
                  <Expand size={17} />
                </span>
                <div className="dam-gallery__caption">
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Previous / Next Navigation & Close */}
      {activeItem && (
        <div
          className={`dam-lightbox ${isClosing ? 'is-closing' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
        >
          <div
            className={`dam-lightbox__dialog ${isClosing ? 'is-closing' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="dam-lightbox__close"
              aria-label="Close gallery lightbox"
              onClick={closeLightbox}
            >
              <X size={20} />
            </button>

            <div className="dam-lightbox__stage">
              <button
                type="button"
                className="dam-lightbox__nav dam-lightbox__nav--prev"
                aria-label="Previous image"
                onClick={showPrevious}
              >
                <ChevronLeft size={24} />
              </button>

              <img
                key={activeItem.id}
                src={activeItem.image}
                alt={`${activeItem.title} — ${activeItem.caption}`}
                className="dam-lightbox__img"
              />

              <button
                type="button"
                className="dam-lightbox__nav dam-lightbox__nav--next"
                aria-label="Next image"
                onClick={showNext}
              >
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="dam-lightbox__footer">
              <div className="dam-lightbox__meta">
                <span className="dam-lightbox__eyebrow">{activeItem.category}</span>
                <h3 className="dam-lightbox__title">{activeItem.title}</h3>
                <p className="dam-lightbox__caption">{activeItem.caption}</p>
              </div>
              <span className="dam-lightbox__counter" aria-live="polite">
                {activeIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
