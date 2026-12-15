// Xuất danh sách câu app đọc to → tools/voice-corpus.json (dùng cho tools/make-voices.py)
// Chạy: node tools/voice-corpus.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = { console }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
for (const f of ['voicepack', 'data', 'content', 'content-listening-more', 'content-reading-more', 'content-extra', 'vocab600', 'path-data'])
  vm.runInContext(fs.readFileSync(path.join(root, 'js', f + '.js'), 'utf8'), ctx);
const VP = ctx.VOICEPACK, C = ctx.CONTENT, L = C.listening, S = C.speaking;
const texts = [];
const add = (t) => { if (t) texts.push(String(t)); };
const LET = ['A', 'B', 'C', 'D'];
L.p1.forEach((x) => x.options.forEach((o, i) => add(`${LET[i]}. ${o}`)));
L.p2.forEach((x) => { add(x.q); x.options.forEach((o, i) => add(`${LET[i]}. ${o}`)); });
L.p3.forEach((x) => x.lines.forEach((l) => add(l[1])));
L.p4.forEach((x) => add(x.text));
(S.q5 || []).forEach((x) => (x.qs || []).forEach(add));
(S.q8 || []).forEach((x) => (x.qs || []).forEach(add));
(S.q11 || []).forEach(add);
(ctx.VOCAB600 || []).forEach((t) => t.words.forEach((w) => { add(w[0]); add(w[3]); }));
ctx.PATHDATA.units.forEach((u) => u.learn.forEach((b) => (b.examples || []).forEach((e) => add(e.replace(/\([^)]*\)/g, '').replace(/[[\]…]/g, '').replace(/\b[A-Z]{2,}\b/g, (w) => w.toLowerCase()).trim()))));
['Hello, I am the male voice. The meeting has been moved to Thursday afternoon.', 'Hello, I am the female voice. Please submit the report by the end of the week.',
 'Welcome. This is the main voice for vocabulary and examples.', 'Good morning. The quarterly report is due on Friday.', 'Thanks. I will send it to the finance team this afternoon.'].forEach(add);
const seen = new Map();
texts.forEach((t) => VP.parts(t).forEach((p) => { const k = VP.key(p); if (!seen.has(k)) seen.set(k, p); }));
// chữ cái đáp án: đọc bằng phiên âm cho chắc ("A" không bị đọc thành mạo từ "a")
const PH = { '#A': 'ˈeɪ', '#B': 'bˈiː', '#C': 'sˈiː', '#D': 'dˈiː' };
const out = [...seen].map(([k, p]) => (PH[p] ? { k, ph: PH[p] } : { k, t: p }));
fs.writeFileSync(path.join(__dirname, 'voice-corpus.json'), JSON.stringify(out));
console.log('clips', out.length, 'chars', out.reduce((a, x) => a + (x.t || '').length, 0));
