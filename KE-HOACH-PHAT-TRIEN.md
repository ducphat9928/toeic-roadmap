# Kế hoạch phát triển: đưa app lên CH Play và kinh doanh

Ghi ngày 15/12/2026. Trạng thái: **chưa làm**. Mỗi mục là một checklist, làm xong thì tick.

App hiện được làm để một người dùng (PWA + APK tự build). Muốn lên CH Play và thu tiền thì phải sửa 4 nhóm việc: yêu cầu của Play, kiến trúc cho nhiều người dùng, pháp lý và hệ thống thu phí.

---

## 1. Yêu cầu bắt buộc của CH Play

- [ ] **Build AAB thay cho APK.** App mới phải nộp Android App Bundle, còn `android/build-apk.ps1` hiện dựng APK bằng aapt2. Cần chuyển sang Gradle (Android Gradle Plugin) hoặc dùng bundletool.
- [ ] **Nâng `targetSdkVersion`.** Hiện đang là 34. Xem mức Play yêu cầu lúc nộp (35 hoặc 36) và sửa trong `android/AndroidManifest.xml` hoặc `build.gradle`.
- [ ] **Chốt package name.** Hiện là `app.toeic20`, sau khi phát hành không đổi được nữa. Nên đổi thành tên trung tính, không chứa "toeic".
- [ ] **Mở tài khoản Google Play Console.** Phí 25 USD, cần xác minh danh tính. Tài khoản cá nhân mới phải **thử kín (closed testing) với ít nhất 12 người trong 14 ngày liên tục** rồi mới được phát hành chính thức.
- [ ] **Chính sách quyền riêng tư** (đăng lên một URL công khai). Phải nêu rõ: quyền micro, dữ liệu đồng bộ lên Cloudflare, bài làm gửi tới Anthropic khi chấm bằng AI.
- [ ] **Điền mục Data safety** trên Play Console cho khớp với chính sách quyền riêng tư.
- [ ] **Khóa ký app.** Sao lưu `android/toeic-release.jks` và `android/keystore-pass.txt` ra nơi an toàn, ngoài máy này (hai file này đã nằm trong `.gitignore`). Bật Play App Signing.
- [ ] Chuẩn bị trang mô tả trên Play: icon 512px, ảnh nền 1024×500, ít nhất 2 ảnh chụp màn hình, mô tả ngắn và mô tả dài, phân loại nội dung (content rating).

## 2. Pháp lý và nội dung

- [ ] **Đổi tên app.** "TOEIC" là nhãn hiệu đã đăng ký của ETS, giữ tên "TOEIC 20 tuần" dễ bị Play gỡ. Dùng dạng "Lộ trình 20 tuần – luyện thi TOEIC®". Cần sửa ở `manifest.webmanifest`, `android/res/values/strings.xml` và `index.html`.
- [ ] **Thêm câu miễn trừ** trong app (màn giới thiệu hoặc phần cài đặt) và trên trang Play: *"TOEIC® là nhãn hiệu đã đăng ký của ETS. Ứng dụng này không liên kết với ETS và không được ETS chứng thực."*
- [ ] **Bỏ nhắc "đề ETS"** trong `js/data.js` (dòng 34, 107…), thay bằng "đề luyện thi" hoặc "đề thi thử".
- [ ] **Rà soát nội dung:** mọi câu hỏi, bài đọc, audio phải 100% tự soạn, tuyệt đối không chép từ sách ETS.
- [ ] Ảnh `img/photos/` dùng giấy phép CC BY, CC BY-SA và CC0, cả ba đều được dùng thương mại nếu ghi nguồn. Giữ phần ghi nguồn (`PHOTO_CREDITS`) và kiểm tra lại mục chỉ ghi "CC BY" mà thiếu phiên bản.
- [ ] Viết điều khoản sử dụng và chính sách hoàn tiền.
- [ ] Thuế: khai thu nhập từ doanh thu. Hỏi kế toán nên bán dưới tên cá nhân hay lập hộ kinh doanh/công ty, nhất là khi bán B2B vì phải xuất hóa đơn.

## 3. Kiến trúc cho nhiều người dùng

- [ ] **Làm lại đồng bộ** (`functions/api/sync.js`). Hiện dùng một `SYNC_KEY` chung và một bản ghi `state` duy nhất trong KV, nhiều người dùng sẽ ghi đè dữ liệu của nhau. Cần lưu theo tài khoản từng người, hoặc tắt tính năng này ở bản phát hành.
- [ ] **Bảo vệ API dịch** (`functions/api/translate.js`). API chạy Workers AI và tính tiền vào tài khoản Cloudflare của chủ app. Việc kiểm tra `Origin` không chặn được ai gọi thẳng bằng script. Cần thêm xác thực người dùng và giới hạn số lần gọi (rate limit).
- [ ] **Chuyển chấm AI lên máy chủ** (`js/practice.js`). Hiện người dùng tự nhập API key Anthropic, và SDK tải từ esm.sh ngay trên trình duyệt. Thay bằng một endpoint trên máy chủ gọi Claude, đếm và trừ lượt. Đo chi phí thật mỗi lượt chấm, cân nhắc dùng model rẻ hơn cho phần chấm cơ bản.
- [ ] **Đăng nhập** bằng Google Sign-In.
- [ ] Theo dõi số liệu: tỉ lệ người dùng thử chuyển sang trả phí, tỉ lệ bỏ app, bài nào khiến người dùng dừng học.
- [ ] Ghi rõ trong mô tả app: giọng đọc (TTS) và nhận dạng giọng nói dùng engine của điện thoại, nên chất lượng khác nhau tùy máy.

