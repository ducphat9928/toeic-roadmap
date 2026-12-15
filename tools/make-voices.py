"""Tạo file giọng AI (Kokoro) cho các câu trong tools/voice-corpus.json → audio/<giọng>/<mã>.mp3
Cần: pip install kokoro-onnx lameenc ; tải kokoro-v1.0.onnx + voices-v1.0.bin (github.com/thewh1teagle/kokoro-onnx)
Chạy: python tools/make-voices.py <thư mục model> am_michael [bf_emma ...]   (chạy lại được, bỏ qua file đã có)"""
import json, os, sys, time
import numpy as np, lameenc
from kokoro_onnx import Kokoro

root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
model_dir, voices = sys.argv[1], sys.argv[2:]
import onnxruntime as rt
so = rt.SessionOptions(); so.intra_op_num_threads = int(os.environ.get('KOKORO_THREADS', os.cpu_count() // 2 or 1))  # = số nhân thật
sess = rt.InferenceSession(os.path.join(model_dir, 'kokoro-v1.0.onnx'), so, providers=['CPUExecutionProvider'])
k = Kokoro.from_session(sess, os.path.join(model_dir, 'voices-v1.0.bin'))
corpus = json.load(open(os.path.join(root, 'tools', 'voice-corpus.json'), encoding='utf-8'))

def mp3(samples, sr, path):
    pcm = (np.clip(samples, -1, 1) * 32767).astype(np.int16).tobytes()
    e = lameenc.Encoder(); e.set_bit_rate(32); e.set_in_sample_rate(sr); e.set_channels(1); e.set_quality(2)
    tmp = path + '.tmp'
    open(tmp, 'wb').write(e.encode(pcm) + e.flush()); os.replace(tmp, path)

for v in voices:
    lang = 'en-gb' if v.startswith('b') else 'en-us'
    d = os.path.join(root, 'audio', v); os.makedirs(d, exist_ok=True)
    t0, n = time.time(), 0
    for i, c in enumerate(corpus):
        out = os.path.join(d, c['k'] + '.mp3')
        if os.path.exists(out): continue
        try:
            if 'ph' in c: s, sr = k.create(c['ph'], voice=v, speed=1.0, lang=lang, is_phonemes=True)
            else: s, sr = k.create(c['t'], voice=v, speed=1.0, lang=lang)
            mp3(s, sr, out); n += 1
        except Exception as ex:
            print('LỖI', v, c, ex, flush=True)
        if i % 100 == 0: print(v, i, '/', len(corpus), '%.0fs' % (time.time() - t0), flush=True)
    print('XONG', v, n, 'file', '%.0fs' % (time.time() - t0), flush=True)
