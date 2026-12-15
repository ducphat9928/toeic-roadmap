// Ghi audio/manifest.json: chỉ gồm các giọng đã thu ĐỦ mọi câu trong tools/voice-corpus.json.
// Chạy sau tools/make-voices.py: node tools/voice-manifest.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'audio');
const corpus = JSON.parse(fs.readFileSync(path.join(__dirname, 'voice-corpus.json'), 'utf8')).map((c) => c.k);
const all = fs.readdirSync(dir).filter((v) => fs.statSync(path.join(dir, v)).isDirectory());
const voices = all.filter((v) => { const have = new Set(fs.readdirSync(path.join(dir, v)).map((f) => f.replace(/\.mp3$/, ''))); return corpus.every((k) => have.has(k)); });
fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({ voices, keys: voices.length ? corpus.slice().sort() : [] }));
console.log('đủ:', voices.join(', ') || '(chưa có)', '| chưa đủ:', all.filter((v) => !voices.includes(v)).join(', ') || '-', '| câu:', corpus.length);
