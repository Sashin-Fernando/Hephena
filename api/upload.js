// Lets the signed-in owner send files straight from the browser to the Blob store.
import { handleUpload } from '@vercel/blob/client';
import { json, isOwner, sameSite } from '../lib/auth.js';

export async function POST(request) {
  if (!sameSite(request) || !isOwner(request)) return json({ error: 'Sign in again to add work.' }, 401);
  if (!process.env.BLOB_READ_WRITE_TOKEN) return json({ error: 'BLOB_READ_WRITE_TOKEN is missing. Reconnect the Blob store with the read-write token option, then redeploy.' }, 503);
  try {
    const result = await handleUpload({
      request,
      body: await request.json(),
      onBeforeGenerateToken: async pathname => {
        if (!/^work\/[^/]+$/.test(pathname)) throw new Error('Bad file name');
        return {
          allowedContentTypes: ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'video/mp4', 'video/webm'],
          maximumSizeInBytes: 200 * 1024 * 1024,
          addRandomSuffix: true,
        };
      },
    });
    return json(result);
  } catch (e) {
    console.error(e);
    return json({ error: "That file couldn't be accepted." }, 400);
  }
}
