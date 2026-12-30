import { production } from '../site';

export const GET = () =>
  new Response(
    production
      ? 'User-agent: *\nAllow: /\n\nSitemap: https://chthc.org/sitemap.xml\n'
      : 'User-agent: *\nDisallow: /\n',
  );
