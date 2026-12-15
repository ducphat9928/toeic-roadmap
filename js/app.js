'use strict';
(function () {
  const P = window.PLAN;

  /* ---------- tiện ích ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nl = (s) => esc(s).replace(/\n/g, '<br>');
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const diffDays = (a, b) => Math.round((parse(b) - parse(a)) / 864e5); // b - a
  const fmt = (s) => { const d = parse(s); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`; };
  const fmtShort = (s) => { const d = parse(s); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
  const today = () => iso(new Date());
  const pct = (a, b) => (b ? Math.min(100, Math.round((a / b) * 100)) : 0);

  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------- dữ liệu lưu trữ ---------- */
  const KEY = 'toeic-roadmap-v1';
  const fresh = () => ({
    log: {},            // { 'YYYY-MM-DD': { ca1: true, ca2: true } }
    deliverables: {},   // { 'm1-0': true }
    vocab: P.seedVocab.map((v, i) => ({ id: 's' + i, term: v[0], meaning: v[1], topic: v[2], box: 0, due: null })),
    verbs: {},          // { 'go': true }
    errors: [],
    scores: [],
    practice: [],       // kết quả luyện tập 4 kỹ năng
    lessons: {},        // { lessonId: { answers: { blockIdx: chọn } } }
    path: {},           // lộ trình qua cửa: { unitId: { learned, passed, best, attempts: [] } }
    paraphrase: []      // sổ paraphrase: { a: từ trong bài, b: từ trong đáp án }
  });
  let state = load();
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && typeof s === 'object') return Object.assign(fresh(), s);
    } catch (e) { /* dữ liệu hỏng → bắt đầu lại */ }
    return fresh();
  }
  const save = () => { actCache = null; localStorage.setItem(KEY, JSON.stringify(state)); if (window.App && window.App.onSave) window.App.onSave(); };
  const tomb = (id) => { state.del = state.del || {}; state.del[id] = today(); }; // đánh dấu đã xóa để máy khác không đồng bộ ngược lại

  /* ---------- logic lộ trình ---------- */
  function phaseIndexOf(d) { // -1: trước lộ trình, 0..4, 5: đã xong
    if (d < P.phases[0].start) return -1;
    for (let i = 0; i < P.phases.length; i++) if (d <= P.phases[i].end) return i;
    return P.phases.length;
  }
  const clampPhase = (i) => Math.min(Math.max(i, 0), P.phases.length - 1);
  const weekOf = (d) => Math.min(20, Math.max(1, Math.floor(diffDays(P.start, d) / 7) + 1));

  function dayPlan(d, month) {
    const dow = parse(d).getDay();
    month = month || clampPhase(phaseIndexOf(d)) + 1;
    const w = P.week[dow];
    const plan = { date: d, dow, month, name: w.name, time: w.time, note: w.note, sessions: [], rest: false };
    if (dow === 0 && month < 3) {
      plan.rest = true;
      plan.restText = 'Nghỉ ngơi hoàn toàn — phục hồi năng lượng cho tuần mới.';
      return plan;
    }
    let ca1 = w.ca1, min1 = 40, ca2 = w.ca2;
    if (dow === 0) {
      if (month === 5) { ca1 = 'Thi thử 1 đề Full test Speaking & Writing trên máy tính, bấm giờ chuẩn 80 phút.'; min1 = 80; }
      else { ca1 = 'Thi thử 1 đề Full test Listening & Reading, bấm giờ chuẩn 120 phút.'; min1 = 120; }
    }
    if (dow === 6 && month < 3) ca2 = w.ca2Early;
    plan.sessions.push({ key: 'ca1', label: dow === 0 ? 'Thi thử' : 'Ca 1 · Input', text: ca1, min: min1 });
    plan.sessions.push({ key: 'ca2', label: dow === 0 ? 'Chữa đề' : 'Ca 2 · Output', text: ca2, min: 40 });
    return plan;
  }

  /* Ngày có học: tick ca học, làm bài, ôn từ, tra từ, làm lại câu sai… (không chỉ khi tick đủ 2 ca) */
  let actCache = null;
  function activityDays() {
    if (actCache) return actCache;
    const s = new Set(Object.keys(state.log));
    (state.practice || []).forEach((p) => p && p.date && s.add(p.date));
    Object.values(state.vrev || {}).forEach((r) => r && r.last && s.add(r.last));
    Object.values(state.lookups || {}).forEach((r) => r && r.last && s.add(r.last));
    (state.wrong || []).forEach((w) => w && w.t && s.add(iso(new Date(w.t))));
    Object.values(state.path || {}).forEach((u) => (u && u.attempts || []).forEach((a) => a && a.date && s.add(a.date)));
    return (actCache = s);
  }
  function dayStatus(d) {
    const plan = dayPlan(d);
    const l = state.log[d] || {};
    const n = (l.ca1 ? 1 : 0) + (l.ca2 ? 1 : 0);
    if (plan.rest) return 'rest';
    if (n === 2) return l.bu ? 'made' : 'done';
    if (n === 1 || activityDays().has(d)) return 'partial';
    if (d < today()) return d < P.start ? 'none' : 'missed';
    return 'future';
  }
  const studied = (s) => s === 'done' || s === 'made' || s === 'partial';

  function streak() {
    let d = today();
    if (!studied(dayStatus(d))) d = addDays(d, -1);
    let n = 0;
    while (d >= P.start) {
      const s = dayStatus(d);
      if (studied(s)) n++;
      else if (s !== 'rest') break;
      d = addDays(d, -1);
    }
    return n;
  }

  /* ---------- Hàng đợi buổi học: không được nợ ----------
     Mọi ca chưa xong từ ngày bắt đầu đến hôm nay xếp thành hàng (ngày cũ trước, Ca 1 trước Ca 2).
     Chỉ ca đầu hàng được học; ca tự tick khi làm xong hết các bài của ca (nghe/làm hết rồi nộp). */
  const taskKey = (h) => h.replace(/^#\//, '').replace(/&.*$/, '');
  const tasksOf = (s) => (App.linksFor ? App.linksFor(s.text, s.key) : []).map(([label, href]) => ({ label, href, key: taskKey(href) }));
  const logHas = (d, k) => !!(state.log[d] || {})[k];
  const taskDone = (d, s, x) => logHas(d, s.key) || logHas(d, `${s.key}:${x.key}`);
  function queueStart() { const r = state.resetAt ? iso(new Date(state.resetAt)) : ''; return r > P.start ? r : P.start; }
  function queue(limit = 1000) {
    const out = [], t = today();
    for (let d = queueStart(); d <= t && out.length < limit; d = addDays(d, 1)) {
      const plan = dayPlan(d);
      if (plan.rest) continue;
      plan.sessions.forEach((s) => { if (!logHas(d, s.key)) out.push({ plan, s, date: d }); });
    }
    return out.slice(0, limit);
  }
  function sessionState(d, key) {
    if (logHas(d, key)) return 'done';
    if (d > today()) return 'future';
    const h = queue(1)[0];
    return h && h.date === d && h.s.key === key ? 'current' : 'locked';
  }
  function finishSession(d, key) {
    state.log[d] = Object.assign({}, state.log[d], { [key]: true }, d < today() ? { bu: (state.log[d] || {}).bu || today() } : {});
  }
  // Gọi khi làm xong 1 bài (đã nghe/làm hết + nộp): tính cho ca đầu hàng nếu ca đó có bài này
  function creditTask(key) {
    const h = queue(1)[0];
    if (!h) return false;
    const ts = tasksOf(h.s), x = ts.find((y) => y.key === key);
    if (!x || taskDone(h.date, h.s, x)) return false;
    state.log[h.date] = Object.assign({}, state.log[h.date], { [`${h.s.key}:${key}`]: true });
    const left = ts.filter((y) => !taskDone(h.date, h.s, y)).length;
    if (!left) finishSession(h.date, h.s.key);
    save();
    const when = h.date < today() ? ` (học bù ${fmt(h.date)})` : '';
    toast(left ? `✓ ${x.label} · ${h.s.label}${when} còn ${left} bài` : `Hoàn thành ${h.s.label}${when}!`);
    return true;
  }
  // tương thích: danh sách ngày còn nợ (ngày trước hôm nay)
  function makeupList() {
    const by = new Map();
    queue().filter((x) => x.date < today()).forEach((x) => { if (!by.has(x.date)) by.set(x.date, { plan: x.plan, left: [] }); by.get(x.date).left.push(x.s); });
    return [...by.values()];
  }

  function phaseStatus(i) {
    const ph = P.phases[i];
    const done = ph.outputs.every((_, j) => state.deliverables[`m${ph.month}-${j}`]);
    const t = today();
    if (done) return ['done', 'Hoàn thành'];
    if (t >= ph.start && t <= ph.end) return ['active', 'Đang thực hiện'];
    if (t > ph.end) return ['late', 'Quá hạn'];
    return ['todo', 'Chưa bắt đầu'];
  }

  const vocabDue = () => state.vocab.filter((v) => !v.due || v.due <= today());
  const vocabMastered = () => state.vocab.filter((v) => { const r = (state.vrev || {})[v.term.toLowerCase().trim()]; return r ? r.b >= 3 : v.box >= 3; }).length;
  const verbsKnown = () => P.verbs.filter((v) => state.verbs[v[0]]).length;

  /* ---------- biểu đồ ---------- */
  function lineChart({ labels, series, min, max, band, ticks = 5 }) {
    const W = 640, H = 230, pl = 44, pr = 14, pt = 14, pb = 30;
    const n = labels.length;
    const x = (i) => (n <= 1 ? pl + (W - pl - pr) / 2 : pl + (i * (W - pl - pr)) / (n - 1));
    const y = (v) => pt + (H - pt - pb) * (1 - (v - min) / (max - min));
    let g = '';
    for (let k = 0; k <= ticks; k++) {
      const v = min + ((max - min) * k) / ticks;
      g += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${pl - 6}" y="${y(v) + 4}" class="axis" text-anchor="end">${Math.round(v)}</text>`;
    }
    if (band) g += `<rect x="${pl}" width="${W - pl - pr}" y="${y(band[1])}" height="${y(band[0]) - y(band[1])}" class="band"/><text x="${W - pr - 4}" y="${y(band[1]) - 4}" class="axis band-label" text-anchor="end">Mục tiêu ${band[0]}–${band[1]}</text>`;
    const step = Math.ceil(n / 8);
    labels.forEach((l, i) => { if (i % step === 0 || i === n - 1) g += `<text x="${x(i)}" y="${H - 8}" class="axis" text-anchor="middle">${esc(l)}</text>`; });
    series.forEach((s) => {
      const pts = s.values.map((v, i) => (v == null ? null : [x(i), y(v), v])).filter(Boolean);
      if (pts.length > 1) g += `<polyline points="${pts.map((p) => p[0] + ',' + p[1]).join(' ')}" fill="none" stroke="${s.color}" stroke-width="2.5"/>`;
      pts.forEach((p) => { g += `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${s.color}"><title>${esc(s.name)}: ${p[2]}</title></circle>`; });
    });
    const legend = series.map((s) => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('');
    return `<div class="legend">${legend}</div><svg viewBox="0 0 ${W} ${H}" class="chart" role="img">${g}</svg>`;
  }

  /* ---------- các màn hình ---------- */
  const views = {};

  function taskList(plan, s, st) {
    const ts = tasksOf(s);
    if (!ts.length) return st === 'current' ? `<div class="go-links"><button class="btn btn-sm" data-action="finish-session" data-date="${plan.date}" data-key="${s.key}">✓ Đã làm xong ca này</button></div>` : '';
    return `<ul class="tasks">${ts.map((x) => {
      const ok = taskDone(plan.date, s, x);
      return `<li class="${ok ? 'ok' : ''}"><span class="tk">${ok ? '✓' : '○'}</span>${st === 'current' && !ok ? `<a class="btn btn-sm" href="${x.href}">${esc(x.label)} →</a>` : `<span>${esc(x.label)}</span>`}</li>`;
    }).join('')}</ul>`;
  }
  const ST_TXT = { done: 'Đã xong', current: 'Đang học', locked: 'Khóa · học xong buổi trước', future: 'Chưa tới ngày' };
  function sessionCard(plan, s) {
    const st = sessionState(plan.date, s.key);
    const ts = tasksOf(s), n = ts.filter((x) => taskDone(plan.date, s, x)).length;
    return `<div class="session st-${st} ${st === 'done' ? 'is-done' : ''}">
      <div class="check"><span class="sbox" title="${ST_TXT[st]}">${st === 'done' ? '✓' : st === 'current' ? '▶' : ''}</span>
        <span>
          <b>${esc(s.label)} <em>${s.min} phút</em> <span class="badge ${st === 'done' ? 'badge-done' : st === 'current' ? 'badge-active' : 'badge-lock'}">${ST_TXT[st]}${ts.length && st !== 'done' ? ` · ${n}/${ts.length} bài` : ''}</span></b>
          ${esc(s.text)}
        </span>
      </div>
      ${st === 'current' || (st === 'done' && ts.length) ? taskList(plan, s, st) : ''}
    </div>`;
  }
  const links = (s) => {
    const l = App.linksFor ? App.linksFor(s.text, s.key) : [];
    return l.length ? `<div class="go-links">${l.map(([t, h]) => `<a class="btn btn-sm btn-ghost" href="${h}">${esc(t)} →</a>`).join('')}</div>` : '';
  };
  function makeupCard() {
    const q = queue(), owed = q.filter((x) => x.date < today());
    if (!owed.length) return '';
    const h = q[0];
    const days = [...new Set(owed.map((x) => x.date))];
    return `<section class="card makeup"><div class="card-head"><h2>Học bù trước · còn nợ ${owed.length} buổi</h2><a class="small" href="#/week">Lịch tuần →</a></div>
      <p class="muted small">Không được nợ bài: buổi bị lỡ được đưa vào buổi học tiếp theo. Học xong buổi cũ thì buổi mới mới mở. Mỗi bài phải nghe/làm hết rồi nộp mới được tính.</p>
      <div class="mu-day"><h3>${esc(h.plan.name)} ${fmt(h.date)}</h3>${sessionCard(h.plan, h.s)}</div>
      ${owed.length > 1 ? `<p class="muted small">Tiếp theo: ${owed.slice(1, 6).map((x) => `${esc(x.s.label.split(' · ')[0])} ${fmtShort(x.date)}`).join(', ')}${owed.length > 6 ? '…' : ''} rồi mới tới hôm nay. (${days.length} ngày)</p>` : '<p class="muted small">Xong buổi này là tới bài hôm nay.</p>'}
    </section>`;
  }

  views[''] = function () {
    const t = today();
    const pi = phaseIndexOf(t);
    const ph = P.phases[clampPhase(pi)];
    const plan = dayPlan(t);
    const wk = weekOf(t);
    const weekStart = addDays(P.start, (wk - 1) * 7);
    let hero;
    if (pi < 0) hero = `<h1>Lộ trình bắt đầu ngày ${fmt(P.start)}</h1><p>Còn ${diffDays(t, P.start)} ngày nữa. Hãy chuẩn bị tài liệu và lịch học.</p>`;
    else if (pi >= P.phases.length) hero = `<h1>Đã hoàn thành lộ trình 20 tuần</h1><p>Ghi lại điểm thi chính thức trong mục Điểm thi thử.</p>`;
    else hero = `<div class="eyebrow">Tuần ${wk}/20 · Tháng ${ph.month}${ph.note ? ' · ' + esc(ph.note) : ''}</div><h1>${esc(ph.focus)}</h1>
      <div class="bar"><i style="width:${pct(diffDays(P.start, t) + 1, diffDays(P.start, P.end) + 1)}%"></i></div>
      <p class="muted">Đã đi được ${diffDays(P.start, t) + 1}/${diffDays(P.start, P.end) + 1} ngày của lộ trình.</p>`;

    const weekDots = Array.from({ length: 7 }, (_, i) => {
      const d = addDays(weekStart, i);
      const s = dayStatus(d);
      return `<div class="dot dot-${s} ${d === t ? 'is-today' : ''}" title="${fmt(d)}"><span>${P.week[parse(d).getDay()].name.replace('Thứ ', 'T').replace('Chủ nhật', 'CN')}</span><small>${fmtShort(d)}</small></div>`;
    }).join('');

    const exams = P.exams.map((e) => {
      const n = diffDays(t, e.date);
      return `<div class="stat"><div class="stat-num">${n > 0 ? n : n === 0 ? 'Hôm nay' : '✓'}</div><div class="stat-lbl">${n > 0 ? 'ngày đến ' : ''}${esc(e.name)}<br><span class="muted">${fmt(e.date)} · mục tiêu ${esc(e.target)}</span></div></div>`;
    }).join('');

    return `
      <section class="hero card">${hero}</section>
      ${makeupCard()}<!--home-extra-->
      <div class="grid-2">
        <section class="card">
          <div class="card-head"><h2>Hôm nay · ${esc(plan.name)} ${fmt(t)}</h2><a class="btn btn-sm" href="#/timer">▶ Bắt đầu ca học</a></div>
          ${plan.rest ? `<div class="rest">${esc(plan.restText)}</div>` : plan.sessions.map((s) => sessionCard(plan, s)).join('')}
          <div class="meta"><div><b>Khung giờ</b><br>${nl(plan.time)}</div><div><b>Ghi chú thực hành</b><br>${esc(plan.note)}</div></div>
        </section>
        <section class="card">
          <h2>Tiến độ</h2>
          <div class="stats">
            <div class="stat"><div class="stat-num">${streak()}</div><div class="stat-lbl">ngày học liên tiếp</div></div>
            <div class="stat"><div class="stat-num">${state.vocab.length}<small>/400</small></div><div class="stat-lbl">cụm từ vựng · ${vocabMastered()} đã thuộc</div></div>
            <div class="stat"><div class="stat-num">${verbsKnown()}<small>/40</small></div><div class="stat-lbl">động từ bất quy tắc</div></div>
          </div>
          <h3>Tuần ${wk}</h3>
          <div class="dots">${weekDots}</div>
        </section>
      </div>
      ${App.dashboardExtra ? App.dashboardExtra() : ''}
      <section class="card"><h2>Đếm ngược kỳ thi</h2><div class="stats">${exams}</div></section>`;
  };

  /* ---------- cột mốc tới 990 ---------- */
  const nextMonday = (d) => { const x = new Date(d + 'T00:00:00'); const k = (8 - x.getDay()) % 7 || 7; return addDays(d, k); };
  function msDates() { // ngày bắt đầu/kết thúc từng mốc; mốc sau nối tiếp mốc trước, có thể tự đặt lại
    const out = {}; let prevEnd = P.end;
    P.milestones.forEach((m) => {
      if (!m.plan) { out[m.id] = { start: P.start, end: P.end }; prevEnd = P.end; return; }
      const start = (state.msStart || {})[m.id] || m.plan.start || nextMonday(prevEnd);
      const end = addDays(start, m.plan.weeks * 7 - 1);
      out[m.id] = { start, end }; prevEnd = end;
    });
    return out;
  }
  function msProgress(m) {
    if (m.plan) {
      let done = 0, total = 0;
      m.plan.blocks.forEach((b, bi) => b.outputs.forEach((_, oi) => { total++; if (state.deliverables[`${m.id}-${bi}-${oi}`]) done++; }));
      return { done, total, text: `Đầu ra đã đạt: ${done}/${total}` };
    }
    const units = (window.PATHDATA && window.PATHDATA.units) || [];
    const passed = units.filter((u) => state.path[u.id] && state.path[u.id].passed).length;
    let od = 0, ot = 0;
    P.phases.forEach((ph) => ph.outputs.forEach((_, j) => { ot++; if (state.deliverables[`m${ph.month}-${j}`]) od++; }));
    return { done: passed + od, total: units.length + ot, text: `Lộ trình qua cửa: ${passed}/${units.length} bài · Đầu ra 5 tháng: ${od}/${ot}` };
  }
  const bestLR = () => state.scores.filter((s) => s.type === 'LR').reduce((m, s) => Math.max(m, s.a + s.b), 0);
  const bestLROfficial = () => state.scores.filter((s) => s.type === 'LR' && s.kind === 'Chính thức').reduce((m, s) => Math.max(m, s.a + s.b), 0);

  views.milestones = function () {
    const best = bestLR(), bestOff = bestLROfficial(), M = P.milestones, D = msDates(), t = today();
    const cur = M.findIndex((m) => best < m.lr);
    const steps = M.map((m, i) => {
      const done = best >= m.lr, isCur = i === cur, pr = msProgress(m), d = D[m.id];
      const badge = done ? `<span class="badge badge-done">Đã đạt${bestOff >= m.lr ? ' · chính thức' : ' · thi thử'}</span>`
        : isCur ? '<span class="badge badge-active">Đang hướng tới</span>' : '<span class="badge badge-todo">Sau này</span>';
      const link = m.link ? `#/${m.link}` : `#/milestone?id=${m.id}`;
      return `<section class="card ms ${isCur ? 'is-current' : ''} ${done ? 'is-done' : ''}">
        <div class="ms-score"><div class="ms-num">${m.lr}</div><div class="muted small">L ${m.l} · R ${m.r}</div></div>
        <div class="ms-main">
          <div class="ms-head"><span class="eyebrow">Mốc ${i + 1}</span>${badge}</div>
          <h2>${esc(m.title)}</h2>
          <p class="muted small">${m.plan ? `${m.plan.weeks} tuần · ${fmt(d.start)} – ${fmt(d.end)}${t >= d.start && t <= d.end ? ' · đang trong giai đoạn này' : ''}` : esc(m.time)} · Speaking & Writing đi kèm: ${esc(m.sw)}</p>
          <div class="bar"><i style="width:${pct(pr.done, pr.total)}%"></i></div>
          <p class="muted small">${pr.text}</p>
          <p>${esc(m.can)}</p>
          <h3>Kỹ năng cần có</h3>
          <ul class="ms-list">${m.skills.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          <p class="small"><b>Điều kiện qua mốc:</b> ${esc(m.exit)}</p>
          <div class="toolbar"><a class="btn btn-sm ${isCur ? '' : 'btn-ghost'}" href="${link}">${m.link ? 'Xem kế hoạch 20 tuần' : `Xem kế hoạch ${m.plan.weeks} tuần`}</a></div>
        </div>
      </section>`;
    }).join('');
    const end = D[M[M.length - 1].id].end;
    return `<h1 class="page-title">Cột mốc tới 990</h1>
      <p class="muted">Bốn mốc điểm Listening & Reading, nối tiếp nhau đến khoảng <b>${fmt(end)}</b>. Trạng thái tự cập nhật theo điểm cao nhất trong mục Điểm thi thử${best ? ` (hiện tại: <b>${best}</b>)` : ''}; đầu ra của từng mốc tick trong trang kế hoạch.</p>
      ${steps}`;
  };

  views.milestone = function () {
    const M = P.milestones, i = M.findIndex((m) => m.id === query().get('id')), m = M[i];
    if (!m || !m.plan) return `<p>Không tìm thấy mốc này. <a href="#/milestones">Về danh sách cột mốc</a></p>`;
    const D = msDates(), d = D[m.id], t = today(), pr = msProgress(m), best = bestLR();
    const wk = t >= d.start && t <= d.end ? Math.floor(diffDays(d.start, t) / 7) + 1 : null;
    const prev = M[i - 1];
    const blocks = m.plan.blocks.map((b, bi) => {
      const bs = addDays(d.start, (b.w[0] - 1) * 7), be = addDays(d.start, b.w[1] * 7 - 1);
      const now = t >= bs && t <= be;
      const done = b.outputs.filter((_, oi) => state.deliverables[`${m.id}-${bi}-${oi}`]).length;
      return `<section class="card phase ${now ? 'is-current' : ''}">
        <div class="phase-side">
          <div class="phase-month">Tuần ${b.w[0]}–${b.w[1]}</div>
          <div class="muted">${fmt(bs)} – ${fmt(be)}</div>
          <span class="badge ${done === b.outputs.length ? 'badge-done' : now ? 'badge-active' : 'badge-todo'}">${done === b.outputs.length ? 'Đã xong' : now ? 'Đang học' : t > be ? 'Đã qua thời gian' : 'Sắp tới'}</span>
        </div>
        <div class="phase-main">
          <h2>${esc(b.title)}</h2>
          <p class="muted">${esc(b.focus)}</p>
          <dl class="ms-days">
            <dt>Ca 1</dt><dd>${esc(b.ca1)}</dd>
            <dt>Ca 2</dt><dd>${esc(b.ca2)}</dd>
            <dt>Cuối tuần</dt><dd>${esc(b.weekend)}</dd>
          </dl>
          <h3>Đầu ra phải đạt (${done}/${b.outputs.length})</h3>
          ${b.outputs.map((o, oi) => { const k = `${m.id}-${bi}-${oi}`; return `<label class="check"><input type="checkbox" data-action="toggle-deliverable" data-key="${k}" ${state.deliverables[k] ? 'checked' : ''}><span>${esc(o)}</span></label>`; }).join('')}
        </div>
      </section>`;
    }).join('');
    return `<div class="crumbs"><a href="#/milestones">Cột mốc tới 990</a> · Mốc ${i + 1}</div>
      <h1 class="page-title">Kế hoạch mốc ${m.lr}: ${esc(m.title)}</h1>
      <p class="muted">Mục tiêu Listening ${m.l} · Reading ${m.r} · Speaking & Writing ${esc(m.sw)}. ${m.plan.weeks} tuần, ${esc(m.plan.perDay)}.</p>
      <section class="card">
        <div class="card-head"><h2>Thời gian</h2>${wk ? `<span class="badge badge-active">Tuần ${wk}/${m.plan.weeks}</span>` : ''}</div>
        <p>${fmt(d.start)} – ${fmt(d.end)}. ${prev ? `Mặc định bắt đầu ngay sau mốc ${prev.lr}; ` : ''}đạt mốc trước sớm hơn thì đặt lại ngày bắt đầu, các mốc sau tự dời theo.</p>
        <form data-form="ms-start" class="form-row"><input type="hidden" name="id" value="${m.id}"><input type="date" name="start" value="${d.start}" style="max-width:200px" required><button class="btn btn-ghost">Đặt ngày bắt đầu</button>${(state.msStart || {})[m.id] ? `<button type="button" class="btn btn-ghost" data-action="ms-start-reset" data-id="${m.id}">Về mặc định</button>` : ''}</form>
        <div class="bar"><i style="width:${pct(pr.done, pr.total)}%"></i></div>
        <p class="muted small">${pr.text}${best ? ` · Điểm L&R cao nhất hiện tại: ${best}` : ''}</p>
      </section>
      <section class="card">
        <h2>Nhịp học mỗi tuần</h2>
        <div class="table-wrap"><table class="list"><tbody>${m.plan.rhythm.map(([a, b]) => `<tr><th style="width:110px">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div>
      </section>
      ${blocks}
      <section class="card"><h2>Điều kiện qua mốc</h2><p>${esc(m.exit)}</p>${M[i + 1] ? `<p class="muted small">Tiếp theo: <a href="#/milestone?id=${M[i + 1].id}">mốc ${M[i + 1].lr} · ${esc(M[i + 1].title)}</a></p>` : ''}</section>`;
  };

  views.roadmap = function () {
    const t = today();
    const cards = P.phases.map((ph, i) => {
      const [cls, label] = phaseStatus(i);
      const doneN = ph.outputs.filter((_, j) => state.deliverables[`m${ph.month}-${j}`]).length;
      const hint = {
        'm1-0': `Đã thuộc ${verbsKnown()}/40 động từ (mục Khung mẫu S&W).`,
        'm1-1': `Hiện có ${state.vocab.length} cụm, ${vocabMastered()} cụm đã thuộc (hộp ≥ 3).`
      };
      const items = ph.outputs.map((o, j) => {
        const k = `m${ph.month}-${j}`;
        return `<label class="check"><input type="checkbox" data-action="toggle-deliverable" data-key="${k}" ${state.deliverables[k] ? 'checked' : ''}><span>${esc(o)}${hint[k] ? `<small class="hint">${esc(hint[k])}</small>` : ''}</span></label>`;
      }).join('');
      return `<section class="card phase ${t >= ph.start && t <= ph.end ? 'is-current' : ''}">
        <div class="phase-side">
          <div class="phase-month">Tháng ${ph.month}</div>
          <div class="muted">Tuần ${ph.weeks}</div>
          <div class="muted">${fmt(ph.start)} – ${fmt(ph.end)}</div>
          ${ph.note ? `<div class="muted small">${esc(ph.note)}</div>` : ''}
          <span class="badge badge-${cls}">${label}</span>
        </div>
        <div class="phase-main">
          <h2>${esc(ph.focus)}</h2>
          <div class="bar"><i style="width:${pct(doneN, ph.outputs.length)}%"></i></div>
          <p class="muted small">Đầu ra bắt buộc cuối tháng: ${doneN}/${ph.outputs.length}</p>
          ${items}
        </div>
      </section>`;
    }).join('');
    return `<h1 class="page-title">Lộ trình 5 tháng</h1><p class="muted">Tick vào từng đầu ra khi đã đạt. Trạng thái giai đoạn tự cập nhật theo ngày và tiến độ.</p>${cards}`;
  };

  let weekMonth = null; // tháng đang xem trong Lịch tuần
  let weekOffset = 0;   // tuần đang xem so với tuần hiện tại
  views.week = function () {
    if (query().get('w')) { weekOffset = Number(query().get('w')) || 0; history.replaceState(null, '', '#/week'); }
    const t = today();
    const wk = Math.min(20, Math.max(1, weekOf(t) + weekOffset));
    const start = addDays(P.start, (wk - 1) * 7);
    const dates = Array.from({ length: 7 }, (_, i) => addDays(start, i));
    const rows = dates.map((d) => {
      const plan = dayPlan(d, weekMonth);
      const s = dayStatus(d);
      const cells = plan.rest
        ? `<td colspan="2" class="rest-cell">${esc(plan.restText)}</td>`
        : plan.sessions.map((x) => {
          const stt = sessionState(d, x.key);
          return `<td class="st-${stt}"><div class="check"><span class="sbox" title="${ST_TXT[stt]}">${stt === 'done' ? '✓' : stt === 'current' ? '▶' : ''}</span><span><b>${esc(x.label)}</b> ${esc(x.text)}</span></div>${stt === 'current' ? taskList(plan, x, stt) : ''}</td>`;
        }).join('');
      return `<tr class="${d === t ? 'is-today' : ''} st-${s}"><th>${esc(plan.name)}<br><small>${fmt(d)}</small></th>${cells}<td>${nl(plan.time)}</td><td>${esc(plan.note)}</td></tr>`;
    }).join('');
    const monthNow = clampPhase(phaseIndexOf(start)) + 1;
    const opts = [`<option value="">Theo ngày thực tế (Tháng ${monthNow})</option>`]
      .concat(P.phases.map((p) => `<option value="${p.month}" ${weekMonth === p.month ? 'selected' : ''}>Xem trước quy tắc Tháng ${p.month}</option>`)).join('');
    return `<h1 class="page-title">Lịch trình tuần ${wk}/20</h1>
      <p class="muted">75–90 phút/ngày = Ca 1 Input 40p + Nghỉ 5–10p + Ca 2 Output 40p. ${fmt(dates[0])} – ${fmt(dates[6])}</p>
      <div class="toolbar">
        <button class="btn btn-ghost" data-action="week-nav" data-dir="-1" ${wk <= 1 ? 'disabled' : ''}>← Tuần trước</button>
        <button class="btn btn-ghost" data-action="week-nav" data-dir="0">Tuần này</button>
        <button class="btn btn-ghost" data-action="week-nav" data-dir="1" ${wk >= 20 ? 'disabled' : ''}>Tuần sau →</button>
        <select data-action="week-month">${opts}</select>
      </div>
      <div class="table-wrap"><table class="schedule">
        <thead><tr><th>Ngày</th><th>Ca 1 (40 phút): Input<br><small>Nghe – Đọc – Từ vựng</small></th><th>Ca 2 (40 phút): Output<br><small>Nói – Viết – Ngữ pháp</small></th><th>Khung giờ</th><th>Ghi chú thực hành</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>`;
  };

  /* ---------- hẹn giờ ---------- */
  const timer = { stages: [], idx: 0, endAt: 0, remaining: 0, running: false, int: null, date: null };
  function buildStages() {
    const plan = dayPlan(today());
    const s = plan.rest ? [{ key: 'ca1', label: 'Ca 1 · Input', min: 40 }, { key: 'ca2', label: 'Ca 2 · Output', min: 40 }] : plan.sessions;
    timer.date = today();
    timer.stages = [
      { key: s[0].key, label: s[0].label, min: s[0].min, text: s[0].text },
      { key: null, label: 'Nghỉ giải lao', min: 10, text: 'Đứng dậy, uống nước, thả lỏng mắt.' },
      { key: s[1].key, label: s[1].label, min: s[1].min, text: s[1].text }
    ];
    timer.idx = 0;
    timer.remaining = timer.stages[0].min * 60;
  }
  buildStages();

  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.35, 0.7].forEach((t) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(0.2, ctx.currentTime + t);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.3);
        o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.3);
      });
    } catch (e) { /* không có âm thanh */ }
  }
  const mmss = (s) => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;

  function timerTick() {
    if (timer.running) timer.remaining = Math.max(0, Math.round((timer.endAt - Date.now()) / 1000));
    if (timer.running && timer.remaining <= 0) {
      const st = timer.stages[timer.idx];
      if (st.key) {
        state.log[timer.date] = Object.assign({}, state.log[timer.date], { [st.key]: true });
        save();
      }
      beep();
      toast(`Hết giờ: ${st.label}`);
      if (timer.idx < timer.stages.length - 1) {
        timer.idx++;
        timer.remaining = timer.stages[timer.idx].min * 60;
        timer.endAt = Date.now() + timer.remaining * 1000;
      } else {
        timer.running = false;
        clearInterval(timer.int);
        toast('Hoàn thành buổi học hôm nay!');
      }
      if (route() !== 'timer') render();
    }
    const st = timer.stages[timer.idx];
    const chip = $('#timer-chip');
    chip.hidden = !timer.running;
    chip.textContent = `${st.label} · ${mmss(timer.remaining)}`;
    document.title = timer.running ? `${mmss(timer.remaining)} · ${st.label}` : 'Học Toeic Mỗi Ngày';
    const big = $('#timer-big');
    if (big) {
      big.textContent = mmss(timer.remaining);
      $('#timer-ring').style.setProperty('--p', 1 - timer.remaining / (st.min * 60));
      $('#timer-stage').textContent = st.label;
      $('#timer-text').textContent = st.text || '';
      document.querySelectorAll('.stage').forEach((el, i) => el.classList.toggle('is-active', i === timer.idx));
      $('#timer-toggle').textContent = timer.running ? '❚❚ Tạm dừng' : '▶ Bắt đầu';
    }
  }

  views.timer = function () {
    if (!timer.running && timer.date !== today()) buildStages();
    const st = timer.stages[timer.idx];
    return `<h1 class="page-title">Hẹn giờ ca học</h1>
      <section class="card timer-card">
        <div class="stages">${timer.stages.map((s, i) => `<button class="stage ${i === timer.idx ? 'is-active' : ''}" data-action="timer-jump" data-i="${i}">${esc(s.label)}<small>${s.min} phút</small></button>`).join('')}</div>
        <div id="timer-ring" class="ring" style="--p:${1 - timer.remaining / (st.min * 60)}"><div><div id="timer-stage" class="muted">${esc(st.label)}</div><div id="timer-big" class="big">${mmss(timer.remaining)}</div></div></div>
        <p id="timer-text" class="timer-text">${esc(st.text || '')}</p>
        <div class="toolbar center">
          <button id="timer-toggle" class="btn" data-action="timer-toggle">${timer.running ? '❚❚ Tạm dừng' : '▶ Bắt đầu'}</button>
          <button class="btn btn-ghost" data-action="timer-skip">Bỏ qua ⏭</button>
          <button class="btn btn-ghost" data-action="timer-reset">Đặt lại</button>
        </div>
        <p class="muted small center">Hết mỗi ca học, ca đó được tự động đánh dấu hoàn thành cho hôm nay. Có thể chuyển sang mục khác, đồng hồ vẫn chạy.</p>
      </section>`;
  };

  /* ---------- từ vựng ---------- */
  const BOX_DAYS = [0, 1, 3, 7, 14, 30];
  let vocabReveal = false, vocabFilter = '';
  views.vocab = function () {
    const topics = [...new Set(state.vocab.map((v) => v.topic).filter(Boolean))];
    const q = vocabFilter.toLowerCase(), R = state.vrev || {};
    const list = state.vocab.filter((v) => !q || (v.term + ' ' + v.meaning + ' ' + v.topic).toLowerCase().includes(q));
    const lvl = (v) => { const r = R[v.term.toLowerCase().trim()]; return !r ? '<span class="muted">mới</span>' : r.b >= 3 ? '<span class="ok">thuộc</span>' : `đúng ${r.r || 0} lần`; };
    return `<h1 class="page-title">Thẻ của tôi</h1>
      <p class="muted">Từ bạn tự thêm và từ đã tra khi làm bài. Các thẻ này được ôn chung lịch với 600 từ TOEIC ở tab <a href="#/review">Ôn tập</a>.</p>
      <div class="stats">
        <div class="stat"><div class="stat-num">${state.vocab.length}<small>/400</small></div><div class="stat-lbl">cụm từ đã nạp (mục tiêu Tháng 1)</div><div class="bar"><i style="width:${pct(state.vocab.length, 400)}%"></i></div></div>
        <div class="stat"><div class="stat-num">${vocabMastered()}</div><div class="stat-lbl">đã thuộc</div></div>
      </div>
      <section class="card">
        <h2>Thêm cụm từ</h2>
        <form data-form="vocab-add" class="form">
          <input name="term" placeholder="Cụm từ tiếng Anh, vd: submit a proposal" required>
          <input name="meaning" placeholder="Nghĩa tiếng Việt" required>
          <input name="topic" placeholder="Chủ đề" list="topics">
          <datalist id="topics">${topics.map((t) => `<option value="${esc(t)}">`).join('')}</datalist>
          <button class="btn">Thêm</button>
        </form>
        <details><summary>Nhập nhiều dòng cùng lúc</summary>
          <form data-form="vocab-bulk" class="form">
            <textarea name="bulk" rows="6" placeholder="Mỗi dòng: cụm từ | nghĩa | chủ đề&#10;launch a product | ra mắt sản phẩm | Marketing"></textarea>
            <button class="btn">Nhập</button>
          </form>
        </details>
      </section>
      <section class="card">
        <div class="card-head"><h2>Danh sách (${list.length})</h2><input class="search" data-action="vocab-search" placeholder="Tìm…" value="${esc(vocabFilter)}"></div>
        <div class="table-wrap"><table class="list"><thead><tr><th>Cụm từ</th><th>Nghĩa</th><th>Chủ đề</th><th>Mức</th><th></th></tr></thead><tbody>
        ${list.map((v) => `<tr><td><b>${esc(v.term)}</b></td><td>${esc(v.meaning)}</td><td>${esc(v.topic)}</td><td>${lvl(v)}</td><td><button class="link-btn" data-action="vocab-del" data-id="${v.id}">Xóa</button></td></tr>`).join('')}
        </tbody></table></div>
      </section>`;
  };

  /* ---------- sổ tay lỗi ---------- */
  const SKILLS = ['Listening', 'Reading', 'Speaking', 'Writing', 'Ngữ pháp', 'Từ vựng', 'Phát âm'];
  let errorFilter = '';
  views.errors = function () {
    const list = state.errors.filter((e) => !errorFilter || e.skill === errorFilter).sort((a, b) => (a.date < b.date ? 1 : -1));
    const counts = SKILLS.map((s) => [s, state.errors.filter((e) => e.skill === s).length]).filter((c) => c[1]);
    return `<h1 class="page-title">Sổ tay lỗi hay gặp</h1>
      <p class="muted">Chủ nhật: chữa kỹ các câu làm sai trong đề thi thử và ghi lại tại đây. Đọc lại trước mỗi đề mới.</p>
      <section class="card">
        <form data-form="error-add" class="form form-grid">
          <input type="date" name="date" value="${today()}" required>
          <select name="skill">${SKILLS.map((s) => `<option>${s}</option>`).join('')}</select>
          <input name="part" placeholder="Part / câu (vd: Part 5 · câu 112)">
          <textarea name="mistake" rows="2" placeholder="Lỗi sai (mình đã làm gì)" required></textarea>
          <textarea name="fix" rows="2" placeholder="Cách đúng / quy tắc cần nhớ" required></textarea>
          <button class="btn">Ghi lỗi</button>
        </form>
      </section>
      <div class="toolbar">
        <button class="chip ${!errorFilter ? 'is-on' : ''}" data-action="error-filter" data-skill="">Tất cả (${state.errors.length})</button>
        ${counts.map(([s, n]) => `<button class="chip ${errorFilter === s ? 'is-on' : ''}" data-action="error-filter" data-skill="${esc(s)}">${esc(s)} (${n})</button>`).join('')}
      </div>
      ${list.length ? list.map((e) => `<section class="card err">
          <div class="err-head"><span class="badge badge-todo">${esc(e.skill)}</span> ${esc(e.part)} <span class="muted small">${fmt(e.date)}</span><button class="link-btn" data-action="error-del" data-id="${e.id}">Xóa</button></div>
          <div class="err-row"><b class="bad">✗</b> ${nl(e.mistake)}</div>
          <div class="err-row"><b class="ok">✓</b> ${nl(e.fix)}</div>
        </section>`).join('') : '<p class="muted">Chưa có lỗi nào được ghi.</p>'}`;
  };

  /* ---------- điểm thi ---------- */
  let scoreType = 'LR';
  views.scores = function () {
    const lr = state.scores.filter((s) => s.type === 'LR').sort((a, b) => (a.date < b.date ? -1 : 1));
    const sw = state.scores.filter((s) => s.type === 'SW').sort((a, b) => (a.date < b.date ? -1 : 1));
    const all = [...state.scores].sort((a, b) => (a.date < b.date ? 1 : -1));
    return `<h1 class="page-title">Điểm thi thử</h1>
      <section class="card">
        <form data-form="score-add" class="form form-grid">
          <select name="type" data-action="score-type">
            <option value="LR" ${scoreType === 'LR' ? 'selected' : ''}>Listening & Reading</option>
            <option value="SW" ${scoreType === 'SW' ? 'selected' : ''}>Speaking & Writing</option>
          </select>
          <input type="date" name="date" value="${today()}" required>
          ${scoreType === 'LR'
            ? '<input type="number" name="a" min="5" max="495" step="5" placeholder="Listening (5–495)" required><input type="number" name="b" min="5" max="495" step="5" placeholder="Reading (5–495)" required>'
            : '<input type="number" name="a" min="0" max="200" step="10" placeholder="Speaking (0–200)" required><input type="number" name="b" min="0" max="200" step="10" placeholder="Writing (0–200)" required>'}
          <select name="kind"><option>Thi thử</option><option>Chính thức</option></select>
          <input name="note" placeholder="Nguồn đề / ghi chú">
          <button class="btn">Lưu điểm</button>
        </form>
      </section>
      <div class="grid-2">
        <section class="card"><h2>Listening & Reading (tổng 990)</h2>
          ${lr.length ? lineChart({ labels: lr.map((s) => fmtShort(s.date)), min: 0, max: 990, band: [650, 750], ticks: 5,
            series: [{ name: 'Tổng', color: '#2c4f7c', values: lr.map((s) => s.a + s.b) }, { name: 'Listening', color: '#1f9d6b', values: lr.map((s) => s.a) }, { name: 'Reading', color: '#d97706', values: lr.map((s) => s.b) }] })
          : '<p class="muted">Chưa có điểm. Từ Tháng 3, mỗi Chủ nhật làm 1 đề Full test và ghi điểm tại đây.</p>'}
        </section>
        <section class="card"><h2>Speaking & Writing (mỗi kỹ năng 200)</h2>
          ${sw.length ? lineChart({ labels: sw.map((s) => fmtShort(s.date)), min: 0, max: 200, band: [120, 140], ticks: 4,
            series: [{ name: 'Speaking', color: '#7c3aed', values: sw.map((s) => s.a) }, { name: 'Writing', color: '#db2777', values: sw.map((s) => s.b) }] })
          : '<p class="muted">Chưa có điểm. Tháng 5 luyện 8–10 bộ đề S&W.</p>'}
        </section>
      </div>
      <section class="card"><h2>Lịch sử</h2>
        ${all.length ? `<div class="table-wrap"><table class="list"><thead><tr><th>Ngày</th><th>Loại</th><th>Điểm</th><th>Tổng</th><th>Ghi chú</th><th></th></tr></thead><tbody>
        ${all.map((s) => `<tr><td>${fmt(s.date)}</td><td>${s.type === 'LR' ? 'L&amp;R' : 'S&amp;W'} · ${esc(s.kind)}</td><td>${s.type === 'LR' ? `L ${s.a} · R ${s.b}` : `S ${s.a} · W ${s.b}`}</td><td><b>${s.a + s.b}</b></td><td>${esc(s.note)}</td><td><button class="link-btn" data-action="score-del" data-id="${s.id}">Xóa</button></td></tr>`).join('')}
        </tbody></table></div>` : '<p class="muted">Chưa có dữ liệu.</p>'}
      </section>`;
  };

  /* ---------- khung mẫu ---------- */
  let hideVerbs = false;
  views.resources = function () {
    return `<h1 class="page-title">Khung mẫu Speaking & Writing</h1>
      <div class="grid-2">
        <section class="card"><h2>Công thức A-R-E (Speaking Q5–7, Q11)</h2>
          <ol class="are">
            <li><b>Answer</b> — Trả lời thẳng: <i>"Yes, I usually… / I think that…"</i></li>
            <li><b>Reason</b> — Lý do: <i>"This is because…"</i></li>
            <li><b>Example</b> — Ví dụ ngắn: <i>"For example, last week I…"</i></li>
          </ol>
          <p class="muted small">Q5–6: 15 giây · Q7: 30 giây · Q11: 60 giây (thêm 1 lý do + kết luận "So, that's why…").</p>
        </section>
        <section class="card"><h2>Speaking Q8–10 · 45 giây đọc lịch trình</h2>
          <ol class="are">
            <li>Đọc lướt <b>tiêu đề</b> — sự kiện gì?</li>
            <li><b>Ngày giờ, địa điểm</b> — ghi nhớ mốc đầu & cuối.</li>
            <li>Tìm các mục bị <b>hủy / thay đổi / dấu (*)</b> — thường là câu hỏi số 9.</li>
            <li>Q10: gom các mục cùng loại, trả lời theo trình tự thời gian.</li>
          </ol>
        </section>
      </div>
      <section class="card"><h2>Writing Q8 · Bài luận 250–300 từ / 30 phút</h2>
        <div class="tpl"><pre>Mở bài: Some people believe that [topic]. In my opinion, [your view] for two main reasons.
Thân 1: First of all, [reason 1]. For example, [example]. As a result, [result].
Thân 2: In addition, [reason 2]. To illustrate, [example / personal experience].
Kết bài: In conclusion, I strongly believe that [restate view] because [reason 1] and [reason 2].</pre></div>
        <p class="muted small">Phân bổ: 3 phút lập dàn ý · 24 phút viết · 3 phút soát lỗi chia động từ & mạo từ.</p>
      </section>
      <section class="card"><h2>5 khung mẫu email công việc (Writing Q6–7)</h2>
        <div class="emails">${P.emails.map((e, i) => `<details ${i === 0 ? 'open' : ''}><summary>${esc(e.title)}</summary><div class="tpl"><button class="btn btn-sm copy" data-action="copy" data-i="${i}">Sao chép</button><pre>${esc(e.body)}</pre></div></details>`).join('')}</div>
      </section>
      <section class="card">
        <div class="card-head"><h2>40 động từ bất quy tắc hay dùng · đã thuộc ${verbsKnown()}/40</h2>
          <button class="btn btn-sm btn-ghost" data-action="verbs-hide">${hideVerbs ? 'Hiện đáp án' : 'Ẩn V2/V3 để tự kiểm tra'}</button></div>
        <div class="table-wrap"><table class="list verbs ${hideVerbs ? 'hide' : ''}"><thead><tr><th>Thuộc</th><th>V0</th><th>V2</th><th>V3</th><th>Nghĩa</th></tr></thead><tbody>
          ${P.verbs.map((v) => `<tr><td><input type="checkbox" data-action="toggle-verb" data-v="${v[0]}" ${state.verbs[v[0]] ? 'checked' : ''}></td><td><b>${v[0]}</b></td><td class="ans">${v[1]}</td><td class="ans">${v[2]}</td><td>${v[3]}</td></tr>`).join('')}
        </tbody></table></div>
        <p class="muted small">Nhớ: sau <b>didn't / can't / will / should / must</b> luôn là <b>V0</b>: "She didn't <u>go</u>", không phải "didn't went".</p>
      </section>`;
  };

  views.settings = function () {
    const days = Object.keys(state.log).length;
    return `<h1 class="page-title">Cài đặt & sao lưu</h1>
      <section class="card">
        <p>Dữ liệu được lưu trong trình duyệt này (localStorage): ${days} ngày đã ghi, ${state.vocab.length} cụm từ, ${state.errors.length} lỗi, ${state.scores.length} điểm thi.</p>
        <p class="muted">Xuất file sao lưu định kỳ để không mất dữ liệu khi xóa lịch sử trình duyệt hoặc chuyển máy.</p>
        <div class="toolbar">
          <button class="btn" data-action="export">Xuất file JSON</button>
          <label class="btn btn-ghost">Nhập file JSON<input type="file" accept=".json,application/json" data-action="import" hidden></label>
          <button class="btn btn-bad" data-action="reset">Xóa toàn bộ dữ liệu</button>
        </div>
      </section>
      <section class="card">
        <h2>AI chấm & sửa bài</h2>
        <p class="muted">Mặc định dùng <b>AI miễn phí</b> chạy trên Cloudflare của bạn (giới hạn số lượt mỗi ngày để không phát sinh phí): chấm Writing/Speaking, sửa lỗi từng câu, viết bản tốt hơn, giải thích câu sai. Muốn nhận xét kỹ hơn thì nhập API key Claude (tính phí theo tài khoản Anthropic của bạn); để trống là dùng AI miễn phí.</p>
        <h3>Lượt AI miễn phí hôm nay</h3><div class="ai-usage" data-ai-usage></div>
        <form data-form="api-key" class="form form-row">
          <input type="password" name="key" placeholder="sk-ant-…" value="${localStorage.getItem('toeic-roadmap-apikey') ? '••••••••••••' : ''}" autocomplete="off">
          <button class="btn">Lưu key</button>
          <button type="button" class="btn btn-ghost" data-action="clear-key">Xóa key</button>
        </form>
      </section>`;
  };

  /* ---------- router ---------- */
  const route = () => (location.hash.replace(/^#\/?/, '').split('?')[0]);
  const query = () => new URLSearchParams(location.hash.split('?')[1] || '');
  function render() {
    actCache = null;
    const r = views[route()] ? route() : '';
    $('#view').innerHTML = views[r]();
    const nav = (App.navGroup && App.navGroup[r]) || r;
    document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('is-active', a.dataset.route === nav));
    // menu dưới (điện thoại): mục nằm trong "Thêm" đang mở thì tô nút Thêm, và đóng bảng Thêm
    const navEl = $('#nav'), more = $('#nav .nav-more');
    if (navEl && more) { navEl.classList.remove('open'); more.setAttribute('aria-expanded', 'false'); more.classList.toggle('is-active', !!$('#nav a.nav-x.is-active')); }
    const t = today(), pi = phaseIndexOf(t);
    $('#topbar-sub').textContent = pi < 0 ? `Bắt đầu ${fmt(P.start)}` : pi >= P.phases.length ? 'Đã hoàn thành lộ trình' : `Tuần ${weekOf(t)}/20 · Tháng ${pi + 1}`;
    timerTick();
  }
  window.addEventListener('hashchange', () => { window.scrollTo(0, 0); render(); });
  // bấm ra ngoài hoặc bấm 1 mục → đóng bảng "Thêm" của menu dưới
  document.addEventListener('click', (ev) => {
    const n = $('#nav');
    if (!n || !n.classList.contains('open') || ev.target.closest('.nav-more')) return;
    if (!ev.target.closest('#nav') || ev.target.closest('#nav a')) { n.classList.remove('open'); $('#nav .nav-more').setAttribute('aria-expanded', 'false'); }
  });

  /* ---------- sự kiện ---------- */
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-action]');
    if (!el) return;
    const a = el.dataset.action;
    switch (a) {
      case 'finish-session': {
        const d = el.dataset.date, k = el.dataset.key;
        const p = dayPlan(d), s = p.sessions.find((x) => x.key === k);
        if (s && sessionState(d, k) === 'current' && !tasksOf(s).length) { finishSession(d, k); save(); render(); toast('Đã xong ' + s.label); }
        break;
      }
      case 'nav-more': { const n = $('#nav'); const open = n.classList.toggle('open'); el.setAttribute('aria-expanded', String(open)); break; }
      case 'week-nav': weekOffset = el.dataset.dir === '0' ? 0 : weekOffset + Number(el.dataset.dir); render(); break;
      case 'timer-toggle':
        if (timer.running) { timer.running = false; clearInterval(timer.int); }
        else {
          if (timer.date !== today()) buildStages();
          timer.running = true; timer.endAt = Date.now() + timer.remaining * 1000;
          clearInterval(timer.int); timer.int = setInterval(timerTick, 500);
        }
        timerTick(); break;
      case 'timer-skip':
        if (timer.idx < timer.stages.length - 1) { timer.idx++; timer.remaining = timer.stages[timer.idx].min * 60; timer.endAt = Date.now() + timer.remaining * 1000; }
        timerTick(); break;
      case 'timer-jump':
        timer.idx = Number(el.dataset.i); timer.remaining = timer.stages[timer.idx].min * 60; timer.endAt = Date.now() + timer.remaining * 1000;
        timerTick(); break;
      case 'timer-reset':
        timer.running = false; clearInterval(timer.int); buildStages(); render(); break;
      case 'vocab-flip': vocabReveal = !vocabReveal; render(); break;
      case 'vocab-grade': {
        const v = state.vocab.find((x) => x.id === el.dataset.id);
        if (v) {
          v.box = el.dataset.ok === '1' ? Math.min(v.box + 1, BOX_DAYS.length - 1) : 0;
          v.due = el.dataset.ok === '1' ? addDays(today(), BOX_DAYS[v.box]) : today();
          v.t = Date.now();
          if (el.dataset.ok !== '1') { // đẩy xuống cuối hàng đợi hôm nay
            state.vocab.splice(state.vocab.indexOf(v), 1); state.vocab.push(v);
          }
          save();
        }
        vocabReveal = false; render(); break;
      }
      case 'vocab-del':
        tomb(el.dataset.id); state.vocab = state.vocab.filter((x) => x.id !== el.dataset.id); save(); render(); break;
      case 'error-filter': errorFilter = el.dataset.skill; render(); break;
      case 'error-del':
        if (confirm('Xóa lỗi này?')) { tomb(el.dataset.id); state.errors = state.errors.filter((x) => x.id !== el.dataset.id); save(); render(); } break;
      case 'score-del':
        if (confirm('Xóa điểm này?')) { tomb(el.dataset.id); state.scores = state.scores.filter((x) => x.id !== el.dataset.id); save(); render(); } break;
      case 'verbs-hide': hideVerbs = !hideVerbs; render(); break;
      case 'copy':
        navigator.clipboard.writeText(P.emails[Number(el.dataset.i)].body).then(() => toast('Đã sao chép khung email'), () => toast('Không sao chép được'));
        break;
      case 'export': {
        if (window.__androidSaveText) { // app Android: lưu vào thư mục Download của máy
          const ok = window.__androidSaveText(`toeic-roadmap-${today()}.json`, JSON.stringify(state, null, 2));
          toast(ok ? 'Đã lưu vào thư mục Download' : 'Không lưu được file');
          break;
        }
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `toeic-roadmap-${today()}.json`;
        link.click();
        URL.revokeObjectURL(link.href);
        break;
      }
      case 'ms-start-reset':
        if (state.msStart) delete state.msStart[el.dataset.id];
        save(); render(); toast('Đã về ngày bắt đầu mặc định'); break;
      case 'clear-key':
        localStorage.removeItem('toeic-roadmap-apikey'); render(); toast('Đã xóa API key'); break;
      case 'reset':
        if (confirm('Xóa toàn bộ tiến độ, từ vựng, sổ lỗi và điểm thi? Không thể hoàn tác.')) { state = fresh(); state.resetAt = Date.now(); save(); render(); toast('Đã xóa dữ liệu'); }
        break;
    }
  });

  document.addEventListener('change', (ev) => {
    const el = ev.target;
    const a = el.dataset.action;
    if (a === 'toggle-session') {
      render();
    } else if (a === 'toggle-deliverable') {
      if (el.checked) state.deliverables[el.dataset.key] = true; else delete state.deliverables[el.dataset.key];
      save(); render();
    } else if (a === 'toggle-verb') {
      if (el.checked) state.verbs[el.dataset.v] = true; else delete state.verbs[el.dataset.v];
      save(); render();
    } else if (a === 'week-month') {
      weekMonth = el.value ? Number(el.value) : null; render();
    } else if (a === 'score-type') {
      scoreType = el.value; render();
    } else if (a === 'import' && el.files[0]) {
      el.files[0].text().then((txt) => {
        const data = JSON.parse(txt);
        if (!data || typeof data !== 'object' || !Array.isArray(data.vocab)) throw new Error('bad');
        state = Object.assign(fresh(), data); save(); render(); toast('Đã nhập dữ liệu');
      }).catch(() => toast('File không hợp lệ'));
    }
  });

  document.addEventListener('input', (ev) => {
    if (ev.target.dataset.action === 'vocab-search') {
      vocabFilter = ev.target.value;
      const pos = ev.target.selectionStart;
      render();
      const s = $('[data-action="vocab-search"]');
      s.focus(); s.setSelectionRange(pos, pos);
    }
  });

  document.addEventListener('submit', (ev) => {
    const f = ev.target;
    if (!f.dataset.form) return;
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(f).entries());
    const exists = (term) => state.vocab.some((v) => v.term.toLowerCase() === term.toLowerCase());
    switch (f.dataset.form) {
      case 'vocab-add':
        if (exists(d.term.trim())) { toast('Cụm từ này đã có'); return; }
        state.vocab.push({ id: uid(), term: d.term.trim(), meaning: d.meaning.trim(), topic: d.topic.trim(), box: 0, due: null });
        toast('Đã thêm'); break;
      case 'vocab-bulk': {
        let n = 0;
        d.bulk.split('\n').forEach((line) => {
          const [term, meaning, topic] = line.split('|').map((x) => (x || '').trim());
          if (term && meaning && !exists(term)) { state.vocab.push({ id: uid(), term, meaning, topic: topic || '', box: 0, due: null }); n++; }
        });
        toast(`Đã nhập ${n} cụm từ`); break;
      }
      case 'ms-start':
        state.msStart = Object.assign({}, state.msStart, { [d.id]: d.start });
        toast('Đã đặt ngày bắt đầu'); break;
      case 'api-key':
        if (d.key && !d.key.startsWith('•')) { localStorage.setItem('toeic-roadmap-apikey', d.key.trim()); toast('Đã lưu API key'); }
        break;
      case 'error-add':
        state.errors.push({ id: uid(), date: d.date, skill: d.skill, part: d.part.trim(), mistake: d.mistake.trim(), fix: d.fix.trim() });
        toast('Đã ghi vào sổ tay lỗi'); break;
      case 'score-add':
        state.scores.push({ id: uid(), type: d.type, date: d.date, a: Number(d.a), b: Number(d.b), kind: d.kind, note: d.note.trim() });
        toast('Đã lưu điểm'); break;
      default: return;
    }
    save(); render();
  });

  /* ---------- API cho js/practice.js ---------- */
  const App = window.App = {
    P, views, esc, nl, uid, today, fmt, fmtShort, addDays, toast, render, save, route, query, dayPlan, dayStatus, streak, makeupList,
    get state() { return state; },
    markSession() { /* cũ: ca học giờ chỉ tự tick khi làm xong hết bài (creditTask) */ },
    creditTask, queue, sessionState, tasksOf,
    tomb,
    replaceState(s, redraw) { // dùng khi đồng bộ: thay dữ liệu bằng bản đã gộp
      state = Object.assign(fresh(), s); actCache = null;
      localStorage.setItem(KEY, JSON.stringify(state));
      if (redraw) render();
    },
    addErrors(list) {
      list.forEach((e) => state.errors.push(Object.assign({ id: uid(), date: today(), part: '' }, e)));
      save();
    }
  };

  window.addEventListener('DOMContentLoaded', render);
})();
