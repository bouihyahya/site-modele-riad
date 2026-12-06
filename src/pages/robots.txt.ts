import type { APIRoute } from 'astro';
import { lien } from '../lien';
import config from '../../client.config.json';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\nSitemap: ${new URL(lien('/sitemap.xml'), import.meta.env.SITE).href}\n`);
