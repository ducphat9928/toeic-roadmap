// AI miễn phí cho cá nhân: Workers AI (binding AI trong wrangler.toml) trên tài khoản Cloudflare của chủ app.
// Dùng để chấm/sửa Writing–Speaking và giải thích câu sai. Giới hạn số lượt mỗi ngày (đếm trong KV)
// để luôn nằm trong hạn mức miễn phí của Workers AI (10.000 neurons/ngày, dùng chung với API dịch).
const ALLOW = ['https://toeic.app.local', 'https://toeic-20-tuan.pages.dev', 'http://127.0.0.1:5173', 'http://localhost:5173'];
const MODELS = ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/meta/llama-3.1-8b-instruct-fast', '@cf/meta/llama-3.1-8b-instruct'];
const DAY_LIMIT = 40;
const MAX_SYSTEM = 3000, MAX_USER = 9000;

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
  const system = String((body && body.system) || '').trim();
  const user = String((body && body.user) || '').trim();
  if (!user) return res(400, { error: 'empty' });
  if (system.length > MAX_SYSTEM || user.length > MAX_USER) return res(413, { error: 'too-long' });

  // đếm lượt theo ngày giờ Việt Nam
  const day = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  const kvKey = 'ai-count:' + day;
  let used = 0;
  if (env.TOEIC_SYNC) {
    used = Number(await env.TOEIC_SYNC.get(kvKey)) || 0;
    if (used >= DAY_LIMIT) return res(429, { error: 'daily-limit', limit: DAY_LIMIT });
  }

  const messages = (system ? [{ role: 'system', content: system }] : []).concat([{ role: 'user', content: user }]);
  for (const model of MODELS) {
    try {
      const out = await env.AI.run(model, { messages, max_tokens: 1500, temperature: 0.2 });
      let text = '';
      if (out && typeof out.response === 'string') text = out.response;
      else if (out && out.response != null) text = JSON.stringify(out.response);
      else if (out && out.choices && out.choices[0] && out.choices[0].message) text = out.choices[0].message.content || '';
      if (!text.trim()) continue;
      if (env.TOEIC_SYNC) await env.TOEIC_SYNC.put(kvKey, String(used + 1), { expirationTtl: 3 * 86400 });
      return res(200, { text, model, used: used + 1, limit: DAY_LIMIT });
    } catch (e) { /* model không chạy được → thử model kế tiếp */ }
  }
  return res(502, { error: 'ai-failed' });
}
