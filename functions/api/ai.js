// AI miễn phí cho cá nhân: Workers AI (binding AI trong wrangler.toml) trên tài khoản Cloudflare của chủ app.
// Dùng để chấm/sửa Writing–Speaking và giải thích câu sai. Giới hạn số lượt mỗi ngày (đếm trong KV)
// để luôn nằm trong hạn mức miễn phí của Workers AI (10.000 neurons/ngày, dùng chung với API dịch).
const ALLOW = ['https://toeic.app.local', 'https://toeic-20-tuan.pages.dev', 'http://127.0.0.1:5173', 'http://localhost:5173'];
const MODELS = ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/meta/llama-3.1-8b-instruct-fast', '@cf/meta/llama-3.1-8b-instruct'];
const DAY_LIMIT = 40;
// Hết lượt Workers AI (hoặc lỗi) → chuyển sang Gemini (key miễn phí, lưu thành secret GEMINI_API_KEY trên Cloudflare)
const GEMINI_MODELS = ['gemini-3.5-flash', 'gemini-flash-latest', 'gemini-flash-lite-latest'];
const GEMINI_DAY_LIMIT = 300;
const MAX_SYSTEM = 3000, MAX_USER = 9000;

export async function onRequest({ request, env }) {
  const origin = request.headers.get('Origin') || '';
  const okOrigin = ALLOW.includes(origin) || /^https:\/\/[a-z0-9-]+\.toeic-20-tuan\.pages\.dev$/.test(origin);
  const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', Vary: 'Origin' };
  if (okOrigin) {
    h['Access-Control-Allow-Origin'] = origin;
    h['Access-Control-Allow-Headers'] = 'Content-Type';
    h['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    h['Access-Control-Max-Age'] = '86400';
  }
  const res = (status, body) => new Response(body == null ? null : JSON.stringify(body), { status, headers: h });
  if (request.method === 'OPTIONS') return res(204);
  if (request.method !== 'POST' && request.method !== 'GET') return res(405, { error: 'method' });
  const isUsage = request.method === 'GET' && new URL(request.url).searchParams.get('usage') != null;
  if (!okOrigin && !isUsage) return res(403, { error: 'origin' }); // chỉ app của bạn gọi được (xem số lượt thì ai cũng được)
  const day = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); // ngày giờ Việt Nam
  const KV = env.TOEIC_SYNC;
  const count = async (k) => (KV ? Number(await KV.get(k + day)) || 0 : 0);
  const usage = (cf, gm) => ({ cf: { used: Math.min(cf, DAY_LIMIT), limit: DAY_LIMIT, on: !!env.AI }, gemini: { used: Math.min(gm, GEMINI_DAY_LIMIT), limit: GEMINI_DAY_LIMIT, on: !!env.GEMINI_API_KEY } });
  if (request.method === 'GET') {
    if (!isUsage) return res(405, { error: 'method' });
    return res(200, usage(await count('ai-count:'), await count('ai-gemini:')));
  }
  if (!env.AI && !env.GEMINI_API_KEY) return res(500, { error: 'ai-not-configured' });

  let body;
  try { body = await request.json(); } catch (e) { return res(400, { error: 'bad-json' }); }
  const system = String((body && body.system) || '').trim();
  const user = String((body && body.user) || '').trim();
  if (!user) return res(400, { error: 'empty' });
  if (system.length > MAX_SYSTEM || user.length > MAX_USER) return res(413, { error: 'too-long' });

  const bump = async (k, n) => { if (KV) await KV.put(k + day, String(n + 1), { expirationTtl: 3 * 86400 }); };
  const used = await count('ai-count:'), gUsed = env.GEMINI_API_KEY ? await count('ai-gemini:') : 0;
  const total = DAY_LIMIT + (env.GEMINI_API_KEY ? GEMINI_DAY_LIMIT : 0);

  // 1) Workers AI của Cloudflare
  if (env.AI && used < DAY_LIMIT) {
    const messages = (system ? [{ role: 'system', content: system }] : []).concat([{ role: 'user', content: user }]);
    for (const model of MODELS) {
      try {
        const out = await env.AI.run(model, { messages, max_tokens: 1500, temperature: 0.2 });
        let text = '';
        if (out && typeof out.response === 'string') text = out.response;
        else if (out && out.response != null) text = JSON.stringify(out.response);
        else if (out && out.choices && out.choices[0] && out.choices[0].message) text = out.choices[0].message.content || '';
        if (!text.trim()) continue;
        await bump('ai-count:', used);
        return res(200, { text, model, used: used + 1 + gUsed, limit: total, usage: usage(used + 1, gUsed) });
      } catch (e) { /* model không chạy được → thử model kế tiếp */ }
    }
  }
  // 2) Gemini (dự phòng)
  if (env.GEMINI_API_KEY && gUsed < GEMINI_DAY_LIMIT) {
    const body = {
      contents: [{ role: 'user', parts: [{ text: user }] }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 1500, thinkingConfig: { thinkingBudget: 0 } }
    };
    if (system) body.systemInstruction = { parts: [{ text: system }] };
    for (const model of GEMINI_MODELS) {
      try {
        let r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY }, body: JSON.stringify(body)
        });
        if (r.status === 400 && body.generationConfig.thinkingConfig) { // model cũ không nhận thinkingConfig
          const b2 = JSON.parse(JSON.stringify(body)); delete b2.generationConfig.thinkingConfig;
          r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
            method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY }, body: JSON.stringify(b2)
          });
        }
        if (!r.ok) continue;
        const j = await r.json();
        const text = ((((j.candidates || [])[0] || {}).content || {}).parts || []).map((p) => p.text || '').join('');
        if (!text.trim()) continue;
        await bump('ai-gemini:', gUsed);
        return res(200, { text, model, used: Math.min(used, DAY_LIMIT) + gUsed + 1, limit: total, usage: usage(used, gUsed + 1) });
      } catch (e) { /* thử model kế tiếp */ }
    }
  }
  if (used >= DAY_LIMIT && (!env.GEMINI_API_KEY || gUsed >= GEMINI_DAY_LIMIT)) return res(429, { error: 'daily-limit', limit: total, usage: usage(used, gUsed) });
  return res(502, { error: 'ai-failed' });
}
