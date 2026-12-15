/* Tra từ khi đang làm bài: bôi chọn một từ (máy tính: bấm đúp · điện thoại: nhấn giữ) → bảng nghĩa ở cuối màn hình.
 * 1) Từ điển trong máy: 600 từ TOEIC + từ vựng của bạn + động từ bất quy tắc (dùng được khi offline).
 * 2) Không có trong máy → dịch bằng Workers AI trên Cloudflare (cần mạng). Có nút "Dịch cả câu".
 */
(function () {
  const A = window.App, P = window.PLAN;
  const API = 'https://toeic-20-tuan.pages.dev/api/translate';
  const CACHE = 'toeic-dict-cache';

  /* ---------- từ điển trong máy ---------- */
  let dict = null;
  function build() {
    dict = new Map();
    const add = (term, e) => { const k = term.toLowerCase().trim(); if (k && !dict.has(k)) dict.set(k, e); };
    (window.VOCAB600 || []).forEach((t) => t.words.forEach(([term, pos, meaning, col]) => add(term, { term, pos, meaning, col, topic: t.topic })));
    (P.seedVocab || []).forEach((v) => add(v[0], { term: v[0], meaning: v[1], topic: v[2] }));
    (P.verbs || []).forEach(([v0, v2, v3, mean]) => add(v0, { term: v0, pos: 'v', meaning: mean, forms: `${v0} – ${v2} – ${v3}` }));
    irr = new Map();
    (P.verbs || []).forEach(([v0, v2, v3]) => [v2, v3].flatMap((x) => x.split('/')).forEach((f) => { if (f && f !== v0) irr.set(f.toLowerCase(), v0); }));
  }
  let irr;
  function userVocab(k) {
    const v = (A.state.vocab || []).find((x) => x.term.toLowerCase() === k);
    return v ? { term: v.term, meaning: v.meaning, topic: v.topic, mine: true } : null;
  }
  function candidates(w) { // dạng gốc có thể có của từ (submitted → submit, companies → company…)
    const c = [w];
    const push = (x) => { if (x && x.length > 1 && !c.includes(x)) c.push(x); };
    if (irr.has(w)) push(irr.get(w));
    if (/'s$/.test(w)) push(w.slice(0, -2));
    if (/ies$/.test(w)) push(w.slice(0, -3) + 'y');
    if (/(ses|xes|zes|ches|shes)$/.test(w)) push(w.slice(0, -2));
    if (/s$/.test(w) && !/ss$/.test(w)) push(w.slice(0, -1));
    if (/ied$/.test(w)) push(w.slice(0, -3) + 'y');
    if (/ed$/.test(w)) { push(w.slice(0, -2)); push(w.slice(0, -1)); if (/([b-df-hj-np-tv-z])\1ed$/.test(w)) push(w.slice(0, -3)); }
    if (/ing$/.test(w)) { push(w.slice(0, -3)); push(w.slice(0, -3) + 'e'); if (/([b-df-hj-np-tv-z])\1ing$/.test(w)) push(w.slice(0, -4)); }
    if (/ily$/.test(w)) push(w.slice(0, -3) + 'y');
    if (/ly$/.test(w)) push(w.slice(0, -2));
    if (/ier$/.test(w)) push(w.slice(0, -3) + 'y');
    if (/iest$/.test(w)) push(w.slice(0, -4) + 'y');
    if (/er$/.test(w)) { push(w.slice(0, -2)); push(w.slice(0, -1)); }
    if (/est$/.test(w)) push(w.slice(0, -3));
    return c;
  }
  function local(phrase) {
    if (!dict) build();
    const k = phrase.toLowerCase().replace(/[’']/g, "'").replace(/^[^a-z]+|[^a-z]+$/g, '');
    if (!k) return null;
    for (const c of k.includes(' ') ? [k] : candidates(k)) {
      const e = userVocab(c) || dict.get(c);
      if (e) return Object.assign({ base: c }, e);
    }
    // từ điển dịch sẵn cho mọi từ trong bài của app (dùng được offline)
    const X = window.DICT_EXTRA || {};
    if (!k.includes(' ')) for (const c of candidates(k)) if (X[c]) return { term: c, base: c, meaning: X[c], machine: true };
    // cụm từ trong từ điển có chứa từ này (vd "deadline" → "meet the deadline")
    if (!k.includes(' ')) {
      const rel = [];
      for (const [t, e] of dict) if (t.includes(' ') && t.split(' ').some((x) => candidates(k).includes(x))) { rel.push(e); if (rel.length >= 3) break; }
      if (rel.length) return { term: k, related: rel };
    }
    return null;
  }

  /* ---------- dịch online (có lưu tạm) ---------- */
  const cache = () => { try { return JSON.parse(localStorage.getItem(CACHE)) || {}; } catch (e) { return {}; } };
  async function online(text) {
    const c = cache(), key = text.toLowerCase();
    if (c[key]) return c[key];
    if (!navigator.onLine) throw new Error('offline');
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    if (!j.text) throw new Error('empty');
    const keys = Object.keys(c); if (keys.length > 400) keys.slice(0, 100).forEach((k) => delete c[k]);
    c[key] = j.text; localStorage.setItem(CACHE, JSON.stringify(c));
    return j.text;
  }

  /* ---------- giao diện ---------- */
  const esc = A.esc;
  let box = null, cur = null;
  function ensureBox() {
    if (box) return box;
    box = document.createElement('div');
    box.id = 'lookup'; box.setAttribute('role', 'dialog'); box.hidden = true;
    document.body.appendChild(box);
    return box;
  }
  function sentenceOf(sel) { // câu chứa từ được chọn
    const node = sel.anchorNode && (sel.anchorNode.nodeType === 3 ? sel.anchorNode.parentElement : sel.anchorNode);
    const block = node && node.closest('p, li, td, label, .q-text, .passage, .why, .opt, div');
    const text = block ? block.textContent.replace(/\s+/g, ' ').trim() : '';
    const word = sel.toString().trim();
    const parts = text.split(/(?<=[.!?])\s+/);
    return (parts.find((s) => s.includes(word)) || text).slice(0, 500);
  }
  function render(st) {
    const b = ensureBox();
    const e = st.entry;
    let body = '';
    if (e && e.meaning) {
      body = `<div class="lk-mean">${esc(e.meaning)}</div>
        ${e.forms ? `<div class="lk-sub">${esc(e.forms)}</div>` : ''}
        ${e.col ? `<div class="lk-sub">Cụm hay gặp: <b>${esc(e.col)}</b></div>` : ''}
        ${e.base && e.base !== st.word.toLowerCase() ? `<div class="lk-sub">Dạng gốc: ${esc(e.base)}</div>` : ''}
        ${e.machine ? '<div class="lk-sub">Dịch máy, có thể chưa sát nghĩa trong câu; bấm “Dịch cả câu” để hiểu ngữ cảnh.</div>' : ''}
        ${e.topic ? `<div class="lk-sub">Chủ đề: ${esc(e.topic)}${e.mine ? ' · trong bộ thẻ của bạn' : ''}</div>` : ''}`;
    } else if (st.online) body = `<div class="lk-mean">${esc(st.online)}</div><div class="lk-sub">Dịch máy, có thể chưa sát nghĩa trong câu.</div>`;
    else if (st.loading) body = '<div class="lk-sub">Đang tra…</div>';
    else if (st.error) body = `<div class="lk-sub">${st.error === 'offline' ? 'Từ này chưa có trong từ điển máy; cần mạng để dịch.' : 'Chưa tra được, thử lại sau.'}</div>`;
    if (e && e.related) body += `<div class="lk-sub">Cụm liên quan: ${e.related.map((r) => `<b>${esc(r.term)}</b> (${esc(r.meaning)})`).join(' · ')}</div>`;
    b.innerHTML = `<div class="lk-head"><div><span class="lk-word">${esc(st.word)}</span>${e && e.pos ? ` <span class="lk-pos">${esc(e.pos)}</span>` : ''}</div>
        <button class="lk-x" data-lk="close" aria-label="Đóng">×</button></div>
      ${body}
      ${st.sentence && st.sent ? `<div class="lk-sent"><div class="lk-sub">${esc(st.sentence)}</div><div>${esc(st.sent)}</div></div>` : ''}
      ${st.sentLoading ? '<div class="lk-sub">Đang dịch câu…</div>' : ''}
      <div class="lk-actions">
        <button class="btn btn-sm btn-ghost" data-lk="say">Nghe</button>
        ${st.sentence && !st.sent && !st.sentLoading ? '<button class="btn btn-sm btn-ghost" data-lk="sent">Dịch cả câu</button>' : ''}
      </div>
      ${st.n ? `<div class="lk-mem">${st.n === 1 ? (st.added ? 'Đã lưu vào thẻ ôn. Lần sau gặp lại, từ này có gạch chân chấm để bạn tự nhớ nghĩa trước khi tra.' : 'Từ này đã có trong thẻ ôn của bạn.') : `Bạn đã tra từ này <b>${st.n} lần</b>. Thẻ của từ được đưa về ôn lại ngay hôm nay.`}</div>` : ''}`;
    b.hidden = false;
  }
  /* ---------- ghi nhớ từ đã tra ---------- */
  const lk = () => (A.state.lookups = A.state.lookups || {});
  function remember(st) {
    const e = st.entry && st.entry.meaning ? st.entry : null;
    const meaning = e ? (e.col ? `${e.meaning} · ${e.col}` : e.meaning) : st.online;
    if (!meaning) return;
    const term = (e ? e.term : st.word).toLowerCase(), key = (e && e.base) || term, t = A.today();
    const r = lk()[key] || { term, meaning, n: 0, first: t };
    r.n++; r.last = t; r.meaning = meaning; lk()[key] = r; st.n = r.n;
    if (!A.state.vocab.some((v) => v.term.toLowerCase() === term)) {
      A.state.vocab.push({ id: A.uid(), term, meaning, topic: (e && e.topic) || 'Tra khi làm bài', box: 0, due: null });
      st.added = true;
    } else { // tra lại từ đã có trong thẻ → đưa về hộp đầu để ôn lại sớm
      const v = A.state.vocab.find((x) => x.term.toLowerCase() === term);
      if (r.n > 1 && v) {
        v.box = 0; v.due = t; v.t = Date.now();
        const R = A.state.vrev && A.state.vrev[term];
        if (R) { R.b = 0; R.due = t; R.t = Date.now(); }
      }
    }
    seen = null; A.save();
  }

  async function open(word, sentence) {
    word = word.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '');
    if (!word || word.length > 60) return;
    const st = cur = { word, sentence: sentence && sentence !== word ? sentence : '', entry: local(word) };
    if (!st.entry || !st.entry.meaning) {
      st.loading = true; render(st);
      try { st.online = await online(word); } catch (e) { st.error = e.message; }
      st.loading = false;
      if (cur !== st) return;
    }
    remember(st);
    render(st);
  }
  function close() { if (box) box.hidden = true; cur = null; }

  document.addEventListener('click', async (ev) => {
    const t = ev.target.closest('[data-lk]');
    if (!t || !cur) return;
    const st = cur, a = t.dataset.lk;
    if (a === 'close') close();
    if (a === 'say' && A.kit) A.kit.playSeq([{ text: st.word, g: 'N' }]);
    if (a === 'sent') {
      st.sentLoading = true; render(st);
      try { st.sent = await online(st.sentence); } catch (e) { st.sent = e.message === 'offline' ? 'Cần mạng để dịch cả câu.' : 'Chưa dịch được, thử lại sau.'; }
      st.sentLoading = false; if (cur === st) render(st);
    }
  });
  document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') close(); });

  // bôi chọn từ trong nội dung bài (không tính ô nhập, nút, menu)
  let timer = null;
  document.addEventListener('selectionchange', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const sel = window.getSelection();
      const text = sel ? sel.toString().trim() : '';
      if (!text || text.split(/\s+/).length > 4 || !/[A-Za-z]/.test(text) || /[À-ỹđĐ]/.test(text)) return;
      const node = sel.anchorNode && (sel.anchorNode.nodeType === 3 ? sel.anchorNode.parentElement : sel.anchorNode);
      if (!node || !node.closest('#view') || node.closest('input, textarea, select, button, .sidebar, #lookup')) return;
      if (cur && cur.word.toLowerCase() === text.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '').toLowerCase()) return;
      open(text, sentenceOf(sel));
    }, 350);
  });
  window.addEventListener('hashchange', close);
  window.addEventListener('hashchange', () => {
    if (localStorage.getItem('toeic-lookup-hint') || !/^#\/(unit|listen|read|lesson|review)/.test(location.hash)) return;
    localStorage.setItem('toeic-lookup-hint', '1');
    setTimeout(() => A.toast(window.AndroidBridge || 'ontouchstart' in window ? 'Mẹo: nhấn giữ vào một từ để tra nghĩa' : 'Mẹo: bấm đúp vào một từ để tra nghĩa'), 600);
  });

  /* ---------- gặp lại từ đã tra: gạch chân chấm ---------- */
  let seen = null;
  const seenSet = () => {
    if (seen) return seen;
    seen = new Set();
    Object.entries(A.state.lookups || {}).forEach(([k, r]) => { seen.add(k); if (r.term) seen.add(r.term); });
    return seen;
  };
  const SKIP = 'input, textarea, select, button, script, style, .sidebar, #lookup, .seen-word, .page-title, .crumbs, .rv-word, .flash-term, .lk-word, h1, h2, .badge, .vocab-table';
  function markSeen() {
    const S = seenSet();
    if (!S.size) return;
    if (!dict) build();
    const root = document.getElementById('view');
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (/[A-Za-z]{3}/.test(n.nodeValue) && !(n.parentElement && n.parentElement.closest(SKIP)) ? 1 : 2) });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      const txt = n.nodeValue, re = /[A-Za-z][A-Za-z'’-]*/g; let m, last = 0, frag = null;
      while ((m = re.exec(txt))) {
        const w = m[0].toLowerCase();
        if (w.length < 3 || !candidates(w).some((c) => S.has(c))) continue;
        frag = frag || document.createDocumentFragment();
        frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        const sp = document.createElement('span'); sp.className = 'seen-word'; sp.title = 'Bạn đã từng tra từ này'; sp.textContent = m[0];
        frag.appendChild(sp); last = m.index + m[0].length;
      }
      if (frag) { frag.appendChild(document.createTextNode(txt.slice(last))); n.parentNode.replaceChild(frag, n); }
    });
  }
  let markTimer = null;
  window.addEventListener('DOMContentLoaded', () => {
    const v = document.getElementById('view');
    if (!v) return;
    new MutationObserver(() => { clearTimeout(markTimer); markTimer = setTimeout(markSeen, 60); }).observe(v, { childList: true, subtree: true });
    markSeen();
  });

  A.lookup = { open, local, markSeen };
})();
