// Dịch Anh → Việt bằng Workers AI (binding AI trong wrangler.toml), chạy trên tài khoản Cloudflare của chủ app.
const ALLOW = ['https://toeic.app.local', 'https://toeic-20-tuan.pages.dev', 'http://127.0.0.1:5173', 'http://localhost:5173'];
const MAX = 600;

export async function onRequest({ request, env }) {
  const origin = request.headers.get('Origin') || '';
  const okOrigin = ALLOW.includes(origin) || /^https:\/\/[a-z0-9-]+\.toeic-20-tuan\.pages\.dev$/.test(origin);
  const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', Vary: 'Origin' };
  if (okOrigin) {
    h['Access-Control-Allow-Origin'] = origin;
    h['Access-Control-Allow-Headers'] = 'Content-Type';
    h['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    h['Access-Control-Max-Age'] = '86400';
  }
  const res = (status, body) => new Response(body == null ? null : JSON.stringify(body), { status, headers: h });
  if (request.method === 'OPTIONS') return res(204);
  if (request.method !== 'POST') return res(405, { error: 'method' });
  if (!okOrigin) return res(403, { error: 'origin' }); // chỉ app của bạn gọi được
  if (!env.AI) return res(500, { error: 'ai-not-configured' });

  let body;
  try { body = await request.json(); } catch (e) { return res(400, { error: 'bad-json' }); }
  const text = String((body && body.text) || '').trim();
  if (!text) return res(400, { error: 'empty' });
  if (text.length > MAX) return res(413, { error: 'too-long' });

  try {
    const out = await env.AI.run('@cf/meta/m2m100-1.2b', { text, source_lang: 'english', target_lang: 'vietnamese' });
    return res(200, { text: (out && out.translated_text) || '' });
  } catch (e) {
    return res(502, { error: 'ai-failed' });
  }
}
