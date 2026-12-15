'use strict';
/* Toàn bộ dữ liệu lộ trình TOEIC 20 tuần (Phần 1 + Phần 2 của kế hoạch). */
window.PLAN = {
  start: '2026-12-11',
  end: '2027-04-29',
  exams: [
    { id: 'lr', name: 'Thi chính thức đợt 1 — TOEIC Listening & Reading', date: '2027-04-01', target: '650–750+' },
    { id: 'sw', name: 'Thi chính thức đợt 2 — TOEIC Speaking & Writing', date: '2027-04-29', target: '120–140+' }
  ],

  /* Cột mốc dài hạn tới 990. Mốc 1 = lộ trình 20 tuần hiện tại; các mốc sau là khung, kế hoạch chi tiết đặt sau. */
  milestones: [
    {
      id: 'm650', lr: 650, l: 350, r: 300, sw: '120–140', time: '20 tuần (11/12/2026 – 29/04/2027)', plan: 'roadmap',
      title: 'Nền tảng vững',
      can: 'Nghe hiểu ý chính hội thoại công sở; làm chắc Part 5 ngữ pháp cơ bản; đọc hết đề trong 75 phút dù chưa đúng hết.',
      skills: ['Ngữ pháp lõi: từ loại, thì, hòa hợp chủ-vị, liên từ, mệnh đề quan hệ, câu điều kiện', '600 từ TOEIC cốt lõi + collocation', 'Part 1–2 ≥ 80%, Part 5 ≥ 70%', 'Chiến thuật đọc trước câu hỏi Part 3–4, skim/scan Part 7'],
      exit: 'Một đề full L&R chính thức hoặc thi thử ≥ 650.'
    },
    {
      id: 'm800', lr: 800, l: 420, r: 380, sw: '150–160', time: 'ước tính 3–4 tháng sau mốc 1',
      title: 'Thành thạo công sở',
      can: 'Bắt được chi tiết, số liệu và ý định người nói ở Part 3–4; làm Part 7 kịp giờ, đúng phần lớn câu suy luận.',
      skills: ['Part 3–4: câu hỏi suy luận, “What does the man imply…”, câu có biểu đồ', 'Part 5–6: từ vựng gần nghĩa, giới từ theo cụm, câu chèn câu (Part 6)', 'Part 7: đoạn đôi/ba, câu NOT true, câu từ đồng nghĩa', 'Mở rộng lên ~1.500 từ; nghe nhiều giọng Anh, Úc, Canada'],
      exit: '3 đề thi thử liên tiếp ≥ 800 (Listening ≥ 420, Reading ≥ 380).'
    },
    {
      id: 'm900', lr: 900, l: 465, r: 435, sw: '170–180', time: 'ước tính 3–4 tháng sau mốc 2',
      title: 'Nâng cao',
      can: 'Sai không quá 15 câu toàn đề; còn dư 5–10 phút ở Reading để soát lại.',
      skills: ['Bẫy paraphrase và phương án “đúng nhưng không trả lời câu hỏi”', 'Part 5 dưới 15 giây/câu; Part 7 đọc lướt toàn đoạn rồi mới chọn', 'Từ vựng học thuật–kinh doanh ~2.500 từ, thành ngữ công sở', 'Nghe tốc độ 1.1–1.25×, chép chính tả đoạn dài'],
      exit: '3 đề thi thử liên tiếp ≥ 900; không phần nào dưới 85%.'
    },
    {
      id: 'm990', lr: 990, l: 495, r: 495, sw: '190–200', time: 'ước tính 3–6 tháng sau mốc 3',
      title: 'Tuyệt đối',
      can: 'Sai tối đa 2–3 câu mỗi phần (thang quy đổi cho phép), không sai do bất cẩn.',
      skills: ['Sổ lỗi đến mức từng câu: mỗi lỗi phải có quy tắc và ví dụ chống tái phạm', 'Luyện đề ETS mới nhất, phân tích 100% câu kể cả câu đúng', 'Quản lý thời gian chặt: Reading xong trong 65 phút', 'Duy trì độ chính xác khi mệt: làm 2 đề liên tiếp'],
      exit: 'Điểm chính thức 990 (hoặc 2 đề thi thử liên tiếp 990).'
    }
  ],

  phases: [
    {
      month: 1, weeks: '1–4', start: '2026-12-11', end: '2027-01-07',
      focus: 'Khóa lỗi nền & Nạp từ vựng cốt lõi',
      outputs: [
        'Hết lỗi chia động từ sau trợ động từ (didn\'t/can\'t/will + V0) và thuộc 40 động từ bất quy tắc hay dùng.',
        'Thuộc 400 cụm từ vựng TOEIC cơ bản (văn phòng, nhân sự, lịch trình).',
        'Nghe bắt ý tốt Part 1–2; viết được câu mô tả tranh hoàn chỉnh (Writing Q1–5).'
      ]
    },
    {
      month: 2, weeks: '5–8', start: '2027-01-08', end: '2027-02-04',
      focus: 'Tăng tốc Nghe – Đọc & Mở rộng câu Nói',
      outputs: [
        'Hoàn thành trọn bộ 6 chuyên đề ngữ pháp ăn điểm Part 5.',
        'Đọc hiểu được email/thông báo ngắn (Part 6 & Part 7 đơn).',
        'Nói trôi chảy 3–4 câu cho tình huống quen thuộc (Speaking Q1–4 và Q5–6).'
      ]
    },
    {
      month: 3, weeks: '9–12', start: '2027-02-05', end: '2027-03-04',
      note: 'Giai đoạn chuyển giao sau thi Tốt nghiệp T2',
      focus: 'Lắp khung phản xạ S&W & Luyện hội thoại dài',
      outputs: [
        'Luyện nghe hội thoại và bài nói ngắn (Part 3–4) với kỹ thuật đọc trước câu hỏi.',
        'Thuộc 5 khung mẫu viết email công việc (Writing Q6–7).',
        'Trả lời mượt câu hỏi dựa trên bảng biểu/lịch trình (Speaking Q8–10) và nêu ý kiến 30 giây theo công thức A-R-E (Speaking Q5–7).'
      ]
    },
    {
      month: 4, weeks: '13–16', start: '2027-03-05', end: '2027-04-01',
      focus: 'Luyện đề chuyên sâu & Chốt bài thi L&R',
      outputs: [
        'Giải 6–8 đề Full test L&R bấm giờ chuẩn 120 phút (mục tiêu chạm ngưỡng 650–750+).',
        'Viết được bài luận quan điểm 250–300 từ trong 30 phút (Writing Q8) và nói quan điểm 60 giây (Speaking Q11).',
        'Cuối Tuần 16: Thi chính thức đợt 1 (TOEIC Listening & Reading — mục tiêu 650–750+).'
      ]
    },
    {
      month: 5, weeks: '17–20', start: '2027-04-02', end: '2027-04-29',
      focus: 'Dồn toàn lực chốt Speaking & Writing',
      outputs: [
        'Luyện 8–10 bộ đề Full test S&W trên máy tính (80 phút/đề), bấm giờ chuẩn từng giây.',
        'Rà lỗi phát âm, tốc độ nói và cấu trúc email/luận.',
        'Cuối Tuần 20: Thi chính thức đợt 2 (TOEIC Speaking & Writing — mục tiêu 120–140+).'
      ]
    }
  ],

  /* Lịch mẫu 1 tuần — key là Date.getDay(): 0 = Chủ nhật … 6 = Thứ 7 */
  week: {
    1: {
      name: 'Thứ 2',
      ca1: 'Học 20 cụm từ vựng theo chủ đề + Làm 20 câu Reading Part 5 (ngữ pháp/từ vựng).',
      ca2: 'Luyện Speaking Q1–4: Đọc to đoạn văn (luyện phát âm đuôi) + Mô tả 3 bức tranh (ghi âm nghe lại).',
      time: 'Ca 1: Chiều (14:00–14:40)\nCa 2: Lồng ghép trên Lớp TA tối (19:30–21:00) hoặc tự luyện 20p trước lớp',
      note: 'Ghi âm lại bài mô tả tranh để tự soi lỗi phát âm âm cuối (-s, -ed, -t, -k).'
    },
    2: {
      name: 'Thứ 3',
      ca1: 'Luyện Listening Part 1 & 2 (30 câu) + Nhại giọng (Shadowing) 10 câu khó theo băng.',
      ca2: 'Luyện Writing Q1–5: Viết 10 câu hoàn chỉnh từ 2 từ cho sẵn + Sửa lỗi chia thì/giới từ.',
      time: 'Ca 1: Chiều (15:30–16:15)\nCa 2: Tối (19:30–20:10)',
      note: 'Kiểm tra kỹ quy tắc sau trợ động từ (didn\'t/can\'t/will + V0) khi viết câu.'
    },
    3: {
      name: 'Thứ 4',
      ca1: 'Học 20 cụm từ vựng mới + Làm 2 đoạn Reading Part 6 (điền từ vào đoạn văn).',
      ca2: 'Luyện Speaking Q5–7: Trả lời 3 câu hỏi ngắn (15–30 giây) theo khung A-R-E (ghi âm, tự chấm).',
      time: 'Ca 1: Chiều (14:00–14:40)\nCa 2: Lồng ghép trên Lớp TA tối (19:30–21:00)',
      note: 'A-R-E: Answer (Trả lời thẳng) – Reason (Lý do) – Example (Ví dụ ngắn).'
    },
    4: {
      name: 'Thứ 5',
      ca1: 'Luyện Listening Part 3 (3 đoạn hội thoại) + Tra cứu từ mới trong transcript.',
      ca2: 'Luyện Writing Q6–7: Viết 2 email phản hồi công việc (bấm giờ 10 phút/email).',
      time: 'Ca 1: Chiều (14:00–14:40)\nNghỉ 10p\nCa 2: Chiều (14:50–15:30)',
      note: 'Áp dụng đúng 5 khung mẫu email công việc (hỏi thông tin, phản hồi khiếu nại, xác nhận lịch).'
    },
    5: {
      name: 'Thứ 6',
      ca1: 'Luyện Listening Part 4 (3 bài nói ngắn) + Làm 2 bài đọc đơn Reading Part 7.',
      ca2: 'Luyện Speaking Q8–10: Nhìn lịch trình/thông báo trong 45 giây và trả lời 3 câu hỏi nhanh.',
      time: 'Ca 1: Chiều (14:00–14:40)\nCa 2: Tối (19:30–21:00 trên lớp) hoặc cuối buổi chiều',
      note: 'Tập thói quen đọc lướt tiêu đề, ngày giờ, địa điểm và lưu ý (*) trong 45 giây đầu.'
    },
    6: {
      name: 'Thứ 7',
      ca1: 'Ôn tổng hợp 40 cụm từ vựng đã học trong tuần + Làm 2 bài đọc kép Reading Part 7.',
      ca2: '(Từ Tháng 3 trở đi) Luyện Writing Q8 (viết luận 30 phút) & Speaking Q11 (nói 60 giây).',
      ca2Early: 'Tháng 1–2: chưa cày Q8 & Q11 — củng cố 40 cụm từ vựng của tuần, tự đặt 5 câu với từ mới.',
      time: 'Ca 1: Chiều (14:00–14:40)\nCa 2: Chiều (14:50–15:35)',
      note: 'Tháng 1–2 chưa cần cày Q8 & Q11 nặng, tập trung nắm chắc 40 cụm từ vựng tuần.'
    },
    0: {
      name: 'Chủ nhật',
      ca1: 'Nghỉ ngơi hoàn toàn (Tháng 1–2) hoặc Thi thử 1 đề Full test bấm giờ (Tháng 3–5).',
      ca2: 'Chữa kỹ các câu làm sai trong đề thi thử và ghi sổ tay lỗi hay gặp.',
      time: 'Chiều Chủ nhật (chỉ áp dụng từ Tháng 3 trở đi)',
      note: 'Tháng 1–2 ưu tiên nghỉ ngơi trọn vẹn để phục hồi năng lượng cho tuần mới.'
    }
  },

  /* Bộ từ vựng khởi động: [cụm từ, nghĩa, chủ đề] — tự thêm cho đủ 400 */
  seedVocab: [
    ['submit a report', 'nộp báo cáo', 'Văn phòng'],
    ['meet the deadline', 'kịp hạn chót', 'Văn phòng'],
    ['office supplies', 'văn phòng phẩm', 'Văn phòng'],
    ['make copies', 'photo tài liệu', 'Văn phòng'],
    ['file cabinet', 'tủ đựng hồ sơ', 'Văn phòng'],
    ['out of the office', 'vắng mặt ở văn phòng', 'Văn phòng'],
    ['conference room', 'phòng họp', 'Văn phòng'],
    ['staff meeting', 'cuộc họp nhân viên', 'Văn phòng'],
    ['take notes', 'ghi chép', 'Văn phòng'],
    ['hand out documents', 'phát tài liệu', 'Văn phòng'],
    ['be in charge of', 'phụ trách', 'Văn phòng'],
    ['attach a file', 'đính kèm tệp', 'Văn phòng'],
    ['place an order', 'đặt hàng', 'Văn phòng'],
    ['forward an email', 'chuyển tiếp email', 'Văn phòng'],
    ['job opening', 'vị trí đang tuyển', 'Nhân sự'],
    ['apply for a position', 'ứng tuyển một vị trí', 'Nhân sự'],
    ['job applicant', 'người ứng tuyển', 'Nhân sự'],
    ['submit a résumé', 'nộp sơ yếu lý lịch', 'Nhân sự'],
    ['conduct an interview', 'tiến hành phỏng vấn', 'Nhân sự'],
    ['hire new employees', 'tuyển nhân viên mới', 'Nhân sự'],
    ['be promoted to', 'được thăng chức lên', 'Nhân sự'],
    ['performance review', 'đánh giá hiệu suất', 'Nhân sự'],
    ['employee benefits', 'phúc lợi nhân viên', 'Nhân sự'],
    ['training session', 'buổi đào tạo', 'Nhân sự'],
    ['annual leave', 'nghỉ phép năm', 'Nhân sự'],
    ['qualified candidate', 'ứng viên đủ năng lực', 'Nhân sự'],
    ['job description', 'bản mô tả công việc', 'Nhân sự'],
    ['work overtime', 'làm thêm giờ', 'Nhân sự'],
    ['reschedule a meeting', 'dời lịch họp', 'Lịch trình'],
    ['postpone until', 'hoãn đến', 'Lịch trình'],
    ['ahead of schedule', 'sớm hơn kế hoạch', 'Lịch trình'],
    ['behind schedule', 'chậm tiến độ', 'Lịch trình'],
    ['make an appointment', 'đặt lịch hẹn', 'Lịch trình'],
    ['confirm a reservation', 'xác nhận đặt chỗ', 'Lịch trình'],
    ['business trip', 'chuyến công tác', 'Lịch trình'],
    ['flight itinerary', 'lịch trình chuyến bay', 'Lịch trình'],
    ['be scheduled to', 'được lên lịch để', 'Lịch trình'],
    ['at your earliest convenience', 'sớm nhất khi bạn có thể', 'Lịch trình'],
    ['time slot', 'khung giờ', 'Lịch trình'],
    ['call off', 'hủy bỏ', 'Lịch trình']
  ],

  /* 40 động từ bất quy tắc hay dùng: [V0, V2, V3, nghĩa] */
  verbs: [
    ['be', 'was/were', 'been', 'thì, là, ở'], ['have', 'had', 'had', 'có'],
    ['do', 'did', 'done', 'làm'], ['go', 'went', 'gone', 'đi'],
    ['come', 'came', 'come', 'đến'], ['get', 'got', 'got/gotten', 'nhận, lấy'],
    ['make', 'made', 'made', 'làm, tạo ra'], ['take', 'took', 'taken', 'cầm, lấy'],
    ['give', 'gave', 'given', 'cho, đưa'], ['see', 'saw', 'seen', 'nhìn thấy'],
    ['know', 'knew', 'known', 'biết'], ['think', 'thought', 'thought', 'nghĩ'],
    ['say', 'said', 'said', 'nói'], ['tell', 'told', 'told', 'kể, bảo'],
    ['find', 'found', 'found', 'tìm thấy'], ['leave', 'left', 'left', 'rời đi'],
    ['send', 'sent', 'sent', 'gửi'], ['buy', 'bought', 'bought', 'mua'],
    ['pay', 'paid', 'paid', 'trả tiền'], ['bring', 'brought', 'brought', 'mang đến'],
    ['build', 'built', 'built', 'xây dựng'], ['begin', 'began', 'begun', 'bắt đầu'],
    ['choose', 'chose', 'chosen', 'chọn'], ['drive', 'drove', 'driven', 'lái xe'],
    ['write', 'wrote', 'written', 'viết'], ['speak', 'spoke', 'spoken', 'nói'],
    ['meet', 'met', 'met', 'gặp'], ['hold', 'held', 'held', 'tổ chức, cầm'],
    ['keep', 'kept', 'kept', 'giữ'], ['lead', 'led', 'led', 'dẫn dắt'],
    ['lose', 'lost', 'lost', 'mất, thua'], ['spend', 'spent', 'spent', 'tiêu, dành'],
    ['sell', 'sold', 'sold', 'bán'], ['run', 'ran', 'run', 'chạy, điều hành'],
    ['set', 'set', 'set', 'đặt, thiết lập'], ['put', 'put', 'put', 'đặt, để'],
    ['rise', 'rose', 'risen', 'tăng lên'], ['grow', 'grew', 'grown', 'phát triển'],
    ['understand', 'understood', 'understood', 'hiểu'], ['become', 'became', 'become', 'trở thành']
  ],

  /* 5 khung mẫu email công việc (Writing Q6–7) */
  emails: [
    {
      title: '1. Hỏi thông tin',
      body: 'Dear Mr./Ms. [Name],\n\nI am writing to ask for some information about [topic].\nFirst, could you tell me [question 1]?\nIn addition, I would like to know [question 2].\nFinally, is it possible to [request]?\n\nThank you in advance for your help. I look forward to hearing from you.\n\nBest regards,\n[Your name]'
    },
    {
      title: '2. Phản hồi khiếu nại',
      body: 'Dear Mr./Ms. [Name],\n\nThank you for contacting us about [problem]. I am very sorry for the inconvenience this has caused.\nThe problem happened because [reason].\nTo solve it, we will [solution 1]. We will also [solution 2 / discount / refund].\n\nWe truly value your business. Please let me know if there is anything else I can do.\n\nSincerely,\n[Your name]'
    },
    {
      title: '3. Xác nhận lịch',
      body: 'Dear Mr./Ms. [Name],\n\nI am writing to confirm our [meeting/appointment] on [day, date] at [time].\nThe meeting will take place in [location].\nPlease bring [documents/items] with you.\nIf this time is not convenient for you, please let me know by [deadline].\n\nI look forward to seeing you.\n\nBest regards,\n[Your name]'
    },
    {
      title: '4. Đưa ra đề xuất / gợi ý',
      body: 'Dear [Name],\n\nThank you for your email about [topic]. I would be happy to give you some suggestions.\nFirst, I suggest that you [suggestion 1] because [reason].\nSecond, you might want to [suggestion 2].\nLastly, it would be a good idea to [suggestion 3].\n\nI hope this helps. Feel free to contact me if you have any questions.\n\nBest regards,\n[Your name]'
    },
    {
      title: '5. Thông báo thay đổi & xin lỗi',
      body: 'Dear [team/customers],\n\nI am writing to let you know that [event] has been changed.\nUnfortunately, due to [reason], it will now take place on [new date/time] in [new place].\nWe apologize for any inconvenience this may cause.\nIf you have any questions, please contact [person] at [phone/email].\n\nThank you for your understanding.\n\nSincerely,\n[Your name]'
    }
  ]
};