## 4. Tách miễn phí và trả phí

Nguyên tắc: phần **lịch, hẹn giờ, theo dõi** để miễn phí, vì đó là thứ giữ người dùng mở app mỗi ngày. Tiền thu ở **nội dung** và **AI**.

| Chức năng | Miễn phí | Trả phí |
|---|---|---|
| Lộ trình qua cửa L&R (`js/path.js`, `js/path-data.js`) | Chương 1 (và bài thi chương 1) | Từ chương 2 đến hết, có bài thi chương |
| 600 từ vựng ôn ngắt quãng (`js/vocab600.js`, `js/review.js`) | 2–3 chủ đề đầu (~100 từ) | Đủ 15 chủ đề, các kiểu hỏi nâng cao (nghe chọn nghĩa, gõ từ, điền cụm) |
| Luyện tập Part 1–7 (`js/content*.js`) | Mỗi Part vài bài | Toàn bộ ngân hàng câu, có giải thích |
| Speaking / Writing | Chấm tự động theo luật | Chấm chi tiết bằng AI (tính theo lượt) |
| Bài học 17 chuyên đề (`js/lessons.js`) | Bài 1–2 mỗi kỹ năng | Phần còn lại |
| Hôm nay, lịch tuần, hẹn giờ, sổ lỗi, điểm thi thử | Miễn phí hết | — |
| Đồng bộ nhiều máy | — | Có, cần tài khoản |

**Lưu ý chống bẻ khóa:** hiện toàn bộ đề và từ vựng nằm trong file JS của app, giải nén APK là lấy được. Nội dung trả phí phải để trên máy chủ, chỉ tải về sau khi máy chủ xác nhận người dùng đã mua.

## 5. Tính năng mới đáng thu phí

1. **Chấm Speaking/Writing bằng AI**: chấm theo thang điểm của đề S&W, chỉ ra lỗi, viết lại câu mẫu. Đây là tính năng người học chịu trả tiền nhất.
2. **Đề thi thử full 200 câu tự biên soạn**: audio thu âm thật hoặc TTS chất lượng cao, chấm điểm quy đổi về thang 990.
3. **Báo cáo điểm yếu**: tổng hợp từ sổ lỗi và kết quả kiểm tra (ví dụ "sai 40% câu từ loại Part 5"), rồi tự xếp bài ôn cho tuần sau.
4. **Lộ trình theo mục tiêu và ngày thi**: người dùng nhập điểm hiện tại, điểm muốn đạt và ngày thi, app tự co giãn lộ trình (8, 12 hoặc 20 tuần). Hiện lộ trình đang cố định trong `js/data.js`.
5. **Gói thi cấp tốc 4 tuần**: bán một lần, giá cao hơn.
6. **Cam kết đầu ra mềm**: học đủ lộ trình mà không đạt thì được dùng thêm 3 tháng miễn phí.

## 6. Nguồn thu

| Nguồn | Cách thu | Ghi chú |
|---|---|---|
| Mua một lần cả lộ trình | Mở khóa 5 tháng | Hợp tâm lý "học để thi một lần". Làm đầu tiên |
| Thuê bao | Theo tháng hoặc quý | Hợp khi liên tục thêm đề mới |
| Gói lượt chấm AI | Gói 20 hoặc 50 lượt | Bắt buộc tách riêng vì mỗi lượt tốn tiền thật |
| B2B (trung tâm, công ty) | Bán theo số học viên, có trang cho giáo viên xem tiến độ | Mỗi hợp đồng giá trị cao |
| Quảng cáo | — | Không khuyến nghị |

- Thanh toán trong app **bắt buộc dùng Google Play Billing**. Không được chuyển khoản hay dùng Momo bên trong app.
- Google thu 15% doanh thu (với 1 triệu USD đầu tiên mỗi năm).
- Đối thủ cần tham khảo giá trước khi định giá: Prep, ELSA, Study4, TOEIC Max.

## 7. Hệ thống thu phí (kỹ thuật)

- [ ] Tích hợp Google Play Billing vào app Android. Vì app là WebView, cần làm cầu nối JS ↔ Java trong `MainActivity.java`.
- [ ] Máy chủ quản lý quyền (Cloudflare Workers + D1/KV): xác minh giao dịch qua Google Play Developer API, nhận thông báo thời gian thực (RTDN) khi gia hạn hoặc hủy thuê bao, rồi lưu "người dùng nào đã mua gì".
- [ ] API trả nội dung trả phí theo quyền của từng người.
- [ ] API chấm AI trừ lượt theo gói đã mua.
- [ ] Màn mua hàng và nút "Khôi phục giao dịch".

## 8. Thứ tự làm

1. **Giai đoạn 1 — Phát hành bản miễn phí:** làm mục 1, 2 và phần đồng bộ, API dịch ở mục 3. Chỉ phát hành chương 1 để thu người dùng và nhận xét.
2. **Giai đoạn 2 — Bắt đầu thu tiền:** thêm đăng nhập, Play Billing, máy chủ quản lý quyền, gói mua một lần cả lộ trình.
3. **Giai đoạn 3 — Mở rộng:** thêm gói lượt chấm AI, đề full 200 câu, báo cáo điểm yếu, thuê bao.
4. **Giai đoạn 4 — B2B:** trang quản lý cho trung tâm và công ty.
