'use strict';
/* Ôn tập từ vựng ngắt quãng (spaced repetition): 600 từ TOEIC + thẻ của bạn (từ tự thêm, từ đã tra) — một lịch ôn chung.
   - Từ hay gặp trong đề (★★★) được ôn trước và dày hơn; từ hay sai được lặp lại sớm hơn.
   - Mỗi lần ôn đổi kiểu hỏi theo độ thuộc: thẻ lật → chọn nghĩa → nghe chọn nghĩa → Việt→Anh → gõ từ → điền cụm. */
(function () {
  const A = window.App, K = A.kit;
  const { esc } = A;
  const { LET } = K;
  const GAPS = [0, 1, 2, 4, 8, 16, 32]; // ngày, theo hộp 0..6
  const MODES = ['mc-en', 'type', 'listen', 'fill', 'mc-vn', 'type', 'fill']; // viết ra (gõ/điền) xen kẽ từ sớm: tự nhớ ra từ giúp nhớ lâu hơn chọn đáp án
  const MODE_NAME = { card: 'Thẻ mới', 'mc-en': 'Chọn nghĩa', listen: 'Nghe → chọn nghĩa', 'mc-vn': 'Việt → Anh', type: 'Gõ lại từ', fill: 'Điền vào cụm' };

  let BASE = null, ALL = null, sig = '';
  const MINE = 'Từ của tôi';
  const words = () => {
    if (!BASE) BASE = (window.VOCAB600 || []).flatMap((t) => t.words.map((w) => ({ key: w[0].toLowerCase().trim(), term: w[0], pos: w[1], mean: w[2], col: w[3], freq: w[4] || 2, topic: t.topic, part: t.part })));
    const mine = A.state.vocab || [];
    const s = mine.length + ':' + mine.map((v) => (v && v.term) || '').join('|');
    if (ALL && s === sig) return ALL;
    const have = new Set(BASE.map((w) => w.key)), extra = [];
    mine.forEach((v) => {
      if (!v || !v.term) return;
      const key = v.term.toLowerCase().trim();
      if (have.has(key)) return;
      have.add(key);
      extra.push({ key, term: v.term, pos: '', mean: v.meaning || '', col: '', freq: 2, topic: MINE, part: 0, mine: true });
    });
    ALL = extra.concat(BASE); sig = s;
    return ALL;
  };
  const rv = () => { const s = A.state; if (!s.vrev) s.vrev = {}; return s.vrev; };
  /* Chuyển tiến độ của bộ thẻ cũ (hộp 0–5) sang lịch ôn chung — chạy một lần */
  function migrate() {
    const s = A.state;
    if (s.vmig || !Array.isArray(s.vocab)) return;
    const R = rv(), t = A.today();
    s.vocab.forEach((v) => {
      if (!v || !v.term) return;
      const key = v.term.toLowerCase().trim();
      if (R[key] || (!v.box && !v.due)) return;
      R[key] = { b: Math.min(v.box || 0, GAPS.length - 1), r: v.box || 0, w: 0, last: t, t: v.t || Date.now(), due: v.due && v.due > t ? v.due : t };
    });
    s.vmig = 1; A.save();
  }
  window.addEventListener('DOMContentLoaded', () => setTimeout(migrate, 0));
  A.reviewMigrate = migrate;
  const colLine = (w) => (w.col ? `<div class="rv-col">Cụm hay gặp: <i>${esc(w.col)}</i></div>` : '');
  const vset = () => { const s = A.state; if (!s.vset) s.vset = { newPerDay: 15 }; return s.vset; };
  const vday = () => { const s = A.state; if (!s.vday || s.vday.date !== A.today()) s.vday = { date: A.today(), newDone: 0, done: 0, right: 0 }; return s.vday; };
  const isHard = (r) => r && r.w >= 2 && r.w >= r.r * 0.5;
  const stars = (f) => '★'.repeat(f) + '<span class="muted">' + '★'.repeat(3 - f) + '</span>';
  const say = (t) => K.playSeq([{ text: t, g: 'N', seed: 0 }]);

  function nextDue(w, r) {
    let d = GAPS[Math.min(r.b, GAPS.length - 1)];
    if (w.freq === 3) d *= 0.7; else if (w.freq === 1) d *= 1.3;
    if (isHard(r)) d *= 0.5;
    return A.addDays(A.today(), Math.max(r.b > 0 ? 1 : 0, Math.round(d)));
  }
  function dueList(filter) {
    const t = A.today(), R = rv();
    return words().filter((w) => R[w.key] && R[w.key].due <= t && filter(w))
      .sort((a, b) => b.freq - a.freq || (R[b.key].w - R[b.key].r) - (R[a.key].w - R[a.key].r) || (R[a.key].due < R[b.key].due ? -1 : 1));
  }
  function newList(filter) {
    const R = rv();
    return words().filter((w) => !R[w.key] && filter(w)).sort((a, b) => a.part - b.part || b.freq - a.freq);
  }

  /* ---------- tạo câu hỏi ---------- */
  function distract(w, n, field) {
    const pool = words().filter((x) => x.key !== w.key && x[field] !== w[field] && !A.kit.sameSense(x.mean, w.mean));
    const same = pool.filter((x) => x.pos === w.pos && x.part === w.part);
    return K.pick(same.length >= n ? same : pool, n).map((x) => x[field]);
  }
  const colRe = (w) => new RegExp(`\\b${w.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
  function makeCard(w, mode) {
    if (mode === 'fill' && !colRe(w).test(w.col)) mode = 'type';
    const c = { w, mode };
    if (mode === 'mc-en' || mode === 'listen') { c.options = K.shuffle([w.mean, ...distract(w, 3, 'mean')]); c.answer = c.options.indexOf(w.mean); }
    if (mode === 'mc-vn') { c.options = K.shuffle([w.term, ...distract(w, 3, 'term')]); c.answer = c.options.indexOf(w.term); }
    return c;
  }
  const modeFor = (w) => { const r = rv()[w.key]; return r ? MODES[Math.min(r.b, MODES.length - 1)] : 'card'; };

  /* ---------- phiên ôn ---------- */
  let ss = null;
  function startSession(kind, opt = {}) {
    const f = opt.part ? (w) => w.part === +opt.part : opt.topic ? (w) => w.topic === opt.topic : () => true;
    let list;
    const R = rv();
    if (kind === 'hard') list = words().filter((w) => isHard(R[w.key]) && f(w)).slice(0, 20);
    else if (kind === 'quick') list = dueList(f).filter((w) => w.freq === 3).concat(words().filter((w) => R[w.key] && w.freq === 3 && f(w))).filter((w, i, a) => a.indexOf(w) === i).slice(0, 10);
    else {
      const due = dueList(f).slice(0, 40);
      const left = Math.max(0, vset().newPerDay - vday().newDone);
      list = due.concat(newList(f).slice(0, left));
    }
    if (!list.length) { A.toast(kind === 'hard' ? 'Chưa có từ khó nào' : 'Không có thẻ nào cần ôn lúc này'); return; }
    ss = { kind, all: kind === 'due' && !opt.part && !opt.topic, queue: list.map((w) => makeCard(w, kind === 'hard' ? 'mc-en' : modeFor(w))), idx: 0, first: {}, right: 0, wrong: [], state: 'ask', mine: null, typed: '' };
    if (ss.queue[0].mode === 'listen') setTimeout(() => say(ss.queue[0].w.term), 300);
    A.render();
  }
  function grade(ok) {
    const c = ss.queue[ss.idx], w = c.w, R = rv();
    ss.state = 'shown'; ss.ok = ok;
    if (ss.first[w.key] == null) {
      ss.first[w.key] = ok;
      const r = R[w.key] || (R[w.key] = { b: 0, r: 0, w: 0 });
      if (c.mode === 'card') { /* thẻ mới chỉ giới thiệu, chấm ở câu kiểm tra ngay sau */ }
      else {
        if (ok) { r.r++; r.b = Math.min(r.b + 1, GAPS.length - 1); ss.right++; vday().right++; }
        else { r.w++; r.b = 0; ss.wrong.push(w); }
        r.last = A.today(); r.t = Date.now(); r.due = nextDue(w, r); vday().done++;
      }
      A.save();
    }
    if (!ok) ss.queue.splice(Math.min(ss.idx + 3, ss.queue.length), 0, makeCard(w, c.options ? 'mc-en' : 'type')); // sai → hỏi lại sau 3 thẻ
    ss.fix = !ok && !c.options; ss.fixed = ''; // gõ sai → phải gõ lại đúng 1 lần
  }
  function next() {
    const c = ss.queue[ss.idx];
    if (ss.state === 'shown' && ss.fix) { // chưa gõ lại đúng thì chưa qua
      if (norm(ss.fixed) === norm(c.w.term)) ss.fix = false;
      else { A.toast('Gõ lại đúng từ "' + c.w.term + '" để nhớ cách viết'); document.querySelector('.rv-fix')?.focus(); return; }
    }
    if (c.mode === 'card') { // thẻ mới → gõ lại ngay (có gợi ý chữ đầu)
      const r = rv()[c.w.key] || (rv()[c.w.key] = { b: 0, r: 0, w: 0 });
      r.last = A.today(); r.t = Date.now(); r.due = A.today(); vday().newDone++; A.save();
      ss.queue.splice(ss.idx + 1, 0, makeCard(c.w, 'type'));
    }
    ss.idx++; ss.state = 'ask'; ss.mine = null; ss.typed = ''; ss.ok = null; ss.fix = false; ss.fixed = '';
    const n = ss.queue[ss.idx];
    if (n && n.mode === 'listen') setTimeout(() => say(n.w.term), 250);
    A.render();
    setTimeout(() => document.querySelector('.rv-input')?.focus(), 30);
  }
  const focusFix = () => setTimeout(() => document.querySelector('.rv-fix')?.focus(), 30);
  const norm = (t) => String(t).toLowerCase().replace(/[^a-z' -]/g, '').replace(/\s+/g, ' ').trim();

  function cardHtml(c) {
    const w = c.w, shown = ss.state === 'shown';
    const head = `<div class="rv-meta"><span class="badge badge-todo">${MODE_NAME[c.mode]}</span> ${w.mine ? "" : `<span title="Tần suất xuất hiện trong đề">${stars(w.freq)}</span> `}<span class="muted small">${esc(w.topic)}</span></div>`;
    const reveal = `<div class="rv-reveal"><div class="rv-word">${esc(w.term)} ${w.pos ? `<small>(${esc(w.pos)})</small>` : ''} <button class="btn btn-sm btn-ghost" data-action="rv-say">Nghe</button></div>
      <div class="rv-mean">${esc(w.mean)}</div>${colLine(w)}</div>`;
    let body = '';
    if (c.mode === 'card') {
      body = `<div class="rv-word big">${esc(w.term)} ${w.pos ? `<small>(${esc(w.pos)})</small>` : ''} <button class="btn btn-sm btn-ghost" data-action="rv-say">Nghe</button></div>
        <div class="rv-mean">${esc(w.mean)}</div>${colLine(w)}
        <p class="muted small">Từ mới: đọc to từ + cụm 2 lần, rồi bấm tiếp để kiểm tra ngay.</p>
        <div class="toolbar"><button class="btn" data-action="rv-next">Đã đọc → kiểm tra (Enter)</button></div>`;
      return head + body;
    }
    if (c.options) {
      const prompt = c.mode === 'mc-en' ? `<div class="rv-word big">${esc(w.term)} ${w.pos ? `<small>(${esc(w.pos)})</small>` : ''}</div><p>nghĩa là gì?</p>`
        : c.mode === 'listen' ? `<div class="rv-word big"><button class="btn" data-action="rv-say">Nghe lại</button></div><p>Từ vừa nghe có nghĩa là gì?</p>`
          : `<div class="rv-mean big">"${esc(w.mean)}" ${w.pos ? `<small class="muted">(${esc(w.pos)})</small>` : ''}</div><p>là từ nào?</p>`;
      body = prompt + `<div class="opts col">${c.options.map((o, i) => {
        const cls = shown ? (i === c.answer ? 'opt-right' : i === ss.mine ? 'opt-wrong' : '') : '';
        return `<button class="opt-btn ${cls}" data-action="rv-pick" data-v="${i}" ${shown ? 'disabled' : ''}>${i + 1}. ${esc(o)}</button>`;
      }).join('')}</div>`;
    } else {
      const hint = w.term[0] + w.term.slice(1).replace(/[A-Za-z]/g, '_');
      const prompt = c.mode === 'fill' ? `<p>Điền từ còn thiếu (${w.pos ? esc(w.pos) + ', ' : ''}nghĩa: <b>${esc(w.mean)}</b>):</p><div class="rv-word">${esc(w.col.replace(colRe(w), '_____'))}</div>`
        : `<p>Gõ từ tiếng Anh có nghĩa:</p><div class="rv-mean big">"${esc(w.mean)}" ${w.pos ? `<small class="muted">(${esc(w.pos)})</small>` : ''}</div>`;
      body = prompt + `<p class="muted small">Gợi ý: <code>${esc(hint)}</code></p>
        <input class="rv-input ${shown ? (ss.ok ? 'ok-in' : 'bad-in') : ''}" data-action="rv-type" value="${esc(ss.typed)}" ${shown ? 'readonly' : ''} autocomplete="off" spellcheck="false" placeholder="Gõ rồi nhấn Enter">
        ${shown ? '' : '<div class="toolbar"><button class="btn" data-action="rv-check">Kiểm tra (Enter)</button><button class="btn btn-ghost btn-sm" data-action="rv-dunno">Không nhớ</button></div>'}`;
    }
    const fix = shown && ss.fix ? `<p class="small"><b>Gõ lại đúng 1 lần để nhớ cách viết:</b></p>
      <input class="rv-input rv-fix" data-action="rv-fix" value="${esc(ss.fixed || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(w.term)}">` : '';
    const fb = shown ? `<div class="why ${ss.ok ? 'good' : 'bad'}">${ss.ok ? '✓ Chính xác!' : '✗ Chưa đúng. Từ này sẽ được hỏi lại sau ít thẻ nữa và ôn lại sớm hơn.'}</div>${reveal}${fix}
      <div class="toolbar"><button class="btn" data-action="rv-next">Tiếp (Enter)</button></div>` : '';
    return head + body + fb;
  }

  /* ---------- trang Ôn tập ---------- */
  A.views.review = function () {
    const W = words();
    if (!W.length) return '<h1 class="page-title">Ôn tập từ vựng</h1><p class="muted">Chưa tải được danh sách 600 từ.</p>';
    const R = rv(), t = A.today(), q = A.query();
    if (ss) {
      if (ss.idx >= ss.queue.length) {
        if (ss.all && !ss.credited) { ss.credited = true; A.creditTask && A.creditTask('review'); } // ôn hết thẻ hôm nay → tính cho ca học
        const total = Object.keys(ss.first).filter((k) => ss.first[k] != null).length;
        const wrongU = ss.wrong.filter((w, i, a) => a.indexOf(w) === i);
        const html = `<h1 class="page-title">Xong buổi ôn</h1>
          <div class="result-bar">Đúng ngay lần đầu <b>${ss.right}</b> · sai <b>${wrongU.length}</b> từ</div>
          ${wrongU.length ? `<section class="card"><h2>Từ cần nhớ thêm</h2><table class="list"><tbody>${wrongU.map((w) => `<tr><td><button class="btn btn-sm btn-ghost" data-action="rv-say-t" data-t="${esc(w.term)}">Nghe</button></td><td><b>${esc(w.term)}</b> <small class="muted">${esc(w.pos)}</small></td><td>${esc(w.mean)}</td><td class="small"><i>${esc(w.col)}</i></td></tr>`).join('')}</tbody></table>
            <p class="muted small">Mẹo nhớ: đọc to cụm từ 3 lần, đặt 1 câu về công việc của bạn với từ đó.</p></section>` : ''}
          <div class="toolbar"><button class="btn" data-action="rv-end">Về trang ôn tập</button>${wrongU.length ? '<button class="btn btn-ghost" data-action="rv-hard">Ôn lại từ khó ngay</button>' : ''}</div>`;
        return total >= 0 ? html : '';
      }
      const c = ss.queue[ss.idx];
      return `<h1 class="page-title">Ôn tập từ vựng</h1>
        <div class="bar"><i style="width:${Math.round((ss.idx / ss.queue.length) * 100)}%"></i></div>
        <p class="muted small">Thẻ ${ss.idx + 1}/${ss.queue.length} · đúng ${ss.right} · phím tắt: 1–4 chọn, Enter tiếp · <a href="javascript:void(0)" data-action="rv-end">Dừng</a></p>
        <section class="card rv-card">${cardHtml(c)}</section>`;
    }
    const part = q.get('part') || '';
    const f = part ? (w) => w.part === +part : () => true;
    const due = dueList(f).length, newLeft = Math.min(Math.max(0, vset().newPerDay - vday().newDone), newList(f).length);
    const learned = W.filter((w) => R[w.key] && R[w.key].b >= 1).length, mastered = W.filter((w) => R[w.key] && R[w.key].b >= 4).length;
    const hard = W.filter((w) => isHard(R[w.key]));
    const tier = [3, 2, 1].map((fq) => { const all = W.filter((w) => w.freq === fq), l = all.filter((w) => R[w.key] && R[w.key].b >= 1).length; return [fq, l, all.length]; });
    const upcoming = [1, 2, 3, 4, 5, 6, 7].map((d) => { const day = A.addDays(t, d); return [day, W.filter((w) => R[w.key] && R[w.key].due === day).length]; });
    const mineN = W.filter((w) => w.mine).length;
    if (!part && !due && !newLeft && A.creditTask) A.creditTask('review'); // hôm nay không còn thẻ nào → coi như đã ôn xong
    return `<h1 class="page-title">Ôn tập từ vựng</h1>
      <p class="muted">600 từ TOEIC${mineN ? ` + ${mineN} từ của bạn (tự thêm hoặc đã tra)` : ''} chung một lịch ôn. Từ hay xuất hiện trong đề (★★★) được ôn trước và dày hơn. Trả lời sai thì từ đó bị hỏi lại ngay trong buổi và lặp lại sớm hơn ở các ngày sau. Mỗi ngày ôn hết thẻ đến hạn là đủ, khoảng 10–15 phút.</p>
      <div class="toolbar">${[['', 'Tất cả'], ['1', 'Phần 1'], ['2', 'Phần 2'], ['3', 'Phần 3']].map(([k, n]) => `<a class="chip ${part === k ? 'is-on' : ''}" href="#/review${k ? '?part=' + k : ''}">${n}</a>`).join('')}</div>
      <div class="grid-2">
        <section class="card"><h2>Hôm nay</h2>
          <div class="big-num">${due}<small>thẻ đến hạn · ${newLeft} từ mới</small></div>
          <div class="toolbar"><button class="btn" data-action="rv-start" data-p="${part}" ${due + newLeft ? '' : 'disabled'}>▶ Bắt đầu ôn (${Math.min(40, due) + newLeft} thẻ)</button>
            <button class="btn btn-ghost" data-action="rv-quick" data-p="${part}">Ôn nhanh 10 từ ★★★</button>
            <button class="btn btn-ghost" data-action="rv-hard" data-p="${part}" ${hard.length ? '' : 'disabled'}>Từ khó (${hard.length})</button></div>
          <p class="small muted">Hôm nay đã ôn ${vday().done} thẻ, đúng ${vday().right}. Từ mới mỗi ngày:
            <select data-action="rv-newper">${[5, 10, 15, 20, 30].map((n) => `<option ${n === vset().newPerDay ? 'selected' : ''}>${n}</option>`).join('')}</select></p>
        </section>
        <section class="card"><h2>Mức thuộc</h2>
          <p>Đã học <b>${learned}</b>/${W.length} từ · Thuộc chắc (ôn đúng ≥ 4 lần liên tiếp) <b>${mastered}</b></p>
          ${tier.map(([fq, l, n]) => `<div class="tier"><span>${stars(fq)}</span><div class="bar"><i style="width:${Math.round((l / n) * 100)}%"></i></div><small>${l}/${n}</small></div>`).join('')}
          <p class="small muted">7 ngày tới: ${upcoming.map(([d, n]) => `${A.fmtShort(d)}: <b>${n}</b>`).join(' · ')}</p>
        </section>
      </div>
      ${hard.length ? `<section class="card"><h2>Từ khó của bạn (${hard.length})</h2><div class="table-wrap"><table class="list"><thead><tr><th></th><th>Từ</th><th>Nghĩa</th><th>Cụm</th><th>Đúng/Sai</th></tr></thead><tbody>
        ${hard.sort((a, b) => R[b.key].w - R[a.key].w).slice(0, 30).map((w) => `<tr><td><button class="btn btn-sm btn-ghost" data-action="rv-say-t" data-t="${esc(w.term)}">Nghe</button></td><td><b>${esc(w.term)}</b> ${stars(w.freq)}</td><td>${esc(w.mean)}</td><td class="small"><i>${esc(w.col)}</i></td><td>${R[w.key].r}/${R[w.key].w}</td></tr>`).join('')}
      </tbody></table></div></section>` : ''}
      <section class="card"><h2>Ôn theo chủ đề</h2><div class="toolbar">${mineN && !part ? `<button class="chip" data-action="rv-topic" data-t="${MINE}">${MINE} · ${W.filter((w) => w.mine && R[w.key] && R[w.key].b >= 1).length}/${mineN}</button>` : ''}${(window.VOCAB600 || []).filter((tp) => !part || tp.part === +part).map((tp) => {
        const ws = W.filter((w) => w.topic === tp.topic), l = ws.filter((w) => R[w.key] && R[w.key].b >= 1).length;
        return `<button class="chip" data-action="rv-topic" data-t="${esc(tp.topic)}">${esc(tp.topic)} · ${l}/${ws.length}</button>`;
      }).join('')}</div><p class="muted small">Bấm một chủ đề để ôn riêng các từ đến hạn và từ mới của chủ đề đó.</p></section>`;
  };

  /* ---------- trang chủ ---------- */
  A.reviewInfo = () => ({ due: dueList(() => true).length, newLeft: Math.min(Math.max(0, vset().newPerDay - vday().newDone), newList(() => true).length), done: vday().done });

  /* ---------- sự kiện ---------- */
  function check() {
    const c = ss.queue[ss.idx];
    if (!ss.typed.trim()) return;
    grade(norm(ss.typed) === norm(c.w.term)); A.render(); if (ss.fix) focusFix();
  }
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-action]');
    if (!el) return;
    switch (el.dataset.action) {
      case 'rv-start': startSession('due', { part: el.dataset.p }); break;
      case 'rv-quick': startSession('quick', { part: el.dataset.p }); break;
      case 'rv-hard': startSession('hard', { part: el.dataset.p }); break;
      case 'rv-topic': startSession('due', { topic: el.dataset.t }); break;
      case 'rv-end': ss = null; A.render(); break;
      case 'rv-say': say(ss.queue[ss.idx].w.term); break;
      case 'rv-say-t': say(el.dataset.t); break;
      case 'rv-pick': if (ss.state === 'ask') { ss.mine = +el.dataset.v; grade(ss.mine === ss.queue[ss.idx].answer); A.render(); } break;
      case 'rv-check': check(); break;
      case 'rv-dunno': ss.typed = ss.typed || '—'; grade(false); A.render(); if (ss.fix) focusFix(); break;
      case 'rv-next': next(); break;
      default:
    }
  });
  document.addEventListener('input', (ev) => {
    if (!ss || !ev.target.dataset) return;
    if (ev.target.dataset.action === 'rv-type') ss.typed = ev.target.value;
    if (ev.target.dataset.action === 'rv-fix') { ss.fixed = ev.target.value; ev.target.classList.toggle('ok-in', norm(ss.fixed) === norm(ss.queue[ss.idx].w.term)); }
  });
  document.addEventListener('change', (ev) => {
    if (ev.target.dataset && ev.target.dataset.action === 'rv-newper') { vset().newPerDay = +ev.target.value; A.save(); A.render(); }
  });
  document.addEventListener('keydown', (ev) => {
    if (!ss || A.route() !== 'review' || ss.idx >= ss.queue.length) return;
    const c = ss.queue[ss.idx];
    if (ev.key === 'Enter') {
      ev.preventDefault();
      if (ss.state === 'shown' || c.mode === 'card') next();
      else if (!c.options) check();
      return;
    }
    if (ss.state === 'ask' && c.options && /^[1-4]$/.test(ev.key) && ev.target.tagName !== 'INPUT') { ss.mine = +ev.key - 1; grade(ss.mine === c.answer); A.render(); }
  });
})();
