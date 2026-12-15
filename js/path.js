'use strict';
/* Lộ trình L&R "qua cửa": Học → Kiểm tra (đủ số câu, đạt % quy định) → mở khóa bài tiếp theo.
   Trang #/path quản lý bài nào đã học / đã qua / chưa qua. */
(function () {
  const A = window.App, D = window.PATHDATA, C = window.CONTENT;
  const { esc, nl } = A;
  const K = A.kit;
  const { LET, pctOf, mmss } = K;
  const U = D.units;

  /* ---------- trạng thái ---------- */
  const ps = () => { const s = A.state; if (!s.path) s.path = {}; return s.path; };
  const get = (id) => ps()[id] || { attempts: [] };
  const ensure = (id) => { const p = ps(); if (!p[id]) p[id] = { attempts: [] }; return p[id]; };
  const extPass = (u) => (A.state.scores || []).some((x) => x.type === 'LR' && Number(x.a) + Number(x.b) >= u.test.target);
  const isPassed = (u) => !!get(u.id).passed || (u.external && extPass(u));
  const isUnlocked = (u) => { const i = U.indexOf(u); return i === 0 || isPassed(U[i - 1]); };
  function status(u) {
    if (isPassed(u)) return 'passed';
    if (!isUnlocked(u)) return 'locked';
    const s = get(u.id);
    if (s.attempts.length) return 'failed';
    return s.learned ? 'learned' : 'new';
  }
  const STATUS = {
    passed: ['Đã qua', 'badge-done'], failed: ['Chưa đạt, thi lại', 'badge-late'], learned: ['Đã học, chưa thi', 'badge-active'],
    new: ['Chưa học', 'badge-todo'], locked: ['Khóa', 'badge-lock']
  };
  const badge = (st) => `<span class="badge ${STATUS[st][1]}">${STATUS[st][0]}</span>`;
  const current = () => U.find((u) => !isPassed(u));

  /* ---------- điều kiện qua bài ---------- */
  const qCount = (u) => u.test.src ? u.test.src.reduce((a, s) => a + (s.from === 'r6' ? 4 * s.n : s.from === 'r7' ? 0 : s.n), 0) : 0;
  const needOf = (total, pass) => Math.ceil((total * pass) / 100);
  function rule(u) {
    if (u.external) return `Điểm đề full L&R ≥ ${u.test.target}`;
    const n = qCount(u), hasR7 = u.test.src.some((s) => s.from === 'r7');
    return `${hasR7 ? `~${n}+ câu` : `${n} câu`} · đạt ≥ ${u.test.pass}%${hasR7 ? '' : ` (${needOf(n, u.test.pass)}/${n})`}${u.test.time ? ` · ${Math.round(u.test.time / 60)} phút` : ''}`;
  }

  /* ---------- tạo đề kiểm tra ---------- */
  /* ---------- 600 từ vựng ---------- */
  const vocabWords = (part) => (window.VOCAB600 || []).filter((t) => t.part === part)
    .flatMap((t) => t.words.map((w) => ({ term: w[0], pos: w[1], mean: w[2], col: w[3], topic: t.topic })));
  const reEsc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function vocabQs(part, n) {
    const words = vocabWords(part);
    return K.pick(words, n).map((w, i) => {
      const others = words.filter((x) => x.term !== w.term && !K.sameSense(x.mean, w.mean));
      const samePos = others.filter((x) => x.pos === w.pos);
      const ds = K.pick(samePos.length >= 3 ? samePos : others, 3);
      const why = `${w.term} (${w.pos}): ${w.mean} · cụm: ${w.col}`;
      const re = new RegExp(`\\b${reEsc(w.term)}\\b`, 'i');
      let it;
      if (i % 3 === 2 && re.test(w.col)) it = { q: `Điền từ vào cụm: "${w.col.replace(re, '_____')}"`, options: [w.term, ...ds.map((d) => d.term)] };
      else if (i % 3 === 1) it = { q: `Từ nào có nghĩa "${w.mean}"?`, options: [w.term, ...ds.map((d) => d.term)] };
      else it = { q: `"${w.term}" (${w.pos}) nghĩa là gì?`, options: [w.mean, ...ds.map((d) => d.mean)] };
      return K.shuffleOpts(Object.assign(it, { answer: 0, why }));
    });
  }

  function buildTest(u) {
    const L = C.listening, R = C.reading, groups = [];
    const mc = (it) => groups.push({ items: [K.shuffleOpts(it)] });
    u.test.src.forEach((s) => {
      if (s.from === 'bank') K.pick(D.banks[s.id], s.n).forEach(mc);
      else if (s.from === 'vocab') vocabQs(s.part, s.n).forEach((it) => groups.push({ items: [it] }));
      else if (s.from === 'mix') K.pick(s.ids.flatMap((id) => (id === 'r5' ? R.p5 : D.banks[id])), s.n).forEach(mc);
      else if (s.from === 'r5') K.pick(R.p5, s.n).forEach(mc);
      else if (s.from === 'r6') K.pick(R.p6, s.n).forEach((x) => groups.push({ title: x.title, text: x.text, items: x.blanks.map((b, i) => ({ q: `Chỗ trống (${i + 1})`, options: b.options, answer: b.answer, why: b.why })) }));
      else if (s.from === 'r7') K.pick(R.p7, s.n).forEach((x) => groups.push({ title: x.title, docs: x.docs, items: x.questions }));
      else if (s.from === 'l1') K.pick(L.p1, s.n).map(K.shuffleOpts).forEach((x, k) => groups.push({ photo: x.photo, hide: true, scene: x.scene, items: [{ options: x.options, answer: x.answer, f: x.f, why: x.why }], audio: x.options.map((o, i) => ({ text: `${LET[i]}. ${o}`, g: k % 2 ? 'M' : 'W', seed: k, gap: 700 })) }));
      else if (s.from === 'l2') K.pick(L.p2, s.n).map(K.shuffleOpts).forEach((x, k) => groups.push({ hide: true, transcript: x.q, items: [{ options: x.options, answer: x.answer, f: x.f, why: x.why, type: x.type }], audio: [{ text: x.q, g: k % 2 ? 'M' : 'W', seed: k, gap: 700 }].concat(x.options.map((o, i) => ({ text: `${LET[i]}. ${o}`, g: k % 2 ? 'W' : 'M', seed: k + 1, gap: 600 }))) }));
      else if (s.from === 'l3') K.pick(L.p3, Math.ceil(s.n / 3)).forEach((x, k) => groups.push({ transcript: x.lines.map((l) => `${l[0] === 'M' ? 'Man' : 'Woman'}: ${l[1]}`).join('\n'), items: x.questions, audio: x.lines.map((l) => ({ text: l[1], g: l[0], seed: k, gap: 350 })) }));
      else if (s.from === 'l4') K.pick(L.p4, Math.ceil(s.n / 3)).forEach((x, k) => groups.push({ label: x.type, transcript: x.text, items: x.questions, audio: [{ text: x.text, g: k % 2 ? 'M' : 'W', seed: k }] }));
    });
    const total = groups.reduce((a, g) => a + g.items.length, 0);
    return { unit: u.id, groups, total, need: needOf(total, u.test.pass), answers: {}, submitted: false, start: Date.now(), limit: u.test.time || 0 };
  }
  let ts = null; // đề đang làm
  let tick = null;
  function startTimer() {
    clearInterval(tick);
    if (!ts || !ts.limit || ts.submitted) return;
    tick = setInterval(() => {
      if (!ts || ts.submitted || A.route() !== 'unit') { clearInterval(tick); return; }
      const left = ts.limit - (Date.now() - ts.start) / 1000;
      const el = document.getElementById('pt-remain');
      if (el) { el.textContent = mmss(left); el.classList.toggle('warn', left < 60); }
      if (left <= 0) { clearInterval(tick); submitTest(true); }
    }, 500);
  }
  function submitTest(auto) {
    K.stopSpeak();
    clearInterval(tick);
    const u = U.find((x) => x.id === ts.unit);
    let c = 0;
    ts.groups.forEach((g, gi) => g.items.forEach((it, qi) => { if (ts.answers[`${gi}-${qi}`] === it.answer) c++; }));
    ts.submitted = true; ts.score = c; ts.used = Math.round((Date.now() - ts.start) / 1000);
    const ok = c >= ts.need;
    const s = ensure(u.id);
    s.attempts.push({ date: A.today(), score: c, total: ts.total, pct: pctOf(c, ts.total), passed: ok, sec: ts.used });
    s.best = Math.max(s.best || 0, pctOf(c, ts.total));
    const firstPass = ok && !s.passed;
    if (ok && !s.passed) s.passed = A.today();
    A.state.practice = A.state.practice || [];
    const x = A.logTest ? A.logTest(ts.groups, ts.answers, { label: u.title }) : {};
    A.state.practice.push({ id: A.uid(), date: A.today(), skill: 'Lộ trình', part: u.title, score: c, max: ts.total, parts: x.parts, topics: x.topics });
    A.save();
    const next = U[U.indexOf(u) + 1];
    if (firstPass) A.toast(u.chapterTest && next ? `Qua chương ${u.ch}! Mở ${D.chapters[next.ch - 1].title}` : next ? `Qua bài! Đã mở khóa: ${next.title}` : 'Hoàn thành toàn bộ lộ trình!');
    else if (auto) A.toast('Hết giờ — đã tự nộp bài');
    A.render(); window.scrollTo(0, 0);
  }

  function doneBox(u) {
    const all = steps(u), rest = left(u);
    if (!rest.length) return '<button class="btn" data-action="pu-learned">✓ Học xong, vào kiểm tra</button>';
    return `<div class="learn-left"><p><b>Hoàn thành ${all.length - rest.length}/${all.length} mục.</b> Nghe và làm hết các mục dưới đây thì mới bấm "Học xong" được:</p>
      <ul>${rest.map((x) => `<li>${esc(x.label)}</li>`).join('')}</ul>
      <button class="btn" disabled>✓ Học xong, vào kiểm tra</button></div>`;
  }

  /* ---------- luyện chép chính tả (Part 1–2) ---------- */
  let ds = null;
  function buildDict(kind) {
    const L = C.listening;
    const pool = kind === 'p1' ? L.p1.flatMap((x) => x.options) : L.p2.flatMap((x) => [x.q, x.options[x.answer]]);
    ds = { kind, list: K.pick(pool, 10), idx: 0, text: '', res: null, sum: 0 };
  }
  function dictBlock(u) {
    if (!ds || ds.kind !== u.dictation) buildDict(u.dictation);
    const done = ds.idx >= ds.list.length;
    const ref = ds.list[ds.idx];
    return `<section class="card drill"><div class="card-head"><h2>Nghe chép chính tả</h2>${K.speedSelect()}</div>
      ${done ? `<p>Xong 10 câu, độ chính xác trung bình <b>${Math.round((ds.sum / ds.list.length) * 100)}%</b>.</p><button class="btn" data-action="dc-new">Làm 10 câu khác</button>`
        : `<p class="muted small">Câu ${ds.idx + 1}/10. Nghe → chép lại → kiểm tra. Có thể nghe lại nhiều lần.</p>
      <div class="toolbar"><button class="btn btn-sm" data-action="dc-play">▶ Nghe</button></div>
      <textarea rows="2" data-action="dc-text" spellcheck="false" placeholder="Gõ lại câu bạn nghe được…" ${ds.res ? 'readonly' : ''}>${esc(ds.text)}</textarea>
      ${ds.res ? `<p>Đúng <b>${Math.round(ds.res.acc * 100)}%</b>. Từ <span class="miss">gạch đỏ</span> là từ bạn chép thiếu hoặc sai:</p>
        <div class="readback">${ds.res.refWords.map((w, j) => `<span class="${ds.res.hit[j] ? '' : 'miss'}">${esc(w)}</span>`).join(' ')}</div>
        <div class="small">Câu gốc: <i>${esc(ref)}</i></div>
        <div class="toolbar"><button class="btn btn-sm" data-action="dc-next">Câu tiếp →</button></div>`
        : '<div class="toolbar"><button class="btn btn-sm" data-action="dc-check">Kiểm tra</button></div>'}`}
    </section>`;
  }

  /* ---------- shadowing (Part 3–4) ---------- */
  let sh = null;
  function buildShadow(kind) {
    const L = C.listening;
    if (kind === 'p3') { const x = K.pick(L.p3, 1)[0]; sh = { kind, lines: x.lines.map((l) => ({ who: l[0], text: l[1] })), show: true }; }
    else { const x = K.pick(L.p4, 1)[0]; sh = { kind, title: x.type, lines: x.text.split(/(?<=[.?!])\s+/).map((t) => ({ who: 'W', text: t })), show: true }; }
  }
  function shadowBlock(u) {
    if (!sh || sh.kind !== u.shadow) buildShadow(u.shadow);
    return `<section class="card drill"><div class="card-head"><h2>Shadowing${sh.title ? ' · ' + esc(sh.title) : ''}</h2>${K.speedSelect()}</div>
      <p class="muted small">Bấm ▶ từng câu rồi nói đuổi theo ngay. Lượt 1 nhìn chữ, lượt 2 tắt chữ.</p>
      <div class="toolbar"><button class="btn btn-sm" data-action="sh-all">▶ Nghe cả đoạn</button>
        <label class="inline"><input type="checkbox" data-action="sh-text" ${sh.show ? 'checked' : ''}> Hiện chữ</label>
        <button class="btn btn-sm btn-ghost" data-action="sh-new">Đổi đoạn khác</button></div>
      <ol class="shadow">${sh.lines.map((l, i) => `<li><button class="btn btn-sm btn-ghost" data-action="sh-play" data-i="${i}">▶</button> ${sh.show ? `${sh.kind === 'p3' ? `<b>${l.who === 'M' ? 'Man' : 'Woman'}:</b> ` : ''}${esc(l.text)}` : '<span class="muted">••••••</span>'}</li>`).join('')}</ol>
    </section>`;
  }

  /* ---------- sổ paraphrase cá nhân ---------- */
  function notebookBlock() {
    const list = A.state.paraphrase || [];
    return `<section class="card drill"><h2>Sổ paraphrase của tôi (${list.length})</h2>
      <form data-form="para-add" class="form form-grid">
        <label>Từ trong bài <input name="a" required placeholder="vd: postpone"></label>
        <label>Từ trong đáp án <input name="b" required placeholder="vd: put off"></label>
        <label>Ghi chú <input name="note" placeholder="đề ETS 3, câu 162"></label>
        <button class="btn">Thêm</button></form>
      ${list.length ? `<div class="table-wrap"><table class="list"><thead><tr><th>Trong bài</th><th>Trong đáp án</th><th>Ghi chú</th><th></th></tr></thead><tbody>
        ${list.slice().reverse().map((x) => `<tr><td>${esc(x.a)}</td><td>${esc(x.b)}</td><td class="muted small">${esc(x.note || '')}</td><td><button class="btn btn-sm btn-ghost" data-action="para-del" data-id="${x.id}">Xóa</button></td></tr>`).join('')}
      </tbody></table></div>` : '<p class="muted small">Chưa có cặp nào. Sau mỗi đề, ghi lại các cặp từ đồng nghĩa bạn gặp.</p>'}</section>`;
  }

  /* ---------- hiển thị khối học ---------- */
  function vocabBlock(part, u) {
    const topics = (window.VOCAB600 || []).filter((t) => t.part === part);
    if (!topics.length) return '<section class="card"><p class="muted">Chưa tải được danh sách từ.</p></section>';
    const have = new Set((A.state.vocab || []).map((v) => v.term.toLowerCase()));
    const added = topics.flatMap((t) => t.words).filter((w) => have.has(w[0].toLowerCase())).length;
    const total = topics.reduce((a, t) => a + t.words.length, 0);
    return `<section class="card"><div class="card-head"><h2>${total} từ · ${topics.length} chủ đề</h2>
        <button class="btn btn-sm" data-action="pv-add" data-p="${part}" ${added === total ? 'disabled' : ''}>${added === total ? '✓ Đã có trong bộ thẻ ôn' : `＋ Thêm vào bộ thẻ ôn (${total - added} từ mới)`}</button></div>
      <div class="toolbar">${topics.map((t, i) => `<a class="chip" href="javascript:void(0)" data-action="pv-jump" data-i="${i}">${esc(t.topic)}</a>`).join('')}</div></section>
      ${topics.map((t, i) => `<section class="card" id="vt-${i}"><div class="card-head"><h3>${i + 1}. ${esc(t.topic)}</h3>${u ? stepBar(u, `v${i}`, `<button class="btn btn-sm" data-action="pv-topic" data-p="${part}" data-i="${i}">▶ Nghe cả chủ đề</button>`) : ''}</div><div class="table-wrap"><table class="list vocab-table">
        <thead><tr><th></th><th>Từ</th><th>Loại</th><th>Nghĩa</th><th>Cụm đi kèm</th></tr></thead><tbody>
        ${t.words.map((w) => `<tr><td><button class="btn btn-sm btn-ghost" data-action="pv-say" data-t="${esc(w[0])}" title="Nghe phát âm">Nghe</button></td><td><b>${esc(w[0])}</b></td><td class="muted small">${esc(w[1])}</td><td>${esc(w[2])}</td><td class="small"><i>${esc(w[3])}</i></td></tr>`).join('')}
        </tbody></table></div></section>`).join('')}`;
  }
  /* ---------- tiến độ phần Học: phải nghe / làm hết mới được bấm "học xong" ---------- */
  const prog = (id) => { const s = ensure(id); if (!s.prog) s.prog = {}; return s.prog; };
  const topicsOf = (part) => (window.VOCAB600 || []).filter((t) => t.part === part);
  function steps(u) {
    const list = [];
    u.learn.forEach((b, i) => {
      if (b.vocab) topicsOf(b.vocab).forEach((t, k) => list.push({ key: `v${k}`, label: `Nghe hết chủ đề "${t.topic}"` }));
      else if (b.table) list.push({ key: `b${i}`, label: `Đọc bảng "${b.table}"` });
      else list.push({ key: `b${i}`, label: b.examples && b.examples.length ? `Nghe ví dụ "${b.rule}"` : `Đọc "${b.rule}"` });
    });
    if (u.dictation) list.push({ key: 'dict', label: 'Chép chính tả đủ 10 câu' });
    if (u.shadow) list.push({ key: 'sh', label: 'Shadowing: nghe hết các câu của đoạn' });
    return list;
  }
  const left = (u) => { const p = get(u.id).prog || {}; return steps(u).filter((x) => !p[x.key]); };
  const doneTag = '<span class="badge badge-done">✓ Xong</span>';
  function markStep(id, key, msg) {
    const p = prog(id);
    if (p[key]) return;
    p[key] = 1; A.save();
    const u = U.find((x) => x.id === id);
    const n = u ? left(u).length : 0;
    A.toast(n ? `${msg || 'Xong mục này'} · còn ${n} mục` : 'Đã hoàn thành phần Học. Bấm "Học xong" để vào kiểm tra!');
    if (A.route() === 'unit') A.render();
  }
  const stepBar = (u, key, btn) => { const p = get(u.id).prog || {}; return `<div class="step-bar">${p[key] ? doneTag : ''}${btn}</div>`; };
  const blockAt = (u) => (b, i) => b.vocab ? vocabBlock(b.vocab, u) : b.table
    ? `<section class="card rule"><div class="rule-tag">Bảng</div><h3>${esc(b.table)}</h3><div class="table-wrap"><table class="list learn-table"><thead><tr>${b.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      ${stepBar(u, `b${i}`, (get(u.id).prog || {})[`b${i}`] ? '' : `<button class="btn btn-sm btn-ghost" data-action="pl-read" data-k="b${i}">✓ Tôi đã đọc hiểu bảng này</button>`)}</section>`
    : `<section class="card rule"><div class="rule-tag">Công thức</div><h3>${esc(b.rule)}</h3><pre class="formula">${esc(b.formula)}</pre>
      ${b.examples ? `<ul class="ex">${b.examples.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>` : ''}${b.tip ? `<div class="tip">${esc(b.tip)}</div>` : ''}
      ${stepBar(u, `b${i}`, b.examples && b.examples.length ? `<button class="btn btn-sm" data-action="pl-ex" data-i="${i}">▶ Nghe ví dụ</button>`
        : (get(u.id).prog || {})[`b${i}`] ? '' : `<button class="btn btn-sm btn-ghost" data-action="pl-read" data-k="b${i}">✓ Tôi đã đọc hiểu</button>`)}</section>`;
  /* ---------- trang quản lý lộ trình ---------- */
  A.views.path = function () {
    const f = A.query().get('f') || 'all';
    const counts = { passed: 0, failed: 0, learned: 0, new: 0, locked: 0 };
    U.forEach((u) => counts[status(u)]++);
    const cur = current();
    const filt = (u) => { const st = status(u); return f === 'all' || (f === 'todo' ? st !== 'passed' : f === 'passed' ? st === 'passed' : st === 'failed' || st === 'learned'); };
    const row = (u) => {
      const st = status(u), s = get(u.id), last = s.attempts[s.attempts.length - 1];
      const act = st === 'locked' ? '<span class="muted small">Qua bài trước để mở</span>'
        : st === 'passed' ? `<a class="btn btn-sm btn-ghost" href="#/unit?id=${u.id}">Ôn lại</a>`
          : st === 'new' ? `<a class="btn btn-sm" href="#/unit?id=${u.id}">Học →</a>`
            : `<a class="btn btn-sm" href="#/unit?id=${u.id}&tab=test">Thi ${st === 'failed' ? 'lại' : ''} →</a>`;
      return `<tr class="${st === 'locked' ? 'is-locked' : ''} ${cur && cur.id === u.id ? 'is-cur' : ''} ${u.chapterTest ? 'is-chapter' : ''}">
        <td>${U.indexOf(u) + 1}</td>
        <td>${st === 'locked' ? esc(u.title) : `<a href="#/unit?id=${u.id}">${esc(u.title)}</a>`}<div class="muted small">${esc(u.skill)}</div></td>
        <td class="small">${esc(rule(u))}</td>
        <td>${badge(st)}${s.passed ? `<div class="muted small">${A.fmtShort(s.passed)}</div>` : ''}</td>
        <td>${s.best != null ? `${s.best}%` : '—'}</td>
        <td>${s.attempts.length || '—'}${last ? `<div class="muted small">lần cuối ${last.score}/${last.total}</div>` : ''}</td>
        <td>${act}</td></tr>`;
    };
    const FL = [['all', 'Tất cả'], ['todo', 'Chưa qua'], ['doing', 'Đã học / chưa đạt'], ['passed', 'Đã qua']];
    return `<h1 class="page-title">Lộ trình L&R qua cửa</h1>
      <p class="muted">Mỗi bài: <b>Học</b> công thức và bảng từ → <b>Kiểm tra</b> đủ số câu quy định. Đạt điểm yêu cầu thì bài tiếp theo mới mở. Đề kiểm tra lấy ngẫu nhiên từ ngân hàng câu hỏi, nên mỗi lần thi lại là một đề khác.</p>
      <div class="grid-2">
        <section class="card"><h2>Tiến độ</h2>
          <div class="big-num">${counts.passed}<small>/${U.length} bài đã qua</small></div>
          <div class="bar"><i style="width:${pctOf(counts.passed, U.length)}%"></i></div>
          <div class="stat-row small">${badge('passed')} ${counts.passed} · ${badge('failed')} ${counts.failed} · ${badge('learned')} ${counts.learned} · ${badge('new')} ${counts.new} · ${badge('locked')} ${counts.locked}</div>
        </section>
        <section class="card"><h2>Bài cần làm tiếp</h2>
          ${cur ? `<a class="lesson-item is-next" href="#/unit?id=${cur.id}${get(cur.id).learned ? '&tab=test' : ''}"><span class="badge badge-todo">${esc(D.chapters[cur.ch - 1].title)}</span><b>${esc(cur.title)}</b><small>${badge(status(cur))} · Điều kiện qua: ${esc(rule(cur))}</small></a>` : '<p>Bạn đã qua toàn bộ lộ trình!</p>'}
        </section>
      </div>
      <div class="toolbar">${FL.map(([k, t]) => `<a class="chip ${f === k ? 'is-on' : ''}" href="#/path?f=${k}">${t}</a>`).join('')}</div>
      ${D.chapters.map((chp) => {
        const ph = D.phases[chp.phase - 1];
        const list = U.filter((u) => u.ch === chp.id && filt(u));
        if (!list.length) return '';
        const inCh = U.filter((u) => u.ch === chp.id), done = inCh.filter(isPassed).length;
        const exam = inCh.find((u) => u.chapterTest), exSt = exam ? status(exam) : '';
        const chBadge = exSt === 'passed' ? '<span class="badge badge-done">Đã qua chương</span>' : inCh.every((u) => status(u) === 'locked') ? '<span class="badge badge-lock">Chương khóa</span>' : `<span class="badge badge-active">Đang học · ${done}/${inCh.length}</span>`;
        return `<section class="card chapter"><div class="card-head"><h2>${esc(chp.title)} <small class="muted">${esc(chp.weeks)}</small></h2>${chBadge}</div>
          <p class="muted small">${esc(ph.title)}: ${esc(ph.focus)}${exam ? ` Cuối chương: <b>${esc(exam.title)}</b>. Phải đạt mới sang chương tiếp theo.` : ''}</p>
          <div class="table-wrap"><table class="list path-table"><thead><tr><th>#</th><th>Bài</th><th>Điều kiện qua</th><th>Trạng thái</th><th>Tốt nhất</th><th>Số lần thi</th><th></th></tr></thead>
          <tbody>${list.map(row).join('')}</tbody></table></div></section>`;
      }).join('')}
      <section class="card"><h2>Nguyên tắc duy trì</h2><ul>
        <li><b>60–90 phút mỗi ngày</b> hiệu quả hơn học dồn 5 tiếng cuối tuần: 30 phút sáng cho từ vựng / ngữ pháp, 45–60 phút tối cho nghe hoặc giải đề.</li>
        <li><b>Chữa đề kỹ hơn làm đề:</b> sau mỗi bài kiểm tra, bấm "Ghi câu sai vào Sổ tay lỗi" và đọc lại phần giải thích.</li>
        <li>Không qua bài thì quay lại phần <b>Học</b>, đọc lại công thức ở câu sai rồi thi lại. Lần thi lại sẽ là đề khác.</li></ul></section>`;
  };

  /* ---------- trang 1 bài: Học / Kiểm tra ---------- */
  A.views.unit = function () {
    const q = A.query(), u = U.find((x) => x.id === q.get('id')) || U[0];
    const tab = q.get('tab') || 'learn';
    const i = U.indexOf(u), prev = U[i - 1], next = U[i + 1];
    const st = status(u), s = get(u.id);
    const head = `<div class="crumbs"><a href="#/path">← Lộ trình qua cửa</a> · ${esc(D.chapters[u.ch - 1].title)} (${esc(D.chapters[u.ch - 1].weeks)}) · Bài ${i + 1}/${U.length}</div>
      <h1 class="page-title">${esc(u.title)} ${badge(st)}</h1>`;
    if (st === 'locked') return `${head}<section class="card"><p>Bài này đang khóa. Hãy qua bài <a href="#/unit?id=${prev.id}"><b>${esc(prev.title)}</b></a> trước (${esc(rule(prev))}).</p></section>`;
    const tabs = `<div class="toolbar"><a class="chip ${tab === 'learn' ? 'is-on' : ''}" href="#/unit?id=${u.id}">1 · Học</a><a class="chip ${tab === 'test' ? 'is-on' : ''}" href="#/unit?id=${u.id}&tab=test">2 · Kiểm tra</a></div>
      <div class="formula-link"><b>Điều kiện qua bài:</b> ${esc(rule(u))}${u.test.note ? ` · ${esc(u.test.note)}` : ''}</div>`;

    if (tab !== 'test') {
      return `${head}${tabs}<p class="lead">${esc(u.why)}</p>
        ${u.learn.map(blockAt(u)).join('')}
        ${u.dictation ? dictBlock(u) : ''}${u.shadow ? shadowBlock(u) : ''}${u.notebook ? notebookBlock() : ''}
        ${u.links ? `<section class="card"><h3>Luyện thêm (không bắt buộc)</h3><div class="toolbar">${u.links.map(([t, h]) => `<a class="btn btn-ghost btn-sm" href="${h}">${esc(t)}</a>`).join('')}</div></section>` : ''}
        <section class="card done-card"><div class="toolbar">${s.learned ? `<a class="btn" href="#/unit?id=${u.id}&tab=test">Vào kiểm tra →</a><span class="muted small">Đã học xong ngày ${A.fmtShort(s.learned)}</span>`
          : doneBox(u)}</div></section>`;
    }

    if (u.external) {
      const best = (A.state.scores || []).filter((x) => x.type === 'LR').map((x) => Number(x.a) + Number(x.b));
      return `${head}${tabs}<section class="card"><p>Bài này kiểm tra bằng <b>đề full ETS thật</b>: 200 câu, 120 phút. Làm trên sách rồi ghi điểm vào <a href="#/scores">Điểm thi thử</a>.</p>
        <p>Điểm L&R cao nhất đã ghi: <b>${best.length ? Math.max(...best) : 'chưa có'}</b> / cần ≥ ${u.test.target}.</p>
        ${isPassed(u) ? '<p class="ok">Đã đạt. Bạn sẵn sàng cho kỳ thi thật!</p>' : '<a class="btn" href="#/scores">Ghi điểm đề full →</a>'}</section>`;
    }
    if (!s.learned && !s.passed) return `${head}${tabs}<section class="card"><p>Hãy học phần <b>1 · Học</b> và bấm "Tôi đã học xong" trước khi kiểm tra.</p><a class="btn" href="#/unit?id=${u.id}">← Về phần Học</a></section>`;

    if (!ts || ts.unit !== u.id) ts = buildTest(u);
    let n = 0, hasAudio = false;
    const body = ts.groups.map((g, gi) => {
      if (g.audio) hasAudio = true;
      const passage = g.text ? `<div class="passage">${nl(g.text).replace(/\[(\d)\]/g, '<b class="blank">___(<span>$1</span>)___</b>')}</div>`
        : g.docs ? g.docs.map((d) => `<div class="passage">${nl(d)}</div>`).join('') : '';
      const qs = g.items.map((it, qi) => {
        n++;
        const k = `${gi}-${qi}`, mine = ts.answers[k];
        const showTxt = !g.hide || ts.submitted;
        const opts = it.options.map((o, oi) => {
          const cls = ts.submitted ? (oi === it.answer ? 'opt-right' : oi === mine ? 'opt-wrong' : '') : '';
          return `<label class="opt ${cls}"><input type="radio" name="pt-${k}" data-action="pt-ans" data-k="${k}" data-v="${oi}" ${mine === oi ? 'checked' : ''} ${ts.submitted ? 'disabled' : ''}> ${showTxt ? `(${LET[oi]}) ${esc(o)}` : LET[oi]}</label>`;
        }).join('');
        const qText = it.q ? esc(it.q) : g.hide && !ts.submitted ? '<span class="muted small">(nghe và chọn đáp án)</span>' : g.transcript && g.hide ? `<i>${esc(g.transcript)}</i>` : '';
        const expl = ts.submitted && (it.f || it.why) ? `<div class="why">${it.type ? `<span class="badge badge-todo">${esc(it.type)}</span> ` : ''}${it.f ? `<div class="fx"><b>Công thức:</b> ${esc(it.f)}</div>` : ''}${it.why ? `<div>${esc(it.why)}</div>` : ''}</div>` : '';
        return `<div class="q"><div class="q-text"><b>${n}.</b> ${qText}</div><div class="opts ${showTxt ? 'col' : 'row'}">${opts}</div>${expl}</div>`;
      }).join('');
      return `<section class="card">
        ${g.title || g.audio ? `<div class="card-head"><h3>${esc(g.title || g.label || (g.hide ? `Câu ${n + 1}` : 'Đoạn nghe'))}</h3>${g.audio ? `<button class="btn btn-sm" data-action="pt-play" data-g="${gi}">▶ Nghe</button>` : ''}</div>` : ''}
        ${g.photo ? K.photoFig(g.photo) : ''}${g.scene && ts.submitted ? `<div class="scene small">Mô tả ảnh: ${esc(g.scene)}</div>` : ''}
        ${passage}${qs}
        ${ts.submitted && g.audio && !g.photo ? `<details ${g.hide ? '' : 'open'}><summary>Transcript tương tác</summary>${K.transcriptBox(g.audio)}</details>` : ''}
      </section>`;
    }).join('');
    const ok = ts.submitted && ts.score >= ts.need;
    const result = ts.submitted ? `<div class="result-bar ${ok ? 'pass' : 'fail'}">
        ${ok ? '<b>ĐẠT</b>' : '✗ <b>CHƯA ĐẠT</b>'}: đúng <b>${ts.score}/${ts.total}</b> (${pctOf(ts.score, ts.total)}%), cần ≥ ${ts.need}/${ts.total} · ${mmss(ts.used)}
        <div class="toolbar">${ok ? (next ? `<a class="btn" href="#/unit?id=${next.id}">Bài tiếp: ${esc(next.title)} →</a>` : '<a class="btn" href="#/path">Xem lộ trình</a>')
          : `<a class="btn" href="#/unit?id=${u.id}">← Ôn lại phần Học</a><button class="btn" data-action="pt-new">Thi lại (đề mới)</button>`}
          <button class="btn btn-ghost btn-sm" data-action="pt-errors">Ghi câu sai vào Sổ tay lỗi</button></div></div>` : '';
    setTimeout(startTimer, 0);
    return `${head}${tabs}${result}
      ${!ts.submitted ? `<div class="test-bar"><span>${ts.total} câu · cần đúng ≥ <b>${ts.need}</b></span>${ts.limit ? `<span><b id="pt-remain">${mmss(ts.limit - (Date.now() - ts.start) / 1000)}</b></span>` : ''}${hasAudio ? K.speedSelect() : ''}</div>` : ''}
      ${s.attempts.length && !ts.submitted ? `<p class="muted small">Đã thi ${s.attempts.length} lần · tốt nhất ${s.best}%${s.passed ? ' · đã qua (thi lại để ôn)' : ''}</p>` : ''}
      ${body}
      <div class="toolbar">${ts.submitted ? '' : '<button class="btn" data-action="pt-submit">Nộp bài</button>'}</div>`;
  };

  /* ---------- trang chủ: thẻ bài tiếp theo ---------- */
  const prevExtra = A.dashboardExtra;
  A.dashboardExtra = function () {
    const cur = current(), passed = U.filter(isPassed).length;
    return `<section class="card"><div class="card-head"><h2>Lộ trình qua cửa: ${passed}/${U.length} bài</h2><a href="#/path" class="small">Quản lý tiến độ →</a></div>
      <div class="bar"><i style="width:${pctOf(passed, U.length)}%"></i></div>
      ${cur ? `<a class="lesson-item is-next" href="#/unit?id=${cur.id}${get(cur.id).learned ? '&tab=test' : ''}"><span class="badge badge-todo">Bài ${U.indexOf(cur) + 1}</span><b>${esc(cur.title)}</b><small>${badge(status(cur))} · ${esc(rule(cur))}</small></a>` : '<p>Đã qua toàn bộ lộ trình.</p>'}
    </section>` + (prevExtra ? prevExtra() : '');
  };
  A.navGroup.unit = 'path';
  A.pathKit = { vocabQs, isPassed, status, ensure, get, current, needOf };

  /* ---------- sự kiện ---------- */
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-action]');
    if (!el) return;
    const u = () => U.find((x) => x.id === A.query().get('id')) || U[0];
    switch (el.dataset.action) {
      case 'pu-learned': { if (left(u()).length) { A.toast('Còn mục chưa xong — xem danh sách cuối trang'); return; } const s = ensure(u().id); s.learned = s.learned || A.today(); A.save(); location.hash = `#/unit?id=${u().id}&tab=test`; break; }
      case 'pt-play': K.playSeq(ts.groups[+el.dataset.g].audio); break;
      case 'pt-submit': {
        const blank = ts.total - Object.keys(ts.answers).length;
        if (blank > 0 && !confirm(`Còn ${blank} câu chưa chọn. Vẫn nộp bài?`)) return;
        submitTest(false); break;
      }
      case 'pt-new': K.stopSpeak(); ts = buildTest(u()); A.render(); window.scrollTo(0, 0); break;
      case 'pt-errors': {
        const list = [];
        ts.groups.forEach((g, gi) => g.items.forEach((it, qi) => {
          const mine = ts.answers[`${gi}-${qi}`];
          if (mine === it.answer) return;
          list.push({ skill: u().skill, part: u().title, mistake: `${it.q || g.transcript || g.scene || ''} → chọn ${mine == null ? '(bỏ trống)' : `(${LET[mine]}) ${it.options[mine]}`}`, fix: `(${LET[it.answer]}) ${it.options[it.answer]}${it.why ? ' — ' + it.why : ''}` });
        }));
        A.addErrors(list);
        A.toast(list.length ? `Đã ghi ${list.length} câu sai vào Sổ tay lỗi` : 'Không có câu sai');
        break;
      }
      case 'dc-play': K.playSeq([{ text: ds.list[ds.idx], g: ds.idx % 2 ? 'M' : 'W', seed: ds.idx }]); break;
      case 'dc-check': {
        if (!ds.text.trim()) { A.toast('Hãy gõ câu bạn nghe được'); return; }
        ds.res = K.readAccuracy(ds.list[ds.idx], ds.text); ds.sum += ds.res.acc;
        const s = ensure(u().id); s.dictation = (s.dictation || 0) + 1; A.save(); A.render(); break;
      }
      case 'dc-next': ds.idx++; ds.text = ''; ds.res = null; if (ds.idx >= ds.list.length) markStep(u().id, 'dict', 'Xong chép chính tả'); A.render(); break;
      case 'dc-new': buildDict(u().dictation); A.render(); break;
      case 'sh-play': { const i = +el.dataset.i, id = u().id, cur = sh; K.playSeq([{ text: sh.lines[i].text, g: sh.lines[i].who, seed: 1 }]).then((ok) => { if (!ok || cur !== sh) return; sh.heard = sh.heard || new Set(); sh.heard.add(i); if (sh.heard.size >= sh.lines.length) markStep(id, 'sh', 'Xong shadowing'); }); break; }
      case 'sh-all': { const id = u().id, cur = sh; K.playSeq(sh.lines.map((l) => ({ text: l.text, g: l.who, seed: 1, gap: 400 }))).then((ok) => { if (ok && cur === sh) markStep(id, 'sh', 'Xong shadowing'); }); break; }
      case 'sh-new': K.stopSpeak(); buildShadow(u().shadow); A.render(); break;
      case 'pl-read': markStep(u().id, el.dataset.k); break;
      case 'pl-ex': { const id = u().id, i = +el.dataset.i, b = u().learn[i];
        el.disabled = true; el.textContent = 'Đang đọc…';
        K.playSeq(b.examples.map((e, k) => ({ text: e.replace(/\([^)]*\)/g, '').replace(/[[\]…]/g, '').replace(/\b[A-Z]{2,}\b/g, (w) => w.toLowerCase()).trim(), g: k % 2 ? 'M' : 'W', seed: k, gap: 600 }))).then((ok) => { if (ok) markStep(id, `b${i}`, 'Đã nghe ví dụ'); else if (el.isConnected) { el.disabled = false; el.textContent = '▶ Nghe ví dụ'; } });
        break; }
      case 'pv-topic': { const id = u().id, i = +el.dataset.i, t = topicsOf(+el.dataset.p)[i];
        el.disabled = true; el.textContent = 'Đang đọc…';
        K.playSeq(t.words.flatMap((w) => [{ text: w[0], g: 'W', seed: 0, gap: 300 }].concat(w[3] ? [{ text: w[3], g: 'M', seed: 0, gap: 700 }] : []))).then((ok) => { if (ok) markStep(id, `v${i}`, 'Đã nghe hết chủ đề'); else if (el.isConnected) { el.disabled = false; el.textContent = '▶ Nghe cả chủ đề'; } });
        break; }
      case 'pv-say': K.playSeq([{ text: el.dataset.t, g: 'W', seed: 0 }]); break;
      case 'pv-jump': document.getElementById('vt-' + el.dataset.i)?.scrollIntoView({ behavior: 'smooth' }); break;
      case 'pv-add': {
        const have = new Set(A.state.vocab.map((v) => v.term.toLowerCase()));
        let n = 0;
        (window.VOCAB600 || []).filter((t) => t.part === +el.dataset.p).forEach((t) => t.words.forEach((w) => {
          if (have.has(w[0].toLowerCase())) return;
          A.state.vocab.push({ id: A.uid(), term: w[0], meaning: `${w[2]} · ${w[3]}`, topic: t.topic.replace(/ \(.*\)$/, ''), box: 0, due: null }); n++;
        }));
        A.save(); A.toast(`Đã thêm ${n} từ vào bộ thẻ ôn (mục Từ vựng)`); A.render(); break;
      }
      case 'para-del': A.tomb(el.dataset.id); A.state.paraphrase = (A.state.paraphrase || []).filter((x) => x.id !== el.dataset.id); A.save(); A.render(); break;
      default:
    }
  });
  document.addEventListener('change', (ev) => {
    const el = ev.target.closest('[data-action]');
    if (!el) return;
    if (el.dataset.action === 'pt-ans' && ts && !ts.submitted) ts.answers[el.dataset.k] = +el.dataset.v;
    if (el.dataset.action === 'sh-text') { sh.show = el.checked; A.render(); }
  });
  document.addEventListener('input', (ev) => {
    const el = ev.target.closest('[data-action="dc-text"]');
    if (el && ds) ds.text = el.value;
  });
  document.addEventListener('submit', (ev) => {
    const f = ev.target;
    if (f.dataset.form !== 'para-add') return;
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(f).entries());
    A.state.paraphrase = A.state.paraphrase || [];
    A.state.paraphrase.push({ id: A.uid(), a: d.a.trim(), b: d.b.trim(), note: (d.note || '').trim(), date: A.today() });
    A.save(); A.toast('Đã thêm vào sổ paraphrase'); A.render();
  });
})();
