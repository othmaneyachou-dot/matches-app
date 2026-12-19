// GTO MangaDex CORS proxy — deploy free on Cloudflare Workers.
// Usage from the app: https://YOUR-WORKER.workers.dev/?url=<encoded MangaDex API URL>
// Only api.mangadex.org is proxied, so nobody can abuse your worker as an open proxy.
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = url.searchParams.get('url');
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (!target) return new Response('Missing ?url=', { status: 400, headers: cors });
    let t;
    try { t = new URL(target); } catch { return new Response('Bad url', { status: 400, headers: cors }); }
    if (!['api.mangadex.org','uploads.mangadex.org'].includes(t.hostname)) return new Response('Only MangaDex allowed', { status: 403, headers: cors });
    const res = await fetch(t.toString(), {
      headers: { 'User-Agent': 'GTO-Manga-Proxy/1.0 (personal app)' },
    });
    const body = await res.arrayBuffer();
    return new Response(body, {
      status: res.status,
      headers: { ...cors, 'Content-Type': res.headers.get('Content-Type') || 'application/json' },
    });
  },
};
