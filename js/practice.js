'use strict';
/* Luyện tập 4 kỹ năng + bài học (công thức xen kẽ bài tập) + chấm điểm. */
(function () {
  const A = window.App, C = window.CONTENT, LS = window.LESSONS, P = window.PLAN;
  const { esc, nl } = A;
  const st = () => A.state;
  const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (arr, n) => shuffle(arr).slice(0, n);
  const LET = 'ABCD';
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));
  const pctOf = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const mmss = (s) => { s = Math.max(0, Math.round(s)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
  const words = (t) => (String(t).match(/[A-Za-z']+/g) || []);

  function record(r) {
    const s = st();
    s.practice = s.practice || [];
    s.practice.push(Object.assign({ id: A.uid(), date: A.today() }, r));
    A.save();
    // tính cho ca học đang tới lượt (nếu ca đó có bài này) — chỉ khi đã nghe/làm hết
    const q = A.query(), key = A.route() + (q.get('part') ? `?part=${q.get('part')}` : q.get('q') ? `?q=${q.get('q')}` : '');
    if (r.complete !== false && A.creditTask) A.creditTask(key);
    else if (r.complete === false && A.queue && A.queue(1)[0] && A.tasksOf(A.queue(1)[0].s).some((x) => x.key === key)) A.toast(r.why || 'Chưa làm hết nên chưa tính cho ca học');
  }
  const lessonLink = (href) => {
    const ls_ = LS.filter((x) => x.practice.some((p) => p[1] === href));
    return ls_.length ? `<div class="formula-link">Ôn công thức trước khi làm: ${ls_.map((l) => `<a href="#/lesson?id=${l.id}">${esc(l.title)}</a>`).join(' · ')}</div>` : '';
  };

  /* =================== Đọc to (Text-to-Speech) =================== */
  // Tên giọng: Windows/Edge ghi rõ tên người; Google TTS trên Android dùng mã (vd en-us-x-iog-local) → nhận theo mã
  const MALE = /(guy|david|mark|george|ryan|christopher|eric|andrew|brian|roger|steffan|william|james|thomas|liam|daniel|\bmale|-x-(iol|iom|tpd|gbb|gbd|rjs)-)/i;
  const FEMALE = /(aria|jenny|zira|susan|hazel|libby|sonia|natasha|emma|ava|michelle|ana|clara|female|samantha|karen|moira|catherine|-x-(sfg|iob|iog|tpc|tpf|gba|gbc|gbg|fis)-)/i;
  const ACCENTS = { mix: { label: 'Mỹ + Anh (giống đề thật)', re: /^en[-_](us|gb)/i }, us: { label: 'Anh-Mỹ (US)', re: /^en[-_]us/i }, gb: { label: 'Anh-Anh (UK)', re: /^en[-_]gb/i } };
  const accent = () => ACCENTS[localStorage.getItem('toeic-accent')] ? localStorage.getItem('toeic-accent') : 'mix';
  let allVoices = [], voices = [];
  const loadVoices = () => {
    allVoices = speechSynthesis.getVoices().filter((v) => /^en[-_]/i.test(v.lang));
    const pref = allVoices.filter((v) => ACCENTS[accent()].re.test(v.lang));
    const usgb = allVoices.filter((v) => ACCENTS.mix.re.test(v.lang));
    voices = pref.length ? pref : usgb.length ? usgb : allVoices;
    // giọng chạy offline trước (ổn định), giọng mạng (Online/Natural) của Edge cũng giữ vì nghe tự nhiên
    voices.sort((a, b) => (/natural|online/i.test(b.name) - /natural|online/i.test(a.name)));
  };
  if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  let rate = +localStorage.getItem('toeic-rate') || (window.AndroidBridge ? 0.9 : 0.95); // tốc độ đọc được nhớ lại
  // giọng do người dùng chọn cho vai Nam / Nữ (lưu theo voiceURI); không có thì tự chọn như cũ
  const pickedName = (g) => localStorage.getItem('toeic-voice-' + g) || '';
  const findVoice = (id) => (id ? allVoices.find((v) => (v.voiceURI || v.name) === id) : null);
  const ACC_VI = (lang) => /^en[-_]us/i.test(lang) ? 'Mỹ' : /^en[-_]gb/i.test(lang) ? 'Anh' : /^en[-_]au/i.test(lang) ? 'Úc' : /^en[-_]ca/i.test(lang) ? 'Canada' : /^en[-_]in/i.test(lang) ? 'Ấn Độ' : lang;
  const voiceLabel = (v) => {
    const sex = MALE.test(v.name) ? 'nam' : FEMALE.test(v.name) ? 'nữ' : '';
    const m = /-x-([a-z]{3})-/i.exec(v.voiceURI || v.name); // giọng Google trên Android: en-us-x-iom-local
    const nm = m ? m[1].toUpperCase() : v.name.replace(/^(Microsoft|Google)\s+/i, '').replace(/\s*-\s*English.*$/i, '').replace(/\s*\(.*?\)\s*/g, ' ').trim();
    return `${ACC_VI(v.lang)}${sex ? ' · ' + sex : ''} · ${nm}${/natural|online/i.test(v.name) || v.net ? ' ★' : ''}`;
  };
  function voiceFor(g, seed) {
    const chosen = findVoice(pickedName(g));
    if (chosen) return chosen;
    if (!voices.length) return null;
    const re = g === 'M' ? MALE : FEMALE;
    const pool = voices.filter((v) => re.test(v.name));
    const list = pool.length ? pool : voices;
    return list[Math.abs(seed) % list.length];
  }
  // giọng đọc chính (Nam/Nữ) cho phần 1 người đọc: từ vựng, ví dụ, chép chính tả, tra từ (g = 'N')
  const mainG = () => (localStorage.getItem('toeic-main-voice') === 'W' ? 'W' : 'M');
  // giọng AI thu sẵn (js/voicepack.js) cho vai g; null = dùng giọng của máy
  const VPK = window.VOICEPACK;
  function aiVoiceFor(g, seed) {
    if (!VPK || !VPK.ready) return null;
    const p = pickedName(g);
    if (p.startsWith('kk:')) return VPK.voices.includes(p.slice(3)) ? p.slice(3) : null;
    if (p) return null; // đã chọn đích danh 1 giọng của máy
    const acc = accent() === 'mix' ? (Math.abs(seed) % 2 ? 'gb' : 'us') : accent();
    return VPK.voices.find((k) => VPK.VOICES[k].accent === acc && VPK.VOICES[k].g === g) || null;
  }
  function speak(text, g = 'W', seed = 0) {
    if (g === 'N') g = mainG();
    const kv = aiVoiceFor(g, seed);
    if (kv && VPK.has(text)) return VPK.play(text, kv, rate).then((r) => (r === 'err' ? ttsSpeak(text, g, seed) : undefined));
    return ttsSpeak(text, g, seed);
  }
  function ttsSpeak(text, g, seed) {
    return new Promise((res) => {
      if (!('speechSynthesis' in window)) return res();
      const u = new SpeechSynthesisUtterance(text);
      const v = voiceFor(g, seed);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      // chỉ chỉnh cao độ rất nhẹ khi máy không có giọng nam/nữ riêng (chỉnh mạnh làm méo tiếng)
      if (v && !MALE.test(v.name) && !FEMALE.test(v.name)) u.pitch = g === 'M' ? 0.92 : 1.05;
      u.rate = rate;
      u.onend = u.onerror = () => res();
      speechSynthesis.speak(u);
    });
  }
  // phần chọn giọng trong mục Cài đặt
  function voicePickers() {
    if (!allVoices.length && !(VPK && VPK.ready)) return '<p class="muted small">Chưa tải được danh sách giọng của máy.</p>';
    const sorted = (g) => allVoices.slice().sort((a, b) => ((g === 'M' ? MALE : FEMALE).test(b.name) - (g === 'M' ? MALE : FEMALE).test(a.name)) || voiceLabel(a).localeCompare(voiceLabel(b)));
    const row = (g, title) => `<div class="voice-row"><label class="inline">${title} <select data-action="tts-voice" data-g="${g}">
        <option value="">${VPK && VPK.ready ? 'Tự động (giọng AI, Mỹ/Anh theo lựa chọn ở trên)' : 'Tự động (đổi giọng theo câu)'}</option>
        ${VPK && VPK.ready ? `<optgroup label="Giọng AI thu sẵn (tự nhiên, chạy offline)">${VPK.voices.slice().sort((a, b) => (VPK.VOICES[b].g === g) - (VPK.VOICES[a].g === g)).map((k) => { const x = VPK.VOICES[k]; return `<option value="kk:${k}" ${pickedName(g) === 'kk:' + k ? 'selected' : ''}>AI · ${x.accent === 'us' ? 'Mỹ' : 'Anh'} · ${x.g === 'M' ? 'nam' : 'nữ'} · ${x.label} ★★</option>`; }).join('')}</optgroup><optgroup label="Giọng của máy">` : ''}
        ${sorted(g).map((v) => `<option value="${esc(v.voiceURI || v.name)}" ${pickedName(g) === (v.voiceURI || v.name) ? 'selected' : ''}>${esc(voiceLabel(v))}</option>`).join('')}${VPK && VPK.ready ? '</optgroup>' : ''}
      </select></label><button class="btn btn-sm btn-ghost" data-action="tts-try" data-g="${g}">▶ Nghe thử</button></div>`;
    return `<h3>Chọn giọng</h3><p class="muted small">Chọn rồi bấm Nghe thử để so sánh; đổi giọng bao nhiêu lần cũng được. ★ = giọng chất lượng cao.</p>
      ${row('M', 'Giọng nam')}${row('W', 'Giọng nữ')}`;
  }
  const voicePanel = () => {
    const us = allVoices.filter((v) => ACCENTS.us.re.test(v.lang)).length, gb = allVoices.filter((v) => ACCENTS.gb.re.test(v.lang)).length;
    return `<section class="card">
      <h2>Giọng đọc phần Nghe</h2>
      <p class="muted">Máy này có ${us} giọng Mỹ và ${gb} giọng Anh. Đề TOEIC thật dùng giọng Mỹ, Anh, Úc, Canada; nên luyện với cả Mỹ và Anh.</p>
      <div class="toolbar">
        <label class="inline">Giọng <select data-action="tts-accent" style="width:auto">${Object.entries(ACCENTS).map(([k, a]) => `<option value="${k}" ${k === accent() ? 'selected' : ''}>${a.label}</option>`).join('')}</select></label>
        <label class="inline">Giọng đọc chính <select data-action="tts-main" style="width:auto"><option value="M" ${mainG() === 'M' ? 'selected' : ''}>Nam</option><option value="W" ${mainG() === 'W' ? 'selected' : ''}>Nữ</option></select></label>
        <button class="btn btn-ghost" data-action="tts-test">Nghe thử</button>
      </div>
      ${voicePickers()}
      ${window.AndroidBridge ? `<label class="inline"><input type="checkbox" data-action="tts-hq" ${localStorage.getItem('toeic-tts-hq') !== '0' ? 'checked' : ''}> Dùng giọng chất lượng cao khi có mạng (tự chuyển sang giọng trong máy khi mất mạng)</label>` : ''}
      ${window.AndroidBridge ? '<p class="muted small">Giọng nghe chưa tự nhiên hoặc thiếu giọng Anh? Vào Cài đặt điện thoại → Quản lý chung / Hệ thống → Ngôn ngữ → Chuyển văn bản thành giọng nói → chọn <b>Dịch vụ lời nói của Google</b> → Cài đặt → Cài đặt dữ liệu giọng nói → tải <b>English (United States)</b> và <b>English (United Kingdom)</b>. Sau đó mở lại app.</p>' : ''}
    </section>`;
  };
  if (A.views.settings) { const o = A.views.settings; A.views.settings = function () { return o() + voicePanel(); }; }
  document.addEventListener('change', (ev) => {
    if (ev.target.dataset && ev.target.dataset.action === 'tts-voice') {
      const g = ev.target.dataset.g;
      if (ev.target.value) localStorage.setItem('toeic-voice-' + g, ev.target.value); else localStorage.removeItem('toeic-voice-' + g);
      playSeq([{ text: g === 'M' ? 'Hello, I am the male voice. The meeting has been moved to Thursday afternoon.' : 'Hello, I am the female voice. Please submit the report by the end of the week.', g, seed: 0 }]);
    }
    if (ev.target.dataset && ev.target.dataset.action === 'tts-main') { localStorage.setItem('toeic-main-voice', ev.target.value); A.toast(ev.target.value === 'M' ? 'Giọng đọc chính: Nam' : 'Giọng đọc chính: Nữ'); }
    if (ev.target.dataset && ev.target.dataset.action === 'tts-hq') { localStorage.setItem('toeic-tts-hq', ev.target.checked ? '1' : '0'); A.toast(ev.target.checked ? 'Đã bật giọng chất lượng cao' : 'Chỉ dùng giọng trong máy'); }
    if (ev.target.dataset && ev.target.dataset.action === 'tts-accent') { localStorage.setItem('toeic-accent', ev.target.value); loadVoices(); A.toast('Đã đổi giọng đọc'); }
  });
  document.addEventListener('click', (ev) => {
    const tr = ev.target.closest('[data-action="tts-try"]');
    if (tr) { const g = tr.dataset.g; playSeq([{ text: g === 'M' ? 'Hello, I am the male voice. The meeting has been moved to Thursday afternoon.' : 'Hello, I am the female voice. Please submit the report by the end of the week.', g, seed: 0 }]); return; }
    const b = ev.target.closest('[data-action="tts-test"]');
    if (b) playSeq([{ text: 'Welcome. This is the main voice for vocabulary and examples.', g: 'N', seed: 0, gap: 700 }, { text: 'Good morning. The quarterly report is due on Friday.', g: 'W', seed: 0 }, { text: 'Thanks. I will send it to the finance team this afternoon.', g: 'M', seed: 1 }]);
  });
  const stopSpeak = () => { if (VPK && VPK.stop) VPK.stop(); if ('speechSynthesis' in window) speechSynthesis.cancel(); };
  if (VPK && VPK.load) VPK.load().then((ok) => { if (ok && A.route() === 'settings') A.render(); });
  let playToken = 0;
  async function playSeq(items) {
    stopSpeak();
    tsTok++;
    const tok = ++playToken;
    for (const it of items) {
      if (tok !== playToken) return false;
      await speak(it.text, it.g, it.seed || 0);
      if (tok !== playToken) return false;
      await pause(it.gap ?? 450);
    }
    return true; // phát hết, không bị dừng giữa chừng
  }
  /* ---------- transcript tương tác: chạm câu để nghe lại, câu đang đọc được tô sáng ---------- */
  const TS = new Map(); let tsSeq = 0, tsTok = 0;
  function transcriptBox(audio) {
    if (!audio || !audio.length) return '';
    const id = 'ts' + (++tsSeq);
    const lines = audio.flatMap((it) => (it.text.length > 140 ? it.text.split(/(?<=[.!?])\s+/).map((t) => Object.assign({}, it, { text: t, gap: 250 })) : [it]));
    const talk = new Set(lines.map((l) => l.g)).size > 1 && lines.every((l) => l.g === 'M' || l.g === 'W');
    TS.set(id, lines);
    return `<div class="tscript" data-ts="${id}">
      <div class="toolbar"><button class="btn btn-sm btn-ghost" data-action="ts-all" data-id="${id}">Phát lại toàn bộ</button><button class="btn btn-sm btn-ghost" data-action="ts-stop">Dừng</button>${speedSelect()}</div>
      <p class="muted small">Chạm vào một câu để nghe lại riêng câu đó. Nhấn giữ hoặc bấm đúp vào từ để tra nghĩa.</p>
      ${lines.map((l, i) => `<div class="ts-line" data-action="ts-line" data-id="${id}" data-i="${i}">${talk ? `<span class="ts-who">${l.g === 'M' ? 'Man' : 'Woman'}</span>` : ''}${esc(l.text)}</div>`).join('')}
    </div>`;
  }
  function tsMark(id, i) { document.querySelectorAll(`[data-ts="${id}"] .ts-line`).forEach((el, k) => el.classList.toggle('is-playing', k === i)); }
  async function tsPlay(id, from, to) {
    stopSpeak(); playToken++;
    const tok = ++tsTok, lines = TS.get(id) || [];
    for (let i = from; i < Math.min(to, lines.length); i++) {
      if (tok !== tsTok) return;
      tsMark(id, i);
      await speak(lines[i].text, lines[i].g, lines[i].seed || 0);
      if (tok !== tsTok) return;
      await pause(to - from > 1 ? (lines[i].gap ?? 350) : 0);
    }
    if (tok === tsTok) tsMark(id, -1);
  }
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-action^="ts-"]');
    if (!el || el.dataset.action === 'tts-rate') return;
    if (window.getSelection && String(window.getSelection()).trim()) return; // đang bôi chọn để tra từ
    const a = el.dataset.action;
    if (a === 'ts-line') tsPlay(el.dataset.id, +el.dataset.i, +el.dataset.i + 1);
    else if (a === 'ts-all') tsPlay(el.dataset.id, 0, Infinity);
    else if (a === 'ts-stop') { tsTok++; stopSpeak(); document.querySelectorAll('.ts-line.is-playing').forEach((x) => x.classList.remove('is-playing')); }
  });
  const speedSelect = () => `<label class="inline">Tốc độ đọc <select data-action="tts-rate">${[0.75, 0.85, 0.9, 0.95, 1, 1.1, 1.25].map((r) => `<option value="${r}" ${r === rate ? 'selected' : ''}>${r}x</option>`).join('')}</select></label>`;

  /* =================== Kiểm tra ngữ pháp (luật) =================== */
  const BASE_ED = new Set(['need', 'feed', 'speed', 'proceed', 'succeed', 'exceed', 'bleed', 'breed', 'seed', 'shed', 'wed', 'embed', 'heed', 'bed', 'shred', 'weed', 'red']);
  const IRREG = new Map();
  P.verbs.forEach(([v0, v2, v3]) => [v2, v3].flatMap((x) => x.split('/')).forEach((f) => { if (f !== v0) IRREG.set(f.toLowerCase(), v0); }));
  const THIRD = /^(goes|does|has|works|needs|makes|takes|gives|wants|speaks|sends|comes|gets|uses|helps|provides|offers|includes|requires|opens|starts|finishes|plans|meets|buys|pays|leaves|knows|thinks|says)$/i;
  const AN_WORDS = 'idea|email|e-mail|office|event|order|answer|issue|offer|item|interview|update|employee|opportunity|account|hour|important|excellent|extra|increase|option|area|assistant|error|apartment|invoice|application|appointment|advertisement|agenda|airport|award|umbrella|old|easy|open|early|online|additional|average|engineer|example|apple|art'.split('|');
  const RULES = [
    { re: /\b(?:didn't|did not|doesn't|does not|don't|do not|can't|cannot|can not|can|could|couldn't|will|won't|would|wouldn't|should|shouldn't|must|may|might)\s+([a-z]+)\b/gi,
      test: (m) => { const w = m[1].toLowerCase(); return (w.length > 3 && w.endsWith('ed') && !BASE_ED.has(w)) || IRREG.has(w) || THIRD.test(w); },
      msg: (m) => `Sau trợ động từ/khuyết thiếu phải dùng V0${IRREG.has(m[1].toLowerCase()) ? ` (→ ${IRREG.get(m[1].toLowerCase())})` : ''}.` },
    { re: /\b(?:can|could|will|would|should|must|may|might)\s+to\s+[a-z]+/gi, msg: () => 'Không dùng "to" sau động từ khuyết thiếu.' },
    { re: /(?<!\b(?:did|does|do|will|can|could|would|should|must|may|might|let|make|makes|help|helps|to|and|or|if|that|when|i|you|we|they)\s)\b(?:he|she|it)\s+(?:have|do|go|don't|want|need|work|make|take)\b/gi, msg: () => 'Chủ ngữ ngôi 3 số ít: has / does / goes / doesn\'t / V-s.' },
    { re: /\b(?:people|children|employees|customers|students|workers)\s+(?:is|was|has)\b/gi, msg: () => 'Chủ ngữ số nhiều → are / were / have.' },
    { re: /\b(?:we|they|you)\s+was\b|\bI\s+(?:is|are)\b/g, msg: () => 'Chia sai động từ to be.' },
    { re: /\b(?:informations|advices|equipments|furnitures|feedbacks|luggages|baggages|knowledges)\b/gi, msg: () => 'Danh từ không đếm được — không thêm -s.' },
    { re: new RegExp(`\\ba\\s+(?:${AN_WORDS.join('|')})\\b`, 'gi'), msg: () => 'Dùng "an" trước âm nguyên âm.' },
    { re: /\ban\s+(?:university|user|useful|uniform|unique|one|european|union)\b/gi, msg: () => 'Dùng "a" (âm /j/ hoặc /w/ đầu từ).' },
    { re: /\b(?:discuss|contact|enter|reach|marry)\s+(?:about|to|with)\b/gi, msg: () => 'Động từ này không cần giới từ theo sau.' },
    { re: /\bmore\s+(?:better|easier|cheaper|faster|bigger|larger|smaller|higher|lower|worse)\b/gi, msg: () => 'So sánh kép sai: bỏ "more".' },
    { re: /\blook(?:ing|s)?\s+forward\s+to\s+(?:hear|see|meet|work|receive|talk|speak|get)\b/gi, msg: () => 'look forward to + V-ing.' },
    { re: /\b(?:suggest|recommend)\s+(?:you|him|her|them|me|us)\s+to\b/gi, msg: () => 'suggest/recommend that + S + V0 (hoặc + V-ing).' },
    { re: /\bsince\s+\d+\s+(?:years|months|weeks|days|hours)\b/gi, msg: () => 'Khoảng thời gian dùng "for", mốc thời gian mới dùng "since".' },
    { re: /\b(?!(?:that|had)\b)([a-z]+)\s+\1\b/gi, msg: () => 'Lặp từ.' }
  ];
  function grammarCheck(text, opt = {}) {
    const out = [], seen = new Set();
    const add = (msg, idx, len) => {
      const snip = text.slice(Math.max(0, idx - 20), Math.min(text.length, idx + len + 20)).replace(/\s+/g, ' ');
      const k = msg + '|' + snip;
      if (!seen.has(k)) { seen.add(k); out.push({ msg, text: snip.trim() }); }
    };
    RULES.forEach((r) => {
      r.re.lastIndex = 0;
      let m;
      while ((m = r.re.exec(text))) {
        if (!r.test || r.test(m)) add(r.msg(m), m.index, m[0].length);
        if (m[0].length === 0) r.re.lastIndex++;
      }
    });
    if (!opt.speech) {
      let m; const re = /(^|[^A-Za-z'])i(?=[\s',.!?]|$)/g;
      while ((m = re.exec(text))) add('Đại từ "I" luôn viết hoa.', m.index + m[1].length, 1);
      text.split(/(?<=[.!?])\s+/).forEach((s) => { const t = s.trim(); if (/^[a-z]/.test(t)) add('Đầu câu phải viết hoa.', text.indexOf(t), 8); });
      if (!opt.email && text.trim() && !/[.!?]["')]?\s*$/.test(text.trim())) add('Thiếu dấu chấm cuối câu.', text.trimEnd().length - 10, 10);
    }
    return out;
  }

  /* =================== Chấm Writing =================== */
  function wordPattern(word) {
    return word.trim().split(/\s+/).map((tok) => {
      const t = tok.toLowerCase();
      const forms = new Set([t, t + 's', t + 'es', t + 'ed', t + 'd', t + 'ing', t + 'er', t + 'ers']);
      if (t.endsWith('e')) { forms.add(t.slice(0, -1) + 'ing'); }
      if (t.endsWith('y')) { forms.add(t.slice(0, -1) + 'ies'); forms.add(t.slice(0, -1) + 'ied'); }
      if (/[^aeiou][aeiou][bdgmnprt]$/.test(t)) { forms.add(t + t.slice(-1) + 'ing'); forms.add(t + t.slice(-1) + 'ed'); }
      const v = P.verbs.find((x) => x[0] === t);
      if (v) [v[1], v[2]].flatMap((x) => x.split('/')).forEach((f) => forms.add(f));
      return `(?:${[...forms].join('|')})`;
    }).join('\\s+');
  }
  const hasWord = (text, w) => new RegExp(`\\b${wordPattern(w)}\\b`, 'i').test(text);
  const sentences = (t) => t.split(/(?<=[.!?])\s+|\n+/).map((s) => s.trim()).filter(Boolean);
  const clamp = (v, lo, hi) => Math.round(Math.min(hi, Math.max(lo, v)) * 2) / 2;

  function gradeQ1(text, item) {
    const t = text.trim(), issues = grammarCheck(t);
    if (!t) return { score: 0, max: 3, checks: [{ ok: false, text: 'Chưa viết câu trả lời' }], issues: [], wc: 0 };
    const [w1, w2] = item.words.map((w) => hasWord(t, w));
    const n = t.split(/[.!?]+/).filter((s) => s.trim()).length;
    const checks = [
      { ok: w1, text: `Dùng từ "${item.words[0]}"` },
      { ok: w2, text: `Dùng từ "${item.words[1]}"` },
      { ok: n === 1, text: 'Viết đúng 1 câu' },
      { ok: issues.length === 0, text: 'Không có lỗi ngữ pháp phát hiện được' },
      { ok: null, text: 'Câu khớp với nội dung tranh (tự kiểm tra / chấm bằng AI)' }
    ];
    let score = 3;
    if (!(w1 && w2)) score = 1;
    else { if (issues.length >= 2) score = 1; else if (issues.length === 1) score = 2; if (n !== 1) score = Math.min(score, 2); }
    return { score, max: 3, checks, issues, wc: words(t).length };
  }

  const TASK_RE = {
    question: { label: 'câu hỏi', test: (s) => /\?\s*$/.test(s) },
    request: { label: 'yêu cầu', test: (s) => /\b(could you|would you|can you|please|i would like you to|i'd like you to|would it be possible|i would appreciate|i'd appreciate|i would be grateful)\b/i.test(s) },
    suggest: { label: 'đề xuất', test: (s) => /\b(i suggest|i recommend|i would suggest|you could|we could|you might|we might|why don't|how about|it would be (?:a good idea|great|nice|helpful)|maybe (?:we|you)|perhaps|i think (?:we|you) should|we should)\b/i.test(s) },
    info: { label: 'thông tin', test: (s) => /\b(i am|i'm|i have|i've|my |i will|i'll|i work|i live|i usually|i would like to let you know|please note|our office|we are|we have)\b/i.test(s) && !/\?\s*$/.test(s) },
    problem: { label: 'vấn đề', test: (s) => /\b(problem|issue|broken|did not work|didn't work|not working|noisy|dirty|late|unfortunately|disappoint|was not|wasn't|were not|weren't|no hot water|uncomfortable|rude|slow)\b/i.test(s) }
  };
  function gradeQ6(text, item) {
    const t = text.trim(), issues = grammarCheck(t, { email: true }), wc = words(t).length;
    if (!t) return { score: 0, max: 4, checks: [{ ok: false, text: 'Chưa viết email' }], issues: [], wc: 0 };
    const sents = sentences(t);
    const checks = [];
    let missing = 0;
    item.tasks.forEach((task) => {
      const def = TASK_RE[task.type];
      const found = sents.filter((s) => def.test(s)).length;
      missing += Math.max(0, task.n - found);
      checks.push({ ok: found >= task.n, text: `${task.n} ${def.label} (tìm thấy ${found})` });
    });
    const greet = /^\s*(dear|hello|hi|to whom)/i.test(t);
    const close = /(regards|sincerely|thank you|thanks|best wishes|yours|look forward)/i.test(t.slice(-160));
    checks.push({ ok: greet, text: 'Có lời chào (Dear …)' }, { ok: close, text: 'Có câu kết & ký tên' }, { ok: wc >= 50, text: `Độ dài ${wc} từ (nên 60–120 từ)` }, { ok: issues.length < 3, text: `Lỗi ngữ pháp: ${issues.length}` });
    let score = 4 - missing;
    if (!greet || !close) score -= 0.5;
    if (wc < 40) score -= 1;
    if (issues.length >= 6) score -= 1; else if (issues.length >= 3) score -= 0.5;
    return { score: clamp(score, 0, 4), max: 4, checks, issues, wc };
  }

  function gradeQ8(text) {
    const t = text.trim(), issues = grammarCheck(t), ws = words(t), wc = ws.length;
    if (!t) return { score: 0, max: 5, checks: [{ ok: false, text: 'Chưa viết bài luận' }], issues: [], wc: 0 };
    const paras = t.split(/\n+/).filter((p) => words(p).length >= 15).length;
    const opinion = /\b(in my opinion|i (?:strongly )?(?:believe|think|agree|disagree|prefer)|i feel that|from my (?:perspective|point of view)|personally)\b/i.test(t);
    const markers = new Set((t.match(/\b(first(?:ly)?|second(?:ly)?|third(?:ly)?|another reason|the main reason|because|in addition|moreover|furthermore|also|finally)\b/gi) || []).map((x) => x.toLowerCase()));
    const example = /\b(for example|for instance|such as|when i|last (?:year|month|week))\b/i.test(t);
    const concl = /\b(in conclusion|to sum up|in summary|overall|to conclude|all in all)\b/i.test(t);
    const ttr = new Set(ws.map((w) => w.toLowerCase())).size / Math.max(1, wc);
    const per100 = (issues.length / Math.max(1, wc)) * 100;
    const cap = wc >= 300 ? 5 : wc >= 250 ? 4 : wc >= 150 ? 3 : wc >= 80 ? 2 : 1;
    const checks = [
      { ok: wc >= 300, text: `Độ dài ${wc} từ (mục tiêu 300+)` },
      { ok: opinion, text: 'Nêu quan điểm rõ ràng (In my opinion / I believe …)' },
      { ok: markers.size >= 3, text: `Từ nối lý do: ${markers.size} loại (First, In addition, because …)` },
      { ok: example, text: 'Có ví dụ cụ thể (For example …)' },
      { ok: concl, text: 'Có đoạn kết (In conclusion …)' },
      { ok: paras >= 3, text: `Số đoạn phát triển: ${paras} (nên 4–5)` },
      { ok: ttr >= 0.4 || wc < 100, text: `Đa dạng từ vựng: ${Math.round(ttr * 100)}%` },
      { ok: per100 <= 1.5, text: `Lỗi ngữ pháp: ${issues.length}` }
    ];
    let score = 5;
    if (!opinion) score -= 1;
    if (!example) score -= 1;
    if (markers.size < 3) score -= 0.5;
    if (!concl) score -= 0.5;
    if (paras < 3) score -= 0.5;
    if (per100 > 3) score -= 1; else if (per100 > 1.5) score -= 0.5;
    if (ttr < 0.4 && wc > 100) score -= 0.5;
    return { score: clamp(Math.min(score, cap), 0, 5), max: 5, checks, issues, wc };
  }

  /* =================== So khớp đọc to (Speaking Q1–2) =================== */
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function numWords(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '');
    if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + numWords(n % 100) : '');
    return String(n);
  }
  function normWords(t) {
    return t.toLowerCase()
      .replace(/\$(\d+)/g, (_, n) => numWords(+n) + ' dollars')
      .replace(/(\d+)\s?%/g, (_, n) => numWords(+n) + ' percent')
      .replace(/\b(\d+)\b/g, (_, n) => numWords(+n))
      .replace(/[^a-z'\s-]/g, ' ').replace(/-/g, ' ').replace(/'/g, '')
      .split(/\s+/).filter(Boolean);
  }
  function readAccuracy(ref, said) {
    const a = normWords(ref), b = normWords(said);
    const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    const hit = new Array(a.length).fill(false);
    for (let i = a.length, j = b.length; i > 0 && j > 0;) {
      if (a[i - 1] === b[j - 1]) { hit[i - 1] = true; i--; j--; } else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--;
    }
    return { acc: a.length ? dp[a.length][b.length] / a.length : 0, refWords: a, hit };
  }

  /* =================== Chấm & sửa bài bằng AI (tùy chọn) =================== */
  const AI_KEY = 'toeic-roadmap-apikey';
  const RUBRIC = {
    w1: 'TOEIC Writing Q1–5 (write ONE sentence based on a picture using the two given words). Score 0–3. 3 = one sentence, both words used appropriately, no grammatical errors, relevant to the picture. 2 = uses both words but has errors that do not obscure meaning, or more than one sentence. 1 = omits one or both words, or the sentence is not relevant to the picture. 0 = no answer or not English.',
    w6: 'TOEIC Writing Q6–7 (respond to a written request). Score 0–4. 4 = completes every required task with several sentences, clear organization, appropriate tone and register, only minor errors. 3 = completes the tasks but one is only partially done, or noticeable language errors. 2 = misses a task or has errors that obscure meaning. 1 = largely fails the tasks. 0 = no answer or off-topic.',
    w8: 'TOEIC Writing Q8 (opinion essay, about 300 words in 30 minutes). Score 0–5. 5 = clear opinion, well organized, reasons fully developed with specific examples, smooth transitions, varied vocabulary and sentence structure, only minor errors. 4 = good development but some points not fully explained, occasional errors. 3 = limited development, some unclear connections, noticeable errors. 2 = very limited development, frequent errors. 1 = seriously disorganized or underdeveloped. 0 = off-topic or no answer.',
    s: 'TOEIC Speaking. The answer is a speech-recognition transcript, so ignore missing punctuation, capitalization and obvious recognition mistakes. Judge task completion, relevance, grammar, vocabulary, coherence and whether the length fits the time limit. Read-aloud and Q3–10 are scored 0–3, Q11 is scored 0–5.'
  };
  const AI_SYSTEM = 'You are an experienced TOEIC Speaking & Writing teacher for Vietnamese learners. Grade strictly using the official-style rubric you are given. Respond with ONLY one JSON object, no other text: {"score": number, "max": number, "summary": string (Vietnamese, 2-3 sentences), "strengths": string[] (Vietnamese), "corrections": [{"original": string, "corrected": string, "explanation": string (Vietnamese)}], "improved": string (an improved English version of the answer, one band higher)}';
  async function aiGrade(kind, task, answer, max) {
    const key = localStorage.getItem(AI_KEY);
    const prompt = `Rubric: ${RUBRIC[kind]}\nMaximum score: ${max}\n\nTask given to the student:\n${task}\n\nStudent's answer:\n${answer || '(no answer)'}`;
    const parse = (text, by) => {
      const m = String(text).match(/\{[\s\S]*\}/);
      let r = null;
      try { r = m && JSON.parse(m[0]); } catch (e) { r = null; }
      if (!r) throw new Error('Không đọc được kết quả chấm, bấm chấm lại.');
      return Object.assign({ max }, r, { by });
    };
    if (!key) { // không có key Claude → AI miễn phí trên Cloudflare của bạn
      if (!A.freeAI) throw new Error('Chưa có AI miễn phí.');
      return parse(await A.freeAI(AI_SYSTEM, prompt), 'AI miễn phí');
    }
    const { default: Anthropic } = await import('https://esm.sh/@anthropic-ai/sdk');
    const client = new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true });
    let msg;
    try {
      msg = await client.beta.messages.create({
        model: 'claude-opus-5-5',
        max_tokens: 16000,
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        output_config: { effort: 'medium' },
        system: AI_SYSTEM,
        messages: [{ role: 'user', content: prompt }]
      });
    } catch (e) {
      if (e instanceof Anthropic.AuthenticationError) throw new Error('API key không hợp lệ.');
      if (e instanceof Anthropic.RateLimitError) throw new Error('Đang bị giới hạn tốc độ, thử lại sau ít phút.');
      if (e instanceof Anthropic.APIError) throw new Error(`Lỗi API ${e.status ?? ''}: ${e.message}`);
      throw e;
    }
    if (msg.stop_reason === 'refusal') throw new Error('Claude từ chối chấm câu trả lời này.');
    return parse(msg.content.filter((b) => b.type === 'text').map((b) => b.text).join(''), 'Claude');
  }
  function aiBlock(r) {
    if (!r) return '';
    if (r.loading) return '<div class="ai-box muted">AI đang chấm…</div>';
    if (r.error) return `<div class="ai-box ai-err">${esc(r.error)}</div>`;
    return `<div class="ai-box">
      <div class="ai-score">${esc(r.by || 'AI')} chấm: <b>${esc(r.score)}/${esc(r.max)}</b></div>
      <p>${esc(r.summary)}</p>
      ${r.strengths && r.strengths.length ? `<b>Điểm mạnh</b><ul>${r.strengths.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
      ${r.corrections && r.corrections.length ? `<b>Sửa lỗi</b><ul class="corr">${r.corrections.map((c) => `<li><s>${esc(c.original)}</s> → <ins>${esc(c.corrected)}</ins><br><small>${esc(c.explanation)}</small></li>`).join('')}</ul>` : ''}
      ${r.improved ? `<b>Bản nâng cấp</b><div class="tpl"><pre>${esc(r.improved)}</pre></div>` : ''}
    </div>`;
  }
  const checklist = (checks) => `<ul class="checks">${checks.map((c) => `<li class="${c.ok === null ? 'na' : c.ok ? 'ok' : 'no'}">${c.ok === null ? '○' : c.ok ? '✓' : '✗'} ${esc(c.text)}</li>`).join('')}</ul>`;
  const issueList = (issues) => (issues.length ? `<b>Lỗi phát hiện</b><ul class="issues">${issues.map((i) => `<li>${esc(i.msg)} <code>…${esc(i.text)}…</code></li>`).join('')}</ul>` : '');

  /* Ảnh thật (Creative Commons) kèm ghi công tác giả theo yêu cầu giấy phép. */
  const photoFig = (name) => { const c = (window.PHOTO_CREDITS || {})[name]; return `<figure class="photo"><img src="img/photos/${esc(name)}.jpg" alt="" loading="lazy">${c ? `<figcaption>Ảnh: ${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.by || 'nguồn')}</a>` : esc(c.by || '')} · ${esc(c.lic || '')}</figcaption>` : ''}</figure>`; };
  A.photoFig = photoFig;

  /* =================== LISTENING =================== */
  let ls = null;
  let showText = localStorage.getItem('toeic-show-text') !== '0'; // mặc định: hiện chữ (chế độ học)
  /* Trộn thứ tự đáp án mỗi lần làm (đề thật rải đều A–D); đổi luôn chữ cái (A)(B)… trong lời giải thích. */
  function shuffleOpts(x) {
    const order = shuffle(x.options.map((_, i) => i));
    const map = {}; order.forEach((oldI, newI) => { map[LET[oldI]] = LET[newI]; });
    return Object.assign({}, x, { options: order.map((i) => x.options[i]), answer: order.indexOf(x.answer), why: x.why && x.why.replace(/\(([A-D])\)/g, (m, l) => `(${map[l] || l})`) });
  }
  function buildListening(part) {
    const L = C.listening;
    let groups;
    if (part === 1) groups = pick(L.p1, 6).map(shuffleOpts).map((x, k) => ({ scene: x.scene, photo: x.photo, items: [{ options: x.options, answer: x.answer, f: x.f, why: x.why }], audio: x.options.map((o, i) => ({ text: `${LET[i]}. ${o}`, g: k % 2 ? 'M' : 'W', seed: k, gap: 700 })) }));
    else if (part === 2) groups = pick(L.p2, 10).map(shuffleOpts).map((x, k) => ({ items: [{ options: x.options, answer: x.answer, f: x.f, why: x.why, type: x.type }], transcript: x.q, audio: [{ text: x.q, g: k % 2 ? 'M' : 'W', seed: k, gap: 700 }].concat(x.options.map((o, i) => ({ text: `${LET[i]}. ${o}`, g: k % 2 ? 'W' : 'M', seed: k + 1, gap: 600 }))) }));
    else if (part === 3) groups = pick(L.p3, 2).map((x, k) => ({ items: x.questions, show: true, transcript: x.lines.map((l) => `${l[0] === 'M' ? 'Man' : 'Woman'}: ${l[1]}`).join('\n'), audio: x.lines.map((l) => ({ text: l[1], g: l[0], seed: k, gap: 350 })) }));
    else groups = pick(L.p4, 2).map((x, k) => ({ items: x.questions, show: true, label: x.type, transcript: x.text, audio: [{ text: x.text, g: k % 2 ? 'M' : 'W', seed: k }] }));
    ls = { part, groups, answers: {}, submitted: false };
  }
  A.views.listen = function () {
    const part = Number(A.query().get('part')) || 2;
    if (!ls || ls.part !== part) buildListening(part);
    const titles = { 1: 'Part 1 · Mô tả tranh', 2: 'Part 2 · Hỏi – Đáp', 3: 'Part 3 · Hội thoại', 4: 'Part 4 · Bài nói ngắn' };
    let n = 0, correct = 0, total = 0;
    const body = ls.groups.map((g, gi) => {
      const qs = g.items.map((it, qi) => {
        n++; total++;
        const k = `${gi}-${qi}`, mine = ls.answers[k];
        if (ls.submitted && mine === it.answer) correct++;
        const opts = it.options.map((o, oi) => {
          const cls = ls.submitted ? (oi === it.answer ? 'opt-right' : oi === mine ? 'opt-wrong' : '') : '';
          const label = g.show || ls.submitted || showText ? `${LET[oi]}. ${esc(o)}` : LET[oi];
          return `<label class="opt ${cls}"><input type="radio" name="l-${k}" data-action="l-ans" data-k="${k}" data-v="${oi}" ${mine === oi ? 'checked' : ''} ${ls.submitted ? 'disabled' : ''}> ${label}</label>`;
        }).join('');
        const visible = g.show || ls.submitted || showText;
        const qText = it.q ? esc(it.q) : g.transcript && visible ? `<i>${esc(g.transcript)}</i>` : visible ? '' : '<span class="muted small">(nghe câu hỏi và chọn đáp án)</span>';
        const expl = ls.submitted && (it.f || it.why) ? `<div class="why">${it.type ? `<span class="badge badge-todo">${esc(it.type)}</span> ` : ''}${it.f ? `<div class="fx"><b>Công thức:</b> ${esc(it.f)}</div>` : ''}${it.why ? `<div>${esc(it.why)}</div>` : ''}</div>` : '';
        return `<div class="q"><div class="q-text"><b>${n}.</b> ${qText}</div><div class="opts ${visible ? 'col' : 'row'}">${opts}</div>${expl}</div>`;
      }).join('');
      return `<section class="card">
        <div class="card-head"><h3>${g.label ? esc(g.label) : ls.part <= 2 ? `Câu ${gi + 1}` : `Đoạn ${gi + 1}`}</h3><button class="btn btn-sm" data-action="l-play" data-g="${gi}">${ls.heard && ls.heard.has(gi) ? '✓ Đã nghe · nghe lại' : '▶ Nghe'}</button></div>
        ${g.photo ? photoFig(g.photo) : ''}
        ${g.scene && ls.submitted ? `<div class="scene small">Mô tả ảnh: ${esc(g.scene)}</div>` : ''}
        ${qs}
        ${ls.submitted && g.audio ? `<details open><summary>Transcript tương tác</summary>${transcriptBox(g.audio)}</details>` : ''}
      </section>`;
    }).join('');
    return `<h1 class="page-title">Listening ${titles[part]}</h1>
      <div class="toolbar">${[1, 2, 3, 4].map((p) => `<a class="chip ${p === part ? 'is-on' : ''}" href="#/listen?part=${p}">Part ${p}</a>`).join('')} ${speedSelect()}</div>
      ${part <= 2 ? `<label class="mode-toggle"><input type="checkbox" data-action="l-showtext" ${showText ? 'checked' : ''}> <span><b>Hiện chữ câu hỏi & đáp án</b> (chế độ học). Bỏ tick = <b>chế độ thi</b>: như đề thật, Part 1–2 không in chữ, chỉ nghe rồi chọn A/B/C; chữ hiện sau khi nộp bài.</span></label>` : ''}
      <p class="muted">Bấm <b>▶ Nghe</b> ở từng câu để máy đọc (Edge có nhiều giọng Mỹ/Anh/Úc). ${part <= 2 ? 'Mẹo: Tháng 1–2 để chế độ học — nghe trước, đọc chữ sau để dò; từ Tháng 3 chuyển sang chế độ thi.' : 'Đọc trước câu hỏi rồi mới bấm Nghe — như thi thật.'}</p>
      ${lessonLink(`#/listen?part=${part}`)}
      ${ls.submitted ? `<div class="result-bar">Kết quả: <b>${correct}/${total}</b> (${pctOf(correct, total)}%)
         <button class="btn btn-sm btn-ghost" data-action="l-errors">Ghi câu sai vào Sổ tay lỗi</button></div>` : ''}
      ${body}
      <div class="toolbar">${ls.submitted ? '<button class="btn" data-action="l-new">Làm bộ khác</button>' : '<button class="btn" data-action="l-submit">Nộp bài</button>'}</div>`;
  };

  /* =================== READING =================== */
  let rs = null;
  function buildReading(part, topic) {
    const R = C.reading;
    let groups, limit;
    if (part === 5) {
      const pool = topic ? R.p5.filter((x) => x.topic === topic) : R.p5;
      groups = [{ items: pick(pool, Math.min(10, pool.length)) }];
      limit = groups[0].items.length * 20;
    } else if (part === 6) {
      const x = pick(R.p6, 1)[0];
      groups = [{ title: x.title, text: x.text, items: x.blanks.map((b, i) => ({ q: `Chỗ trống (${i + 1})`, options: b.options, answer: b.answer, why: b.why })) }];
      limit = 4 * 60;
    } else {
      const x = pick(R.p7, 1)[0];
      groups = [{ title: x.title, docs: x.docs, items: x.questions }];
      limit = x.docs.length * 150 + x.questions.length * 45;
    }
    rs = { part, topic, groups, answers: {}, submitted: false, start: Date.now(), limit };
  }
  A.views.read = function () {
    const q = A.query(), part = Number(q.get('part')) || 5, topic = q.get('topic') || '';
    if (!rs || rs.part !== part || rs.topic !== topic) buildReading(part, topic);
    let n = 0, correct = 0, total = 0;
    const body = rs.groups.map((g, gi) => {
      const passage = g.text
        ? `<div class="passage">${nl(g.text).replace(/\[(\d)\]/g, '<b class="blank">___(<span>$1</span>)___</b>')}</div>`
        : g.docs ? g.docs.map((d) => `<div class="passage">${nl(d)}</div>`).join('') : '';
      const qs = g.items.map((it, qi) => {
        n++; total++;
        const k = `${gi}-${qi}`, mine = rs.answers[k];
        if (rs.submitted && mine === it.answer) correct++;
        const opts = it.options.map((o, oi) => {
          const cls = rs.submitted ? (oi === it.answer ? 'opt-right' : oi === mine ? 'opt-wrong' : '') : '';
          return `<label class="opt ${cls}"><input type="radio" name="r-${k}" data-action="r-ans" data-k="${k}" data-v="${oi}" ${mine === oi ? 'checked' : ''} ${rs.submitted ? 'disabled' : ''}> (${LET[oi]}) ${esc(o)}</label>`;
        }).join('');
        return `<div class="q"><div class="q-text"><b>${n}.</b> ${esc(it.q)}</div><div class="opts col">${opts}</div>
          ${rs.submitted && (it.why || it.topic) ? `<div class="why">${it.topic ? `<span class="badge badge-todo">${esc(it.topic)}</span> ` : ''}${esc(it.why || '')}</div>` : ''}</div>`;
      }).join('');
      return `<section class="card">${g.title ? `<h3>${esc(g.title)}</h3>` : ''}${passage}${qs}</section>`;
    }).join('');
    const topics = C.reading.p5Topics;
    return `<h1 class="page-title">Reading Part ${part}</h1>
      <div class="toolbar">${[5, 6, 7].map((p) => `<a class="chip ${p === part ? 'is-on' : ''}" href="#/read?part=${p}">Part ${p}</a>`).join('')}
        ${part === 5 ? `<select data-action="r-topic"><option value="">Trộn 6 chuyên đề</option>${topics.map((t) => `<option ${t === topic ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>` : ''}
        <span class="timer-pill"><span id="rd-timer">${mmss(rs.limit)}</span> <small>gợi ý</small></span></div>
      ${lessonLink(`#/read?part=${part}`)}
      ${rs.submitted ? `<div class="result-bar">Kết quả: <b>${correct}/${total}</b> (${pctOf(correct, total)}%) · ${mmss(rs.used)}
         <button class="btn btn-sm btn-ghost" data-action="r-errors">Ghi câu sai vào Sổ tay lỗi</button></div>` : ''}
      ${body}
      <div class="toolbar">${rs.submitted ? '<button class="btn" data-action="r-new">Làm bộ khác</button>' : '<button class="btn" data-action="r-submit">Nộp bài</button>'}</div>`;
  };

  /* =================== SPEAKING =================== */
  let sp = null;
  const SP_TITLES = { 1: 'Q1–2 · Đọc to đoạn văn', 3: 'Q3–4 · Mô tả tranh', 5: 'Q5–7 · Trả lời câu hỏi', 8: 'Q8–10 · Trả lời dựa trên thông tin', 11: 'Q11 · Nêu quan điểm' };
  function buildSpeaking(q) {
    const S = C.speaking;
    let intro = '', info = '', steps;
    if (q === 1) { const t = pick(S.q1, 1)[0]; steps = [{ show: t, prep: 45, resp: 45, kind: 'read', ref: t }]; }
    else if (q === 3) steps = pick(S.q3, 2).map((t) => ({ show: 'Describe the picture in as much detail as you can.', desc: t.desc, photo: t.photo, model: t.model, f: S.q3f, prep: 45, resp: 30, kind: 'pic' }));
    else if (q === 5) { const x = pick(S.q5, 1)[0]; intro = x.intro; steps = x.qs.map((t, i) => ({ show: t, say: true, prep: 3, resp: i === 2 ? 30 : 15, kind: 'are', long: i === 2 })); }
    else if (q === 8) {
      const x = pick(S.q8, 1)[0]; info = x.info;
      steps = [{ show: 'Đọc bảng thông tin (45 giây)', prep: 45, resp: 0, kind: 'info' }].concat(x.qs.map((t, i) => ({ show: t, say: true, prep: 3, resp: i === 2 ? 30 : 15, kind: 'info-q', model: x.models[i] })));
    } else { const t = pick(S.q11, 1)[0]; steps = [{ show: t, say: true, prep: 45, resp: 60, kind: 'opinion' }]; }
    sp = { q, intro, info, steps, idx: -1, phase: 'idle', remain: 0, results: [], token: (sp ? sp.token : 0) + 1, skip: false };
  }
  function stopStream() { if (sp && sp.stream) { sp.stream.getTracks().forEach((t) => t.stop()); sp.stream = null; } }
  function cancelSpeaking() { if (sp) { sp.token++; stopStream(); if (sp.recog) try { sp.recog.stop(); } catch (e) { /* */ } } stopSpeak(); }
  async function countdown(sec, tok) {
    sp.remain = sec; sp.skip = false;
    const end = Date.now() + sec * 1000;
    while (Date.now() < end) {
      if (tok !== sp.token) return false;
      if (sp.skip) break;
      sp.remain = (end - Date.now()) / 1000;
      const el = document.getElementById('sp-remain');
      if (el) el.textContent = Math.ceil(sp.remain);
      const bar = document.getElementById('sp-bar');
      if (bar) bar.style.width = `${100 - (sp.remain / sec) * 100}%`;
      await pause(200);
    }
    return tok === sp.token;
  }
  function capture() {
    const res = { transcript: '', interim: '', started: Date.now() };
    const chunks = [];
    let rec = null;
    if (sp.stream && window.MediaRecorder) { rec = new MediaRecorder(sp.stream); rec.ondataavailable = (e) => chunks.push(e.data); rec.start(); }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recog = null;
    if (SR) {
      try {
        recog = new SR(); sp.recog = recog;
        recog.lang = 'en-US'; recog.continuous = true; recog.interimResults = true;
        const finals = [];
        recog.onresult = (e) => {
          let interim = '';
          for (let i = e.resultIndex; i < e.results.length; i++) {
            const t = e.results[i][0].transcript;
            if (e.results[i].isFinal) finals.push(t.trim()); else interim += t;
          }
          res.transcript = finals.join(' '); res.interim = interim;
          const el = document.getElementById('sp-live');
          if (el) el.textContent = (res.transcript + ' ' + interim).trim();
        };
        recog.onerror = (e) => { res.srError = e.error; };
        recog.onend = () => { if (!res.stopped) try { recog.start(); } catch (e) { /* */ } };
        recog.start();
      } catch (e) { res.srError = String(e); }
    } else res.srError = 'unsupported';
    return {
      stop: () => new Promise((resolve) => {
        res.stopped = true; res.dur = (Date.now() - res.started) / 1000;
        try { if (recog) recog.stop(); } catch (e) { /* */ }
        setTimeout(() => {
          if (res.interim) res.transcript = (res.transcript + ' ' + res.interim).trim();
          if (rec && rec.state !== 'inactive') {
            rec.onstop = () => { res.audio = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })); resolve(res); };
            rec.stop();
          } else resolve(res);
        }, 800);
      })
    };
  }
  function beepShort() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 1000; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.15, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      o.start(); o.stop(ctx.currentTime + 0.25);
    } catch (e) { /* */ }
  }
  async function runSpeaking() {
    const tok = ++sp.token;
    sp.results = [];
    // Trên app Android, micro dành cho bộ nhận dạng giọng nói của máy (ghi âm song song sẽ tranh micro).
    if (!window.AndroidBridge) try { sp.stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { sp.micError = e.message || String(e); }
    if (tok !== sp.token) return stopStream();
    for (let i = 0; i < sp.steps.length; i++) {
      const s = sp.steps[i];
      sp.idx = i;
      if (s.say) { sp.phase = 'tts'; A.render(); await speak(s.show, 'W', i); if (tok !== sp.token) return; }
      if (s.prep) { sp.phase = 'prep'; A.render(); if (!(await countdown(s.prep, tok))) return; }
      if (s.resp) {
        beepShort();
        sp.phase = 'resp'; A.render();
        const cap = capture();
        const ok = await countdown(s.resp, tok);
        sp.results[i] = await cap.stop();
        if (!ok) return;
      }
    }
    stopStream();
    sp.phase = 'done';
    evaluateSpeaking();
    A.render();
  }
  function evaluateSpeaking() {
    let score = 0, max = 0, scored = false;
    sp.steps.forEach((s, i) => {
      const r = sp.results[i];
      if (!r || !s.resp) return;
      const t = r.transcript || '';
      const wc = words(t).length;
      r.wc = wc; r.wpm = Math.round((wc / Math.max(1, s.resp)) * 60);
      r.issues = grammarCheck(t, { speech: true });
      r.fillers = (t.match(/\b(um+|uh+|er+|ah+)\b/gi) || []).length;
      if (!t) { r.score = null; r.max = s.kind === 'opinion' ? 5 : 3; max += r.max; return; }
      scored = true;
      if (s.kind === 'read') {
        const a = readAccuracy(s.ref, t);
        r.acc = a.acc; r.refWords = a.refWords; r.hit = a.hit;
        r.score = a.acc >= 0.9 ? 3 : a.acc >= 0.75 ? 2 : a.acc >= 0.5 ? 1 : 0; r.max = 3;
      } else if (s.kind === 'pic') {
        r.score = wc >= 40 ? 3 : wc >= 25 ? 2 : wc >= 10 ? 1 : 0; if (r.issues.length >= 3) r.score = Math.max(0, r.score - 1); r.max = 3;
      } else if (s.kind === 'are') {
        const need = s.long ? [50, 30, 10] : [25, 15, 5];
        r.score = wc >= need[0] ? 3 : wc >= need[1] ? 2 : wc >= need[2] ? 1 : 0;
        r.reason = /\b(because|since|the reason|so that|that's why)\b/i.test(t);
        if (s.long && !r.reason) r.score = Math.max(0, r.score - 1);
        r.max = 3;
      } else if (s.kind === 'info-q') {
        const keys = [...new Set((s.model.match(/\b(\d[\d:.]*|[A-Z][a-z]+)\b/g) || []).filter((k) => !/^(The|You|Actually|Sure|First|Then|On|At|It|Lunch|She|He|In|Your)$/.test(k)))];
        const said = normWords(t).join(' ');
        const found = keys.filter((k) => said.includes(normWords(k).join(' ')));
        r.keys = keys; r.found = found;
        const cov = keys.length ? found.length / keys.length : 0;
        r.score = cov >= 0.6 ? 3 : cov >= 0.35 ? 2 : cov > 0 ? 1 : 0; r.max = 3;
      } else {
        r.reason = /\b(because|since|the reason|that's why)\b/i.test(t);
        r.example = /\b(for example|for instance|such as|when i|last (year|month|week))\b/i.test(t);
        let sc = wc >= 110 ? 5 : wc >= 90 ? 4 : wc >= 60 ? 3 : wc >= 30 ? 2 : 1;
        if (!r.reason) sc -= 1; if (!r.example) sc -= 0.5; if (r.issues.length >= 4) sc -= 1;
        r.score = clamp(sc, 0, 5); r.max = 5;
      }
      score += r.score; max += r.max;
    });
    sp.total = scored ? { score, max } : null;
    if (scored) record({ skill: 'Speaking', part: SP_TITLES[sp.q].split(' · ')[0], score, max });
  }
  A.views.speak = function () {
    const q = Number(A.query().get('q')) || 1;
    if (!sp || sp.q !== q) { cancelSpeaking(); buildSpeaking(q); }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const cur = sp.steps[sp.idx];
    const phaseLabel = { tts: 'Đang đọc câu hỏi…', prep: 'Thời gian chuẩn bị', resp: 'Đang ghi âm — hãy nói!' }[sp.phase];
    let stage = '';
    if (sp.phase === 'idle') {
      stage = `<div class="sp-start"><p>Bài gồm ${sp.steps.filter((s) => s.resp).length} câu, đúng thời gian của đề thật. Máy sẽ đọc câu hỏi (nếu có), đếm giờ chuẩn bị, rồi <b>tự ghi âm</b> và chuyển giọng nói thành chữ để chấm.</p>
        ${!SR ? '<p class="warn">Trình duyệt này không hỗ trợ nhận dạng giọng nói — vẫn ghi âm được, nhưng hãy dùng Chrome/Edge để được chấm tự động.</p>' : ''}
        <button class="btn" data-action="sp-start">▶ Bắt đầu</button></div>`;
    } else if (sp.phase !== 'done') {
      stage = `<div class="sp-run phase-${sp.phase}">
        <div class="sp-step">Câu ${sp.idx + 1}/${sp.steps.length}</div>
        ${cur.photo ? photoFig(cur.photo) : ''}
        <div class="sp-prompt">${nl(cur.show)}</div>
        <div class="sp-phase">${phaseLabel}</div>
        ${sp.phase !== 'tts' ? `<div class="sp-count"><span id="sp-remain">${Math.ceil(sp.remain)}</span><small>giây</small></div><div class="bar"><i id="sp-bar" style="width:0%"></i></div>` : ''}
        ${sp.phase === 'resp' ? '<div id="sp-live" class="sp-live"></div>' : ''}
        <div class="toolbar center">${sp.phase === 'prep' ? '<button class="btn btn-ghost btn-sm" data-action="sp-skip">Bỏ qua chuẩn bị ⏭</button>' : ''}${sp.phase === 'resp' ? '<button class="btn btn-ghost btn-sm" data-action="sp-skip">Nói xong ⏭</button>' : ''}<button class="btn btn-bad btn-sm" data-action="sp-stop">Dừng</button></div>
      </div>`;
    } else {
      stage = (sp.total ? `<div class="result-bar">Điểm ước tính: <b>${sp.total.score}/${sp.total.max}</b> <small class="muted">(chấm theo luật, mang tính tham khảo)</small></div>` : '<div class="result-bar">Không nhận được chữ từ giọng nói — hãy nghe lại bản ghi và tự chấm theo checklist.</div>')
        + sp.steps.map((s, i) => {
          const r = sp.results[i];
          if (!s.resp || !r) return '';
          let detail = '';
          if (s.kind === 'read' && r.refWords) detail = `<p>Độ chính xác: <b>${Math.round(r.acc * 100)}%</b> — từ <span class="miss">gạch đỏ</span> là từ máy không nghe ra (đọc thiếu hoặc phát âm chưa rõ):</p><div class="readback">${r.refWords.map((w, j) => `<span class="${r.hit[j] ? '' : 'miss'}">${esc(w)}</span>`).join(' ')}</div>`;
          if (s.kind === 'info-q') detail = `<p>Thông tin then chốt đã nói: ${r.keys.map((k) => `<span class="${r.found.includes(k) ? 'ok' : 'miss'}">${esc(k)}</span>`).join(', ')}</p><b>Câu trả lời mẫu</b><div class="tpl"><pre>${esc(s.model)}</pre></div>`;
          if (s.kind === 'pic' && s.model) detail = `<div class="fx"><b>Công thức:</b> ${esc(s.f || '')}</div><b>Bài nói mẫu (~30 giây)</b><div class="tpl"><pre>${esc(s.model)}</pre></div>`;
          if (s.kind === 'are' || s.kind === 'opinion') detail = checklist([{ ok: !!r.reason, text: 'Có lý do (because / the reason is …)' }].concat(s.kind === 'opinion' ? [{ ok: !!r.example, text: 'Có ví dụ (For example …)' }] : []));
          return `<section class="card">
            <h3>Câu ${i + 1}${r.score != null ? ` · ${r.score}/${r.max}` : ''}</h3>
            ${s.photo ? `<div class="pic-sm">${photoFig(s.photo)}</div>` : ''}<div class="muted small">${esc(s.desc ? 'Ảnh: ' + s.desc : s.show)}</div>
            ${r.audio ? `<audio controls src="${r.audio}"></audio>` : ''}
            <p><b>Máy nghe được:</b> ${r.transcript ? esc(r.transcript) : '<i class="muted">(trống)</i>'}</p>
            <p class="small muted">${r.wc} từ · ~${r.wpm} từ/phút (nên 110–150) · ${r.fillers} lần "um/uh"</p>
            ${detail}${issueList(r.issues || [])}
            ${r.transcript ? `<button class="btn btn-sm btn-ghost" data-action="sp-ai" data-i="${i}">Chấm & sửa bài bằng AI</button><div class="ai-usage" data-ai-usage></div>` : ''}
            ${aiBlock(r.ai)}
          </section>`;
        }).join('');
    }
    return `<h1 class="page-title">Speaking ${SP_TITLES[q]}</h1>
      <div class="toolbar">${Object.keys(SP_TITLES).map((k) => `<a class="chip ${+k === q ? 'is-on' : ''}" href="#/speak?q=${k}">${SP_TITLES[k].split(' · ')[0]}</a>`).join('')} ${speedSelect()}</div>
      ${lessonLink(`#/speak?q=${q}`)}
      ${sp.micError ? `<p class="warn">Không mở được micro: ${esc(sp.micError)}. Hãy cho phép quyền micro (trang phải mở qua http://127.0.0.1, không phải file://).</p>` : ''}
      ${sp.intro ? `<div class="card intro">${esc(sp.intro)}</div>` : ''}
      ${sp.info ? `<div class="card"><div class="passage mono">${nl(sp.info)}</div></div>` : ''}
      <section class="card">${stage}</section>
      ${sp.phase === 'done' ? '<div class="toolbar"><button class="btn" data-action="sp-new">Làm đề khác</button></div>' : ''}`;
  };

  /* =================== WRITING =================== */
  let ws = null;
  const W_TITLES = { 1: 'Q1–5 · Viết câu theo tranh', 6: 'Q6–7 · Trả lời email', 8: 'Q8 · Bài luận nêu quan điểm' };
  function buildWriting(q) {
    const W = C.writing;
    let items, limit;
    if (q === 1) { items = pick(W.q1, 5); limit = 8 * 60; }
    else if (q === 6) { items = pick(W.q6, 1); limit = 10 * 60; }
    else { items = pick(W.q8, 1).map((p) => ({ prompt: p })); limit = 30 * 60; }
    ws = { q, items, texts: items.map(() => ''), results: null, end: Date.now() + limit * 1000, limit };
  }
  const taskText = (q, it) => (q === 1 ? `Picture: ${it.scene}\nRequired words: ${it.words.join(' / ')}` : q === 6 ? `Email from ${it.from}\nSubject: ${it.subject}\n${it.body}\n\nDirections: ${it.task}` : `Essay question: ${it.prompt}`);
  function submitWriting() {
    ws.results = ws.items.map((it, i) => (ws.q === 1 ? gradeQ1(ws.texts[i], it) : ws.q === 6 ? gradeQ6(ws.texts[i], it) : gradeQ8(ws.texts[i])));
    ws.used = Math.min(ws.limit, Math.round(ws.limit - (ws.end - Date.now()) / 1000));
    const score = ws.results.reduce((a, r) => a + r.score, 0), max = ws.results.reduce((a, r) => a + r.max, 0);
    record({ skill: 'Writing', part: W_TITLES[ws.q].split(' · ')[0], score, max });
  }
  A.views.write = function () {
    const q = Number(A.query().get('q')) || 1;
    if (!ws || ws.q !== q) buildWriting(q);
    const done = !!ws.results;
    const items = ws.items.map((it, i) => {
      const r = done && ws.results[i];
      let prompt;
      if (q === 1) prompt = `${photoFig(it.photo)}${done ? `<div class="muted small">Ảnh: ${esc(it.scene)}</div>` : ''}<div>Từ bắt buộc: <b class="kw">${esc(it.words[0])}</b> / <b class="kw">${esc(it.words[1])}</b></div>`;
      else if (q === 6) prompt = `<div class="passage"><b>From:</b> ${esc(it.from)}<br><b>Subject:</b> ${esc(it.subject)}<br><br>${nl(it.body)}</div><div class="directions">${esc(it.task)}</div>`;
      else prompt = `<div class="directions">${esc(it.prompt)}</div>`;
      const rows = q === 1 ? 2 : q === 6 ? 10 : 18;
      return `<section class="card">
        <h3>${q === 1 ? `Câu ${i + 1}` : 'Đề bài'}</h3>${prompt}
        <textarea rows="${rows}" data-action="w-text" data-i="${i}" ${done ? 'readonly' : ''} spellcheck="false" placeholder="Viết câu trả lời bằng tiếng Anh…">${esc(ws.texts[i])}</textarea>
        <div class="small muted"><span id="w-wc-${i}">${words(ws.texts[i]).length}</span> từ</div>
        ${r ? `<div class="grade"><div class="grade-score">${r.score}/${r.max}</div>${checklist(r.checks)}${issueList(r.issues)}
          ${q === 1 ? `${it.f ? `<div class="fx"><b>Công thức:</b> ${esc(it.f)}</div>` : ''}<div class="small">Câu mẫu: <i>${esc(it.sample)}</i></div>` : ''}
          <div class="toolbar"><button class="btn btn-sm btn-ghost" data-action="w-ai" data-i="${i}">Chấm & sửa bài bằng AI</button><div class="ai-usage" data-ai-usage></div>
          ${r.issues.length ? `<button class="btn btn-sm btn-ghost" data-action="w-errors" data-i="${i}">Ghi lỗi vào Sổ tay</button>` : ''}</div>
          ${aiBlock(r.ai)}</div>` : ''}
      </section>`;
    }).join('');
    const total = done ? ws.results.reduce((a, r) => a + r.score, 0) : 0, max = done ? ws.results.reduce((a, r) => a + r.max, 0) : 0;
    return `<h1 class="page-title">Writing ${W_TITLES[q]}</h1>
      <div class="toolbar">${Object.keys(W_TITLES).map((k) => `<a class="chip ${+k === q ? 'is-on' : ''}" href="#/write?q=${k}">${W_TITLES[k].split(' · ')[0]}</a>`).join('')}
        ${done ? '' : `<span class="timer-pill"><span id="w-timer">${mmss((ws.end - Date.now()) / 1000)}</span></span>`}</div>
      ${lessonLink(`#/write?q=${q}`)}
      ${done ? `<div class="result-bar">Điểm ước tính: <b>${total}/${max}</b> · ${mmss(ws.used)} <small class="muted">— máy chấm theo luật (độ dài, nhiệm vụ, lỗi ngữ pháp thường gặp); bấm "Chấm & sửa bài bằng AI" để được sửa lỗi từng câu và có bản viết hay hơn.</small></div>` : '<p class="muted">Hết giờ sẽ tự nộp bài, như thi thật. Không dùng từ điển hay công cụ sửa lỗi.</p>'}
      ${items}
      <div class="toolbar">${done ? '<button class="btn" data-action="w-new">Làm đề khác</button>' : '<button class="btn" data-action="w-submit">Nộp bài</button>'}</div>`;
  };

  /* =================== BÀI HỌC: công thức xen kẽ bài tập =================== */
  const lessonState = (id) => { const s = st(); s.lessons = s.lessons || {}; return (s.lessons[id] = s.lessons[id] || { answers: {} }); };
  const lessonProgress = (l) => {
    const qs = l.blocks.map((b, i) => [b, i]).filter(([b]) => !b.rule);
    const ls_ = (st().lessons || {})[l.id] || { answers: {} };
    const answered = qs.filter(([, i]) => ls_.answers[i] != null);
    const right = answered.filter(([b, i]) => ls_.answers[i] === b.answer).length;
    return { total: qs.length, answered: answered.length, right, done: answered.length === qs.length };
  };
  const currentMonth = () => { const t = A.today(); const i = P.phases.findIndex((p) => t <= p.end); return t < P.start ? 1 : i < 0 ? 5 : i + 1; };
  const nextLesson = () => LS.find((l) => !lessonProgress(l).done && l.month <= currentMonth()) || LS.find((l) => !lessonProgress(l).done);

  A.views.lessons = function () {
    const cm = currentMonth();
    const nx = nextLesson();
    const months = [...new Set(LS.map((l) => l.month))];
    return `<h1 class="page-title">Bài học · Công thức + bài tập</h1>
      <p class="muted">Mỗi bài: học 1 công thức → làm ngay 2–3 câu áp dụng → mở khóa công thức tiếp theo. Học xong làm phần luyện tập tương ứng.</p>
      ${months.map((m) => `<section class="card ${m === cm ? 'is-current-month' : ''}">
        <h2>Tháng ${m} ${m === cm ? '<span class="badge badge-active">Tháng hiện tại</span>' : ''}</h2>
        <div class="lesson-list">${LS.filter((l) => l.month === m).map((l) => {
          const p = lessonProgress(l);
          return `<a class="lesson-item ${p.done ? 'is-done' : ''} ${nx && nx.id === l.id ? 'is-next' : ''}" href="#/lesson?id=${l.id}">
            <span class="badge badge-todo">${esc(l.skill)}</span>
            <b>${esc(l.title)}</b>
            <small>${p.done ? `✓ Đúng ${p.right}/${p.total}` : p.answered ? `Đang học ${p.answered}/${p.total}` : `${p.total} câu luyện`}${nx && nx.id === l.id ? ' · Nên học tiếp' : ''}</small>
          </a>`;
        }).join('')}</div></section>`).join('')}`;
  };

  A.views.lesson = function () {
    const l = LS.find((x) => x.id === A.query().get('id')) || LS[0];
    const lsx = lessonState(l.id);
    let html = '', stop = false, qn = 0;
    l.blocks.forEach((b, i) => {
      if (stop) return;
      if (b.rule) {
        html += `<section class="card rule"><div class="rule-tag">Công thức</div><h3>${esc(b.rule)}</h3>
          <pre class="formula">${esc(b.formula)}</pre>
          ${b.examples ? `<ul class="ex">${b.examples.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>` : ''}
          ${b.tip ? `<div class="tip">${esc(b.tip)}</div>` : ''}</section>`;
        return;
      }
      qn++;
      const mine = lsx.answers[i];
      const answered = mine != null;
      html += `<section class="card quiz"><div class="rule-tag quiz-tag">Bài tập ${qn}</div><div class="q-text">${esc(b.q)}</div>
        <div class="opts col">${b.options.map((o, oi) => {
          const cls = answered ? (oi === b.answer ? 'opt-right' : oi === mine ? 'opt-wrong' : '') : '';
          return `<button class="opt-btn ${cls}" data-action="lq" data-id="${l.id}" data-b="${i}" data-v="${oi}" ${answered ? 'disabled' : ''}>(${LET[oi]}) ${esc(o)}</button>`;
        }).join('')}</div>
        ${answered ? `<div class="why ${mine === b.answer ? 'good' : 'bad'}">${mine === b.answer ? '✓ Chính xác!' : `✗ Đáp án đúng: (${LET[b.answer]})`} ${esc(b.why || '')}</div>` : ''}</section>`;
      if (!answered) stop = true;
    });
    const p = lessonProgress(l);
    const idx = LS.indexOf(l), next = LS[idx + 1];
    if (p.done) {
      if (!lsx.done) { lsx.done = A.today(); A.save(); }
      html += `<section class="card done-card"><h2>Hoàn thành bài học — đúng ${p.right}/${p.total}</h2>
        <p>${p.right === p.total ? 'Xuất sắc! Chuyển sang luyện đề để biến công thức thành phản xạ.' : 'Đọc lại công thức ở các câu sai, sau đó luyện thêm:'}</p>
        <div class="toolbar">${l.practice.map(([t, h]) => `<a class="btn" href="${h}">Luyện ${esc(t)} →</a>`).join('')}
          <button class="btn btn-ghost" data-action="lq-reset" data-id="${l.id}">Học lại</button>
          ${next ? `<a class="btn btn-ghost" href="#/lesson?id=${next.id}">Bài tiếp: ${esc(next.title)}</a>` : ''}</div></section>`;
    }
    return `<div class="crumbs"><a href="#/lessons">← Tất cả bài học</a> · Tháng ${l.month} · ${esc(l.skill)}</div>
      <h1 class="page-title">${esc(l.title)}</h1>
      <div class="bar"><i style="width:${pctOf(p.answered, p.total)}%"></i></div>
      <p class="muted small">Tiến độ ${p.answered}/${p.total} câu</p>${html}`;
  };

  /* =================== TRUNG TÂM LUYỆN TẬP =================== */
  const HUB = [
    ['Listening', [['Part 1 · Mô tả tranh', '#/listen?part=1', 'Part 1'], ['Part 2 · Hỏi – Đáp', '#/listen?part=2', 'Part 2'], ['Part 3 · Hội thoại', '#/listen?part=3', 'Part 3'], ['Part 4 · Bài nói', '#/listen?part=4', 'Part 4']]],
    ['Reading', [['Part 5 · Ngữ pháp/Từ vựng', '#/read?part=5', 'Part 5'], ['Part 6 · Điền đoạn văn', '#/read?part=6', 'Part 6'], ['Part 7 · Đọc hiểu', '#/read?part=7', 'Part 7']]],
    ['Speaking', [['Q1–2 · Đọc to', '#/speak?q=1', 'Q1–2'], ['Q3–4 · Mô tả tranh', '#/speak?q=3', 'Q3–4'], ['Q5–7 · Trả lời câu hỏi', '#/speak?q=5', 'Q5–7'], ['Q8–10 · Bảng thông tin', '#/speak?q=8', 'Q8–10'], ['Q11 · Quan điểm', '#/speak?q=11', 'Q11']]],
    ['Writing', [['Q1–5 · Câu theo tranh', '#/write?q=1', 'Q1–5'], ['Q6–7 · Email', '#/write?q=6', 'Q6–7'], ['Q8 · Bài luận', '#/write?q=8', 'Q8']]]
  ];
  A.views.practice = function () {
    const hist = st().practice || [];
    const stat = (skill, part) => {
      const h = hist.filter((x) => x.skill === skill && x.part === part);
      if (!h.length) return '<small class="muted">Chưa luyện</small>';
      const last = h[h.length - 1], best = Math.max(...h.map((x) => pctOf(x.score, x.max)));
      return `<small>${h.length} lần · gần nhất ${pctOf(last.score, last.max)}% · tốt nhất ${best}%</small>`;
    };
    const head = A.queue ? A.queue(1)[0] : null;
    const todayLinks = head ? A.tasksOf(head.s).filter((x) => !(A.state.log[head.date] || {})[`${head.s.key}:${x.key}`]).map((x) => [x.label, x.href]) : [];
    const nx = nextLesson();
    return `<h1 class="page-title">Luyện tập 4 kỹ năng</h1>
      <div class="grid-2">
        <section class="card"><h2>${head ? `${head.date < A.today() ? 'Học bù ' + A.fmt(head.date) : 'Hôm nay'} · ${esc(head.s.label)}` : 'Theo lịch'}</h2>
          ${todayLinks.length ? `<div class="toolbar">${todayLinks.map(([t, h]) => `<a class="btn" href="${h}">${esc(t)} →</a>`).join('')}</div>` : `<p class="muted">${head ? 'Ca này không có bài trong app — đánh dấu xong ở trang Hôm nay.' : 'Đã xong hết các ca đến hôm nay.'}</p>`}
        </section>
        <section class="card"><h2>Bài học nên học tiếp</h2>
          ${nx ? `<a class="lesson-item is-next" href="#/lesson?id=${nx.id}"><span class="badge badge-todo">Tháng ${nx.month} · ${esc(nx.skill)}</span><b>${esc(nx.title)}</b></a>` : '<p>Đã học hết các bài</p>'}
          <a href="#/lessons" class="small">Xem tất cả bài học →</a>
        </section>
      </div>
      <div class="hub">${HUB.map(([skill, parts]) => `<section class="card"><h2>${skill}</h2>
        ${parts.map(([t, h, part]) => `<a class="hub-item" href="${h}"><b>${esc(t)}</b>${stat(skill, part)}</a>`).join('')}</section>`).join('')}</div>
      <section class="card"><h2>Lịch sử luyện tập</h2>
        ${hist.length ? `<div class="table-wrap"><table class="list"><thead><tr><th>Ngày</th><th>Kỹ năng</th><th>Phần</th><th>Điểm</th><th>%</th></tr></thead><tbody>
          ${hist.slice(-15).reverse().map((x) => `<tr><td>${A.fmt(x.date)}</td><td>${esc(x.skill)}</td><td>${esc(x.part)}</td><td>${x.score}/${x.max}</td><td>${pctOf(x.score, x.max)}%</td></tr>`).join('')}
        </tbody></table></div>` : '<p class="muted">Chưa có bài luyện nào.</p>'}
      </section>`;
  };

  /* Gắn link luyện tập vào từng ca học trong lịch */
  const LINK_RULES = [
    [/Listening Part 1/i, [['Nghe Part 1', '#/listen?part=1']]], [/Listening Part 1 & 2|Part 2/i, [['Nghe Part 2', '#/listen?part=2']]],
    [/Listening Part 3/i, [['Nghe Part 3', '#/listen?part=3']]], [/Listening Part 4/i, [['Nghe Part 4', '#/listen?part=4']]],
    [/Reading Part 5/i, [['Đọc Part 5', '#/read?part=5']]], [/Reading Part 6/i, [['Đọc Part 6', '#/read?part=6']]], [/Reading Part 7/i, [['Đọc Part 7', '#/read?part=7']]],
    [/Speaking Q1–4/i, [['Nói Q1–2', '#/speak?q=1'], ['Nói Q3–4', '#/speak?q=3']]], [/Speaking Q5–7/i, [['Nói Q5–7', '#/speak?q=5']]],
    [/Speaking Q8–10/i, [['Nói Q8–10', '#/speak?q=8']]], [/Speaking Q11/i, [['Nói Q11', '#/speak?q=11']]],
    [/Writing Q1–5/i, [['Viết Q1–5', '#/write?q=1']]], [/Writing Q6–7/i, [['Viết Q6–7', '#/write?q=6']]], [/Writing Q8/i, [['Viết Q8', '#/write?q=8']]],
    [/từ vựng/i, [['Ôn từ vựng', '#/review']]], [/Full test Listening/i, [['Nghe Part 3', '#/listen?part=3'], ['Đọc Part 7', '#/read?part=7']]],
    [/Full test Speaking/i, [['Nói Q11', '#/speak?q=11'], ['Viết Q8', '#/write?q=8']]], [/sổ tay lỗi|sổ lỗi|Chữa/i, [['Làm lại câu sai', '#/redo']]]
  ];
  A.linksFor = function (text, key) {
    const out = [], seen = new Set();
    LINK_RULES.forEach(([re, links]) => {
      if (!re.test(text)) return;
      links.forEach(([t, h]) => {
        if (seen.has(h)) return;
        seen.add(h);
        out.push([t, h]);
      });
    });
    return out;
  };
  A.dashboardExtra = function () {
    const nx = nextLesson();
    return nx ? `<section class="card"><div class="card-head"><h2>Bài học nên học tiếp</h2><a href="#/lessons" class="small">Tất cả bài học →</a></div>
      <a class="lesson-item is-next" href="#/lesson?id=${nx.id}"><span class="badge badge-todo">Tháng ${nx.month} · ${esc(nx.skill)}</span><b>${esc(nx.title)}</b>
      <small>${lessonProgress(nx).total} câu luyện xen kẽ công thức</small></a></section>` : '';
  };
  A.navGroup = { listen: 'practice', read: 'practice', speak: 'practice', write: 'practice', lesson: 'lessons', milestone: 'milestones' };
  A.grader = { grammarCheck, gradeQ1, gradeQ6, gradeQ8, readAccuracy };
  /* Bộ công cụ dùng chung cho lộ trình qua cửa (path.js) */
  /* Hai nghĩa tiếng Việt có trùng ý không (để không đưa 2 đáp án đúng vào câu trắc nghiệm từ vựng) */
  const senses = (m) => String(m).toLowerCase().replace(/\(.*?\)/g, '').split(/[;,/]/).map((x) => x.trim()).filter(Boolean);
  const sameSense = (a, b) => { const x = senses(a), y = senses(b); return x.some((p) => y.some((q) => p === q || (p.length > 3 && q.includes(p)) || (q.length > 3 && p.includes(q)))); };
  A.kit = { transcriptBox, sameSense, playSeq, stopSpeak, shuffle, pick, shuffleOpts, photoFig, speedSelect, LET, pctOf, mmss, readAccuracy, nextLesson };

  /* =================== Sự kiện =================== */
  function wrongToErrors(state_, groups, skill, part) {
    const list = [];
    groups.forEach((g, gi) => g.items.forEach((it, qi) => {
      const mine = state_.answers[`${gi}-${qi}`];
      if (mine === it.answer) return;
      list.push({ skill, part, mistake: `${it.q || g.transcript || g.scene || ''} → chọn ${mine == null ? '(bỏ trống)' : `(${LET[mine]}) ${it.options[mine]}`}`, fix: `(${LET[it.answer]}) ${it.options[it.answer]}${it.why ? ' — ' + it.why : ''}` });
    }));
    A.addErrors(list);
    A.toast(list.length ? `Đã ghi ${list.length} câu sai vào Sổ tay lỗi` : 'Không có câu sai');
  }
  async function runAi(target, kind, task, answer, max) {
    target.ai = { loading: true }; A.render();
    try { target.ai = await aiGrade(kind, task, answer, max); } catch (e) { target.ai = { error: e.message || String(e) }; }
    A.render();
  }

  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-action]');
    if (!el) return;
    switch (el.dataset.action) {
      case 'l-play': {
        const gi = +el.dataset.g, g = ls.groups[gi], cur = ls;
        playSeq(g.audio).then((ok) => { if (ok) { (cur.heard = cur.heard || new Set()).add(gi); const b = document.querySelector(`[data-action="l-play"][data-g="${gi}"]`); if (b && cur === ls) b.textContent = '✓ Đã nghe · nghe lại'; } });
        break;
      }
      case 'l-submit': stopSpeak(); ls.submitted = true; {
        let c = 0, t = 0; ls.groups.forEach((g, gi) => g.items.forEach((it, qi) => { t++; if (ls.answers[`${gi}-${qi}`] === it.answer) c++; }));
        const x = A.logTest ? A.logTest(ls.groups, ls.answers, { label: `Listening Part ${ls.part}` }) : {};
        const notHeard = ls.groups.length - (ls.heard ? ls.heard.size : 0), blank = t - Object.keys(ls.answers).length;
        record({ skill: 'Listening', part: `Part ${ls.part}`, score: c, max: t, parts: x.parts, complete: !notHeard && !blank,
          why: `Chưa tính cho ca học: ${notHeard ? `còn ${notHeard} câu/đoạn chưa nghe hết` : ''}${notHeard && blank ? ', ' : ''}${blank ? `còn ${blank} câu chưa chọn` : ''}. Làm bộ khác và nghe/làm hết nhé.` });
      } A.render(); window.scrollTo(0, 0); break;
      case 'l-new': stopSpeak(); buildListening(ls.part); A.render(); break;
      case 'l-errors': wrongToErrors(ls, ls.groups, 'Listening', `Part ${ls.part}`); break;
      case 'r-submit': rs.submitted = true; rs.used = Math.round((Date.now() - rs.start) / 1000); {
        let c = 0, t = 0; rs.groups.forEach((g, gi) => g.items.forEach((it, qi) => { t++; if (rs.answers[`${gi}-${qi}`] === it.answer) c++; }));
        const x = A.logTest ? A.logTest(rs.groups, rs.answers, { label: `Reading Part ${rs.part}` }) : {};
        const blank = t - Object.keys(rs.answers).length;
        record({ skill: 'Reading', part: `Part ${rs.part}`, score: c, max: t, parts: x.parts, topics: x.topics, sec: rs.used, complete: !blank, why: `Chưa tính cho ca học: còn ${blank} câu chưa chọn.` });
      } A.render(); window.scrollTo(0, 0); break;
      case 'r-new': buildReading(rs.part, rs.topic); A.render(); break;
      case 'r-errors': wrongToErrors(rs, rs.groups, rs.part === 5 ? 'Ngữ pháp' : 'Reading', `Part ${rs.part}`); break;
      case 'sp-start': runSpeaking(); break;
      case 'sp-skip': sp.skip = true; break;
      case 'sp-stop': cancelSpeaking(); sp.phase = 'idle'; A.render(); break;
      case 'sp-new': cancelSpeaking(); buildSpeaking(sp.q); A.render(); break;
      case 'sp-ai': {
        const i = +el.dataset.i, s = sp.steps[i], r = sp.results[i];
        const task = (sp.intro ? sp.intro + '\n' : '') + (sp.info ? 'Information:\n' + sp.info + '\n' : '') + (s.kind === 'read' ? 'Read this text aloud: ' : s.kind === 'pic' ? 'Describe this picture (picture content, written in Vietnamese: ' + s.desc + '): ' : 'Question: ') + s.show + `\nResponse time: ${s.resp} seconds.`;
        runAi(r, 's', task, r.transcript, r.max);
        break;
      }
      case 'w-submit': submitWriting(); A.render(); window.scrollTo(0, 0); break;
      case 'w-new': buildWriting(ws.q); A.render(); break;
      case 'w-ai': {
        const i = +el.dataset.i;
        runAi(ws.results[i], 'w' + ws.q, taskText(ws.q, ws.items[i]), ws.texts[i], ws.results[i].max);
        break;
      }
      case 'w-errors': {
        const r = ws.results[+el.dataset.i];
        A.addErrors(r.issues.map((x) => ({ skill: 'Writing', part: W_TITLES[ws.q].split(' · ')[0], mistake: x.text, fix: x.msg })));
        A.toast(`Đã ghi ${r.issues.length} lỗi vào Sổ tay`);
        break;
      }
      case 'lq': {
        const lsx = lessonState(el.dataset.id);
        lsx.answers[el.dataset.b] = +el.dataset.v;
        A.save(); A.render();
        break;
      }
      case 'lq-reset': { const s = st(); delete s.lessons[el.dataset.id]; A.save(); A.render(); window.scrollTo(0, 0); break; }
    }
  });
  document.addEventListener('change', (ev) => {
    const el = ev.target, a = el.dataset.action;
    if (a === 'l-ans') ls.answers[el.dataset.k] = +el.dataset.v;
    else if (a === 'r-ans') rs.answers[el.dataset.k] = +el.dataset.v;
    else if (a === 'tts-rate') { rate = +el.value; localStorage.setItem('toeic-rate', String(rate)); }
    else if (a === 'l-showtext') { showText = el.checked; localStorage.setItem('toeic-show-text', showText ? '1' : '0'); A.render(); }
    else if (a === 'r-topic') location.hash = `#/read?part=5${el.value ? '&topic=' + encodeURIComponent(el.value) : ''}`;
  });
  document.addEventListener('input', (ev) => {
    const el = ev.target;
    if (el.dataset.action === 'w-text' && ws) {
      ws.texts[+el.dataset.i] = el.value;
      const wc = document.getElementById(`w-wc-${el.dataset.i}`);
      if (wc) wc.textContent = words(el.value).length;
    }
  });
  window.addEventListener('hashchange', () => {
    const r = A.route();
    if (r !== 'speak') cancelSpeaking();
    if (r !== 'listen') stopSpeak();
  });
  setInterval(() => {
    const r = A.route();
    if (r === 'read' && rs && !rs.submitted) {
      const el = document.getElementById('rd-timer');
      const left = rs.limit - (Date.now() - rs.start) / 1000;
      if (el) { el.textContent = left >= 0 ? mmss(left) : '+' + mmss(-left); el.parentElement.classList.toggle('over', left < 0); }
    }
    if (r === 'write' && ws && !ws.results) {
      const left = (ws.end - Date.now()) / 1000;
      const el = document.getElementById('w-timer');
      if (el) { el.textContent = mmss(left); el.parentElement.classList.toggle('over', left < 60); }
      if (left <= 0) { submitWriting(); A.toast('Hết giờ — đã tự nộp bài'); A.render(); }
    }
  }, 500);
})();
