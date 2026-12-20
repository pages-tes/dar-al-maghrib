export const DEFAULT_PRODUCTION_ORIGIN = 'https://dar-al-maghrib.netlify.app';
export const PUBLIC_MENU_PATH = '/menu';
export const ADMIN_STORAGE_KEY = 'dam_production_site_origin';

export const RESTAURANT_INFO = {
  name: 'DAR AL MAGHRIB',
  tagline: 'Authentic Moroccan Cuisine',
  subtitle: 'Discover the taste of Moroccan tradition',
  address: 'Ben Slimane, Morocco',
  phone: '+212 6 00 00 00 00',
  email: 'demo@daralmaghrib.example',
  hours: 'Monday – Sunday · 12:00 PM – 11:00 PM',
  publicMenuPath: PUBLIC_MENU_PATH,
};

export function isLocalHostname(hostname = '') {
  const normalized = hostname.trim().toLowerCase();
  return (
    !normalized ||
    normalized === 'localhost' ||
    normalized === '127.0.0.1' ||
    normalized === '0.0.0.0' ||
    normalized === '::1' ||
    normalized.endsWith('.local')
  );
}

export function normalizeOrigin(rawUrl = '') {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    if (isLocalHostname(parsed.hostname)) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

export function isRunningOnLocalhost() {
  if (typeof window === 'undefined' || !window.location) return false;
  return isLocalHostname(window.location.hostname);
}

/**
 * Resolves the public digital menu URL.
 * Guarantees that QR codes NEVER point to localhost:
 * - On Netlify / production hosts, automatically uses window.location.origin + /menu.
 * - On localhost, uses an optional saved production origin, REACT_APP_SITE_URL,
 *   or the default Netlify production domain.
 */
export function resolveProductionOrigin(customOrigin = '') {
  const normalizedCustom = normalizeOrigin(customOrigin);
  if (normalizedCustom) {
    return normalizedCustom;
  }

  if (
    typeof window !== 'undefined' &&
    window.location &&
    window.location.protocol.startsWith('http') &&
    !isLocalHostname(window.location.hostname)
  ) {
    return window.location.origin;
  }

  const envOrigin = normalizeOrigin(process.env.REACT_APP_SITE_URL || '');
  if (envOrigin) {
    return envOrigin;
  }

  return DEFAULT_PRODUCTION_ORIGIN;
}

export function getPublicMenuUrl(customOrigin = '') {
  const origin = resolveProductionOrigin(customOrigin);
  return `${origin}${PUBLIC_MENU_PATH}`;
}
