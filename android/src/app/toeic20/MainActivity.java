package app.toeic20;

import android.Manifest;
import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.AssetManager;
import android.media.AudioAttributes;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * App TOEIC 20 tuần: chạy giao diện web (assets/www) trong WebView.
 * Trang được phục vụ dưới địa chỉ https://toeic.app.local/ (không ra mạng) để localStorage & micro hoạt động như web thật.
 * Cầu nối "AndroidBridge" cung cấp giọng đọc (TextToSpeech), nhận dạng giọng nói (SpeechRecognizer) và lưu file.
 */
public class MainActivity extends Activity {
    private static final String HOST = "toeic.app.local";
    private static final String BASE = "https://" + HOST + "/";
    private static final int REQ_FILE = 11;
    private static final int REQ_MIC = 12;
    private static final int REQ_NOTI = 13;

    private WebView web;
    private TextToSpeech tts;
    private final java.util.concurrent.ConcurrentHashMap<String, String[]> retry = new java.util.concurrent.ConcurrentHashMap<>();

    /** Đọc 1 câu. fallback != null: nếu lỗi thì đọc lại bằng giọng fallback (giọng trong máy). */
    private void say(int id, String text, String lang, String voiceName, float rate, float pitch, String fallback) {
        Voice chosen = null;
        if (voiceName != null && !voiceName.isEmpty() && tts.getVoices() != null)
            for (Voice v : tts.getVoices()) if (v.getName().equals(voiceName)) { chosen = v; break; }
        if (chosen != null) tts.setVoice(chosen);
        else tts.setLanguage(Locale.forLanguageTag(lang == null || lang.isEmpty() ? "en-US" : lang));
        tts.setSpeechRate(rate);
        tts.setPitch(pitch);
        Bundle p = new Bundle();
        p.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, 1f);
        if (chosen != null && chosen.isNetworkConnectionRequired()) {
            p.putString(TextToSpeech.Engine.KEY_FEATURE_NETWORK_TIMEOUT_MS, "2500");
            p.putString(TextToSpeech.Engine.KEY_FEATURE_NETWORK_RETRIES_COUNT, "1");
            if (fallback != null) retry.put(String.valueOf(id), new String[] { text, lang, fallback, String.valueOf(rate), String.valueOf(pitch) });
        }
        tts.speak(text, TextToSpeech.QUEUE_ADD, p, String.valueOf(id));
    }
    private boolean ttsReady = false;
    private SpeechRecognizer recognizer;
    private ValueCallback<Uri[]> fileCallback;
    private String pendingLang = null;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setTextZoom(100);

        web.addJavascriptInterface(new Bridge(), "AndroidBridge");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (!HOST.equals(u.getHost())) return null; // các địa chỉ khác (API Claude…) đi mạng bình thường
                String path = u.getPath();
                if (path == null || path.equals("/") || path.isEmpty()) path = "/index.html";
                try {
                    InputStream in = getAssets().open("www" + path, AssetManager.ACCESS_STREAMING);
                    WebResourceResponse r = new WebResourceResponse(mime(path), mime(path).startsWith("text") || path.endsWith(".js") ? "utf-8" : null, in);
                    Map<String, String> h = new HashMap<>();
                    h.put("Cache-Control", "no-cache");
                    r.setResponseHeaders(h);
                    return r;
                } catch (Exception e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<String, String>(), null);
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (HOST.equals(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true; // liên kết ngoài (nguồn ảnh…) mở bằng trình duyệt
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                try { startActivityForResult(Intent.createChooser(i, "Chọn file sao lưu"), REQ_FILE); }
                catch (Exception e) { fileCallback = null; return false; }
                return true;
            }
        });

        // Ưu tiên bộ đọc Google (giọng Mỹ/Anh tự nhiên); máy không có thì Android tự dùng bộ đọc mặc định
        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS) {
                tts.setLanguage(Locale.US);
                // phát như âm thanh media (to, rõ, theo nút âm lượng media)
                tts.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build());
                ttsReady = true;
                js("window.__ttsReady && window.__ttsReady()");
            }
        }, "com.google.android.tts");
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String id) { }
            @Override public void onDone(String id) { retry.remove(id); js("window.__ttsDone && window.__ttsDone(" + id + ", true)"); }
            @Override public void onError(String id) {
                // giọng mạng lỗi (mất mạng / chậm) → đọc lại câu đó bằng giọng trong máy
                String[] r = retry.remove(id);
                if (r != null) { try { say(Integer.parseInt(id), r[0], r[1], r[2], Float.parseFloat(r[3]), Float.parseFloat(r[4]), null); return; } catch (Exception ignored) { } }
                js("window.__ttsDone && window.__ttsDone(" + id + ", false)");
            }
            @Override public void onError(String id, int code) { onError(id); }
            @Override public void onStop(String id, boolean interrupted) { retry.remove(id); js("window.__ttsDone && window.__ttsDone(" + id + ", false)"); }
        });

        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl(BASE + "index.html");
    }

    private static String mime(String p) {
        String l = p.toLowerCase(Locale.ROOT);
        if (l.endsWith(".html")) return "text/html";
        if (l.endsWith(".js")) return "text/javascript";
        if (l.endsWith(".css")) return "text/css";
        if (l.endsWith(".json")) return "application/json";
        if (l.endsWith(".webmanifest")) return "application/manifest+json";
        if (l.endsWith(".png")) return "image/png";
        if (l.endsWith(".jpg") || l.endsWith(".jpeg")) return "image/jpeg";
        if (l.endsWith(".svg")) return "image/svg+xml";
        if (l.endsWith(".ico")) return "image/x-icon";
        if (l.endsWith(".mp3")) return "audio/mpeg";
        return "application/octet-stream";
    }

    private void js(final String code) {
        runOnUiThread(() -> web.evaluateJavascript(code, null));
    }

    private static String q(String s) { // chuỗi JS an toàn
        StringBuilder b = new StringBuilder("\"");
        for (char c : s.toCharArray()) {
            if (c == '"' || c == '\\') b.append('\\').append(c);
            else if (c == '\n') b.append("\\n");
            else if (c == '\r') b.append("\\r");
            else if (c < 32 || c == ' ' || c == ' ') b.append(String.format("\\u%04x", (int) c));
            else b.append(c);
        }
        return b.append('"').toString();
    }

    /* ---------------- Nhận dạng giọng nói ---------------- */
    private void startRecognizer(String lang) {
        if (Build.VERSION.SDK_INT >= 23 && checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            pendingLang = lang;
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC);
            return;
        }
        if (!SpeechRecognizer.isRecognitionAvailable(this)) {
            js("window.__srError && window.__srError('service-not-allowed'); window.__srEnd && window.__srEnd()");
            return;
        }
        if (recognizer == null) {
            recognizer = SpeechRecognizer.createSpeechRecognizer(this);
            recognizer.setRecognitionListener(new RecognitionListener() {
                @Override public void onReadyForSpeech(Bundle b) { }
                @Override public void onBeginningOfSpeech() { }
                @Override public void onRmsChanged(float v) { }
                @Override public void onBufferReceived(byte[] bytes) { }
                @Override public void onEndOfSpeech() { }
                @Override public void onEvent(int i, Bundle b) { }
                @Override public void onPartialResults(Bundle b) {
                    ArrayList<String> r = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                    if (r != null && !r.isEmpty()) js("window.__srPartial && window.__srPartial(" + q(r.get(0)) + ")");
                }
                @Override public void onResults(Bundle b) {
                    ArrayList<String> r = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                    String t = r != null && !r.isEmpty() ? r.get(0) : "";
                    js("window.__srFinal && window.__srFinal(" + q(t) + "); window.__srEnd && window.__srEnd()");
                }
                @Override public void onError(int code) {
                    // Hết câu / im lặng → kết thúc nhẹ nhàng để trang tự bật nghe tiếp (giống chế độ liên tục trên web)
                    boolean quiet = code == SpeechRecognizer.ERROR_NO_MATCH || code == SpeechRecognizer.ERROR_SPEECH_TIMEOUT;
                    js((quiet ? "" : "window.__srError && window.__srError('android-" + code + "'); ") + "window.__srEnd && window.__srEnd()");
                }
            });
        }
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
        i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 4000L);
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 4000L);
        try { recognizer.startListening(i); }
        catch (Exception e) { js("window.__srEnd && window.__srEnd()"); }
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        if (code == REQ_MIC) {
            if (res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED && pendingLang != null) startRecognizer(pendingLang);
            else js("window.__srError && window.__srError('not-allowed'); window.__srEnd && window.__srEnd()");
            pendingLang = null;
        }
    }

    /* ---------------- Cầu nối gọi từ JavaScript ---------------- */
    private class Bridge {
        @JavascriptInterface
        public String voices() {
            StringBuilder b = new StringBuilder("[");
            try {
                if (ttsReady && Build.VERSION.SDK_INT >= 21 && tts.getVoices() != null) {
                    boolean first = true;
                    for (Voice v : tts.getVoices()) {
                        Locale l = v.getLocale();
                        if (l == null || !"en".equals(l.getLanguage())) continue;
                        if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                        if (!first) b.append(',');
                        first = false;
                        b.append("{\"name\":").append(q(v.getName())).append(",\"lang\":").append(q(l.toLanguageTag()))
                         .append(",\"net\":").append(v.isNetworkConnectionRequired()).append(",\"q\":").append(v.getQuality()).append('}');
                    }
                }
            } catch (Exception ignored) { }
            return b.append(']').toString();
        }

        @JavascriptInterface
        public void speak(int id, String text, String lang, String voiceName, double rate, double pitch) {
            speak2(id, text, lang, voiceName, "", rate, pitch);
        }

        /** fallbackName: giọng trong máy dùng khi giọng mạng (voiceName) không đọc được */
        @JavascriptInterface
        public void speak2(int id, String text, String lang, String voiceName, String fallbackName, double rate, double pitch) {
            if (!ttsReady) { js("window.__ttsDone && window.__ttsDone(" + id + ", false)"); return; }
            try {
                say(id, text, lang, voiceName, (float) rate, (float) pitch, fallbackName == null || fallbackName.isEmpty() ? null : fallbackName);
            } catch (Exception e) {
                js("window.__ttsDone && window.__ttsDone(" + id + ", false)");
            }
        }

        /* ---- nhắc học hằng ngày ---- */
        @JavascriptInterface
        public void setReminder(boolean on, int h, int m) {
            ReminderReceiver.prefs(MainActivity.this).edit().putBoolean("on", on).putInt("h", h).putInt("m", m).apply();
            ReminderReceiver.schedule(MainActivity.this);
            if (on && Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED)
                runOnUiThread(() -> requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, REQ_NOTI));
        }

        @JavascriptInterface
        public String getReminder() {
            android.content.SharedPreferences p = ReminderReceiver.prefs(MainActivity.this);
            return "{\"on\":" + p.getBoolean("on", false) + ",\"h\":" + p.getInt("h", 20) + ",\"m\":" + p.getInt("m", 0) + "}";
        }

        @JavascriptInterface
        public void markStudied(String date) { ReminderReceiver.prefs(MainActivity.this).edit().putString("studied", date).apply(); }

        @JavascriptInterface
        public void setReminderNote(String text) { ReminderReceiver.prefs(MainActivity.this).edit().putString("msg", text).apply(); }

        @JavascriptInterface
        public void testReminder() {
            if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED)
                runOnUiThread(() -> requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, REQ_NOTI));
            else ReminderReceiver.notifyNow(MainActivity.this);
        }

        @JavascriptInterface
        public void stopSpeaking() { retry.clear(); if (tts != null) tts.stop(); }

        @JavascriptInterface
        public void startListening(final String lang) { runOnUiThread(() -> startRecognizer(lang)); }

        @JavascriptInterface
        public void stopListening() { runOnUiThread(() -> { if (recognizer != null) recognizer.stopListening(); }); }

        @JavascriptInterface
        public boolean saveText(String name, String text) {
            byte[] data = text.getBytes(StandardCharsets.UTF_8);
            try {
                if (Build.VERSION.SDK_INT >= 29) {
                    ContentValues v = new ContentValues();
                    v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
                    v.put(MediaStore.MediaColumns.MIME_TYPE, "application/json");
                    v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                    Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
                    if (uri == null) return false;
                    try (OutputStream o = getContentResolver().openOutputStream(uri)) { o.write(data); }
                } else {
                    File dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                    try (OutputStream o = new FileOutputStream(new File(dir, name))) { o.write(data); }
                    runOnUiThread(() -> Toast.makeText(MainActivity.this, "Đã lưu: " + dir, Toast.LENGTH_LONG).show());
                }
                return true;
            } catch (Exception e) {
                return false;
            }
        }
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        if (req == REQ_FILE && fileCallback != null) {
            Uri u = res == RESULT_OK && data != null ? data.getData() : null;
            fileCallback.onReceiveValue(u != null ? new Uri[]{u} : null);
            fileCallback = null;
            return;
        }
        super.onActivityResult(req, res, data);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (tts != null) tts.stop();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        if (recognizer != null) recognizer.destroy();
        web.destroy();
        super.onDestroy();
    }
}
