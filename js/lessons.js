'use strict';
/* Giáo trình: công thức (rule) xen kẽ bài tập (quiz). month = tháng trong lộ trình nên học.
   practice = link luyện thêm sau bài học. */
window.LESSONS = [
  /* ===================== THÁNG 1 ===================== */
  {
    id: 'aux-v0', month: 1, skill: 'Ngữ pháp nền', title: 'Khóa lỗi: Trợ động từ + V0', practice: [['Part 5', '#/read?part=5'], ['Writing Q1–5', '#/write?q=1']],
    blocks: [
      { rule: 'Công thức vàng', formula: 'do / does / did (not) + V0\ncan / could / will / would / should / may / might / must + V0\nto + V0', examples: ['She didn\'t go to the meeting. (KHÔNG: didn\'t went)', 'He can speak Japanese. (KHÔNG: can speaks)'], tip: 'Sau trợ động từ, động từ chính LUÔN ở dạng nguyên mẫu: không -s, không -ed, không V2.' },
      { q: 'The manager didn\'t ______ the email yesterday.', options: ['sent', 'send', 'sends', 'sending'], answer: 1, why: 'didn\'t + V0 → send. "yesterday" đã được thể hiện qua "did".' },
      { q: 'Ms. Kim can ______ three languages fluently.', options: ['speaks', 'speak', 'spoke', 'speaking'], answer: 1, why: 'can + V0.' },
      { rule: 'Ngôi 3 số ít — hiện tại đơn', formula: 'He / She / It / danh từ số ít + V-s/es\nHe / She / It + does not (doesn\'t) + V0', examples: ['The store opens at 9 a.m.', 'The store doesn\'t open on Sundays.'], tip: 'Đã có does/doesn\'t thì động từ chính bỏ -s.' },
      { q: 'The shuttle bus ______ every 20 minutes.', options: ['run', 'runs', 'running', 'to run'], answer: 1, why: 'Chủ ngữ số ít + hiện tại đơn (every 20 minutes) → runs.' },
      { q: 'The printer doesn\'t ______ properly.', options: ['works', 'worked', 'work', 'working'], answer: 2, why: 'doesn\'t + V0.' },
      { rule: 'Mở rộng: khuyết thiếu + be/have', formula: 'must / should / will + be + V3   → bị động\nshould have + V3   → lẽ ra nên (đã không làm)\nwill be + V-ing   → tương lai tiếp diễn', examples: ['The report must be submitted by Friday.', 'You should have called the client.'] },
      { q: 'All forms must be ______ by the end of the day.', options: ['complete', 'completing', 'completed', 'completes'], answer: 2, why: 'must be + V3 (bị động: đơn được hoàn thành).' },
      { q: 'Chọn câu ĐÚNG:', options: ['She didn\'t went to work.', 'She doesn\'t goes to work.', 'She didn\'t go to work.', 'She can goes to work.'], answer: 2, why: 'did/does/can + V0.' }
    ]
  },
  {
    id: 'irregular', month: 1, skill: 'Ngữ pháp nền', title: 'Quá khứ đơn & 40 động từ bất quy tắc', practice: [['40 động từ', '#/resources'], ['Part 5', '#/read?part=5']],
    blocks: [
      { rule: 'Ba dạng câu quá khứ đơn', formula: 'Khẳng định: S + V2 / V-ed\nPhủ định:  S + did not + V0\nNghi vấn:  Did + S + V0 ?\nDấu hiệu: yesterday, last week/month, ago, in 2020', examples: ['We signed the contract two days ago.', 'Did the courier deliver the package?'] },
      { q: 'We ______ the contract two days ago.', options: ['sign', 'signed', 'have signed', 'signing'], answer: 1, why: '"two days ago" → quá khứ đơn.' },
      { q: 'Did the courier ______ the package?', options: ['delivered', 'deliver', 'delivers', 'delivering'], answer: 1, why: 'Did + S + V0.' },
      { rule: 'Học bất quy tắc theo NHÓM', formula: 'A-A-A: put–put–put, set, cut, cost, let\nA-B-B: send–sent–sent, buy–bought, meet–met, leave–left, build–built\nA-B-C: take–took–taken, write–wrote–written, choose–chose–chosen, rise–rose–risen', tip: 'Mỗi ngày tự kiểm tra 10 động từ ở mục Khung mẫu S&W (chế độ ẩn V2/V3).' },
      { q: 'The company ______ a new branch in Da Nang last year.', options: ['builded', 'built', 'build', 'has build'], answer: 1, why: 'build – built – built.' },
      { q: 'Mr. Lee has ______ the new budget.', options: ['wrote', 'write', 'written', 'writing'], answer: 2, why: 'has + V3: write – wrote – written.' },
      { q: 'Last month, sales ______ by 10 percent.', options: ['rised', 'rose', 'risen', 'rise'], answer: 1, why: 'rise – rose – risen; "last month" → V2.' }
    ]
  },
  {
    id: 'word-forms', month: 1, skill: 'Part 5–6', title: 'Từ loại — nhận diện bằng đuôi & vị trí', practice: [['Part 5', '#/read?part=5']],
    blocks: [
      { rule: 'Đuôi từ', formula: 'Danh từ: -tion, -sion, -ment, -ness, -ity, -ance/-ence, -er/-or, -ee\nTính từ: -ful, -less, -able/-ible, -ive, -ous, -al, -ic\nTrạng từ: tính từ + -ly (carefully, quickly)\nĐộng từ: -ize, -ify, -en (finalize, clarify, widen)' },
      { q: 'Từ nào là DANH TỪ?', options: ['develop', 'developmental', 'development', 'developed'], answer: 2, why: '-ment là đuôi danh từ.' },
      { rule: 'Vị trí quyết định từ loại', formula: 'a/an/the/my/your + (ADJ) + N\nbe / become / seem / remain + ADJ\nADV + V   hoặc   V + O + ADV\nbe + ADV + V-ing/V3   (is rapidly growing)\nADV + ADJ   (extremely popular)', tip: 'Làm Part 5 câu từ loại: KHÔNG cần dịch nghĩa — chỉ nhìn từ đứng trước và sau chỗ trống.' },
      { q: 'The ______ of the new system took two weeks.', options: ['install', 'installed', 'installation', 'installs'], answer: 2, why: 'the + ___ + of → danh từ.' },
      { q: 'Sales have increased ______ this quarter.', options: ['significant', 'significance', 'significantly', 'signify'], answer: 2, why: 'Bổ nghĩa cho động từ "increased" → trạng từ.' },
      { q: 'The hotel staff were extremely ______.', options: ['help', 'helpful', 'helpfully', 'helpfulness'], answer: 1, why: 'were + extremely + ADJ.' },
      { rule: 'Bẫy danh từ chỉ NGƯỜI vs VẬT', formula: 'employee (nhân viên) / employer (chủ) / employment (việc làm)\napplicant (người nộp) / application (đơn)\nattendee (người dự) / attendance (sự tham dự)\nsupervisor (người giám sát) / supervision (sự giám sát)' },
      { q: 'All ______ must register at the front desk.', options: ['attend', 'attendance', 'attendees', 'attended'], answer: 2, why: '"must register" → chủ ngữ phải là người → attendees.' }
    ]
  },
  {
    id: 'part1', month: 1, skill: 'Listening', title: 'Part 1: Công thức mô tả tranh & bẫy âm', practice: [['Listening Part 1', '#/listen?part=1']],
    blocks: [
      { rule: 'Tranh có người', formula: 'S + is/are + V-ing + (O) + nơi chốn\nA woman is typing on a keyboard.', tip: 'Tập trung vào HÀNH ĐỘNG đang diễn ra. Loại đáp án nói về hành động người trong tranh không làm.' },
      { q: 'Tranh: Một người đàn ông đang xếp hộp lên kệ. Chọn câu đúng:', options: ['He\'s opening a box.', 'He\'s placing boxes on a shelf.', 'He\'s carrying a ladder.', 'He\'s shopping for boxes.'], answer: 1, why: 'Đúng hành động: placing boxes on a shelf.' },
      { rule: 'Tranh vật / không người', formula: 'has/have been + V3   → trạng thái đã xong (Chairs have been arranged.)\nis/are being + V3   → CÓ người đang làm (A table is being cleaned.)\nThere is/are + N + nơi chốn', tip: 'Tranh KHÔNG có người mà đáp án dùng "is being + V3" → gần như chắc chắn SAI.' },
      { q: 'Tranh: Bàn trống, có vài cái cốc trên bàn, không có người.', options: ['Cups are being washed.', 'Some cups have been left on the table.', 'A woman is setting the table.', 'The table is being moved.'], answer: 1, why: 'Không có người → dùng has/have been + V3.' },
      { rule: 'Bẫy âm gần giống', formula: 'walk/work · copy/coffee · file/pile · lamp/ramp · sheet/seat · rain/train', tip: 'Đáp án chứa từ phát âm gần giống đồ vật trong tranh thường là bẫy.' },
      { q: 'Tranh: Một người đang pha cà phê. Đáp án nào là BẪY âm?', options: ['She\'s making coffee.', 'She\'s making a copy.', 'She\'s holding a cup.', 'She\'s standing at a counter.'], answer: 1, why: 'copy nghe giống coffee.' }
    ]
  },
  {
    id: 'part2', month: 1, skill: 'Listening', title: 'Part 2: Từ để hỏi quyết định đáp án', practice: [['Listening Part 2', '#/listen?part=2']],
    blocks: [
      { rule: 'Bắt chữ ĐẦU câu hỏi', formula: 'When → thời gian (at 9, next week, not until Friday)\nWhere → nơi chốn (in the cabinet, at the front desk)\nWho → người / chức danh / phòng ban\nWhy → Because… / To + V / lý do ngầm\nHow long → khoảng thời gian · How much → giá · How often → tần suất', tip: 'Ghi nhanh 1 chữ (W, Wh, H) ra nháp ngay khi nghe câu hỏi.' },
      { q: 'Q: Where is the staff meeting being held?', options: ['At 3 o\'clock.', 'In the main conference room.', 'Mr. Lee will lead it.'], answer: 1, why: 'Where → nơi chốn.' },
      { q: 'Q: How often do you visit the factory?', options: ['About twice a month.', 'For two hours.', 'By car.'], answer: 0, why: 'How often → tần suất.' },
      { rule: '4 bẫy kinh điển', formula: '1) Lặp lại từ trong câu hỏi (meeting → meeting room) → thường SAI\n2) Trả lời Yes/No cho câu hỏi WH → SAI\n3) Từ đồng âm / gần âm (copy/coffee)\n4) Trả lời vòng: "I\'m not sure", "Let me check", "Ask Mr. Kim" → thường ĐÚNG' },
      { q: 'Q: Who is going to approve the budget?', options: ['Yes, it was approved.', 'I think the director will.', 'The budget is large.'], answer: 1, why: 'A trả lời Yes cho câu WH; C lặp từ "budget".' },
      { q: 'Q: When will the new printer arrive?', options: ['It prints in color.', 'I haven\'t heard yet.', 'At the printer.'], answer: 1, why: 'Câu trả lời vòng "chưa nghe tin" là đáp án đúng điển hình.' }
    ]
  },
  {
    id: 'w-sentence', month: 1, skill: 'Writing', title: 'Writing Q1–5: Một câu ăn trọn 3/3', practice: [['Writing Q1–5', '#/write?q=1']],
    blocks: [
      { rule: 'Khung câu', formula: 'Chủ ngữ + is/are + V-ing + tân ngữ + nơi chốn\n(+ while / because / so / before / after + mệnh đề)\n→ Dùng ĐỦ 2 từ · đúng ngữ pháp · đúng 1 câu · khớp tranh', examples: ['deliver / package → A courier is delivering a package to the office.'], tip: 'Được đổi dạng từ (deliver → delivering) nhưng không đổi sang từ khác.' },
      { rule: 'Từ nối hay gặp', formula: 'because + mệnh đề   |   because of + danh từ\nwhile + S + V-ing   |   so + mệnh đề kết quả\nin front of / next to / behind + the + N' },
      { q: 'Words: because / rain — câu nào ĐÚNG?', options: ['People carry umbrellas because rain.', 'People are carrying umbrellas because it is raining.', 'Because of it is raining, people carry umbrella.', 'People are carry umbrellas because the rain.'], answer: 1, why: 'because + mệnh đề đầy đủ (it is raining).' },
      { q: 'Words: while / talk', options: ['A man is reading while his colleagues are talking.', 'A man reading while talk.', 'While talk, a man reads.', 'A man is read while they talking.'], answer: 0, why: 'Hai mệnh đề đầy đủ, nối bằng while.' },
      { q: 'Words: in front of / building', options: ['Some cars is parked in front of building.', 'Some cars are parked in front of the building.', 'Some car parking in front of the building.', 'Cars parks in front of the building.'], answer: 1, why: 'cars → are; cần mạo từ "the building".' }
    ]
  },

  /* ===================== THÁNG 2 ===================== */
  {
    id: 'tenses', month: 2, skill: 'Part 5–6', title: 'Chuyên đề 2: Thì động từ — dấu hiệu nhận biết', practice: [['Part 5', '#/read?part=5']],
    blocks: [
      { rule: 'Bảng dấu hiệu', formula: 'Hiện tại đơn: every, usually, always → V(s/es)\nHiện tại tiếp diễn: now, currently, at the moment → am/is/are + V-ing\nHiện tại hoàn thành: since, for, already, yet, recently, so far → has/have + V3\nQuá khứ đơn: yesterday, last, ago, in 2020 → V2\nTương lai: tomorrow, next, soon, upcoming → will + V0\nQuá khứ hoàn thành: by the time / before + quá khứ → had + V3' },
      { q: 'So far, the team ______ three new clients.', options: ['signs', 'signed', 'has signed', 'will sign'], answer: 2, why: '"So far" → hiện tại hoàn thành.' },
      { q: 'The CEO ______ the new office next Monday.', options: ['visited', 'has visited', 'will visit', 'visiting'], answer: 2, why: '"next Monday" → tương lai.' },
      { q: 'At the moment, the technicians ______ the system.', options: ['update', 'updated', 'are updating', 'have updated'], answer: 2, why: '"At the moment" → hiện tại tiếp diễn.' },
      { rule: 'Mệnh đề thời gian / điều kiện', formula: 'When / Before / After / As soon as / Once / If + HIỆN TẠI ĐƠN, … will + V0\n(KHÔNG dùng will trong mệnh đề when/if)' },
      { q: 'As soon as the shipment ______, we will call you.', options: ['arrives', 'will arrive', 'arrived', 'arriving'], answer: 0, why: 'Mệnh đề thời gian dùng hiện tại đơn thay cho tương lai.' },
      { q: 'By the time we arrived, the train ______.', options: ['already left', 'had already left', 'has already left', 'leaves'], answer: 1, why: 'Xảy ra trước một hành động quá khứ → had + V3.' }
    ]
  },
  {
    id: 'passive', month: 2, skill: 'Part 5–6', title: 'Chuyên đề 3: Bị động, To V / V-ing, phân từ', practice: [['Part 5', '#/read?part=5'], ['Part 6', '#/read?part=6']],
    blocks: [
      { rule: 'Bị động', formula: 'be + V3 (+ by …)\nis/are + V3 · was/were + V3 · has been + V3 · will be + V3 · must be + V3', tip: 'Dấu hiệu: chủ ngữ là VẬT không tự làm được, và sau chỗ trống KHÔNG có tân ngữ.' },
      { q: 'The results ______ next week.', options: ['will announce', 'will be announced', 'announcing', 'announced'], answer: 1, why: 'Kết quả "được" công bố → bị động tương lai.' },
      { q: 'Our products ______ in over 30 countries.', options: ['sell', 'are sold', 'selling', 'is selling'], answer: 1, why: 'Sản phẩm "được bán" → are sold.' },
      { rule: 'To V hay V-ing?', formula: '+ to V: plan, decide, hope, agree, offer, expect, want, need, would like, ask/encourage/allow sb\n+ V-ing: enjoy, avoid, consider, suggest, finish, recommend, mind, look forward to\nGiới từ (in, on, of, for, by, before, after) + V-ing' },
      { q: 'We look forward to ______ you at the conference.', options: ['see', 'seeing', 'to see', 'seen'], answer: 1, why: '"to" trong look forward to là giới từ → V-ing.' },
      { q: 'The company decided ______ a new branch.', options: ['open', 'opening', 'to open', 'opened'], answer: 2, why: 'decide + to V.' },
      { q: 'Please consider ______ our survey.', options: ['complete', 'completing', 'to complete', 'completed'], answer: 1, why: 'consider + V-ing.' },
      { rule: 'Phân từ làm tính từ', formula: 'V-ing: chủ động / gây ra (an exciting offer, the remaining items)\nV3: bị động / cảm nhận (the attached file, interested customers, qualified applicants)' },
      { q: 'Please review the ______ document before the meeting.', options: ['attach', 'attaching', 'attached', 'attachment'], answer: 2, why: 'Tài liệu "được đính kèm" → attached.' }
    ]
  },
  {
    id: 'prepositions', month: 2, skill: 'Part 5–6', title: 'Chuyên đề 4: Giới từ & cụm cố định', practice: [['Part 5', '#/read?part=5']],
    blocks: [
      { rule: 'Giới từ thời gian', formula: 'at + giờ (at 9 a.m.) · on + thứ/ngày (on Monday, on May 5) · in + tháng/năm/buổi (in May, in 2027)\nby + hạn chót (by Friday) · until + kéo dài đến (until 5 p.m.)\nfor + khoảng (for 3 years) · since + mốc (since 2019)\nwithin + trong vòng (within 30 days) · during + danh từ (during the meeting)' },
      { q: 'The store is closed ______ Sundays.', options: ['in', 'on', 'at', 'by'], answer: 1, why: 'on + thứ trong tuần.' },
      { q: 'Please submit the report ______ Friday.', options: ['until', 'by', 'since', 'during'], answer: 1, why: 'Hạn chót → by.' },
      { q: 'Refunds are available ______ 30 days of purchase.', options: ['within', 'since', 'until', 'at'], answer: 0, why: 'within + khoảng thời gian = trong vòng.' },
      { rule: 'Cụm cố định hay ra', formula: 'in charge of · responsible for · according to · due to + N · in addition to\non behalf of · in advance · prior to · regardless of · comply with · no later than' },
      { q: 'Ms. Park is responsible ______ hiring new staff.', options: ['of', 'for', 'to', 'with'], answer: 1, why: 'responsible for.' },
      { q: 'The flight was delayed ______ heavy fog.', options: ['because', 'due to', 'although', 'so'], answer: 1, why: 'Sau chỗ trống là cụm danh từ → due to.' }
    ]
  },
  {
    id: 'conjunctions', month: 2, skill: 'Part 5–6', title: 'Chuyên đề 5: Liên từ, giới từ hay trạng từ nối?', practice: [['Part 5', '#/read?part=5'], ['Part 6', '#/read?part=6']],
    blocks: [
      { rule: 'Nhìn phía SAU chỗ trống', formula: 'Liên từ + MỆNH ĐỀ (S + V): although, because, while, if, unless, once, as soon as\nGiới từ + DANH TỪ / V-ing: despite, in spite of, because of, due to, during\nTrạng từ nối (đầu câu + dấu phẩy): However, Therefore, In addition, As a result, Otherwise' },
      { q: '______ the delay, the event started on time.', options: ['Although', 'Despite', 'However', 'Because'], answer: 1, why: '"the delay" là danh từ → giới từ Despite.' },
      { q: '______ it was raining, the concert continued.', options: ['Despite', 'Although', 'Because of', 'However'], answer: 1, why: 'Mệnh đề + nghĩa tương phản → Although.' },
      { q: 'Sales fell last year. ______, the company hired more staff.', options: ['Because', 'However', 'Although', 'Despite'], answer: 1, why: 'Đầu câu, có dấu phẩy, nối 2 câu tương phản → However.' },
      { rule: 'Cặp liên từ', formula: 'both A and B · either A or B · neither A nor B · not only A but also B · whether A or B' },
      { q: 'The position requires ______ experience and a degree.', options: ['either', 'both', 'neither', 'whether'], answer: 1, why: 'both … and.' },
      { q: 'Applicants may apply either online ______ in person.', options: ['and', 'nor', 'or', 'but'], answer: 2, why: 'either … or.' }
    ]
  },
  {
    id: 'pronouns', month: 2, skill: 'Part 5–6', title: 'Chuyên đề 6: Đại từ & đại từ quan hệ', practice: [['Part 5', '#/read?part=5']],
    blocks: [
      { rule: 'Bảng đại từ', formula: 'Chủ ngữ: I, you, he, she, it, we, they\nTân ngữ: me, him, her, us, them\nSở hữu + N: my, his, her, our, their\nSở hữu đứng một mình: mine, his, hers, ours, theirs\nPhản thân: myself, himself … (by oneself = tự mình)' },
      { q: 'Please send ______ the updated file.', options: ['I', 'my', 'me', 'mine'], answer: 2, why: 'Sau động từ → tân ngữ me.' },
      { q: 'The final decision is ______ to make.', options: ['our', 'ours', 'us', 'we'], answer: 1, why: 'Đứng một mình, không có danh từ theo sau → ours.' },
      { rule: 'Đại từ quan hệ', formula: 'who → người (chủ ngữ) · whom → người (tân ngữ)\nwhich → vật · that → người/vật (không đứng sau dấu phẩy)\nwhose + N → sở hữu (the client whose order …)' },
      { q: 'The customer ______ order was delayed received a refund.', options: ['who', 'whose', 'which', 'whom'], answer: 1, why: 'Chỗ trống + danh từ "order" → whose.' },
      { q: 'The laptop ______ I bought last week is very fast.', options: ['who', 'whose', 'which', 'whom'], answer: 2, why: 'Vật → which.' }
    ]
  },
  {
    id: 'speaking-basic', month: 2, skill: 'Speaking', title: 'Speaking Q1–4: Đọc to & mô tả tranh', practice: [['Speaking Q1–2', '#/speak?q=1'], ['Speaking Q3–4', '#/speak?q=3']],
    blocks: [
      { rule: 'Đọc to (Q1–2)', formula: 'Ngắt hơi ở dấu phẩy và trước and / or\nLiệt kê: lên giọng ↗ các mục đầu, xuống giọng ↘ mục cuối: cooking ↗, painting ↗, and photography ↘\nNhấn từ khóa: số, tên riêng, tính từ\nPhát âm rõ âm cuối -s, -ed, -t, -k' },
      { q: 'Đuôi -ed trong "finished" đọc là:', options: ['/t/', '/d/', '/ɪd/'], answer: 0, why: 'Sau âm vô thanh (/ʃ/) → /t/.' },
      { q: 'Đuôi -ed trong "needed" đọc là:', options: ['/t/', '/d/', '/ɪd/'], answer: 2, why: 'Sau /t/ hoặc /d/ → /ɪd/.' },
      { q: 'Đuôi -ed trong "arrived" đọc là:', options: ['/t/', '/d/', '/ɪd/'], answer: 1, why: 'Sau âm hữu thanh (/v/) → /d/.' },
      { rule: 'Mô tả tranh 30 giây (Q3–4)', formula: '1) Tổng quan: This picture was taken in / at …\n2) Nhân vật chính: In the middle / On the left, a man is + V-ing …\n3) Chi tiết phụ: Next to him / In the background, there are …\n4) Cảm nhận: It seems like … / Everyone looks busy.' },
      { q: 'Câu mở đầu nào phù hợp nhất?', options: ['This picture was taken in a busy café.', 'I see picture.', 'Picture is café.', 'There is many people.'], answer: 0, why: 'Đúng khung tổng quan, đúng ngữ pháp.' }
    ]
  },

  /* ===================== THÁNG 3 ===================== */
  {
    id: 'part34', month: 3, skill: 'Listening', title: 'Part 3–4: Đọc trước câu hỏi & paraphrase', practice: [['Part 3', '#/listen?part=3'], ['Part 4', '#/listen?part=4']],
    blocks: [
      { rule: 'Đọc trước — đoán vị trí', formula: 'Trong lúc loa đọc hướng dẫn: đọc lướt 3 câu hỏi, gạch từ khóa\nCâu 1: chủ đề / mục đích → 1–2 câu đầu\nCâu 2: chi tiết → giữa bài\nCâu 3: "What will … do next / What is the listener asked to do" → cuối bài' },
      { q: 'Câu hỏi "What will the woman probably do next?" — thông tin thường nằm ở đâu?', options: ['Đầu bài', 'Giữa bài', 'Cuối bài', 'Không có trong bài'], answer: 2, why: 'Hành động tiếp theo luôn được nói ở cuối.' },
      { rule: 'Đáp án đúng thường PARAPHRASE', formula: 'out of order → not working\ncomplimentary → free\nreschedule → change the time\nlabel the boxes → put names on boxes\nshort-staffed → not enough employees' },
      { q: 'Bài nói: "Complimentary coffee is available." Đáp án tương ứng:', options: ['Coffee is on sale.', 'Free drinks are offered.', 'Coffee costs more.', 'The café is closed.'], answer: 1, why: 'complimentary = free; coffee → drinks.' },
      { q: 'Bài nói: "The printer is out of order again." Đáp án:', options: ['A printer is not working.', 'A printer was ordered.', 'Paper is out of stock.', 'An order is late.'], answer: 0, why: 'out of order = not working. Các đáp án khác lặp từ "order" để bẫy.' },
      { rule: 'Câu hỏi hàm ý', formula: 'Why does the man say, "…"? → nghe CẢ câu trước và sau câu trích; nghĩa phụ thuộc ngữ cảnh, không dịch từng chữ.' }
    ]
  },
  {
    id: 'email', month: 3, skill: 'Writing', title: 'Writing Q6–7: Công thức email 4 phần', practice: [['Writing Q6–7', '#/write?q=6']],
    blocks: [
      { rule: 'Khung 4 phần', formula: '1) Chào: Dear Ms. Hall,\n2) Mở: Thank you for your email about … / I am writing to …\n3) Thân: làm ĐỦ mọi nhiệm vụ đề yêu cầu, mỗi nhiệm vụ 1–2 câu, có First, / Second, / Also,\n4) Kết: I look forward to hearing from you. Best regards, [Tên]' },
      { rule: 'Câu mẫu theo nhiệm vụ', formula: 'Hỏi: Could you tell me …? / I was wondering if …?\nYêu cầu: Could you please …? / I would appreciate it if you could …\nĐề xuất: I suggest that we … / It would be a good idea to …\nThông tin: I would like to let you know that …\nVấn đề: Unfortunately, … / I was disappointed that …' },
      { q: 'Đề yêu cầu "make TWO requests". Câu nào là REQUEST chuẩn?', options: ['I like the desks.', 'Could you please deliver the desks before 10 a.m.?', 'The desks are brown.', 'I suggest a party.'], answer: 1, why: 'Could you please … là cấu trúc yêu cầu.' },
      { q: 'Câu nào SAI ngữ pháp?', options: ['I look forward to hearing from you.', 'I look forward to hear from you.', 'I would appreciate it if you could call me.', 'Could you tell me the price?'], answer: 1, why: 'look forward to + V-ing.' },
      { q: 'Đề: "Ask TWO questions". Bài chỉ có 1 câu hỏi — hệ quả?', options: ['Không sao', 'Bị trừ điểm vì thiếu nhiệm vụ', 'Được cộng điểm', 'Bị 0 điểm cả bài thi'], answer: 1, why: 'Thiếu nhiệm vụ là lỗi bị trừ nặng nhất ở Q6–7.' }
    ]
  },
  {
    id: 'speaking-are', month: 3, skill: 'Speaking', title: 'Speaking Q5–10: A-R-E & đọc bảng biểu', practice: [['Speaking Q5–7', '#/speak?q=5'], ['Speaking Q8–10', '#/speak?q=8']],
    blocks: [
      { rule: 'A-R-E', formula: 'Answer: trả lời thẳng, lặp lại ý câu hỏi\nReason: This is because … / The main reason is …\nExample: For example, last week I …\nQ5–6 (15 giây): A + R · Q7 (30 giây): A + R + E + kết' },
      { q: 'Q: "How often do you go to coffee shops?" Câu Answer tốt nhất:', options: ['Yes.', 'I go to coffee shops about twice a week, usually with my coworkers.', 'Coffee is good.', 'Because I like it.'], answer: 1, why: 'Câu đầy đủ, lặp lại ý câu hỏi, có thêm chi tiết.' },
      { rule: 'Q8–10 bảng biểu', formula: 'Q8: 2 thông tin đơn giản (địa điểm, giờ bắt đầu) → trả lời câu đầy đủ\nQ9: thường có THÔNG TIN SAI cần sửa: "Actually, …, not …" hoặc mục bị hủy\nQ10: liệt kê ≥ 2 mục theo thời gian: First, at … Then, at …' },
      { q: 'Q9: "The fee doesn\'t include lunch, right?" nhưng bảng ghi "lunch included". Mở đầu chuẩn:', options: ['Yes, right.', 'Actually, the fee does include lunch.', 'I don\'t know.', 'Lunch is food.'], answer: 1, why: 'Sửa thông tin sai một cách lịch sự với "Actually".' }
    ]
  },

  /* ===================== THÁNG 4 ===================== */
  {
    id: 'part7', month: 4, skill: 'Reading', title: 'Part 7: Chiến thuật đọc & quản lý thời gian', practice: [['Part 7', '#/read?part=7']],
    blocks: [
      { rule: 'Đọc câu hỏi TRƯỚC', formula: 'Gạch từ khóa: tên, số, ngày\n"Purpose / why written" → đọc 2–3 câu đầu\n"NOT true / NOT mentioned" → loại trừ từng đáp án\nBài kép/ba: câu cần ghép 2 văn bản thường là câu 2–4' },
      { q: 'Câu hỏi "What is the purpose of the email?" — đọc phần nào trước?', options: ['Cuối email', 'Phần đầu email', 'Chữ ký', 'Địa chỉ người gửi'], answer: 1, why: 'Mục đích thường nằm ở đoạn mở đầu.' },
      { rule: 'Phân bổ 75 phút Reading', formula: 'Part 5: ≤ 20 giây/câu (≈ 10–12 phút)\nPart 6: ≈ 8 phút\nPart 7: ≈ 55 phút — làm bài đơn trước, bài kép/ba sau\nKhông bỏ trống: hết giờ thì tô một đáp án bất kỳ' },
      { q: 'Part 5 nên làm xong trong khoảng:', options: ['5 phút', '10–12 phút', '25 phút', '40 phút'], answer: 1, why: '30 câu × ~20 giây.' }
    ]
  },
  {
    id: 'opinion', month: 4, skill: 'Writing & Speaking', title: 'Writing Q8 & Speaking Q11: Công thức nêu quan điểm', practice: [['Writing Q8', '#/write?q=8'], ['Speaking Q11', '#/speak?q=11']],
    blocks: [
      { rule: 'Khung 4 đoạn', formula: 'Mở: Some people think … In my opinion, … for two reasons.\nThân 1: First, … For example, …\nThân 2: Second, … In addition, … / Moreover, …\nKết: In conclusion, I believe … because …\nWriting Q8: 300+ từ, 4–5 đoạn · Speaking Q11: 60 giây ≈ 110–140 từ' },
      { q: 'Câu nêu quan điểm rõ ràng nhất:', options: ['Maybe some yes some no.', 'In my opinion, working from home is more productive for two main reasons.', 'Home is home.', 'I think about it.'], answer: 1, why: 'Có quan điểm + báo trước số lý do.' },
      { q: 'Từ nối dùng để đưa VÍ DỤ:', options: ['However', 'For instance', 'Therefore', 'Although'], answer: 1, why: 'For instance = For example.' },
      { rule: 'Phát triển 1 lý do thành 1 đoạn', formula: 'Câu chủ đề (lý do) → giải thích (This means that …) → ví dụ cá nhân (When I worked at …) → câu kết đoạn (Therefore, …)' },
      { q: 'Bài luận Q8 chỉ có 150 từ thì sao?', options: ['Vẫn đạt 5/5', 'Khó vượt 3/5 vì ý chưa phát triển đủ', 'Bị 0 điểm', 'Không ảnh hưởng'], answer: 1, why: 'Thang điểm Q8 đánh giá mức độ phát triển ý; 300+ từ là an toàn.' }
    ]
  }
];
