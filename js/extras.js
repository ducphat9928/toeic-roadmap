/* Bổ sung cá nhân hóa:
 * - Kiểm tra đầu vào (#/placement): 3 câu cho mỗi bài ngữ pháp/từ vựng của lộ trình; đúng 3/3 → bài đó được tính là đã qua (bỏ qua phần đã biết).
 * - Học nhanh 10 phút (#/quick): 10 câu trộn từ bài đang học + bài đã qua (ôn lại) + từ vựng, rồi gợi ý ôn thẻ đến hạn.
 * - Mục tiêu tuần trên trang Hôm nay: số ngày học, số buổi luyện, bài qua, từ đã tra.
 */
(function () {
  const A = window.App, D = window.PATHDATA, K = A.kit, PK = A.pathKit;
  const { esc } = A;
  const { LET } = K;
  if (!D || !PK) return;
  const U = D.units;

  /* ---------- bộ làm bài chung ---------- */
  let xq = null;
  function quizHtml() {
    const qs = xq.items.map((it, i) => {
      const mine = xq.answers[i];
      const opts = it.options.map((o, oi) => {
        const cls = xq.submitted ? (oi === it.answer ? 'opt-right' : mine === oi ? 'opt-wrong' : '') : '';
        return `<label class="opt ${cls}"><input type="radio" name="xq-${i}" data-action="xq-ans" data-i="${i}" data-v="${oi}" ${mine === oi ? 'checked' : ''} ${xq.submitted ? 'disabled' : ''}> <b>(${LET[oi]})</b> ${esc(o)}</label>`;
      }).join('');
      const fb = xq.submitted ? `${it.f ? `<div class="fx"><b>Công thức:</b> ${esc(it.f)}</div>` : ''}${it.why ? `<div class="why ${mine === it.answer ? 'good' : 'bad'}">${esc(it.why)}</div>` : ''}` : '';
      return `<div class="q"><div class="q-text"><span class="muted small">${i + 1}. ${esc(it.tag || '')}</span><br>${esc(it.q || '')}</div><div class="opts col">${opts}</div>${fb}</div>`;
    }).join('');
    const answered = Object.keys(xq.answers).length;
    return `<section class="card">${qs}</section>
      ${xq.submitted ? '' : `<div class="toolbar"><button class="btn" data-action="xq-submit">Nộp bài</button><span class="muted small">Đã làm ${answered}/${xq.items.length} câu</span></div>`}`;
  }
  const tagOf = (u) => u.title.replace(/^[^:]*:\s*/, '');

  /* ---------- kiểm tra đầu vào ---------- */
  const placeUnits = () => U.filter((u) => !u.chapterTest && !u.external && u.test.src && u.test.src.length === 1 && ['bank', 'vocab'].includes(u.test.src[0].from));
  function buildPlacement() {
    const items = [];
    placeUnits().forEach((u) => {
      const s = u.test.src[0];
      const qs = s.from === 'bank' ? K.pick(D.banks[s.id], 3).map(K.shuffleOpts) : PK.vocabQs(s.part, 3);
      qs.forEach((q) => items.push(Object.assign({}, q, { unit: u.id, tag: tagOf(u) })));
    });
    return { kind: 'placement', items, answers: {}, submitted: false };
  }
  A.views.placement = function () {
    if (!xq || xq.kind !== 'placement') xq = buildPlacement();
    const units = placeUnits();
    let result = '';
    if (xq.submitted) {
      const rows = units.map((u) => {
        const its = xq.items.map((it, i) => [it, i]).filter(([it]) => it.unit === u.id);
        const c = its.filter(([it, i]) => xq.answers[i] === it.answer).length;
        const skip = c === its.length, was = PK.isPassed(u);
        return `<tr><td>${esc(u.title)}</td><td>${c}/${its.length}</td><td>${was ? '<span class="badge badge-done">Đã qua từ trước</span>' : skip ? '<span class="badge badge-done">Bỏ qua được</span>' : '<span class="badge badge-active">Cần học</span>'}</td></tr>`;
      }).join('');
      const skipN = units.filter((u) => !PK.isPassed(u) && xq.items.every((it, i) => it.unit !== u.id || xq.answers[i] === it.answer)).length;
      result = `<section class="card"><h2>Kết quả</h2>
        <p>Bài đúng 3/3 được tính là đã qua; các bài còn lại học như bình thường. Bài thi chương vẫn phải làm để xác nhận.</p>
        <div class="table-wrap"><table class="list"><thead><tr><th>Bài</th><th>Đúng</th><th>Kết quả</th></tr></thead><tbody>${rows}</tbody></table></div>
        <div class="toolbar">${skipN && !xq.applied ? `<button class="btn" data-action="xq-apply">Áp dụng: bỏ qua ${skipN} bài đã biết</button>` : ''}${xq.applied ? '<span class="ok">Đã áp dụng.</span>' : ''}<a class="btn btn-ghost" href="#/path">Về lộ trình</a><button class="btn btn-ghost" data-action="xq-new">Làm lại đề khác</button></div></section>`;
    }
    return `<div class="crumbs"><a href="#/path">Lộ trình qua cửa</a> · Kiểm tra đầu vào</div>
      <h1 class="page-title">Kiểm tra đầu vào</h1>
      <p class="muted">${xq.items.length} câu, khoảng 15 phút: 3 câu cho mỗi bài ngữ pháp và từ vựng của lộ trình. Bài nào đúng cả 3 câu được bỏ qua, để bạn dành thời gian cho phần còn thiếu. Không đoán bừa: không chắc thì bỏ trống.</p>
      ${result}${quizHtml()}`;
  };

  /* ---------- học nhanh 10 phút ---------- */
  function buildQuick() {
    const cur = PK.current();
    const banks = U.filter((u) => u.test.src && u.test.src[0].from === 'bank' && (PK.isPassed(u) || u === cur)).map((u) => [u, u.test.src[0].id]);
    const pool = banks.length ? banks : U.filter((u) => u.test.src && u.test.src[0].from === 'bank').slice(0, 3).map((u) => [u, u.test.src[0].id]);
    const items = [];
    for (let i = 0; i < 6; i++) {
      const [u, id] = pool[i % pool.length];
      const q = K.pick(D.banks[id].filter((x) => !items.some((y) => y.q === x.q)), 1)[0];
      if (q) items.push(Object.assign({}, K.shuffleOpts(q), { tag: tagOf(u) }));
    }
    const part = cur ? Math.min(3, Math.max(1, cur.ch || 1)) : 1;
    PK.vocabQs(part, 4).forEach((q) => items.push(Object.assign({}, q, { tag: 'Từ vựng' })));
    return { kind: 'quick', items: K.shuffle(items), answers: {}, submitted: false, start: Date.now() };
  }
  A.views.quick = function () {
    if (!xq || xq.kind !== 'quick') xq = buildQuick();
    const due = A.reviewInfo ? A.reviewInfo().due : 0;
    let result = '';
    if (xq.submitted) {
      const c = xq.items.filter((it, i) => xq.answers[i] === it.answer).length;
      result = `<section class="card done-card"><h2>Xong: đúng ${c}/${xq.items.length}</h2>
        <p class="muted">Xem lời giải bên dưới. Phần tiếp theo (khoảng 5 phút): ôn thẻ từ đến hạn.</p>
        <div class="toolbar"><a class="btn" href="#/review">Ôn từ vựng${due ? ` (${due} từ đến hạn)` : ''}</a><button class="btn btn-ghost" data-action="xq-new">Làm 10 câu khác</button></div></section>`;
    }
    return `<h1 class="page-title">Học nhanh 10 phút</h1>
      <p class="muted">10 câu trộn: bài đang học, các bài đã qua (để không quên) và từ vựng. Hợp khi chỉ có ít phút rảnh.</p>
      ${result}${quizHtml()}`;
  };

  document.addEventListener('change', (ev) => {
    const el = ev.target;
    if (el.dataset.action !== 'xq-ans' || !xq || xq.submitted) return;
    xq.answers[+el.dataset.i] = +el.dataset.v;
    const n = document.querySelector('[data-action="xq-submit"] + .muted');
    if (n) n.textContent = `Đã làm ${Object.keys(xq.answers).length}/${xq.items.length} câu`;
  });
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-action^="xq-"]');
    if (!el || !xq) return;
    const a = el.dataset.action;
    if (a === 'xq-submit') {
      const left = xq.items.length - Object.keys(xq.answers).length;
      if (left && !confirm(`Còn ${left} câu chưa làm. Vẫn nộp?`)) return;
      xq.submitted = true;
      if (xq.kind === 'quick') {
        const c = xq.items.filter((it, i) => xq.answers[i] === it.answer).length;
        A.state.practice = A.state.practice || [];
        const ans = {}; Object.entries(xq.answers).forEach(([i, v]) => { ans[`${i}-0`] = v; });
        const x = A.logTest ? A.logTest(xq.items.map((it) => ({ items: [it] })), ans, { label: 'Học nhanh 10 phút' }) : {};
        A.state.practice.push({ id: A.uid(), date: A.today(), skill: 'Học nhanh', part: '10 câu trộn', score: c, max: xq.items.length, parts: x.parts, topics: x.topics });
        A.save();
      }
      A.render(); window.scrollTo(0, 0);
    } else if (a === 'xq-new') { xq = null; A.render(); window.scrollTo(0, 0); }
    else if (a === 'xq-apply' && xq.kind === 'placement' && !xq.applied) {
      let n = 0;
      placeUnits().forEach((u) => {
        if (PK.isPassed(u)) return;
        const its = xq.items.map((it, i) => [it, i]).filter(([it]) => it.unit === u.id);
        if (!its.every(([it, i]) => xq.answers[i] === it.answer)) return;
        const s = PK.ensure(u.id);
        s.learned = s.learned || A.today(); s.passed = A.today(); s.best = Math.max(s.best || 0, 100);
        s.attempts.push({ date: A.today(), score: its.length, total: its.length, pct: 100, passed: true, placement: true });
        n++;
      });
      xq.applied = true; A.save(); A.render(); A.toast(`Đã bỏ qua ${n} bài bạn đã nắm`);
    }
  });

  /* ---------- gắn vào trang Lộ trình và Hôm nay ---------- */
  const insertAfterIntro = (html, extra) => { const i = html.indexOf('</p>'); return i < 0 ? extra + html : html.slice(0, i + 4) + extra + html.slice(i + 4); };
  const oPath = A.views.path;
  A.views.path = function () {
    const html = oPath();
    const passed = U.filter((u) => PK.isPassed(u)).length;
    const tried = placeUnits().some((u) => PK.get(u.id).attempts.some((t) => t.placement));
    if (passed > 6 && tried) return html;
    return insertAfterIntro(html, `<section class="card"><div class="card-head"><h2>Đã biết một phần?</h2><a class="btn btn-sm ${passed ? 'btn-ghost' : ''}" href="#/placement">Kiểm tra đầu vào</a></div>
      <p class="muted small">Làm ${placeUnits().length * 3} câu (khoảng 15 phút) để bỏ qua các bài ngữ pháp và từ vựng bạn đã nắm chắc.</p></section>`);
  };

  function weekCard() {
    const t = A.today(), d = new Date(t + 'T00:00:00'), mon = A.addDays(t, -((d.getDay() + 6) % 7)), sun = A.addDays(mon, 6);
    const inWeek = (x) => x && x >= mon && x <= sun;
    const days = new Set();
    Object.keys(A.state.log || {}).forEach((x) => inWeek(x) && days.add(x));
    (A.state.practice || []).forEach((p) => inWeek(p.date) && days.add(p.date));
    Object.values(A.state.lookups || {}).forEach((r) => inWeek(r.last) && days.add(r.last));
    const sessions = (A.state.practice || []).filter((p) => inWeek(p.date)).length;
    const passedW = U.filter((u) => inWeek((A.state.path[u.id] || {}).passed)).length;
    const looked = Object.values(A.state.lookups || {}).filter((r) => inWeek(r.last)).length;
    const goal = (n, g, label) => `<div class="stat"><div class="stat-num">${n}<small>/${g}</small></div><div class="stat-lbl">${label}</div><div class="bar"><i style="width:${Math.min(100, Math.round((n / g) * 100))}%"></i></div></div>`;
    return `<section class="card"><div class="card-head"><h2>Mục tiêu tuần này</h2><a class="btn btn-sm" href="#/quick">Học nhanh 10 phút</a></div>
      <div class="stats">${goal(days.size, 6, 'ngày có học')}${goal(sessions, 10, 'buổi luyện tập / kiểm tra')}${goal(passedW, 2, 'bài qua cửa')}<div class="stat"><div class="stat-num">${looked}</div><div class="stat-lbl">từ đã tra trong tuần</div></div></div>
      <p class="muted small">Tuần tính từ ${A.fmt(mon)} đến ${A.fmt(sun)}. Ít thời gian thì làm “Học nhanh 10 phút” để giữ nhịp.</p></section>`;
  }
  const oHome = A.views[''];
  A.views[''] = function () {
    const html = oHome();
    const M = '<!--home-extra-->'; // sau thẻ đầu trang + thẻ học bù
    if (html.includes(M)) return html.replace(M, M + weekCard());
    const i = html.indexOf('</section>');
    return i < 0 ? html + weekCard() : html.slice(0, i + 10) + weekCard() + html.slice(i + 10);
  };
  Object.assign(A.navGroup, { placement: 'path', quick: '' });
  A.extras = { get quiz() { return xq; } }; // để tự kiểm tra
})();
