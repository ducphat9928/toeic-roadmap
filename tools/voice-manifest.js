// Ghi audio/manifest.json: các câu đã có file ở MỌI giọng. Chạy sau tools/make-voices.py: node tools/voice-manifest.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'audio');
const voices = fs.readdirSync(dir).filter((v) => fs.statSync(path.join(dir, v)).isDirectory());
const sets = voices.map((v) => new Set(fs.readdirSync(path.join(dir, v)).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4))));
const keys = sets.length ? [...sets[0]].filter((k) => sets.every((s) => s.has(k))).sort() : [];
fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({ voices, keys }));
console.log('voices', voices.join(','), 'keys', keys.length);
