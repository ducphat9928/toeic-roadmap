/* Đồng bộ dữ liệu học giữa các máy (laptop ↔ Android) qua https://toeic-20-tuan.pages.dev/api/sync
 * - Mỗi máy giữ bản riêng trong localStorage; khi đồng bộ: lấy bản máy chủ → GỘP với bản máy → ghi lại.
 * - Gộp kiểu cộng dồn (không mất bài đã làm ở máy nào); thẻ ôn từ lấy bản được ôn gần nhất.
 */
(function () {
  const A = window.App;
  const URL_API = 'https://toeic-20-tuan.pages.dev/api/sync';
  const CFG = 'toeic-sync';
  const cfg = () => { try { return JSON.parse(localStorage.getItem(CFG)) || {}; } catch (e) { return {}; } };
  const setCfg = (patch) => localStorage.setItem(CFG, JSON.stringify(Object.assign(cfg(), patch)));

  /* ---------- so sánh & gộp ---------- */
  function canon(x) { // chuỗi chuẩn hóa: khóa sắp xếp, mảng có id sắp theo id → so sánh không phụ thuộc thứ tự
    if (Array.isArray(x)) {
      const arr = x.map(canon);
      if (x.length && x.every((o) => o && typeof o === 'object' && o.id != null)) arr.sort();
      return '[' + arr.join(',') + ']';
    }
    if (x && typeof x === 'object') return '{' + Object.keys(x).sort().filter((k) => x[k] !== undefined).map((k) => JSON.stringify(k) + ':' + canon(x[k])).join(',') + '}';
    return JSON.stringify(x === undefined ? null : x);
  }
  const pick = (a, b) => (a === undefined ? b : b === undefined ? a : canon(a) >= canon(b) ? a : b); // chọn cố định, 2 máy ra cùng kết quả
  const cmp = (...pairs) => { for (const [a, b] of pairs) { if (a > b) return 1; if (a < b) return -1; } return 0; };
  const newer = (a, b, keyFn) => { if (!a) return b; if (!b) return a; const c = cmp(...keyFn(a, b)); return c > 0 ? a : c < 0 ? b : pick(a, b); };
  const keysOf = (...objs) => [...new Set(objs.flatMap((o) => Object.keys(o || {})))];

  function unionById(L = [], R = [], del, choose) {
    const m = new Map();
    R.forEach((x) => x && m.set(x.id, x));
    L.forEach((x) => { if (!x) return; const y = m.get(x.id); m.set(x.id, y ? (choose ? choose(x, y) : pick(x, y)) : x); });
    // giữ thứ tự của máy hiện tại, mục mới từ máy kia nối vào cuối
    const out = [], seen = new Set();
    [...L, ...R].forEach((x) => { if (x && !seen.has(x.id)) { seen.add(x.id); out.push(m.get(x.id)); } });
    return out.filter((x) => !del[x.id]);
  }
  const trueUnion = (a = {}, b = {}) => { const o = {}; keysOf(a, b).forEach((k) => { o[k] = pick(a[k], b[k]); }); return o; };
  const minDate = (a, b) => (!a ? b : !b ? a : typeof a === 'string' && typeof b === 'string' ? (a < b ? a : b) : pick(a, b));

  function mergePathUnit(a, b) {
    if (!a) return b; if (!b) return a;
    const o = {};
    keysOf(a, b).forEach((k) => {
      const x = a[k], y = b[k];
      if (k === 'attempts') {
        const m = new Map();
        [...(x || []), ...(y || [])].forEach((t) => m.set(canon(t), t));
        o.attempts = [...m.entries()].sort((p, q) => cmp([p[1].date || '', q[1].date || ''], [p[0], q[0]])).map((e) => e[1]);
      } else if (k === 'learned' || k === 'passed') o[k] = minDate(x, y);
      else if (typeof x === 'number' && typeof y === 'number') o[k] = Math.max(x, y);
      else o[k] = pick(x, y);
    });
    return o;
  }

  function merge(L, R) {
    if (!R) return L;
    const rl = L.resetAt || 0, rr = R.resetAt || 0; // "Xóa toàn bộ dữ liệu" ở một máy thì áp dụng cho cả hai
    if (rr > rl) return JSON.parse(JSON.stringify(R));
    if (rl > rr) return L;
    const o = {};
    keysOf(L, R).forEach((k) => { o[k] = pick(L[k], R[k]); });
    const del = o.del = trueUnion(L.del, R.del);

    o.log = {};
    keysOf(L.log, R.log).forEach((d) => { o.log[d] = trueUnion((L.log || {})[d], (R.log || {})[d]); });
    o.deliverables = trueUnion(L.deliverables, R.deliverables);
    o.verbs = trueUnion(L.verbs, R.verbs);

    const cardKey = (a, b) => [[a.t || 0, b.t || 0], [a.due || '', b.due || ''], [a.box || 0, b.box || 0]];
    o.vocab = unionById(L.vocab, R.vocab, del, (a, b) => newer(a, b, cardKey));
    ['errors', 'scores', 'practice', 'paraphrase'].forEach((k) => { o[k] = unionById(L[k], R[k], del); });
    o.wrong = unionById(L.wrong, R.wrong, del, (a, b) => newer(a, b, (x, y) => [[x.t || 0, y.t || 0]])); // câu sai: lấy bản làm gần nhất

    o.lessons = {};
    keysOf(L.lessons, R.lessons).forEach((id) => {
      const a = (L.lessons || {})[id], b = (R.lessons || {})[id];
      if (!a || !b) { o.lessons[id] = a || b; return; }
      const m = trueUnion(a, b);
      m.answers = trueUnion(a.answers, b.answers);
      if (a.done || b.done) m.done = minDate(a.done, b.done);
      o.lessons[id] = m;
    });

    o.path = {};
    keysOf(L.path, R.path).forEach((id) => { o.path[id] = mergePathUnit((L.path || {})[id], (R.path || {})[id]); });

    o.vrev = {};
    const revKey = (a, b) => [[a.t || 0, b.t || 0], [a.last || '', b.last || ''], [(a.r || 0) + (a.w || 0), (b.r || 0) + (b.w || 0)]];
    keysOf(L.vrev, R.vrev).forEach((w) => { o.vrev[w] = newer((L.vrev || {})[w], (R.vrev || {})[w], revKey); });

    o.lookups = {};
    keysOf(L.lookups, R.lookups).forEach((w) => {
      const a = (L.lookups || {})[w], b = (R.lookups || {})[w];
      if (!a || !b) { o.lookups[w] = a || b; return; }
      o.lookups[w] = { term: pick(a.term, b.term), meaning: pick(a.meaning, b.meaning), n: Math.max(a.n || 0, b.n || 0), first: minDate(a.first, b.first), last: (a.last || '') > (b.last || '') ? a.last : b.last };
    });
    if (L.vday && R.vday) {
      if (L.vday.date === R.vday.date) { o.vday = {}; keysOf(L.vday, R.vday).forEach((k) => { o.vday[k] = typeof L.vday[k] === 'number' && typeof R.vday[k] === 'number' ? Math.max(L.vday[k], R.vday[k]) : pick(L.vday[k], R.vday[k]); }); }
      else o.vday = L.vday.date > R.vday.date ? L.vday : R.vday;
    }
    return o;
  }

  /* ---------- gọi máy chủ ---------- */
  let busy = false, again = false, timer = null, lastMsg = '';
  async function call(method, body) {
    const r = await fetch(URL_API, {
      method, cache: 'no-store',
      headers: Object.assign({ 'X-Sync-Key': cfg().key }, body ? { 'Content-Type': 'application/json' } : {}),
      body: body ? JSON.stringify(body) : undefined
    });
    const j = await r.json().catch(() => ({}));
    return { status: r.status, j };
  }

  async function sync(opts = {}) {
    if (!cfg().key) return;
    if (!navigator.onLine) { status('Đang offline — sẽ đồng bộ khi có mạng'); return; }
    if (busy) { again = true; return; }
    busy = true;
    try {
      for (let round = 0; round < 3; round++) {
        const g = await call('GET');
        if (g.status === 401) { status('Sai mã đồng bộ'); setCfg({ bad: true }); return; }
        if (g.status !== 200) throw new Error('HTTP ' + g.status);
        const local = A.state, merged = merge(local, g.j.data);
        const changedLocal = canon(merged) !== canon(local);
        if (changedLocal) A.replaceState(merged, opts.render);
        if (!g.j.data || canon(merged) !== canon(g.j.data)) {
          const p = await call('PUT', { base: g.j.ver, data: merged });
          if (p.status === 409) continue; // máy kia vừa ghi → gộp lại lần nữa
          if (p.status !== 200) throw new Error('HTTP ' + p.status);
          setCfg({ ver: p.j.ver, at: Date.now(), bad: false });
        } else setCfg({ ver: g.j.ver, at: Date.now(), bad: false });
        status('Đã đồng bộ lúc ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + (changedLocal ? ' (đã nhận dữ liệu mới)' : ''));
        if (opts.toast) A.toast(changedLocal ? 'Đã đồng bộ — có dữ liệu mới từ máy khác' : 'Đã đồng bộ');
        return;
      }
      status('Máy chủ đang bận, thử lại sau');
    } catch (e) {
      status('Chưa đồng bộ được (' + e.message + ')');
      if (opts.toast) A.toast('Chưa đồng bộ được — kiểm tra mạng');
    } finally {
      busy = false;
      if (again) { again = false; setTimeout(sync, 500); }
    }
  }
  function status(msg) { lastMsg = msg; const el = document.getElementById('sync-status'); if (el) el.textContent = msg; }
  const soon = (ms = 4000) => { if (!cfg().key) return; clearTimeout(timer); timer = setTimeout(sync, ms); };

  A.onSave = () => soon();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { if (timer) { clearTimeout(timer); timer = null; sync(); } }
    else sync({ render: safeToRender() });
  });
  window.addEventListener('online', () => sync());
  setInterval(() => { if (document.visibilityState === 'visible') sync({ render: safeToRender() }); }, 3 * 60 * 1000);
  // chỉ vẽ lại màn hình khi không đang làm bài (tránh mất câu đang chọn)
  function safeToRender() { return !document.querySelector('.test-bar, [data-in-progress]') && !['unit', 'review'].includes(A.route()) && !/^(listening|reading|speaking|writing|practice)/.test(A.route()); }
  /* Bật đồng bộ không cần gõ mã:
     - link #/settings?sync=<mã> (mở 1 lần trên laptop, mã tự xóa khỏi thanh địa chỉ)
     - app Android: script build ghi mã từ sync-key.txt vào js/sync-preset.json (không có trên web/GitHub) */
  function presetFromLink() {
    const m = /[?&]sync=([a-z0-9-]{12,})/i.exec(location.hash);
    if (!m) return false;
    if (cfg().key !== m[1].toLowerCase()) setCfg({ key: m[1].toLowerCase(), ver: 0, at: 0 });
    history.replaceState(null, '', location.pathname + location.hash.replace(/([?&])sync=[^&]*&?/, '$1').replace(/[?&]$/, ''));
    A.toast('Đã bật đồng bộ trên máy này');
    return true;
  }
  async function presetFromApp() {
    if (cfg().key || !window.AndroidBridge || localStorage.getItem('toeic-sync-off')) return;
    try {
      const r = await fetch('js/sync-preset.json');
      if (!r.ok) return;
      const j = await r.json();
      if (j && typeof j.key === 'string' && j.key.length >= 12) { setCfg({ key: j.key.toLowerCase(), ver: 0, at: 0 }); A.toast('Đã bật đồng bộ'); }
    } catch (e) { /* bản build không kèm mã */ }
  }
  window.addEventListener('DOMContentLoaded', () => setTimeout(async () => { const had = !!cfg().key; presetFromLink(); await presetFromApp(); if (!had && cfg().key) A.render(); sync({ render: true }); }, 300));

  /* ---------- giao diện trong mục Sao lưu ---------- */
  const orig = A.views.settings;
  A.views.settings = function () {
    const c = cfg();
    const when = c.at ? new Date(c.at).toLocaleString('vi-VN') : 'chưa';
    return orig() + `
      <section class="card">
        <h2>Đồng bộ laptop ↔ điện thoại</h2>
        <p class="muted">Nhập cùng một <b>mã đồng bộ</b> trên mọi máy. Dữ liệu tự gộp khi mở app, sau khi làm bài và mỗi 3 phút: ngày học, bài đã pass, điểm, sổ lỗi, từ vựng… không mất phần nào dù học trên máy nào.</p>
        ${c.key
          ? `<p>Trạng thái: <b id="sync-status">${A.esc(lastMsg || ('Lần cuối: ' + when))}</b></p>
             <div class="toolbar">
               <button class="btn" data-action="sync-now">Đồng bộ ngay</button>
               <button class="btn btn-ghost" data-action="sync-off">Tắt đồng bộ trên máy này</button>
             </div>`
          : `<form data-form="sync-key" class="form form-row">
               <input name="key" placeholder="Mã đồng bộ, ví dụ abcde-12345-…" autocomplete="off" autocapitalize="off" spellcheck="false" required>
               <button class="btn">Bật đồng bộ</button>
             </form>`}
      </section>`;
  };
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-action]');
    if (!el) return;
    if (el.dataset.action === 'sync-now') sync({ render: true, toast: true });
    if (el.dataset.action === 'sync-off') { localStorage.removeItem(CFG); localStorage.setItem('toeic-sync-off', '1'); lastMsg = ''; A.render(); A.toast('Đã tắt đồng bộ trên máy này (dữ liệu trên máy vẫn giữ)'); }
  });
  document.addEventListener('submit', (ev) => {
    if (ev.target.dataset.form !== 'sync-key') return;
    ev.preventDefault();
    const key = new FormData(ev.target).get('key').trim().toLowerCase();
    if (key.length < 12) { A.toast('Mã quá ngắn'); return; }
    setCfg({ key, ver: 0, at: 0 }); localStorage.removeItem('toeic-sync-off');
    A.render();
    sync({ render: true, toast: true });
  });

  A.sync = { now: sync, merge, canon };
})();
