// One owner, one password. The password lives in the ADMIN_PASSWORD setting on Vercel, never in this code.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const DAYS = 14;
const NAME = '__Host-hephena';
const same = (a, b) => timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());

export const json = (data, status = 200, headers = {}) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store', ...headers } });

export function password() {
  const p = process.env.ADMIN_PASSWORD || '';
  return p.length >= 12 ? p : null;
}
const sign = (exp, p) => createHmac('sha256', p).update('hephena-session:' + exp).digest('base64url');

export const correct = given => { const p = password(); return Boolean(p) && typeof given === 'string' && same(given, p); };

export function sessionCookie() {
  const exp = Date.now() + DAYS * 864e5;
  return `${NAME}=${exp}.${sign(exp, password())}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Strict`;
}
export const clearCookie = `${NAME}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict`;

export function isOwner(request) {
  const p = password();
  const raw = (request.headers.get('cookie') || '').split(/;\s*/).find(c => c.startsWith(NAME + '='));
  if (!p || !raw) return false;
  const [exp, sig] = raw.slice(NAME.length + 1).split('.');
  return /^\d+$/.test(exp || '') && Number(exp) > Date.now() && Boolean(sig) && same(sig, sign(exp, p));
}

// Changes are only accepted from this site's own pages.
export function sameSite(request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  try { return Boolean(origin) && new URL(origin).host === host; } catch { return false; }
}
