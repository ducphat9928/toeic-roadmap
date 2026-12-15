# TOEIC 20 tuần — Lộ trình ôn luyện

Ứng dụng web cá nhân để bám sát lộ trình TOEIC 5 tháng (11/12/2026 – 29/04/2027):
L&R chính thức cuối Tuần 16 (mục tiêu 650–750+), S&W chính thức cuối Tuần 20 (mục tiêu 120–140+).

## Chạy

Chạy server tĩnh rồi mở bằng Chrome/Edge (cần http để dùng micro cho Speaking):

```
python -m http.server 5173 --bind 127.0.0.1
```

Mở http://127.0.0.1:5173/
Dữ liệu lưu trong localStorage của trình duyệt — vào mục **Sao lưu** để xuất/nhập file JSON.

## Chức năng

| Mục | Nội dung |
|---|---|
| Hôm nay | Giai đoạn & tuần hiện tại, 2 ca học của ngày (tick hoàn thành), chuỗi ngày học, đếm ngược 2 kỳ thi |
| Lộ trình 5 tháng | 5 giai đoạn, đầu ra bắt buộc cuối tháng (tick), trạng thái tự cập nhật |
| Lịch tuần | Lịch mẫu 7 ngày theo tuần 1–20, áp dụng quy tắc theo tháng (CN nghỉ ở Tháng 1–2, thi thử từ Tháng 3; Q8/Q11 Thứ 7 từ Tháng 3) |
| 📘 Bài học | 17 bài theo tháng: công thức → bài tập áp dụng ngay → mở khóa công thức tiếp (6 chuyên đề Part 5, Part 1–4, Part 7, S&W) |
| ✏️ Luyện tập | Listening Part 1–4 (giọng đọc của trình duyệt), Reading Part 5–7 (có giải thích), Speaking Q1–11 (ghi âm + nhận dạng giọng nói), Writing Q1–8 (chấm theo luật + chấm & sửa bài bằng AI miễn phí; nhập API key Claude nếu muốn chấm kỹ hơn) |
| Hẹn giờ ca học | Ca 1 → nghỉ 10p → Ca 2, có chuông, tự đánh dấu hoàn thành |
| Từ vựng | Thẻ ghi nhớ theo hộp Leitner (1–3–7–14–30 ngày), mục tiêu 400 cụm; nhập nhiều dòng `cụm | nghĩa | chủ đề` |
| Sổ tay lỗi | Ghi lỗi sai theo kỹ năng/Part sau mỗi đề thi thử |
| Làm lại câu sai | Câu sai ở Luyện tập, Lộ trình, Học nhanh tự vào hàng đợi; làm lại sau 1 → 3 → 7 → 14 ngày, đúng 4 lần liên tiếp là thuộc; nút "Vì sao sai? Hỏi AI" |
| Điểm & thống kê | Điểm L&R ước tính từ % đúng từng Part (30 ngày), tốc độ giây/câu Part 5–7, chuyên đề yếu; lưu điểm L&R và S&W, biểu đồ so với vùng mục tiêu |
| Khung mẫu S&W | A-R-E, Speaking Q8–10, dàn ý Writing Q8, 5 khung email, 40 động từ bất quy tắc |

Cài đặt: giao diện sáng/tối, cỡ chữ; app Android có nhắc học hằng ngày (không báo nếu hôm đó đã học).

## AI miễn phí

`functions/api/ai.js` chạy Workers AI trên tài khoản Cloudflare của bạn (binding `AI`), giới hạn 40 lượt/ngày (đếm trong KV) để nằm trong hạn mức miễn phí. Dùng cho: giải thích câu sai, chấm & sửa Writing/Speaking khi không nhập API key Claude. Cập nhật lên mạng bằng `Cap nhat web.cmd`.

## Lộ trình qua cửa (L&R)

Mục 🎯 trên thanh bên. 25 bài chia 5 chương (mỗi chương 1–2 tuần). Cuối mỗi chương có bài thi chương tổng hợp: phải đạt mới sang chương mới. Mỗi bài có phần **Học** (công thức, bảng họ từ, collocation, paraphrase, bài chép chính tả hoặc shadowing) và phần **Kiểm tra** với số câu, % đạt và thời gian quy định. Đề kiểm tra lấy ngẫu nhiên từ ngân hàng câu hỏi. Phải đạt thì bài tiếp theo mới mở. Bài cuối đạt khi ghi điểm đề full ETS ≥ 650 vào "Điểm thi thử".

## Ôn tập từ vựng (600 từ)

Mục 🧠 trên thanh bên. 600 từ TOEIC theo 15 chủ đề, mỗi từ có mức tần suất ★★★/★★/★. Ôn ngắt quãng: từ ★★★ và từ hay sai được ôn trước và dày hơn; câu sai được hỏi lại ngay trong buổi. Kiểu hỏi đổi theo độ thuộc: thẻ mới → chọn nghĩa → nghe chọn nghĩa → Việt→Anh → gõ từ → điền cụm.

## Cấu trúc

```
index.html      khung trang
css/style.css   giao diện
js/data.js      dữ liệu lộ trình, lịch tuần, từ vựng khởi động, động từ, mẫu email
js/content.js   ngân hàng bài luyện 4 kỹ năng (tự biên soạn)
js/lessons.js   bài học: công thức xen kẽ bài tập
js/app.js       lộ trình, lịch, từ vựng, sổ lỗi, điểm thi
js/practice.js  luyện tập, chấm điểm, bài học
js/path-data.js lộ trình L&R qua cửa: 18 bài (3 giai đoạn), phần học + ngân hàng câu kiểm tra
js/content-listening-more.js, js/content-reading-more.js  thêm Part 3–4 (12 + 12 bài) và Part 6–7 (8 + 11 bộ)
js/vocab600.js  600 từ vựng (từ, loại từ, nghĩa, cụm đi kèm, tần suất)
js/review.js    ôn tập từ vựng ngắt quãng (#/review)
js/boost.js     làm lại câu sai (#/redo), thống kê & điểm ước tính, AI miễn phí, giao diện tối, nhắc học
js/path.js      trang quản lý tiến độ (#/path), học / kiểm tra từng bài (#/unit), chép chính tả, shadowing, sổ paraphrase
img/photos/     ảnh thật Part 1, Speaking Q3–4, Writing Q1–5 (Creative Commons; tác giả và giấy phép ghi dưới mỗi ảnh, danh sách trong PHOTO_CREDITS ở js/content.js)
```

Muốn đổi lịch, mục tiêu hay nội dung từng ngày: sửa `js/data.js`.
