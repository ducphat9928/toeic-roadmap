'use strict';
/* Bổ sung để học hiệu quả hơn (miễn phí, dùng cá nhân):
 * 1) Làm lại câu sai (#/redo): câu sai ở mọi bài tự vào hàng đợi, hỏi lại sau 1 → 3 → 7 → 14 ngày; đúng 4 lần liên tiếp là thuộc.
 * 2) Thống kê & điểm ước tính: đầu trang Điểm thi thử (% đúng, tốc độ từng Part, chuyên đề yếu nhất).
 * 3) AI miễn phí (Workers AI trên Cloudflare của bạn, /api/ai): giải thích câu sai; chấm Writing/Speaking khi không có API key Claude.
 * 4) Giao diện tối, cỡ chữ; nhắc học hằng ngày (app Android).
 */
(function () {
  const A = window.App, K = A && A.kit, C = window.CONTENT, D = window.PATHDATA;
  if (!A || !K || !C) return;
  const { esc, nl } = A;
  const { LET, pctOf } = K;
  const B = window.AndroidBridge;
  const bridge = (name) => !!B && typeof B[name] === 'function';
  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const passageHtml = (g) => (g.text
    ? `<div class="passage">${nl(g.text).replace(/\[(\d)\]/g, '<b class="blank">___(<span>$1</span>)___</b>')}</div>`
    : g.docs ? g.docs.map((d) => `<div class="passage">${nl(d)}</div>`).join('') : '');

  /* =================== Phân loại câu hỏi theo Part / chuyên đề =================== */
  const BANK_TOPIC = new Map();
  if (D && D.banks) {
    const title = {};
    (D.units || []).forEach((u) => ((u.test && u.test.src) || []).forEach((s) => { if (s.from === 'bank' && !title[s.id]) title[s.id] = u.title; }));
    Object.entries(D.banks).forEach(([id, list]) => list.forEach((q) => BANK_TOPIC.set(q.q, id === 'para' ? 'Paraphrase' : (title[id] || id))));
  }
  const P5_TOPIC = new Map((C.reading.p5 || []).map((q) => [q.q, q.topic]));
  const isVocabQ = (q) => /nghĩa là gì\?|^Từ nào có nghĩa|^Điền từ vào cụm/.test(q || '');
  function partOf(g, it) {
    if (g.part) return g.part;
    if (g.audio) {
      if (g.photo) return 'P1';
      if (g.items.length === 1 && !it.q) return 'P2';
      return /(^|\n)(Man|Woman):/.test(g.transcript || '') ? 'P3' : 'P4';
    }
    if (g.text) return 'P6';
    if (g.docs) return 'P7';
    if (isVocabQ(it.q)) return 'V';
    if (BANK_TOPIC.get(it.q) === 'Paraphrase') return 'P7';
    return 'P5';
  }
  const topicOf = (it, p) => (p === 'V' ? 'Từ vựng' : it.topic || P5_TOPIC.get(it.q) || BANK_TOPIC.get(it.q) || '');
  const PART_NAME = { P1: 'Part 1 · Tranh', P2: 'Part 2 · Hỏi đáp', P3: 'Part 3 · Hội thoại', P4: 'Part 4 · Bài nói', P5: 'Part 5 · Câu', P6: 'Part 6 · Đoạn văn', P7: 'Part 7 · Đọc hiểu', V: 'Từ vựng' };

  /* =================== 1) Hàng đợi câu sai =================== */
  const wl = () => { const s = A.state; if (!Array.isArray(s.wrong)) s.wrong = []; return s.wrong; };
  const GAP = [1, 3, 7, 14]; // vừa sai → mai làm lại; đúng lần 1/2/3 → sau 3/7/14 ngày; đúng lần 4 → thuộc
  const MAX_WRONG = 500;
  const qid = (g, it) => 'w' + hash((it.q || g.transcript || g.scene || g.title || '') + '|' + it.options[it.answer] + '|' + it.options.slice().sort().join('|'));

  /* Gọi khi nộp bài: đưa câu sai vào hàng đợi; trả về số đúng/tổng theo Part và chuyên đề (để thống kê). */
  function logTest(groups, answers, src) {
    const list = wl(), now = Date.now(), t = A.today();
    const parts = {}, topics = {};
    groups.forEach((g, gi) => g.items.forEach((it, qi) => {
      const mine = answers[`${gi}-${qi}`], ok = mine === it.answer;
      const p = partOf(g, it);
      parts[p] = parts[p] || [0, 0]; parts[p][1]++; if (ok) parts[p][0]++;
      const tp = p === 'P5' || p === 'V' ? topicOf(it, p) : '';
      if (tp) { topics[tp] = topics[tp] || [0, 0]; topics[tp][1]++; if (ok) topics[tp][0]++; }
      if (ok) return;
      const id = qid(g, it), ex = list.find((x) => x.id === id);
      if (ex) { ex.box = 0; ex.due = A.addDays(t, 1); ex.wn = (ex.wn || 0) + 1; ex.done = false; ex.t = now; return; }
      const rec = { id, t: now, added: t, due: A.addDays(t, 1), box: 0, wn: 1, src: (src && src.label) || '', part: p,
        q: it.q || '', options: it.options.slice(), answer: it.answer, why: it.why || '', f: it.f || '', topic: tp || it.type || '' };
      if (g.photo) rec.photo = g.photo;
      if (g.scene) rec.scene = g.scene;
      if (g.title) rec.title = g.title;
      if (g.text) rec.text = g.text;
      if (g.docs) rec.docs = g.docs.slice();
      if (g.audio) { rec.audio = g.audio.map((a) => ({ text: a.text, g: a.g, seed: a.seed || 0, gap: a.gap })); rec.transcript = g.transcript || ''; }
      list.push(rec);
    }));
    if (list.length > MAX_WRONG) { // bỏ câu đã thuộc lâu nhất trước, rồi đến câu cũ nhất
      list.sort((a, b) => (!!b.done - !!a.done) || ((a.t || 0) - (b.t || 0)));
      list.splice(0, list.length - MAX_WRONG);
    }
    return { parts, topics };
  }
  A.logTest = logTest;

  const dueWrong = () => wl().filter((x) => !x.done && x.due <= A.today());
  let rd = null; // phiên làm lại: { queue:[id], i, cur, chosen, right, total, ai }
  function startRedo(mode, part) {
    let list = mode === 'all' ? wl().filter((x) => !x.done) : dueWrong();
    if (part) list = list.filter((x) => x.part === part);
    list.sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : (b.wn || 0) - (a.wn || 0)));
    rd = { queue: K.shuffle(list.slice(0, 20)).map((x) => x.id), i: 0, right: 0, total: 0 };
    loadRedo();
  }
  function loadRedo() {
    rd.chosen = null; rd.ai = null;
    const rec = wl().find((x) => x.id === rd.queue[rd.i]);
    rd.cur = rec ? K.shuffleOpts(rec) : null;
  }
  function answerRedo(v) {
    if (!rd || !rd.cur || rd.chosen != null) return;
    rd.chosen = v; rd.total++;
    const rec = wl().find((x) => x.id === rd.cur.id), ok = v === rd.cur.answer;
    if (ok) rd.right++;
    if (rec) {
      rec.t = Date.now();
      if (ok) {
        rec.box = (rec.box || 0) + 1;
        if (rec.box >= GAP.length) rec.done = A.today(); else rec.due = A.addDays(A.today(), GAP[rec.box]);
      } else {
        rec.box = 0; rec.wn = (rec.wn || 0) + 1; rec.due = A.today();
        if (rd.queue.filter((id) => id === rec.id).length < 2) rd.queue.push(rec.id); // hỏi lại cuối phiên
      }
    }
    A.save(); A.render();
  }

  A.views.redo = function () {
    const all = wl(), due = dueWrong(), open = all.filter((x) => !x.done), done = all.length - open.length;
    if (!rd || !rd.cur) {
      // làm hết câu đến hạn (hoặc hôm nay không còn câu nào) → tính cho ca học có bài "Làm lại câu sai"
      if (!due.length && A.creditTask) A.creditTask('redo');
      const ended = rd && rd.total ? `<section class="card done-card"><h2>Xong: đúng ${rd.right}/${rd.total}</h2><p class="muted">Câu đúng được hẹn lại sau vài ngày; câu sai gặp lại ngày mai.</p></section>` : '';
      const byPart = {};
      open.forEach((x) => { byPart[x.part] = (byPart[x.part] || 0) + 1; });
      return `<h1 class="page-title">Làm lại câu sai</h1>
        <p class="muted">Câu làm sai ở Luyện tập, Lộ trình và Học nhanh tự vào đây. Hôm sau làm lại; đúng thì hẹn tiếp sau 3, 7, 14 ngày; đúng 4 lần liên tiếp là thuộc. Sai thì quay lại từ đầu.</p>
        ${ended}
        <div class="stats">
          <div class="stat"><div class="stat-num">${due.length}</div><div class="stat-lbl">câu đến hạn hôm nay</div></div>
          <div class="stat"><div class="stat-num">${open.length}</div><div class="stat-lbl">câu đang theo dõi</div></div>
          <div class="stat"><div class="stat-num">${done}</div><div class="stat-lbl">câu đã thuộc</div></div>
        </div>
        <section class="card">
          <div class="toolbar">
            ${due.length ? `<button class="btn" data-action="rd-start" data-mode="due">Làm ${Math.min(20, due.length)} câu đến hạn</button>` : `<span class="muted">${open.length ? 'Hôm nay không còn câu đến hạn.' : 'Chưa có câu sai nào. Làm bài ở Luyện tập hoặc Lộ trình, câu sai sẽ tự xuất hiện ở đây.'}</span>`}
            ${open.length && !due.length ? '<button class="btn btn-ghost" data-action="rd-start" data-mode="all">Ôn trước câu chưa thuộc</button>' : ''}
          </div>
          ${Object.keys(byPart).length > 1 ? `<p class="muted small">Chỉ làm một phần:</p><div class="toolbar">${Object.entries(byPart).sort().map(([p, n]) => `<button class="chip" data-action="rd-start" data-mode="all" data-part="${p}">${esc(PART_NAME[p] || p)} (${n})</button>`).join('')}</div>` : ''}
        </section>`;
    }
    const r = rd.cur, answered = rd.chosen != null, listen = !!r.audio, hideOpts = listen && !r.q && !answered;
    const opts = r.options.map((o, oi) => {
      const cls = answered ? (oi === r.answer ? 'opt-right' : oi === rd.chosen ? 'opt-wrong' : '') : '';
      return `<button class="opt-btn ${cls}" data-action="rd-ans" data-v="${oi}" ${answered ? 'disabled' : ''}>(${LET[oi]}) ${hideOpts ? '' : esc(o)}</button>`;
    }).join('');
    const rec = wl().find((x) => x.id === r.id) || r;
    return `<div class="crumbs"><a href="#/redo" data-action="rd-quit">← Làm lại câu sai</a> · Câu ${rd.i + 1}/${rd.queue.length}</div>
      <section class="card" data-in-progress>
        <div class="card-head"><div><span class="badge badge-todo">${esc(PART_NAME[r.part] || r.part || '')}</span> <span class="muted small">${esc(r.topic || r.src || '')} · đã sai ${rec.wn || 1} lần</span></div>
          ${listen ? '<button class="btn btn-sm" data-action="rd-play">▶ Nghe</button>' : ''}</div>
        ${r.photo ? K.photoFig(r.photo) : ''}
        ${r.title ? `<h3>${esc(r.title)}</h3>` : ''}${passageHtml(r)}
        ${listen && !r.q && !answered ? '<p class="muted small">Bấm ▶ Nghe rồi chọn đáp án (như đề thật, chưa hiện chữ).</p>' : ''}
        ${r.q ? `<div class="q-text">${esc(r.q)}</div>` : ''}
        <div class="opts col">${opts}</div>
        ${answered ? `<div class="why ${rd.chosen === r.answer ? 'good' : 'bad'}">${rd.chosen === r.answer ? '✓ Đúng rồi!' : `✗ Đáp án đúng: (${LET[r.answer]})`} ${r.f ? `<div class="fx"><b>Công thức:</b> ${esc(r.f)}</div>` : ''}${esc(r.why || '')}</div>
          ${r.scene ? `<div class="scene small">Mô tả ảnh: ${esc(r.scene)}</div>` : ''}
          ${listen ? `<details open><summary>Transcript</summary>${K.transcriptBox(r.audio)}</details>` : ''}
          ${aiExplainBlock(rd.ai)}
          <div class="toolbar"><button class="btn" data-action="rd-next">${rd.i + 1 < rd.queue.length ? 'Câu tiếp →' : 'Xong'}</button>${rd.chosen !== r.answer && (!rd.ai || rd.ai.error) ? '<button class="btn btn-ghost" data-action="rd-ai">Vì sao sai? Hỏi AI</button>' : ''}</div>${rd.chosen !== r.answer ? '<div class="ai-usage" data-ai-usage></div>' : ''}` : ''}
      </section>
      <p class="muted small">Đúng ${rd.right}/${rd.total} trong lượt này.</p>`;
  };

  /* =================== 3) AI miễn phí (Workers AI) =================== */
  const AI_URL = 'https://toeic-20-tuan.pages.dev/api/ai';
  async function freeAI(system, user) {
    let r;
    try { r = await fetch(AI_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ system, user }) }); }
    catch (e) { throw new Error('Không kết nối được AI (cần có mạng).'); }
    const j = await r.json().catch(() => ({}));
    if (j.usage) setUsage(j.usage);
    if (r.status === 429) throw new Error(`Đã dùng hết ${j.limit || ''} lượt AI miễn phí hôm nay (giới hạn để không phát sinh phí). Mai dùng tiếp.`);
    if (!r.ok) throw new Error('AI chưa trả lời được (' + (j.error || r.status) + '). Thử lại sau.');
    return String(j.text || '').trim();
  }
  A.freeAI = freeAI;

  /* Thanh % lượt AI đã dùng hôm nay của từng bên (Cloudflare, Gemini). Chèn <div data-ai-usage></div> ở đâu cũng được. */
  let usage = null, usageAt = 0;
  function setUsage(u) { usage = u; usageAt = Date.now(); fillUsage(); }
  function usageHtml() {
    if (!usage) return '<span class="muted small">Đang tải số lượt AI…</span>';
    const bar = (name, x) => {
      if (!x || !x.on) return '';
      const p = Math.min(100, Math.round((x.used / x.limit) * 100));
      return `<div class="au-row"><span class="au-name">${name}</span><div class="au-bar"><i class="${p >= 100 ? 'full' : p >= 80 ? 'warn' : ''}" style="width:${p}%"></i></div><span class="au-num">${x.used}/${x.limit} · ${p}%</span></div>`;
    };
    const left = [usage.cf, usage.gemini].filter((x) => x && x.on).reduce((a, x) => a + Math.max(0, x.limit - x.used), 0);
    return `${bar('AI Cloudflare', usage.cf)}${bar('Gemini (dự phòng)', usage.gemini)}<div class="muted small">Còn ${left} lượt hôm nay · dùng hết bên trên thì tự chuyển sang bên dưới · về 0 lúc 0h</div>`;
  }
  function fillUsage() {
    const els = document.querySelectorAll('[data-ai-usage]');
    if (!els.length) return;
    els.forEach((el) => { el.innerHTML = usageHtml(); });
    if (Date.now() - usageAt > 60000 && navigator.onLine !== false) {
      usageAt = Date.now();
      fetch(AI_URL + '?usage=1').then((r) => (r.ok ? r.json() : null)).then((u) => { if (u && u.cf) setUsage(u); }).catch(() => {});
    }
  }
  const view = document.getElementById('view');
  if (view) new MutationObserver(() => { if (view.querySelector('[data-ai-usage]:empty')) fillUsage(); }).observe(view, { childList: true, subtree: true });
  A.aiUsage = { get: () => usage, fill: fillUsage };
  const EXPLAIN_SYS = 'Bạn là giáo viên luyện thi TOEIC cho người Việt. Trả lời bằng tiếng Việt, ngắn gọn, chính xác, chỉ dựa vào đề bài được cho. Không chào hỏi, không nhắc lại đề.';
  function explainPrompt(r, mine) {
    const ctx = [r.title, r.text, (r.docs || []).join('\n\n'), r.transcript, r.scene ? 'Mô tả ảnh: ' + r.scene : ''].filter(Boolean).join('\n').slice(0, 3000);
    return `${ctx ? 'Ngữ cảnh:\n' + ctx + '\n\n' : ''}Câu hỏi (${PART_NAME[r.part] || 'TOEIC'}): ${r.q || '(nghe và chọn câu đúng)'}
Các lựa chọn:
${r.options.map((o, i) => `(${LET[i]}) ${o}`).join('\n')}
Đáp án đúng: (${LET[r.answer]})
Học viên đã chọn: ${mine == null ? '(bỏ trống)' : `(${LET[mine]})`}
${r.why ? 'Gợi ý sẵn có: ' + r.why + '\n' : ''}
Viết tối đa 120 từ, đúng 3 gạch đầu dòng:
- Vì sao đáp án đúng.
- Vì sao lựa chọn của học viên sai (bẫy gì).
- Mẹo nhận ra nhanh lần sau.`;
  }
  function aiExplainBlock(ai) {
    if (!ai) return '';
    if (ai.loading) return '<div class="ai-box muted">AI đang giải thích…</div>';
    if (ai.error) return `<div class="ai-box ai-err">${esc(ai.error)}</div>`;
    return `<div class="ai-box"><b>AI giải thích</b><div>${nl(ai.text)}</div></div>`;
  }
  async function explain(holder, r, mine) {
    holder.ai = { loading: true }; A.render();
    try { holder.ai = { text: await freeAI(EXPLAIN_SYS, explainPrompt(r, mine)) }; } catch (e) { holder.ai = { error: e.message }; }
    if (rd === holder || A.route() !== 'redo') A.render();
  }

  /* =================== 2) Thống kê & điểm ước tính =================== */
  // Số câu đúng (trên 100) → điểm thang 495. Bảng gần đúng, chỉ để xem xu hướng.
  const CONV = {
    L: [[0, 5], [10, 40], [20, 95], [30, 145], [40, 195], [50, 250], [60, 305], [70, 360], [80, 410], [90, 460], [96, 495], [100, 495]],
    R: [[0, 5], [10, 25], [20, 75], [30, 120], [40, 170], [50, 220], [60, 275], [70, 330], [80, 385], [90, 440], [97, 495], [100, 495]]
  };
  const conv = (sec, raw) => { const T = CONV[sec]; for (let i = 1; i < T.length; i++) if (raw <= T[i][0]) { const [x0, y0] = T[i - 1], [x1, y1] = T[i]; return Math.round((y0 + ((raw - x0) * (y1 - y0)) / (x1 - x0)) / 5) * 5; } return 495; };
  const QN = { P1: 6, P2: 25, P3: 39, P4: 30, P5: 30, P6: 16, P7: 54 };
  const SEC = { L: ['P1', 'P2', 'P3', 'P4'], R: ['P5', 'P6', 'P7'] };
  const SPEED = { P5: 20, P6: 30, P7: 55 }; // giây/câu nên đạt (đề thật 75 phút/100 câu, còn dư để soát)

  function gather(days) {
    const from = days ? A.addDays(A.today(), -days) : '0000';
    const parts = {}, topics = {}, speed = {};
    (A.state.practice || []).forEach((r) => {
      if (!r.date || r.date < from) return;
      let ps = r.parts;
      if (!ps && /^(Listening|Reading)$/.test(r.skill) && /^Part [1-7]$/.test(r.part)) ps = { ['P' + r.part.slice(5)]: [r.score, r.max] };
      if (!ps) return;
      Object.entries(ps).forEach(([p, [c, t]]) => { parts[p] = parts[p] || [0, 0]; parts[p][0] += c; parts[p][1] += t; });
      Object.entries(r.topics || {}).forEach(([k, [c, t]]) => { topics[k] = topics[k] || [0, 0]; topics[k][0] += c; topics[k][1] += t; });
      const keys = Object.keys(ps);
      if (r.sec && keys.length === 1 && SPEED[keys[0]]) { const p = keys[0]; speed[p] = speed[p] || [0, 0]; speed[p][0] += r.sec; speed[p][1] += ps[p][1]; }
    });
    return { parts, topics, speed };
  }
  function predict(parts) {
    const out = {};
    ['L', 'R'].forEach((s) => {
      const have = SEC[s].filter((p) => parts[p] && parts[p][1] >= 3);
      const n = SEC[s].reduce((a, p) => a + ((parts[p] || [0, 0])[1]), 0);
      if (!have.length || n < 15) return;
      const mean = have.reduce((a, p) => a + parts[p][0] / parts[p][1], 0) / have.length;
      const raw = SEC[s].reduce((a, p) => a + QN[p] * (have.includes(p) ? parts[p][0] / parts[p][1] : mean), 0);
      out[s] = { score: conv(s, raw), n, missing: SEC[s].filter((p) => !have.includes(p)) };
    });
    return out;
  }
  const meter = (pc) => `<div class="meter ${pc >= 80 ? 'ok' : pc < 60 ? 'bad' : ''}"><i style="width:${Math.max(0, Math.min(100, pc))}%"></i></div>`;
  const practiceLink = (p) => (/^P[1-4]$/.test(p) ? `#/listen?part=${p[1]}` : /^P[5-7]$/.test(p) ? `#/read?part=${p[1]}` : '#/review');

  function statsHtml() {
    const g = gather(30), pr = predict(g.parts);
    const keys = Object.keys(PART_NAME).filter((p) => g.parts[p]);
    if (!keys.length) return `<section class="card"><h2>Điểm ước tính & điểm yếu</h2><p class="muted">Chưa có dữ liệu 30 ngày qua. Làm bài ở Luyện tập hoặc Lộ trình, app sẽ tự tính % đúng từng Part và ước tính điểm.</p></section>`;
    const total = pr.L && pr.R ? pr.L.score + pr.R.score : null;
    const missing = [...(pr.L ? pr.L.missing : []), ...(pr.R ? pr.R.missing : [])];
    const rows = keys.map((p) => {
      const [c, t] = g.parts[p], pc = pctOf(c, t);
      const sp = g.speed[p] ? Math.round(g.speed[p][0] / g.speed[p][1]) : null;
      return `<tr><th><a href="${practiceLink(p)}">${esc(PART_NAME[p])}</a></th><td>${t} câu</td><td style="min-width:110px">${meter(pc)}<small>${pc}%</small></td>
        <td>${sp == null ? '' : `<b class="${sp > SPEED[p] ? 'bad' : 'ok'}">${sp}s</b><small class="muted">/câu (≤ ${SPEED[p]}s)</small>`}</td></tr>`;
    }).join('');
    const weak = Object.entries(g.topics).filter(([, [, t]]) => t >= 3).map(([k, [c, t]]) => [k, pctOf(c, t), t]).filter((x) => x[1] < 80).sort((a, b) => a[1] - b[1]).slice(0, 3);
    return `<section class="card">
        <h2>Điểm ước tính & điểm yếu (30 ngày)</h2>
        <div class="pred">
          <div><div class="pred-num">${pr.L ? pr.L.score : '—'}</div><div class="muted small">Listening${pr.L ? '' : ' · cần ≥ 15 câu'}</div></div>
          <div><div class="pred-num">${pr.R ? pr.R.score : '—'}</div><div class="muted small">Reading${pr.R ? '' : ' · cần ≥ 15 câu'}</div></div>
          <div><div class="pred-num">${total ?? '—'}</div><div class="muted small">Tổng ước tính${total ? ` (±50)` : ''}</div></div>
        </div>
        <p class="muted small">Từ % đúng từng Part trong app, quy đổi gần đúng theo số câu của đề thật. Đề trong app tự soạn nên chỉ dùng để xem xu hướng; điểm thật lấy từ đề full bên dưới.${missing.length ? ` Chưa có dữ liệu ${missing.map((p) => PART_NAME[p]).join(', ')} nên tạm lấy trung bình.` : ''}</p>
        <div class="table-wrap"><table class="list"><tbody>${rows}</tbody></table></div>
        ${weak.length ? `<p><b>Chuyên đề cần học lại:</b> ${weak.map(([k, pc]) => `${esc(k)} (${pc}%)`).join(' · ')}</p>` : ''}
      </section>`;
  }
  const oScores = A.views.scores;
  A.views.scores = function () {
    const html = oScores();
    const i = html.indexOf('</h1>');
    return i < 0 ? statsHtml() + html : html.slice(0, i + 5) + statsHtml() + html.slice(i + 5);
  };

  /* =================== 4) Giao diện tối, cỡ chữ =================== */
  const UI = 'toeic-ui';
  const ui = () => { try { return Object.assign({ theme: 'auto', zoom: 100 }, JSON.parse(localStorage.getItem(UI)) || {}); } catch (e) { return { theme: 'auto', zoom: 100 }; } };
  const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function applyUI() {
    const u = ui(), dark = u.theme === 'dark' || (u.theme === 'auto' && mq && mq.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.style.setProperty('--zoom', u.zoom + '%');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#171d26' : '#ffffff');
  }
  applyUI();
  if (mq && mq.addEventListener) mq.addEventListener('change', applyUI);

  /* =================== Nhắc học hằng ngày (app Android) =================== */
  function studiedToday() {
    const s = A.state, t = A.today();
    return !!(s.log && s.log[t]) || (s.practice || []).some((p) => p.date === t) || !!(s.vday && s.vday.date === t && (s.vday.done || s.vday.newDone));
  }
  const vocabDue = () => (A.reviewInfo ? A.reviewInfo().due : 0);
  function reminderNote() {
    const W = dueWrong().length, V = vocabDue();
    const bits = [W ? `${W} câu sai cần làm lại` : '', V ? `${V} từ đến hạn ôn` : ''].filter(Boolean);
    return bits.length ? `Hôm nay còn ${bits.join(' và ')}. 10 phút thôi cũng được.` : 'Hôm nay bạn chưa học. Mở app làm Học nhanh 10 phút nhé.';
  }
  function syncReminder() {
    try {
      if (bridge('markStudied') && studiedToday()) B.markStudied(A.today());
      if (bridge('setReminderNote')) B.setReminderNote(reminderNote());
    } catch (e) { /* */ }
  }
  const prevSave = A.onSave;
  A.onSave = function () { if (prevSave) prevSave(); syncReminder(); };
  window.addEventListener('DOMContentLoaded', syncReminder);

  const oSettings = A.views.settings;
  A.views.settings = function () {
    const u = ui();
    let rem = null;
    if (bridge('getReminder')) { try { rem = JSON.parse(B.getReminder()); } catch (e) { rem = null; } }
    const pad = (n) => String(n).padStart(2, '0');
    return oSettings() + `
      <section class="card">
        <h2>Giao diện</h2>
        <div class="toolbar">
          <label class="inline">Màu nền <select data-action="ui-theme">${[['auto', 'Theo hệ thống'], ['light', 'Sáng'], ['dark', 'Tối']].map(([k, t]) => `<option value="${k}" ${u.theme === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
          <label class="inline">Cỡ chữ <select data-action="ui-zoom">${[90, 100, 110, 125, 140].map((z) => `<option value="${z}" ${u.zoom === z ? 'selected' : ''}>${z}%</option>`).join('')}</select></label>
        </div>
      </section>
      ${rem ? `<section class="card">
        <h2>Nhắc học hằng ngày</h2>
        <p class="muted">Điện thoại báo một lần mỗi ngày vào giờ đã chọn, kèm số câu sai và từ đến hạn. Hôm nào đã học thì không báo.</p>
        <form data-form="reminder" class="form form-row">
          <label class="inline"><input type="checkbox" name="on" ${rem.on ? 'checked' : ''}> Bật nhắc</label>
          <input type="time" name="time" value="${pad(rem.h)}:${pad(rem.m)}" style="max-width:140px" required>
          <button class="btn">Lưu</button>
          <button type="button" class="btn btn-ghost" data-action="rem-test">Thử thông báo</button>
        </form>
      </section>` : ''}`;
  };

  /* =================== Trang Hôm nay: việc ôn tập đến hạn =================== */
  const oHome = A.views[''];
  A.views[''] = function () {
    const html = oHome();
    const W = dueWrong().length, ri = A.reviewInfo ? A.reviewInfo() : { due: 0, newLeft: 0, done: 0 };
    if (!W && !ri.due && !ri.newLeft) return html;
    const card = `<section class="card"><h2>Ôn tập hôm nay</h2><div class="toolbar">
        ${W ? `<a class="btn" href="#/redo">Làm lại ${W} câu sai</a>` : ''}
        ${ri.due || ri.newLeft ? `<a class="btn ${W ? 'btn-ghost' : ''}" href="#/review">Ôn từ vựng: ${ri.due} đến hạn${ri.newLeft ? ` + ${ri.newLeft} từ mới` : ''}</a>` : ''}
      </div><p class="muted small">Làm phần này trước khi học bài mới: ôn đúng hạn giúp nhớ lâu hơn học thêm.${ri.done ? ` Hôm nay đã ôn ${ri.done} từ.` : ''}</p></section>`;
    const M = '<!--home-extra-->';
    if (html.includes(M)) return html.replace(M, M + card);
    const i = html.indexOf('</section>');
    return i < 0 ? card + html : html.slice(0, i + 10) + card + html.slice(i + 10);
  };

  /* =================== Sự kiện =================== */
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-action]');
    if (!el) return;
    switch (el.dataset.action) {
      case 'rd-start': startRedo(el.dataset.mode, el.dataset.part); A.render(); window.scrollTo(0, 0); break;
      case 'rd-ans': answerRedo(+el.dataset.v); break;
      case 'rd-next': K.stopSpeak(); rd.i++; if (rd.i < rd.queue.length) loadRedo(); else rd.cur = null; A.render(); window.scrollTo(0, 0); break;
      case 'rd-play': if (rd && rd.cur && rd.cur.audio) K.playSeq(rd.cur.audio); break;
      case 'rd-ai': if (rd && rd.cur) explain(rd, rd.cur, rd.chosen); break;
      case 'rd-quit': rd = null; break;
      case 'rem-test': if (bridge('testReminder')) { B.setReminderNote(reminderNote()); B.testReminder(); } break;
    }
  });
  document.addEventListener('change', (ev) => {
    const el = ev.target, a = el.dataset && el.dataset.action;
    if (a === 'ui-theme' || a === 'ui-zoom') {
      const u = ui();
      if (a === 'ui-theme') u.theme = el.value; else u.zoom = Number(el.value);
      localStorage.setItem(UI, JSON.stringify(u)); applyUI();
    }
  });
  document.addEventListener('submit', (ev) => {
    const f = ev.target;
    if (f.dataset.form !== 'reminder' || !bridge('setReminder')) return;
    ev.preventDefault();
    const d = new FormData(f), [h, m] = String(d.get('time') || '20:00').split(':').map(Number), on = !!d.get('on');
    B.setReminder(on, h || 0, m || 0);
    B.setReminderNote(reminderNote());
    A.toast(on ? `Sẽ nhắc lúc ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')} mỗi ngày` : 'Đã tắt nhắc học');
    A.render();
  });
  window.addEventListener('hashchange', () => { if (A.route() !== 'redo') { rd = null; K.stopSpeak(); } });

  /* =================== Menu gọn: 8 mục, các trang cùng nhóm chuyển bằng tab =================== */
  const GROUPS = {
    week: [['week', 'Lịch tuần'], ['roadmap', 'Lộ trình 5 tháng'], ['milestones', 'Cột mốc 990'], ['timer', 'Hẹn giờ']],
    practice: [['practice', 'Luyện 4 kỹ năng'], ['lessons', 'Bài học công thức'], ['resources', 'Khung mẫu S&W']],
    review: [['review', 'Ôn tập'], ['vocab', 'Thẻ của tôi']],
    redo: [['redo', 'Làm lại câu sai'], ['errors', 'Sổ tay lỗi']]
  };
  const SUB = { milestone: 'week', listen: 'practice', read: 'practice', speak: 'practice', write: 'practice', lesson: 'practice', unit: 'path', placement: 'path', quick: '' };
  Object.entries(GROUPS).forEach(([g, tabs]) => tabs.forEach(([r]) => {
    A.navGroup[r] = g;
    const view = A.views[r];
    if (!view) return;
    A.views[r] = function () {
      return `<nav class="tabs">${tabs.map(([k, t]) => `<a href="#/${k}" class="${k === r ? 'is-on' : ''}">${esc(t)}</a>`).join('')}</nav>` + view.apply(this, arguments);
    };
  }));
  Object.assign(A.navGroup, SUB);
  A.boost = { logTest, partOf, predict, gather, conv, dueWrong, get redo() { return rd; } }; // để tự kiểm tra
})();
