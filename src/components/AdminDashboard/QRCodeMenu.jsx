import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeCanvas } from 'qrcode.react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileDown,
  Globe,
  Loader2,
  Printer,
  QrCode,
  RotateCcw,
} from 'lucide-react';
import {
  ADMIN_STORAGE_KEY,
  DEFAULT_PRODUCTION_ORIGIN,
  getPublicMenuUrl,
  isRunningOnLocalhost,
  normalizeOrigin,
  RESTAURANT_INFO,
} from '../../data/restaurantConfig';
import { Button } from '../UI/Button';
import './QRCodeMenu.css';

export function QRCodeMenu() {
  const qrWrapperRef = useRef(null);

  const [savedOrigin, setSavedOrigin] = useState(() => {
    try {
      return window.localStorage.getItem(ADMIN_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [originInput, setOriginInput] = useState(savedOrigin);
  const [busyAction, setBusyAction] = useState('');
  const [statusNotice, setStatusNotice] = useState(null);
  const [copied, setCopied] = useState(false);

  const onLocalhost = isRunningOnLocalhost();
  const publicMenuUrl = getPublicMenuUrl(savedOrigin);

  useEffect(() => {
    if (!statusNotice) return undefined;
    const timer = window.setTimeout(() => {
      setStatusNotice(null);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [statusNotice]);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const showNotice = (type, message) => {
    setStatusNotice({ type, message });
  };

  const getQrCanvas = () => {
    const canvas = qrWrapperRef.current?.querySelector('canvas');
    if (!canvas) {
      throw new Error('QR Code canvas is not ready yet.');
    }
    return canvas;
  };

  const buildBrandedPosterCanvas = () => {
    const qrCanvas = getQrCanvas();
    const poster = document.createElement('canvas');
    poster.width = 900;
    poster.height = 1180;
    const ctx = poster.getContext('2d');
    if (!ctx) {
      throw new Error('Unable to initialize graphics context for PNG export.');
    }

    // Cream luxury background
    ctx.fillStyle = '#F7F2E7';
    ctx.fillRect(0, 0, poster.width, poster.height);

    // Outer emerald frame
    ctx.fillStyle = '#0D2419';
    ctx.fillRect(36, 36, poster.width - 72, poster.height - 72);

    // Gold inner border
    ctx.strokeStyle = '#D8B566';
    ctx.lineWidth = 3;
    ctx.strokeRect(58, 58, poster.width - 116, poster.height - 116);

    // Top geometric crest
    ctx.save();
    ctx.translate(poster.width / 2, 132);
    ctx.strokeStyle = '#EBD193';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-18, -18, 36, 36);
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-18, -18, 36, 36);
    ctx.restore();

    // Restaurant name & tagline
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FCFAF5';
    ctx.font = 'bold 46px Georgia, serif';
    ctx.fillText(RESTAURANT_INFO.name, poster.width / 2, 224);

    ctx.fillStyle = '#D8B566';
    ctx.font = 'italic 24px Georgia, serif';
    ctx.fillText(RESTAURANT_INFO.tagline, poster.width / 2, 266);

    // White QR container
    const boxSize = 500;
    const boxX = (poster.width - boxSize) / 2;
    const boxY = 320;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(boxX, boxY, boxSize, boxSize);
    ctx.strokeStyle = '#D8B566';
    ctx.lineWidth = 4;
    ctx.strokeRect(boxX, boxY, boxSize, boxSize);

    // Draw QR canvas centered inside box
    ctx.drawImage(qrCanvas, boxX + 30, boxY + 30, boxSize - 60, boxSize - 60);

    // Scan prompt & URL
    ctx.fillStyle = '#EBD193';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('SCAN FOR DIGITAL MENU', poster.width / 2, 895);

    ctx.fillStyle = '#F7F2E7';
    ctx.font = '19px sans-serif';
    ctx.fillText(publicMenuUrl, poster.width / 2, 945);

    ctx.fillStyle = 'rgba(247, 242, 231, 0.72)';
    ctx.font = '17px sans-serif';
    ctx.fillText(RESTAURANT_INFO.hours, poster.width / 2, 1020);

    return poster;
  };

  const handleDownloadPng = async () => {
    setBusyAction('png');
    try {
      const poster = buildBrandedPosterCanvas();
      const dataUrl = poster.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = 'dar-al-maghrib-menu-qr.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showNotice('success', 'QR Code PNG downloaded successfully.');
    } catch (err) {
      showNotice('error', err.message || 'Failed to download QR Code PNG.');
    } finally {
      setBusyAction('');
    }
  };

  const handleDownloadPdf = async () => {
    setBusyAction('pdf');
    try {
      const { jsPDF } = await import('jspdf');
      const qrCanvas = getQrCanvas();
      const qrDataUrl = qrCanvas.toDataURL('image/png');

      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();

      // Cream page backdrop
      doc.setFillColor(247, 242, 231);
      doc.rect(0, 0, pageW, pageH, 'F');

      // Dark green luxury card
      doc.setFillColor(13, 36, 25);
      doc.roundedRect(18, 20, pageW - 36, pageH - 40, 6, 6, 'F');

      // Gold inner border
      doc.setDrawColor(216, 181, 102);
      doc.setLineWidth(0.8);
      doc.roundedRect(23, 25, pageW - 46, pageH - 50, 4, 4, 'S');

      // Header text
      doc.setTextColor(252, 250, 245);
      doc.setFont('times', 'bold');
      doc.setFontSize(26);
      doc.text(RESTAURANT_INFO.name, pageW / 2, 52, { align: 'center' });

      doc.setTextColor(216, 181, 102);
      doc.setFont('times', 'italic');
      doc.setFontSize(14);
      doc.text(RESTAURANT_INFO.tagline, pageW / 2, 62, { align: 'center' });

      // White QR backing card
      const qrBoxSize = 108;
      const qrBoxX = (pageW - qrBoxSize) / 2;
      const qrBoxY = 80;
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 4, 4, 'F');
      doc.setDrawColor(216, 181, 102);
      doc.setLineWidth(1);
      doc.roundedRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 4, 4, 'S');

      doc.addImage(
        qrDataUrl,
        'PNG',
        qrBoxX + 6,
        qrBoxY + 6,
        qrBoxSize - 12,
        qrBoxSize - 12
      );

      // Scan prompt & URL
      doc.setTextColor(235, 209, 147);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text('SCAN WITH YOUR PHONE FOR OUR DIGITAL MENU', pageW / 2, 208, {
        align: 'center',
      });

      doc.setTextColor(247, 242, 231);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10.5);
      doc.text(publicMenuUrl, pageW / 2, 220, { align: 'center' });

      doc.setTextColor(216, 181, 102);
      doc.setFontSize(10);
      doc.text(
        `${RESTAURANT_INFO.address}  ·  ${RESTAURANT_INFO.hours}`,
        pageW / 2,
        248,
        { align: 'center' }
      );

      doc.save('dar-al-maghrib-menu-qr.pdf');
      showNotice('success', 'QR Code PDF exported successfully.');
    } catch (err) {
      showNotice('error', err.message || 'Failed to generate QR Code PDF.');
    } finally {
      setBusyAction('');
    }
  };

  const handlePrint = () => {
    setBusyAction('print');
    try {
      window.print();
      showNotice('success', 'Print dialog opened for QR Code card.');
    } catch {
      showNotice('error', 'Unable to open the browser print dialog.');
    } finally {
      setBusyAction('');
    }
  };

  const handleCopyUrl = async () => {
    setBusyAction('copy');
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(publicMenuUrl);
      } else {
        const helper = document.createElement('textarea');
        helper.value = publicMenuUrl;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopied(true);
      showNotice('success', 'Public menu URL copied to clipboard.');
    } catch {
      showNotice('error', 'Could not copy the menu URL automatically.');
    } finally {
      setBusyAction('');
    }
  };

  const handleSaveProductionOrigin = (event) => {
    event.preventDefault();
    const cleaned = originInput.trim();
    if (!cleaned) {
      try {
        window.localStorage.removeItem(ADMIN_STORAGE_KEY);
      } catch {}
      setSavedOrigin('');
      showNotice('success', 'Reset to automatic production URL detection.');
      return;
    }

    const validOrigin = normalizeOrigin(cleaned);
    if (!validOrigin) {
      showNotice(
        'error',
        'Please enter a valid deployed HTTPS URL (localhost is not allowed for QR codes).'
      );
      return;
    }

    try {
      window.localStorage.setItem(ADMIN_STORAGE_KEY, validOrigin);
    } catch {}
    setSavedOrigin(validOrigin);
    setOriginInput(validOrigin);
    showNotice('success', `Production domain updated to ${validOrigin}.`);
  };

  const handleResetOrigin = () => {
    try {
      window.localStorage.removeItem(ADMIN_STORAGE_KEY);
    } catch {}
    setSavedOrigin('');
    setOriginInput('');
    showNotice('success', 'Restored automatic production URL.');
  };

  return (
    <section className="dam-qr-section" aria-labelledby="qr-menu-heading">
      <div className="dam-qr-section__header">
        <div>
          <span className="dam-qr-section__eyebrow">Digital Table Experience</span>
          <h2 id="qr-menu-heading" className="dam-qr-section__title">
            QR Code Menu
          </h2>
          <p className="dam-qr-section__subtitle">
            Generate, export, and print high-resolution table QR codes linking guests
            directly to your mobile-ready public menu.
          </p>
        </div>

        <Link to={RESTAURANT_INFO.publicMenuPath} className="dam-qr-section__preview-btn">
          <ExternalLink size={16} aria-hidden="true" />
          <span>Open Public Menu</span>
        </Link>
      </div>

      {statusNotice && (
        <div
          className={`dam-qr-alert dam-qr-alert--${statusNotice.type}`}
          role="status"
          aria-live="polite"
        >
          {statusNotice.type === 'success' ? (
            <CheckCircle2 size={18} aria-hidden="true" />
          ) : (
            <AlertCircle size={18} aria-hidden="true" />
          )}
          <span>{statusNotice.message}</span>
        </div>
      )}

      <div className="dam-qr-grid">
        {/* Printable / Exportable QR Preview Card */}
        <div className="dam-qr-preview-card" id="printable-qr-card">
          <div className="dam-qr-preview-card__inner">
            <div className="dam-qr-preview-card__brand">
              <img
                src="/logo192.png"
                alt={`${RESTAURANT_INFO.name} Logo`}
                className="dam-qr-preview-card__logo"
              />
              <div>
                <h3 className="dam-qr-preview-card__name">{RESTAURANT_INFO.name}</h3>
                <p className="dam-qr-preview-card__tagline">
                  {RESTAURANT_INFO.tagline}
                </p>
              </div>
            </div>

            <div className="dam-qr-preview-card__frame" ref={qrWrapperRef}>
              <QRCodeCanvas
                value={publicMenuUrl}
                size={240}
                bgColor="#FFFFFF"
                fgColor="#0D2419"
                level="H"
                includeMargin
              />
            </div>

            <div className="dam-qr-preview-card__scan-copy">
              <span className="dam-qr-preview-card__scan-label">
                <QrCode size={15} aria-hidden="true" />
                <span>Scan to View Our Digital Menu</span>
              </span>
              <p className="dam-qr-preview-card__url">{publicMenuUrl}</p>
            </div>
          </div>
        </div>

        {/* Controls, Production URL Guard & Export Actions */}
        <div className="dam-qr-controls">
          <div className="dam-qr-panel">
            <h3 className="dam-qr-panel__title">Public Menu Link</h3>
            <p className="dam-qr-panel__desc">
              This QR code opens the public menu directly without login or app
              installation.
            </p>

            <div className="dam-qr-url-box">
              <Globe size={17} aria-hidden="true" />
              <code className="dam-qr-url-box__code">{publicMenuUrl}</code>
            </div>

            {onLocalhost && !savedOrigin && (
              <p className="dam-qr-localhost-note">
                Running locally on <code>localhost</code>: QR generation automatically
                uses the production URL (<code>{DEFAULT_PRODUCTION_ORIGIN}</code>) so
                printed codes never point to localhost. On Netlify, it automatically uses
                your live domain.
              </p>
            )}

            <form className="dam-qr-domain-form" onSubmit={handleSaveProductionOrigin}>
              <label htmlFor="production-origin-input">
                Custom Netlify / Production Domain (Optional)
              </label>
              <div className="dam-qr-domain-form__row">
                <input
                  id="production-origin-input"
                  type="url"
                  placeholder="https://dar-al-maghrib.netlify.app"
                  value={originInput}
                  onChange={(e) => setOriginInput(e.target.value)}
                />
                <Button type="submit" variant="dark" size="sm">
                  Apply URL
                </Button>
                {savedOrigin && (
                  <button
                    type="button"
                    className="dam-qr-reset-btn"
                    onClick={handleResetOrigin}
                    aria-label="Reset custom domain"
                    title="Reset to automatic production URL"
                  >
                    <RotateCcw size={15} />
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="dam-qr-panel">
            <h3 className="dam-qr-panel__title">Export &amp; Print Actions</h3>
            <p className="dam-qr-panel__desc">
              Download ready-to-share table QR assets or print directly for your dining
              tables.
            </p>

            <div className="dam-qr-actions-grid">
              <button
                type="button"
                className="dam-qr-action-btn dam-qr-action-btn--gold"
                onClick={handleDownloadPng}
                disabled={busyAction !== ''}
              >
                {busyAction === 'png' ? (
                  <Loader2 size={18} className="dam-spin" aria-hidden="true" />
                ) : (
                  <Download size={18} aria-hidden="true" />
                )}
                <span>Download QR Code (PNG)</span>
              </button>

              <button
                type="button"
                className="dam-qr-action-btn dam-qr-action-btn--dark"
                onClick={handleDownloadPdf}
                disabled={busyAction !== ''}
              >
                {busyAction === 'pdf' ? (
                  <Loader2 size={18} className="dam-spin" aria-hidden="true" />
                ) : (
                  <FileDown size={18} aria-hidden="true" />
                )}
                <span>Download QR Code (PDF)</span>
              </button>

              <button
                type="button"
                className="dam-qr-action-btn dam-qr-action-btn--outline"
                onClick={handlePrint}
                disabled={busyAction !== ''}
              >
                <Printer size={18} aria-hidden="true" />
                <span>Print QR Code</span>
              </button>

              <button
                type="button"
                className="dam-qr-action-btn dam-qr-action-btn--outline"
                onClick={handleCopyUrl}
                disabled={busyAction !== ''}
              >
                {copied ? (
                  <Check size={18} aria-hidden="true" />
                ) : (
                  <Copy size={18} aria-hidden="true" />
                )}
                <span>{copied ? 'URL Copied!' : 'Copy Menu URL'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default QRCodeMenu;
