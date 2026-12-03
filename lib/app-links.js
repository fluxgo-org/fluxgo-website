/** Shared values for iOS universal links and Android app links. */
export const APPLE_APP_ID = 'TL4T5M464F.in.fluxgo.app';
export const ANDROID_PACKAGE = 'in.fluxgo.app';

/**
 * SHA-256 fingerprints of the Android signing certificates.
 * 1. The certificate that phones see on builds installed from Google Play (Play app signing, previous key).
 *    The Play page shows a newer "In use" quantum-ready key (1D:FA…), but phones do not get it yet (2026-12-03).
 * 2. Upload key (local release builds that do not come from Play).
 * C7:AE… (listed before 2026-12-03) is not a Fluxgo key; it was removed.
 */
export const ANDROID_CERT_FINGERPRINTS = [
  '3D:D1:AC:B0:EE:09:FE:A0:5E:74:49:06:16:50:0C:9F:9A:B4:84:88:A6:A8:FB:2A:9F:AD:BA:30:03:9F:53:06',
  'A7:E9:22:8E:A3:44:82:76:55:78:BA:41:DC:6C:DD:C9:51:43:8C:9B:04:7C:F5:1D:F0:38:BC:51:F0:EB:70:8D'
];

/** Paths that open the app. Keep these in sync with the app intent filters and +native-intent. */
export const APP_LINK_PATHS = ['/ride/*', '/open/ride/*', '/r/*', '/open/r/*'];

/**
 * Paths that open the app only from go.fluxgo.in. Partner poster pages (/d/<code>) on www.fluxgo.in always open
 * in the browser; the page's "Open app" link goes to go.fluxgo.in/d/<code>, which opens the app.
 */
export const GO_HOST_APP_LINK_PATHS = ['/d/*'];

/** iOS universal link paths for a request host. */
export function appLinkPathsFor(host = '') {
  const name = String(host).toLowerCase().split(':')[0];
  return name.startsWith('go.') ? [...APP_LINK_PATHS, ...GO_HOST_APP_LINK_PATHS] : APP_LINK_PATHS;
}

const PUBLIC_ID = /^TRP-?[0-9A-HJKMNP-TV-Z]{10}$/i;

/** Return the canonical public ride ID (no hyphen, upper case) or null. */
export function normalizeRideId(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!PUBLIC_ID.test(trimmed)) return null;
  return trimmed.replace('-', '').toUpperCase();
}

/** Return an invite code (3 to 12 letters and digits, upper case) or null. */
export function normalizeInviteCode(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim().toUpperCase();
  return /^[A-Z0-9]{3,12}$/.test(trimmed) ? trimmed : null;
}

/** Pick the store or web target for a device that does not have the app. */
export function deviceKind(userAgent = '') {
  const ua = userAgent.toLowerCase();
  if (/iphone|ipad|ipod/.test(ua) || (ua.includes('macintosh') && ua.includes('mobile'))) return 'ios';
  if (ua.includes('android')) return 'android';
  return 'desktop';
}
