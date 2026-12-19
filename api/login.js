import { json, password, correct, sessionCookie, clearCookie, isOwner, sameSite } from '../lib/auth.js';

export async function GET(request) {
  return json({ owner: isOwner(request) });
}

export async function POST(request) {
  if (!sameSite(request)) return json({ error: 'Open the sign-in page on your own site and try again.' }, 403);
  if (!password()) return json({ error: 'Add an ADMIN_PASSWORD of at least 12 characters in your Vercel project settings, then redeploy.' }, 503);
  const body = await request.json().catch(() => ({}));
  if (!correct(body?.password)) {
    await new Promise(r => setTimeout(r, 1200));
    return json({ error: "That password isn't right." }, 401);
  }
  return json({ owner: true }, 200, { 'Set-Cookie': sessionCookie() });
}

export async function DELETE(request) {
  if (!sameSite(request)) return json({ error: 'Not allowed.' }, 403);
  return json({ owner: false }, 200, { 'Set-Cookie': clearCookie });
}
