// The one place that says where the site is served.
// Default: https://ferrum.brainrack.dev/. Both can be passed as environment variables at build time.
export const SITE_ORIGIN = process.env.SITE_ORIGIN ?? 'https://ferrum.brainrack.dev';
export const SITE_BASE = process.env.SITE_BASE ?? '/';
export const SITE_URL = SITE_ORIGIN.replace(/\/$/, '') + SITE_BASE;
