// API đồng bộ dữ liệu học: GET lấy bản trên máy chủ, PUT ghi bản đã gộp.
// Bảo vệ bằng mã bí mật SYNC_KEY (header X-Sync-Key). Lưu trong KV (binding TOEIC_SYNC).
const ALLOW = ['https://toeic.app.local', 'https://toeic-20-tuan.pages.dev', 'http://127.0.0.1:5173', 'http://localhost:5173'];
const MAX = 5 * 1024 * 1024;

async function sameKey(a, b) {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))]);
  return crypto.subtle.timingSafeEqual(x, y);
}

export async function onRequest({ request, env }) {
  const origin = request.headers.get('Origin') || '';
  const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', Vary: 'Origin' };
  if (ALLOW.includes(origin) || /^https:\/\/[a-z0-9-]+\.toeic-20-tuan\.pages\.dev$/.test(origin)) {
    h['Access-Control-Allow-Origin'] = origin;
    h['Access-Control-Allow-Headers'] = 'Content-Type, X-Sync-Key';
    h['Access-Control-Allow-Methods'] = 'GET, PUT, OPTIONS';
    h['Access-Control-Max-Age'] = '86400';
  }
  const res = (status, body) => new Response(body == null ? null : JSON.stringify(body), { status, headers: h });
  if (request.method === 'OPTIONS') return res(204);

  const key = request.headers.get('X-Sync-Key') || '';
  if (!env.SYNC_KEY || !env.TOEIC_SYNC) return res(500, { error: 'server-not-configured' });
  if (!key || !(await sameKey(key, env.SYNC_KEY))) return res(401, { error: 'bad-key' });

  const cur = await env.TOEIC_SYNC.get('state', { type: 'json' });
  const ver = cur ? cur.ver : 0;

  if (request.method === 'GET') return res(200, { ver, at: cur ? cur.at : 0, data: cur ? cur.data : null });

  if (request.method === 'PUT') {
    const text = await request.text();
    if (text.length > MAX) return res(413, { error: 'too-large' });
    let body;
    try { body = JSON.parse(text); } catch (e) { return res(400, { error: 'bad-json' }); }
    if (!body || typeof body.data !== 'object' || body.data === null) return res(400, { error: 'bad-body' });
    if (body.base !== ver) return res(409, { error: 'conflict', ver, data: cur ? cur.data : null });
    const next = { ver: ver + 1, at: Date.now(), data: body.data };
    await env.TOEIC_SYNC.put('state', JSON.stringify(next));
    return res(200, { ver: next.ver, at: next.at });
  }
  return res(405, { error: 'method' });
}
