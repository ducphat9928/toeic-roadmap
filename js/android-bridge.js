'use strict';
/* Chỉ chạy trong app Android (window.AndroidBridge do app gắn vào).
   WebView trên Android không có giọng đọc / nhận dạng giọng nói của trình duyệt,
   nên file này thay thế bằng TextToSpeech và SpeechRecognizer có sẵn của Android. */
(function () {
  const B = window.AndroidBridge;
  if (!B) return;
  document.documentElement.classList.add('is-android');

  /* ---------- Giọng đọc: speechSynthesis → Android TextToSpeech ---------- */
  const pending = new Map();
  let seq = 0;
  let voiceList = [];
  /* Gộp giọng theo người đọc: "en-us-x-sfg-local" + "en-us-x-sfg-network" = 1 giọng.
     Bỏ giọng biến thể "#male_1"… (giọng nữ bị hạ cao độ, nghe méo) và giọng chất lượng thấp. */
  const hq = () => localStorage.getItem('toeic-tts-hq') !== '0';
  const loadVoices = () => {
    let raw = [];
    try { raw = JSON.parse(B.voices() || '[]'); } catch (e) { raw = []; }
    let good = raw.filter((v) => !v.name.includes('#'));
    if (good.some((v) => /-x-/.test(v.name))) good = good.filter((v) => /-x-/.test(v.name));
    const best = Math.max(0, ...good.map((v) => v.q || 0));
    if (best >= 300) good = good.filter((v) => (v.q || 0) >= 300);
    const by = new Map();
    good.forEach((v) => {
      const id = v.name.replace(/-(local|network)$/, '');
      const g = by.get(id) || { id, lang: v.lang };
      if (v.net) g.net = v.name; else g.local = v.name;
      by.set(id, g);
    });
    voiceList = [...by.values()].filter((g) => g.local).map((g) => ({ name: g.local || g.net, net: g.net, local: g.local, lang: g.lang, voiceURI: g.id, localService: !!g.local, default: false }));
  };
  function Utterance(text) { this.text = text; this.lang = 'en-US'; this.voice = null; this.rate = 1; this.pitch = 1; this.volume = 1; this.onend = null; this.onerror = null; this.onstart = null; }
  const synth = {
    onvoiceschanged: null,
    speaking: false,
    getVoices() { if (!voiceList.length) loadVoices(); return voiceList; },
    speak(u) {
      const id = ++seq;
      pending.set(id, u);
      synth.speaking = true;
      const v = u.voice, lang = v ? v.lang : (u.lang || 'en-US');
      // có mạng → giọng mạng (tự nhiên hơn), lỗi thì Android tự đọc lại bằng giọng trong máy
      const useNet = v && v.net && hq() && navigator.onLine !== false;
      const name = v ? (useNet ? v.net : v.local || v.net) : '';
      const fb = useNet && v.local ? v.local : '';
      if (B.speak2) B.speak2(id, String(u.text || ''), lang, name, fb, Number(u.rate) || 1, Number(u.pitch) || 1);
      else B.speak(id, String(u.text || ''), lang, name, Number(u.rate) || 1, Number(u.pitch) || 1);
    },
    cancel() {
      B.stopSpeaking();
      const list = [...pending.values()]; pending.clear(); synth.speaking = false;
      list.forEach((u) => { try { u.onerror && u.onerror({ error: 'interrupted' }); } catch (e) { /* */ } });
    },
    pause() {}, resume() {}
  };
  window.__ttsDone = (id, ok) => {
    const u = pending.get(id);
    if (!u) return;
    pending.delete(id);
    synth.speaking = pending.size > 0;
    try { ok ? u.onend && u.onend({}) : u.onerror && u.onerror({ error: 'synthesis-failed' }); } catch (e) { /* */ }
  };
  window.__ttsReady = () => { loadVoices(); if (synth.onvoiceschanged) synth.onvoiceschanged(); };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  window.SpeechSynthesisUtterance = Utterance;

  /* ---------- Nhận dạng giọng nói: SpeechRecognition → Android SpeechRecognizer ---------- */
  let active = null;
  function Recognition() { this.lang = 'en-US'; this.continuous = false; this.interimResults = false; this.onresult = null; this.onerror = null; this.onend = null; this.onstart = null; }
  Recognition.prototype.start = function () { active = this; B.startListening(this.lang || 'en-US'); };
  Recognition.prototype.stop = function () { B.stopListening(); };
  Recognition.prototype.abort = function () { B.stopListening(); };
  const emit = (text, isFinal) => {
    if (!active || !active.onresult) return;
    const alt = { transcript: text, confidence: 1 };
    const result = [alt]; result.isFinal = isFinal; result.item = () => alt;
    const results = [result]; results.item = () => result;
    active.onresult({ resultIndex: 0, results });
  };
  window.__srPartial = (t) => { if (active && active.interimResults) emit(t, false); };
  window.__srFinal = (t) => emit(t, true);
  window.__srError = (code) => { if (active && active.onerror) active.onerror({ error: code }); };
  window.__srEnd = () => { const a = active; if (a && a.onend) a.onend({}); };
  window.SpeechRecognition = window.webkitSpeechRecognition = Recognition;

  /* ---------- Lưu file sao lưu: WebView không tải blob được → nhờ Android lưu vào Downloads ---------- */
  window.__androidSaveText = (name, text) => B.saveText(name, text);
})();
