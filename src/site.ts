export const production = process.env.PRODUCTION === 'true';

/** Turns "/mission" into an address that works on both the preview and the real domain. */
export const url = (path: string) =>
  (import.meta.env.BASE_URL.replace(/\/$/, '') + path) || '/';

export const canadaHelps = 'https://www.canadahelps.org/en/dn/97777?v2=true';
