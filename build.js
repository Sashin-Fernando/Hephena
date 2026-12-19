// Fills in the site's address so links shared on WhatsApp show a preview picture.
// Vercel provides the address. After adding your own domain, redeploy once to update it.
import { readFileSync, writeFileSync } from 'node:fs';
const file = new URL('./public/index.html', import.meta.url);
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const html = readFileSync(file, 'utf8');
writeFileSync(file, host ? html.replaceAll('__SITE__', 'https://' + host) : html.replace(/^.*__SITE__.*\n/gm, ''));
