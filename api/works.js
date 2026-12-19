// The list of work. Files and list are both kept in your Vercel Blob store.
import { get, put, del } from '@vercel/blob';
import { json, isOwner, sameSite } from '../lib/auth.js';

const FILE = 'data/works.json';
const TYPES = ['Web design and development', 'Graphic design', 'Video editing'];
const ready = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

async function read() {
  const r = await get(FILE, { access: 'public', useCache: false });
  if (!r || r.statusCode !== 200) return { v: 0, items: [] };
  return JSON.parse(await new Response(r.stream).text());
}

const text = (s, n) => String(s ?? '').trim().slice(0, n);
const size = n => Math.min(20000, Math.max(1, Math.round(Number(n)) || 1));
function clean(w) {
  const u = new URL(w.url);
  if (u.protocol !== 'https:' || !u.hostname.endsWith('.public.blob.vercel-storage.com') || !u.pathname.startsWith('/work/')) throw new Error('Unknown file address');
  const out = { url: u.origin + u.pathname, kind: w.kind === 'video' ? 'video' : 'image', title: text(w.title, 80) || 'Untitled', type: TYPES.includes(w.type) ? w.type : TYPES[1], w: size(w.w), h: size(w.h) };
  if (/^https:\/\//.test(w.link || '')) out.link = text(w.link, 500);
  return out;
}

export async function GET(request) {
  if (!ready()) return json({ v: 0, items: [] });
  try {
    const list = await read();
    return json(list, 200, isOwner(request) ? {} : { 'Cache-Control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=600', Vary: 'Cookie' });
  } catch (e) {
    console.error(e);
    return json({ error: "The work couldn't be loaded." }, 502);
  }
}

export async function PUT(request) {
  if (!sameSite(request) || !isOwner(request)) return json({ error: 'Sign in again to change your work.' }, 401);
  let items, v;
  try {
    const body = await request.json();
    v = body.v;
    if (!Array.isArray(body.items) || body.items.length > 500) throw new Error('Bad list');
    items = body.items.map(clean);
  } catch {
    return json({ error: "That change couldn't be read. Reload the page and try again." }, 400);
  }
  try {
    const old = await read();
    if (old.v !== v) return json({ error: 'Your work was changed in another tab. Reload the page and try again.' }, 409);
    const next = { v: v + 1, items };
    await put(FILE, JSON.stringify(next), { access: 'public', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json', cacheControlMaxAge: 60 });
    const kept = new Set(items.map(w => w.url));
    const gone = old.items.map(w => w.url).filter(u => !kept.has(u));
    if (gone.length) await del(gone).catch(e => console.error(e));
    return json(next);
  } catch (e) {
    console.error(e);
    return json({ error: "That didn't save. Check that your Blob store is connected to this project." }, 502);
  }
}
