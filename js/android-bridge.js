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
  const loadVoices = () => {
    try { voiceList = JSON.parse(B.voices() || '[]').map((v) => ({ name: v.name, lang: v.lang, voiceURI: v.name, localService: true, default: false })); } catch (e) { voiceList = []; }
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
      B.speak(id, String(u.text || ''), u.voice ? u.voice.lang : (u.lang || 'en-US'), u.voice ? u.voice.name : '', Number(u.rate) || 1, Number(u.pitch) || 1);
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
