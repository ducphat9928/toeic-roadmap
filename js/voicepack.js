'use strict';
/* Giọng AI thu sẵn (Kokoro, chạy trên máy tính rồi đóng gói vào app): audio/<giọng>/<mã câu>.mp3.
   Câu dài được tách theo dấu chấm câu; "A. ..." tách riêng chữ cái. Câu nào không có file thu sẵn
   thì app tự dùng giọng của máy như cũ. File này dùng chung cho app và công cụ tạo âm thanh (tools/). */
(function (root) {
  const VOICES = {
    am_michael: { label: 'Michael', accent: 'us', g: 'M' },
    af_heart: { label: 'Heart', accent: 'us', g: 'W' },
    bm_george: { label: 'George', accent: 'gb', g: 'M' },
    bf_emma: { label: 'Emma', accent: 'gb', g: 'W' }
  };
  const norm = (t) => String(t || '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim();
  // tách 1 đoạn đọc thành các mẩu có file riêng
  function parts(text) {
    let t = norm(text);
    const out = [];
    const m = /^([A-D])\.\s+(.+)$/.exec(t);
    if (m) { out.push('#' + m[1]); t = m[2]; }
    t.split(/(?<=[.!?])\s+/).forEach((s) => { s = s.trim(); if (s) out.push(s); });
    return out;
  }
  // mã câu: FNV-1a 32 bit, hệ 36
  function key(s) {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(36);
  }
  const VP = { VOICES, norm, parts, key, ready: false, keys: null };
  root.VOICEPACK = VP;
  if (typeof document === 'undefined' || typeof fetch === 'undefined') return; // chạy trong node (công cụ tạo âm thanh)

  // danh sách câu đã thu (tải 1 lần)
  VP.load = () => VP._p || (VP._p = fetch('audio/manifest.json').then((r) => (r.ok ? r.json() : null)).then((m) => {
    if (m && m.keys) { VP.keys = new Set(m.keys); VP.voices = (m.voices || []).filter((v) => VOICES[v]); VP.ready = VP.voices.length > 0; }
    return VP.ready;
  }).catch(() => false));
  VP.has = (text) => VP.ready && parts(text).every((p) => VP.keys.has(key(p)));
  let cur = null;
  VP.stop = () => { if (cur) { const a = cur; cur = null; a.pause(); a.src = ''; if (a._done) a._done(false); } };
  // phát 1 đoạn bằng giọng thu sẵn; trả về Promise: true = phát hết, false = bị dừng, 'err' = không phát được
  VP.play = (text, voice, rate) => {
    const list = parts(text).map((p) => `audio/${voice}/${key(p)}.mp3`);
    return list.reduce((pr, src, i) => pr.then((ok) => ok !== true ? ok : new Promise((res) => {
      const a = new Audio(src);
      a.preservesPitch = true; a.playbackRate = rate || 1;
      let settled = false;
      const done = (v) => { if (settled) return; settled = true; if (cur === a) cur = null; res(v); };
      a._done = done;
      a.onended = () => (i < list.length - 1 ? setTimeout(() => done(true), 120) : done(true));
      a.onerror = () => done('err'); // thiếu file / không phát được → để app đọc bằng giọng máy
      cur = a;
      a.play().catch((e) => done(e && e.name === 'AbortError' ? false : 'err'));
    })), Promise.resolve(true));
  };
  VP.load();
})(typeof window !== 'undefined' ? window : globalThis);
