# Học Toeic Mỗi Ngày — lộ trình TOEIC 20 tuần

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

Menu có 8 mục (máy tính: bên trái; điện thoại: thanh dưới đáy, 4 mục chính + nút "Thêm"); các trang liên quan gộp thành tab bên trong:

| Mục | Nội dung |
|---|---|
| Hôm nay | 2 ca học của ngày (tick hoàn thành), thẻ **Ôn tập hôm nay** (câu sai + từ đến hạn), thẻ **Học bù**, chuỗi ngày học, đếm ngược 2 kỳ thi |
| Lộ trình qua cửa | Lộ trình L&R theo bài, phải đạt mới mở bài sau (xem bên dưới) |
| Luyện tập | Tab Luyện tập · Bài học · Khung mẫu. Listening Part 1–4, Reading Part 5–7 (có giải thích), Speaking Q1–11 (ghi âm + nhận dạng giọng nói), Writing Q1–8 (chấm theo luật + chấm & sửa bài bằng AI miễn phí) |
| Từ vựng | Tab Ôn tập · Thẻ của tôi. Một lịch ôn chung cho 600 từ có sẵn và từ bạn tự thêm/tra |
| Lỗi sai | Tab Làm lại câu sai · Sổ tay lỗi. Câu sai tự vào hàng đợi, làm lại sau 1 → 3 → 7 → 14 ngày, đúng 4 lần liên tiếp là thuộc; nút "Vì sao sai? Hỏi AI" |
| Điểm & thống kê | Điểm L&R ước tính từ % đúng từng Part (30 ngày), tốc độ giây/câu Part 5–7, chuyên đề yếu; lưu điểm thi thử |
| Kế hoạch | Tab Lịch tuần · Lộ trình 5 tháng · Đầu ra · Hẹn giờ ca học |
| Cài đặt | Giao diện sáng/tối, cỡ chữ, nhắc học (app Android), AI, đồng bộ & sao lưu |

### Ca học & học bù (không được nợ)

Mỗi ca học có danh sách bài (vd Ca 1 Thứ 3: Nghe Part 1, Nghe Part 2). Không tick tay: một bài chỉ được tính khi **nghe hết các câu/đoạn và chọn đủ đáp án** rồi nộp (Reading: chọn đủ đáp án; Speaking/Writing: làm và chấm xong; Ôn từ vựng: ôn hết thẻ của ngày; Làm lại câu sai: hết câu đến hạn). Đủ bài thì ca tự tick.

Các ca chưa xong xếp thành hàng theo thứ tự ngày (Ca 1 trước Ca 2). Chỉ ca đầu hàng được học; ngày bị lỡ được đưa vào buổi học tiếp theo, học xong buổi cũ mới mở buổi mới. Ca học bù được ghi vào đúng ngày cũ kèm dấu "học bù". Chuỗi ngày học tính theo ngày có học.

## Giọng đọc & nhắc học

Cài đặt → Giọng đọc phần Nghe: chọn Anh-Mỹ / Anh-Anh / cả hai, giọng đọc chính Nam hoặc Nữ (dùng cho từ vựng, ví dụ, chép chính tả, tra từ), và chọn đích danh giọng nam / giọng nữ trong danh sách giọng của máy, có nút Nghe thử. Hội thoại vẫn đọc đúng vai nam/nữ. Tốc độ đọc được nhớ lại (mặc định 0.9x trên Android).

App Android: có mạng thì dùng giọng chất lượng cao của Google, mất mạng tự chuyển sang giọng trong máy; nhắc học hằng ngày (không báo nếu hôm đó đã học).

## AI miễn phí

`functions/api/ai.js` chạy Workers AI trên tài khoản Cloudflare của bạn (binding `AI`), giới hạn 40 lượt/ngày (đếm trong KV) để nằm trong hạn mức miễn phí. Dùng cho: giải thích câu sai, chấm & sửa Writing/Speaking khi không nhập API key Claude. Cập nhật lên mạng bằng `Cap nhat web.cmd`.

## Lộ trình qua cửa (L&R)

Mục Lộ trình qua cửa trên thanh bên. 25 bài chia 5 chương (mỗi chương 1–2 tuần). Cuối mỗi chương có bài thi chương tổng hợp: phải đạt mới sang chương mới. Mỗi bài có phần **Học** (công thức, bảng họ từ, collocation, paraphrase, bài chép chính tả hoặc shadowing) và phần **Kiểm tra** với số câu, % đạt và thời gian quy định. Đề kiểm tra lấy ngẫu nhiên từ ngân hàng câu hỏi. Phải đạt thì bài tiếp theo mới mở. Bài cuối đạt khi ghi điểm đề full ETS ≥ 650 vào "Điểm thi thử".

Nút "Học xong" chỉ mở khi đã làm hết phần Học: nghe hết ví dụ của từng công thức, nghe hết từng chủ đề từ vựng, đọc các bảng, chép chính tả đủ 10 câu (bài nghe Part 1–2), shadowing nghe hết đoạn (Part 3–4). Cuối trang luôn hiện các mục còn thiếu.

## Ôn tập từ vựng

Mục Từ vựng trên thanh bên. 600 từ TOEIC theo 15 chủ đề, mỗi từ có mức tần suất ★★★/★★/★. Ôn ngắt quãng: từ ★★★ và từ hay sai được ôn trước và dày hơn; câu sai được hỏi lại ngay trong buổi. Kiểu hỏi đổi theo độ thuộc, viết ra từ sớm: thẻ mới → gõ lại ngay (gợi ý chữ đầu) → chọn nghĩa → gõ từ → nghe chọn nghĩa → điền vào cụm → Việt→Anh → gõ/điền xen kẽ. Gõ sai phải gõ lại đúng 1 lần mới sang thẻ tiếp. Từ bạn tự thêm hoặc tra (tab Thẻ của tôi) được đưa vào cùng lịch ôn và ưu tiên học trước.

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
js/content-extra.js  thêm câu cho mọi Part (tổng: P1 26, P2 60, P3 28, P4 28, P5 80, P6 16, P7 23)
js/vocab600.js  600 từ vựng (từ, loại từ, nghĩa, cụm đi kèm, tần suất)
js/review.js    ôn tập từ vựng ngắt quãng (#/review)
js/boost.js     làm lại câu sai (#/redo), thống kê & điểm ước tính, AI miễn phí, giao diện tối, nhắc học
js/path.js      trang quản lý tiến độ (#/path), học / kiểm tra từng bài (#/unit), chép chính tả, shadowing, sổ paraphrase
img/photos/     ảnh thật Part 1, Speaking Q3–4, Writing Q1–5 (Creative Commons; tác giả và giấy phép ghi dưới mỗi ảnh, danh sách trong PHOTO_CREDITS ở js/content.js)
```

Muốn đổi lịch, mục tiêu hay nội dung từng ngày: sửa `js/data.js`.
