'use strict';
/* Ngân hàng bài luyện tập — nội dung tự biên soạn theo định dạng TOEIC (không phải đề ETS). */
/* Ghi công ảnh (Creative Commons, lấy qua Openverse/Flickr) — bắt buộc theo giấy phép CC BY / BY-SA. */
window.PHOTO_CREDITS = {"office-typing": {"by": "karpidis","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/8022405@N02/1385660419"},"bikes-wall": {"by": "Amsterdam free photos & pictures of the Dutch city","lic": "CC0","url": "https://www.flickr.com/photos/104736837@N03/11176613523"},"library-book": {"by": "freestocks.org","lic": "CC0","url": "https://www.flickr.com/photos/135396164@N05/31981589415"},"roof-workers": {"by": "CoCreatr","lic": "CC BY-SA 2.0","url": "https://www.flickr.com/photos/22746936@N02/5387532886"},"harbor": {"by": "Tony Fischer Photography","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/22714323@N06/3853143850"},"patio": {"by": "winecountrymedia","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/136394702@N02/23331977131"},"painting-wall": {"by": "eelke dekker","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/93472036@N00/4792766374"},"bench-newspaper": {"by": "Elvert Barnes","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/95413346@N00/511102904"},"subway-platform": {"by": "Diego3336","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/31018257@N00/9543434906"},"presentation": {"by": "Bytemarks","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/36521985736@N01/5131756723"},"carry-board": {"by": "gregor_y","lic": "CC BY-SA 2.0","url": "https://www.flickr.com/photos/96552722@N00/38130652"},"cooking-demo": {"by": "Port of San Diego","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/8123170@N06/8247667055"},"workshop": {"by": "ITU Pictures","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/42121221@N07/9025689028"},"bike-repair": {"by": "whiteafrican","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/18288598@N00/841578698"},"subway-station": {"by": "D-Stanley","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/79721788@N00/5063141553"},"park-bench": {"by": "R/DV/RS","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/8265353@N05/2446325509"},"handshake": {"by": "Rawpixel Ltd","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/147875007@N03/43972154720"},"two-laptops": {"by": "Burst","lic": "CC0","url": "https://stocksnap.io/photo/woman-typing-ADKMFBEAAF"},"chefs-stove": {"by": "Seattle Municipal Archives","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/24256351@N04/2692476103"},"rain-run": {"by": "kyeniz","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/31085717@N00/7883778700"},"mountain-photo": {"by": "Jocey K","lic": "CC BY-SA 2.0","url": "https://www.flickr.com/photos/48627921@N05/11166102194"},"apron-smile": {"by": "mendhak","lic": "CC BY-SA 2.0","url": "https://www.flickr.com/photos/69135870@N00/6061038723"},"bookshelf-reach": {"by": "CarbonNYC [in SF!]","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/15923063@N00/6128971589"},"hammer-worker": {"by": "MTAPhotos","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/61135621@N03/15429647544"},"conference-table": {"by": "jurvetson","lic": "CC BY 2.0","url": "https://www.flickr.com/photos/44124348109@N01/14371888987"},"train-arriving": {"by": "sjpowermac","lic": "Public Domain","url": "https://www.flickr.com/photos/41890311@N06/51410153906"}};

window.CONTENT = {
  /* ================= LISTENING ================= */
  listening: {
    p1: [ // Ảnh thật (Creative Commons). f = công thức/chiến lược, why = vì sao các đáp án nhiễu sai
      { photo: 'office-typing', scene: 'Một người phụ nữ ngồi tại bàn làm việc, gõ bàn phím laptop; trên bàn có chuột, cốc nước, điện thoại bàn.',
        options: ["She's talking on the telephone.", "She's typing on a keyboard.", "She's drinking from a glass.", "She's adjusting her chair."], answer: 1,
        f: 'Ảnh 1 người: S + is + V-ing + O → nhìn TAY người đó đang làm gì, rồi nghe động từ.',
        why: '(A) có điện thoại trong ảnh nhưng cô ấy không nghe máy: bẫy "vật có trong ảnh + động từ sai". (C) có cốc nước nhưng không uống. (D) không chỉnh ghế.' },
      { photo: 'bikes-wall', scene: 'Rất nhiều xe đạp dựng sát bức tường của một tòa nhà, không có người.',
        options: ['Some cyclists are riding along a path.', 'Some bicycles have been parked next to a building.', 'A wall is being painted.', 'Some bicycles are being repaired.'], answer: 1,
        f: 'Ảnh KHÔNG có người → loại mọi câu có người. Dùng: Vật + have/has been + V3 · Vật + is/are + V3 (trạng thái) · There is/are + N + vị trí.',
        why: '(A) không có ai đạp xe. (C)(D) "is/are being + V3" nghĩa là có người ĐANG làm việc đó, nên sai khi ảnh không có người.' },
      { photo: 'library-book', scene: 'Một bàn tay đang rút một cuốn sách (Shakespeare) ra khỏi kệ sách.',
        options: ["She's removing a book from a shelf.", "She's writing in a notebook.", 'Some books are stacked on the floor.', "She's closing a cabinet door."], answer: 0,
        f: 'Động từ "tay" hay gặp: reach for (với lấy) · pull / remove (rút ra) · place / put (đặt) · hold (cầm) · hand (đưa) · browse (lướt xem).',
        why: '(B) không viết gì. (C) sách xếp trên kệ chứ không chồng trên sàn: sai vị trí. (D) không có tủ nào đang đóng.' },
      { photo: 'roof-workers', scene: 'Hai công nhân đội mũ bảo hộ vàng đang lắp tấm pin mặt trời trên mái nhà; có giàn giáo và thang dựng bên cạnh.',
        options: ['Some workers are installing panels on a roof.', 'A ladder is lying on the ground.', 'The workers are taking off their helmets.', 'Some people are climbing down a hill.'], answer: 0,
        f: 'Trang phục: is wearing (đang mặc/đội, trạng thái) ≠ is putting on / taking off (hành động mặc vào/cởi ra) → bẫy cực hay gặp.',
        why: '(B) thang dựng đứng tựa vào giàn giáo, không nằm dưới đất. (C) họ đang đội mũ (wearing), không cởi (taking off). (D) không có đồi.' },
      { photo: 'harbor', scene: 'Bến cảng: nhiều thuyền neo đậu trên mặt nước, một cầu tàu dài vươn ra biển; phía trước là những chiếc ô vàng đang mở.',
        options: ['Some boats are docked in a harbor.', 'People are swimming in the water.', 'Umbrellas are being folded.', 'A bridge is being built over a river.'], answer: 0,
        f: 'Ảnh phong cảnh: chủ ngữ là VẬT + động từ trạng thái: be docked / be anchored (neo đậu) · extend into the water (vươn ra) · overlook (nhìn ra) · be lined up (xếp hàng).',
        why: '(B) không ai bơi. (C) ô đang mở, không ai gấp ("being + V3" cần người làm). (D) cầu tàu đã có sẵn, không đang được xây.' },
      { photo: 'patio', scene: 'Sân hiên nhà hàng ngoài trời: bàn ghế gỗ trống, các chiếc ô che nắng đều đang cụp lại.',
        options: ['Diners are seated at the tables.', 'Some umbrellas have been closed.', 'A waiter is wiping a table.', 'Chairs are stacked against a wall.'], answer: 1,
        f: 'Vật + have/has been + V3 = trạng thái ĐÃ xong (không cần có người). Phân biệt: are being + V3 = có người ĐANG làm.',
        why: '(A) bàn ghế trống (unoccupied). (C) không có nhân viên nào. (D) ghế đặt quanh bàn, không chồng lên nhau sát tường.' },
      { photo: 'painting-wall', scene: 'Một người phụ nữ dùng cây lăn sơn cán dài để sơn bức tường trắng, cạnh cửa sổ đang mở.',
        options: ["She's painting a wall with a roller.", "She's opening a window.", "She's mopping the floor.", "She's leaning against a door."], answer: 0,
        f: 'S + is + V-ing + O + with + DỤNG CỤ: painting with a roller · sweeping with a broom · cutting with a knife.',
        why: '(B) cửa đã mở sẵn, cô ấy không đang mở. (C) cây lăn sơn cán dài dễ nhầm với cây lau nhà: bẫy dụng cụ. (D) không dựa vào cửa.' },
      { photo: 'bench-newspaper', scene: 'Một người đàn ông mặc áo sơ mi trắng ngồi trên ghế dài đọc báo; phía sau có ô tô đậu.',
        options: ['A man is folding a jacket.', 'A man is reading a newspaper.', 'A man is getting into a car.', 'A man is painting a bench.'], answer: 1,
        f: 'Ngồi: is sitting on a bench / is seated · Đọc: is reading / looking at / reviewing a document.',
        why: '(A) không gấp áo. (C) có ô tô phía sau nhưng anh ấy không lên xe: vật ở nền ảnh là bẫy. (D) lặp từ "bench" nhưng sai hành động.' },
      { photo: 'subway-platform', scene: 'Sân ga tàu điện ngầm gần như vắng; một người phụ nữ đứng chờ cạnh đường ray, một đoàn tàu đang vào ga.',
        options: ['A woman is waiting on a platform.', 'Passengers are boarding a bus.', 'A train is being cleaned.', 'The platform is crowded with people.'], answer: 0,
        f: 'Nhà ga / sân bay: wait on a platform · board (lên tàu, xe) · get off (xuống) · The train is pulling into the station (đang vào ga).',
        why: '(B) bus ≠ train, và không ai đang lên xe. (C) không ai làm vệ sinh. (D) sân ga gần như vắng, nên "crowded" sai.' },
      { photo: 'presentation', scene: 'Một người đàn ông đứng thuyết trình cạnh màn chiếu; bàn phủ khăn trắng có micro và chai nước nhưng không ai ngồi.',
        options: ['A man is giving a presentation.', 'Some people are sitting at a table.', 'A man is setting up a projector screen.', 'Microphones are being packed into boxes.'], answer: 0,
        f: 'Thuyết trình: give a presentation · speak to an audience · address a group · point at a screen · gesture with his hand.',
        why: '(B) bàn không có ai ngồi. (C) màn chiếu đã dựng sẵn, không đang lắp. (D) micro đặt trên bàn, không ai đóng gói.' },
      { photo: 'carry-board', scene: 'Một công nhân đội mũ bảo hộ, đeo găng tay, cầm một tấm ván gỗ dài; phía sau là cần cẩu.',
        options: ["He's sawing a piece of wood.", "He's holding a wooden board.", "He's climbing a ladder.", "He's removing his gloves."], answer: 1,
        f: 'Bẫy CÙNG CHỦ ĐỀ: ảnh có gỗ → "sawing wood" nghe rất hợp nhưng sai hành động. Chỉ chọn câu khớp 100% với điều NHÌN THẤY.',
        why: '(A) không cưa. (C) không có thang. (D) anh ấy đang đeo găng (wearing), không tháo ra.' }
    ],
    p2: [ // type = dạng câu hỏi, f = công thức trả lời, why = vì sao các đáp án nhiễu sai
      { type: 'When', q: 'When does the training session begin?', options: ['In the main conference room.', 'At nine o\'clock tomorrow.', 'Yes, it was very useful.'], answer: 1,
        f: 'When → mốc THỜI GIAN: At + giờ / On + thứ / In + tháng / tomorrow, next week, not until…', why: '(A) trả lời Where. (C) Yes/No không dùng cho câu hỏi Wh-, lại sai thì (was).' },
      { type: 'Where', q: 'Where can I find the printer paper?', options: ['In the supply cabinet.', 'Print two copies, please.', 'It\'s not expensive.'], answer: 0,
        f: 'Where → NƠI CHỐN: In/On/At/Next to + nơi · hoặc gián tiếp: "Ask Ms. Lee." / "I just used the last of it."', why: '(B) bẫy lặp âm: printer → Print. (C) trả lời How much.' },
      { type: 'Who', q: 'Who is in charge of the new project?', options: ['Next Monday.', 'Ms. Kim from marketing.', 'It\'s a big project.'], answer: 1,
        f: 'Who → NGƯỜI: tên riêng · chức danh (the manager) · phòng ban (Accounting) · "I am." / "It hasn\'t been decided yet."', why: '(A) trả lời When. (C) bẫy lặp từ "project".' },
      { type: 'Why', q: 'Why was the meeting postponed?', options: ['The manager is out sick.', 'In room 302.', 'Yes, I\'ll be there.'], answer: 0,
        f: 'Why → LÝ DO: Because… / To + V / Due to + N · thường bỏ "Because", chỉ nêu lý do trực tiếp.', why: '(B) trả lời Where. (C) Yes/No sai dạng; "be there" liên tưởng tới meeting.' },
      { type: 'Lựa chọn (A or B)', q: 'Would you like some coffee or tea?', options: ['Yes, I did.', 'Tea would be great, thanks.', 'At the café downstairs.'], answer: 1,
        f: 'A or B? → chọn A · chọn B · "Either is fine" · "Neither" · đề xuất C. KHÔNG trả lời Yes/No.', why: '(A) Yes/No + sai thì. (C) bẫy liên tưởng coffee → café.' },
      { type: 'How long', q: 'How long will the renovation take?', options: ['About three weeks.', 'It\'s very long.', 'By bus.'], answer: 0,
        f: 'How long → KHOẢNG thời gian: For/About + số + days/weeks · "Until Friday". (How often → tần suất; How far → khoảng cách)', why: '(B) bẫy lặp "long" (dài) — câu hỏi hỏi thời gian. (C) trả lời How (phương tiện).' },
      { type: 'Phủ định (Didn\'t…?)', q: 'Didn\'t you submit the report yesterday?', options: ['Yes, I sent it in the afternoon.', 'The report is on sales.', 'Tomorrow is fine.'], answer: 0,
        f: 'Câu phủ định = câu Yes/No thường: bỏ "not" đi rồi trả lời. Yes = đã làm, No = chưa làm.', why: '(B) bẫy lặp "report". (C) sai thì (hỏi quá khứ, đáp tương lai).' },
      { type: 'Yêu cầu (Can you…?)', q: 'Can you help me move these boxes?', options: ['They\'re in the box.', 'Sure, where should they go?', 'I moved last year.'], answer: 1,
        f: 'Yêu cầu/Nhờ → Đồng ý: Sure / Of course / No problem (+ hỏi thêm) · Từ chối: Sorry, I\'m… + lý do.', why: '(A) lặp "box". (C) lặp "move" nhưng nghĩa khác (chuyển nhà).' },
      { type: 'Which', q: 'Which hotel are you staying at?', options: ['For three nights.', 'The one near the airport.', 'I stayed home.'], answer: 1,
        f: 'Which + N → "The one + mô tả" · "The + tính từ + one" · tên riêng.', why: '(A) trả lời How long. (C) lặp "stay" + sai thì.' },
      { type: 'Yes/No (Have…?)', q: 'Have the new employees received their ID cards?', options: ['They\'ll get them this afternoon.', 'Twelve new employees.', 'It\'s a credit card.'], answer: 0,
        f: 'Yes/No → đáp án đúng ở TOEIC thường là GIÁN TIẾP (không có Yes/No): "They\'ll get them…", "Not yet.", "I\'m not sure."', why: '(B) trả lời How many, lặp "new employees". (C) lặp "card".' },
      { type: 'Đề xuất phủ định (Shouldn\'t we…?)', q: 'Shouldn\'t we order more office supplies?', options: ['I already placed an order.', 'The office is on the fifth floor.', 'Yes, I supplied it.'], answer: 0,
        f: 'Shouldn\'t we…? = đề xuất → đồng ý / "I already did it" / nêu lý do không cần.', why: '(B) lặp "office". (C) lặp "supplies → supplied", vô nghĩa.' },
      { type: 'Câu trần thuật', q: 'The client wants to reschedule the meeting.', options: ['What time works for them?', 'It\'s a new schedule.', 'I met him yesterday.'], answer: 0,
        f: 'Câu trần thuật → khó nhất: đáp án thường là PHẢN HỒI hoặc HỎI LẠI để xử lý vấn đề.', why: '(B) lặp "schedule". (C) liên tưởng meeting → met.' },
      { type: 'How much', q: 'How much does the conference registration cost?', options: ['In Singapore.', 'It\'s two hundred dollars per person.', 'Last March.'], answer: 1,
        f: 'How much → GIÁ: $ + số · "It\'s free" · "It depends on…". (How many → số lượng)', why: '(A) trả lời Where. (C) trả lời When.' },
      { type: 'Yes/No (Is…?)', q: 'Is the cafeteria open on weekends?', options: ['Only on Saturdays.', 'I\'ll open the window.', 'It was delicious.'], answer: 0,
        f: 'Yes/No → trả lời gián tiếp mang thông tin: "Only on Saturdays" = Yes, nhưng chỉ thứ Bảy.', why: '(B) lặp "open" khác nghĩa. (C) liên tưởng cafeteria → delicious.' },
      { type: 'Đề xuất (Why don\'t we…?)', q: 'Why don\'t we take a taxi to the airport?', options: ['That\'s a good idea.', 'Because the flight was delayed.', 'At gate twelve.'], answer: 0,
        f: 'Why don\'t we/you…? = ĐỀ XUẤT (không phải hỏi lý do) → "Good idea / Sounds good / Sure" hoặc từ chối lịch sự.', why: '(B) bẫy kinh điển: thấy "Why" chọn "Because". (C) liên tưởng airport → gate.' },
      { type: 'Câu hỏi đuôi', q: 'You\'ve met our new director, haven\'t you?', options: ['Yes, at last week\'s conference.', 'The meeting room is directly ahead.', 'No, he hasn\'t.'], answer: 0,
        f: 'Câu hỏi đuôi (…, haven\'t you?) = câu Yes/No về "you" → "Yes, at…/No, not yet."', why: '(B) lặp âm director → directly. (C) sai chủ ngữ (hỏi "you", đáp "he").' },
      { type: 'Gián tiếp (Do you know…?)', q: 'Do you know where the nearest bank is?', options: ['Yes, it\'s two blocks down this street.', 'I deposited the check.', 'No, it isn\'t open.'], answer: 0,
        f: 'Do you know + Wh-…? → trọng tâm là từ Wh- phía sau (ở đây là WHERE) → trả lời nơi chốn.', why: '(B) liên tưởng bank → deposit/check. (C) không trả lời "where".' },
      { type: 'What', q: 'What time does the store close tonight?', options: ['At eight thirty.', 'It\'s close to the station.', 'I\'ll take the clothes.'], answer: 0,
        f: 'What + N (time/kind/size…) → nghe kỹ danh từ sau What: What time → giờ.', why: '(B) lặp âm close (đóng) /kloʊz/ ↔ close (gần) /kloʊs/. (C) lặp âm close → clothes.' },
      { type: 'How (cách thức)', q: 'How did you hear about the job opening?', options: ['From a friend who works here.', 'It opens at nine.', 'Yes, I heard it.'], answer: 0,
        f: 'How + V (cách thức) → By + V-ing / Through… / From + người/nguồn.', why: '(B) lặp "open". (C) Yes/No cho câu hỏi Wh-, lặp "hear".' },
      { type: 'Đề nghị (Would you like me to…?)', q: 'Would you like me to print the agenda for you?', options: ['Thanks, that would help.', 'The printer is new.', 'I liked it very much.'], answer: 0,
        f: 'Would you like me to…? / Shall I…? = đề nghị giúp → "Thanks, that would help" / "No thanks, I already…"', why: '(B) lặp âm print → printer. (C) lặp "like" khác nghĩa, sai thì.' }
    ],
    p3: [
      {
        lines: [
          ['W', 'Hi, I\'m calling about the apartment on Pine Street that was advertised online. Is it still available?'],
          ['M', 'Yes, it is. It\'s a two-bedroom unit on the third floor, and the rent includes water and internet.'],
          ['W', 'That sounds great. I work near the station, so the location is perfect. Could I see it this week?'],
          ['M', 'Sure. I\'m free on Thursday afternoon. Would four o\'clock work for you?'],
          ['W', 'Four is fine. I\'ll bring a copy of my employment letter too.']
        ],
        questions: [
          { q: 'Why is the woman calling?', options: ['To pay her rent', 'To ask about an apartment', 'To report a problem', 'To apply for a job'], answer: 1 },
          { q: 'What is included in the rent?', options: ['Parking', 'Furniture', 'Water and internet', 'Electricity'], answer: 2 },
          { q: 'What will the woman bring?', options: ['A letter from her employer', 'A deposit', 'A floor plan', 'A photo ID'], answer: 0 }
        ]
      },
      {
        lines: [
          ['M', 'Linda, the printer on our floor is out of order again. I need to print the handouts for this afternoon\'s presentation.'],
          ['W', 'The technician isn\'t coming until tomorrow. But you can use the one in the design department on the second floor.'],
          ['M', 'Do I need a special code for it?'],
          ['W', 'Yes, it\'s four, five, two, one. And make sure you print enough copies. Around thirty people signed up.']
        ],
        questions: [
          { q: 'What problem does the man mention?', options: ['A meeting was canceled', 'A printer is not working', 'A room is too small', 'A code is incorrect'], answer: 1 },
          { q: 'Where does the woman suggest going?', options: ['To the design department', 'To a copy shop', 'To the reception desk', 'To the technician\'s office'], answer: 0 },
          { q: 'How many people will attend the presentation?', options: ['About ten', 'About twenty', 'About thirty', 'About forty'], answer: 2 }
        ]
      },
      {
        lines: [
          ['W', 'Good morning, Harbor Hotel. How can I help you?'],
          ['M', 'Hello, I have a reservation for two nights starting Friday, but my flight has been changed. I\'ll arrive on Saturday instead.'],
          ['W', 'No problem. Could I have your name, please?'],
          ['M', 'It\'s David Chen.'],
          ['W', 'Thank you, Mr. Chen. I\'ve moved your check-in to Saturday. Since you\'ll now stay only one night, the total will be lower. I\'ll email you the updated confirmation.']
        ],
        questions: [
          { q: 'Why is the man calling?', options: ['To book a flight', 'To change a reservation', 'To ask for directions', 'To complain about a room'], answer: 1 },
          { q: 'When will the man arrive now?', options: ['On Thursday', 'On Friday', 'On Saturday', 'On Sunday'], answer: 2 },
          { q: 'What will the woman send?', options: ['A discount coupon', 'A map', 'An updated confirmation', 'A flight receipt'], answer: 2 }
        ]
      },
      {
        lines: [
          ['M', 'Sarah, have you looked at the sales figures for last quarter?'],
          ['W', 'Yes. Online sales went up fifteen percent, but sales in our stores dropped a little.'],
          ['M', 'I think we should hold a special promotion in the stores next month to bring customers back.'],
          ['W', 'Good idea. I\'ll prepare a budget proposal and send it to the director by Wednesday.']
        ],
        questions: [
          { q: 'What are the speakers discussing?', options: ['A hiring plan', 'Sales results', 'A new store location', 'A product design'], answer: 1 },
          { q: 'What does the man suggest?', options: ['Closing some stores', 'Hiring more staff', 'Holding a promotion', 'Selling products online'], answer: 2 },
          { q: 'What will the woman do by Wednesday?', options: ['Send a budget proposal', 'Meet with customers', 'Visit a store', 'Update the website'], answer: 0 }
        ]
      }
    ],
    p4: [
      {
        type: 'Thông báo nhà ga',
        text: 'Attention, passengers on train three-oh-five to Riverside. Due to a signal problem near Central Station, this train will depart about twenty minutes late. We apologize for the inconvenience. Passengers who need to make connections at Riverside should speak with a staff member at the information desk next to platform four. Complimentary coffee is available at the station café while you wait.',
        questions: [
          { q: 'What is the reason for the delay?', options: ['Bad weather', 'A signal problem', 'A missing crew member', 'Track repairs'], answer: 1 },
          { q: 'What should passengers with connections do?', options: ['Buy a new ticket', 'Go to platform two', 'Speak with a staff member', 'Call a hotline'], answer: 2 },
          { q: 'What is offered to passengers?', options: ['A free meal', 'A refund', 'Free coffee', 'A hotel room'], answer: 2 }
        ]
      },
      {
        type: 'Tin nhắn thoại',
        text: 'Hi, this is Maria from Greenfield Office Supplies, returning your call about your order of desk chairs. Unfortunately, the model you chose is out of stock until the end of the month. We do have a similar model in black that we could deliver this Friday at the same price. Please call me back at five five five, zero one eight two, to let me know which option you prefer.',
        questions: [
          { q: 'Why is the speaker calling?', options: ['To confirm a payment', 'To discuss an order', 'To schedule an interview', 'To advertise a sale'], answer: 1 },
          { q: 'What problem does the speaker mention?', options: ['A product is out of stock', 'A delivery was damaged', 'A price has increased', 'An address is wrong'], answer: 0 },
          { q: 'What does the speaker offer?', options: ['A discount', 'Free installation', 'A different model', 'An extended warranty'], answer: 2 }
        ]
      },
      {
        type: 'Trích đoạn cuộc họp',
        text: 'Good morning, everyone. Before we start, I\'d like to welcome Tom Becker, who joins our accounting team today. Tom has worked in finance for eight years. Now, the main topic of today\'s meeting is our move to the new office building in May. Each department will receive packing boxes next week. Please label every box with your name and department so the movers know where to take it.',
        questions: [
          { q: 'Who is Tom Becker?', options: ['A new employee', 'A client', 'A building manager', 'A mover'], answer: 0 },
          { q: 'What will happen in May?', options: ['A product launch', 'An office move', 'A training program', 'A budget review'], answer: 1 },
          { q: 'What are listeners asked to do?', options: ['Clean their desks', 'Label boxes', 'Attend a party', 'Submit a report'], answer: 1 }
        ]
      },
      {
        type: 'Quảng cáo',
        text: 'Are you looking for a quick and healthy lunch? Visit Fresh Bowl, now open on Main Street across from City Bank. We serve salads, soups and rice bowls made with local ingredients. During our opening week, customers who show a business card will receive twenty percent off any meal. We also offer free delivery to offices within two kilometers.',
        questions: [
          { q: 'What kind of business is being advertised?', options: ['A bank', 'A restaurant', 'A grocery store', 'A printing shop'], answer: 1 },
          { q: 'How can customers get a discount?', options: ['By showing a business card', 'By ordering online', 'By using a coupon', 'By visiting on weekends'], answer: 0 },
          { q: 'What service is offered to nearby offices?', options: ['Catering for events', 'Free delivery', 'Cooking classes', 'A loyalty card'], answer: 1 }
        ]
      }
    ]
  },

  /* ================= READING ================= */
  reading: {
    /* 6 chuyên đề ngữ pháp Part 5 */
    p5Topics: ['Từ loại', 'Thì động từ', 'Bị động & dạng động từ', 'Giới từ', 'Liên từ', 'Đại từ & đại từ quan hệ'],
    p5: [
      { q: 'The manager asked all employees ______ their timesheets by Friday.', options: ['submit', 'to submit', 'submitted', 'submitting'], answer: 1, topic: 'Bị động & dạng động từ', why: 'ask someone + to V0.' },
      { q: 'Ms. Lee has worked at the company ______ 2019.', options: ['for', 'since', 'during', 'at'], answer: 1, topic: 'Giới từ', why: 'since + mốc thời gian (2019); for + khoảng thời gian.' },
      { q: 'The new software is very ______ for tracking customer orders.', options: ['use', 'useful', 'usefully', 'usefulness'], answer: 1, topic: 'Từ loại', why: 'Sau be + very cần tính từ.' },
      { q: 'Please read the instructions ______ before installing the device.', options: ['careful', 'care', 'carefully', 'caring'], answer: 2, topic: 'Từ loại', why: 'Bổ nghĩa cho động từ "read" → trạng từ.' },
      { q: 'The conference room ______ by the cleaning staff every evening.', options: ['cleans', 'is cleaned', 'cleaning', 'has cleaning'], answer: 1, topic: 'Bị động & dạng động từ', why: 'Phòng "được" dọn + by → bị động hiện tại đơn.' },
      { q: '______ the weather was bad, the outdoor event was not canceled.', options: ['Because', 'Although', 'Despite', 'However'], answer: 1, topic: 'Liên từ', why: 'Hai vế trái ngược + theo sau là mệnh đề → Although (Despite + danh từ).' },
      { q: 'Mr. Park will review the contract and send ______ comments tomorrow.', options: ['he', 'him', 'his', 'himself'], answer: 2, topic: 'Đại từ & đại từ quan hệ', why: 'Trước danh từ "comments" cần tính từ sở hữu.' },
      { q: 'By the time the director arrived, the meeting ______.', options: ['already starts', 'has already started', 'had already started', 'will start'], answer: 2, topic: 'Thì động từ', why: 'Hành động xảy ra trước một hành động quá khứ → quá khứ hoàn thành.' },
      { q: 'Customers can return items within 30 days ______ they keep the receipt.', options: ['as long as', 'so that', 'even', 'because of'], answer: 0, topic: 'Liên từ', why: 'as long as = miễn là (điều kiện).' },
      { q: 'The marketing team ______ a new advertising campaign next month.', options: ['launched', 'will launch', 'has launched', 'launching'], answer: 1, topic: 'Thì động từ', why: '"next month" → tương lai.' },
      { q: 'All applications must be received no later ______ May 5.', options: ['than', 'to', 'from', 'by'], answer: 0, topic: 'Giới từ', why: 'Cụm cố định: no later than = không muộn hơn.' },
      { q: 'Ms. Tran was ______ to the position of sales manager last year.', options: ['promote', 'promoted', 'promoting', 'promotion'], answer: 1, topic: 'Bị động & dạng động từ', why: 'was + V3 (được thăng chức).' },
      { q: 'Neither the manager ______ her assistant was available for the call.', options: ['or', 'and', 'nor', 'but'], answer: 2, topic: 'Liên từ', why: 'Cặp liên từ: neither … nor.' },
      { q: 'Employees ______ wish to attend the workshop should register online.', options: ['who', 'which', 'whose', 'whom'], answer: 0, topic: 'Đại từ & đại từ quan hệ', why: 'Thay cho người, làm chủ ngữ cho "wish" → who.' },
      { q: 'The company has seen a significant ______ in sales this year.', options: ['increase', 'increased', 'increasingly', 'increases'], answer: 0, topic: 'Từ loại', why: 'a + tính từ + danh từ số ít.' },
      { q: 'If the shipment ______ late, we will contact the supplier.', options: ['arrive', 'arrives', 'will arrive', 'arrived'], answer: 1, topic: 'Thì động từ', why: 'Điều kiện loại 1: If + hiện tại đơn, will + V0.' },
      { q: 'The hotel is located ______ the train station and the city museum.', options: ['among', 'between', 'across', 'through'], answer: 1, topic: 'Giới từ', why: 'between A and B.' },
      { q: 'Please let me know if you need ______ information about the event.', options: ['addition', 'additional', 'additionally', 'add'], answer: 1, topic: 'Từ loại', why: 'Trước danh từ "information" cần tính từ.' },
      { q: 'The documents ______ you requested are attached to this email.', options: ['who', 'what', 'that', 'whose'], answer: 2, topic: 'Đại từ & đại từ quan hệ', why: 'Thay cho vật, làm tân ngữ → that/which.' },
      { q: 'Ms. Wong prefers to complete the budget report by ______.', options: ['she', 'her', 'hers', 'herself'], answer: 3, topic: 'Đại từ & đại từ quan hệ', why: 'by + đại từ phản thân = tự mình.' }
    ],
    p6: [
      {
        title: 'Email — Parking lot repairs',
        text: 'To: All staff\nSubject: Parking lot repairs\n\nPlease be aware that the east parking lot will be closed from Monday, June 3, [1] Friday, June 7. During this time, workers will repaint the lines and [2] the lighting. Employees may park in the west lot or at the City Center garage. [3] Parking passes for the garage can be picked up at the front desk. Thank you for your [4].',
        blanks: [
          { options: ['to', 'since', 'at', 'on'], answer: 0, why: 'Cụm from … to …' },
          { options: ['replaced', 'replace', 'replacing', 'replacement'], answer: 1, why: 'Song song với "repaint" sau "will" → V0.' },
          { options: ['The garage is a five-minute walk from our building.', 'The new lights were installed last year.', 'Our company was founded in 1990.', 'Please submit your timesheet.'], answer: 0, why: 'Câu chèn phải nối tiếp ý về bãi đỗ thay thế (garage).' },
          { options: ['understand', 'understanding', 'understood', 'understandable'], answer: 1, why: 'Sau tính từ sở hữu "your" cần danh từ.' }
        ]
      },
      {
        title: 'Thông báo — Brightway Fitness',
        text: 'Brightway Fitness is pleased to announce the opening of our second location on Oak Avenue. The new center [1] modern equipment, a swimming pool, and a café. To celebrate, we are offering new members a free month of classes. [2], members can use both locations at no extra cost. [3] Visit our website or stop by the front desk [4] more information.',
        blanks: [
          { options: ['feature', 'features', 'featuring', 'featured'], answer: 1, why: 'Chủ ngữ số ít "The new center" → động từ thêm -s.' },
          { options: ['In addition', 'However', 'Otherwise', 'Instead'], answer: 0, why: 'Bổ sung thêm một lợi ích → In addition.' },
          { options: ['This offer is valid until August 31.', 'Our first location closed last year.', 'The pool was too cold.', 'Thank you for applying for the position.'], answer: 0, why: 'Nối tiếp ý về ưu đãi cho hội viên mới.' },
          { options: ['at', 'for', 'with', 'by'], answer: 1, why: 'for more information = để biết thêm thông tin.' }
        ]
      }
    ],
    p7: [
      {
        title: 'Email — Interview schedule (bài đơn)',
        docs: ['From: Kevin Morris <kmorris@deltatech.com>\nTo: Anna Silva\nSubject: Interview schedule\n\nDear Ms. Silva,\n\nThank you for applying for the Customer Service Supervisor position at DeltaTech. We were impressed with your experience and would like to invite you to an interview on Tuesday, March 12, at 10:00 A.M. The interview will take place at our head office on Lake Road and will last about one hour. Please bring two forms of identification and a list of three references. If this time is not convenient, please reply to this email by Friday so that we can arrange another date.\n\nSincerely,\nKevin Morris, Human Resources'],
        questions: [
          { q: 'What is the purpose of the email?', options: ['To offer a job', 'To schedule an interview', 'To request a payment', 'To announce a new office'], answer: 1 },
          { q: 'What is Ms. Silva asked to bring?', options: ['A copy of her résumé', 'Identification and references', 'A completed application form', 'A letter from her manager'], answer: 1 },
          { q: 'What should Ms. Silva do if she cannot attend?', options: ['Call the head office', 'Reply by Friday', 'Visit the office on Lake Road', 'Contact her references'], answer: 1 }
        ]
      },
      {
        title: 'Notice — Westpark Tower (bài đơn)',
        docs: ['NOTICE TO ALL TENANTS — Westpark Tower\n\nThe building\'s water supply will be shut off on Saturday, October 5, from 8:00 A.M. to 2:00 P.M. so that plumbers can replace old pipes on floors 10 through 15. Restrooms on these floors will not be available. Tenants are encouraged to use the restrooms in the lobby during this time. We expect the work to be completed on schedule; however, any changes will be posted on the elevator screens. For questions, contact building management at extension 200.'],
        questions: [
          { q: 'Why will the water be shut off?', options: ['To clean the lobby', 'To replace pipes', 'To install new elevators', 'To test fire alarms'], answer: 1 },
          { q: 'Which floors are affected?', options: ['Floors 1 to 5', 'Floors 5 to 10', 'Floors 10 to 15', 'All floors'], answer: 2 },
          { q: 'Where will changes be announced?', options: ['On the building website', 'By email', 'On the elevator screens', 'At the front desk'], answer: 2 }
        ]
      },
      {
        title: 'Lịch hội thảo + Email (bài kép)',
        docs: [
          'Workshop Schedule — Small Business Week (Hall B)\n\nMonday 9:00 — Marketing on a Small Budget (Lisa Grant)\nTuesday 9:00 — Managing Cash Flow (Omar Haddad)\nWednesday 14:00 — Hiring Your First Employees (Grace Liu)\nThursday 14:00 — Building an Online Store (Peter Novak)\n\nRegistration: $30 per workshop or $100 for all four.',
          'To: events@smallbizweek.org\nFrom: Hannah Ortiz\nSubject: Registration\n\nHello,\nI would like to register for all of the workshops. I run a small bakery and want to start selling online, so Thursday\'s session is especially important to me. However, I have a delivery on Wednesday afternoon, so I may arrive late to that session. Is it possible to receive the presentation slides afterward?\n\nThank you,\nHannah Ortiz'
        ],
        questions: [
          { q: 'How much will Ms. Ortiz most likely pay?', options: ['$30', '$60', '$90', '$100'], answer: 3 },
          { q: 'Which session may Ms. Ortiz arrive late to?', options: ['Managing Cash Flow', 'Hiring Your First Employees', 'Building an Online Store', 'Marketing on a Small Budget'], answer: 1 },
          { q: 'What does Ms. Ortiz request?', options: ['A refund', 'A different room', 'Presentation slides', 'A discount for her staff'], answer: 2 }
        ]
      }
    ]
  },

  /* ================= SPEAKING ================= */
  speaking: {
    q1: [ // Read a text aloud — chuẩn bị 45s, đọc 45s
      'Welcome to Riverside Community Center. We offer classes in cooking, painting, and photography for people of all ages. Our fitness room is open from six in the morning until ten at night. To sign up for a class, please visit the front desk or register on our website. Thank you for choosing Riverside.',
      'Attention, shoppers. For the next two hours, all winter jackets, boots, and scarves are thirty percent off. You can find these items on the second floor, next to the elevators. Don\'t forget that members of our rewards program receive free delivery on all purchases over fifty dollars.',
      'Thank you for calling Atlas Travel. If you would like to book a flight, hotel, or rental car, please press one. For questions about an existing reservation, press two. To speak with one of our travel agents, please stay on the line, and your call will be answered shortly.',
      'In tonight\'s business report, we look at the growth of electric vehicles in the city. Over the past year, sales have doubled, and more charging stations have been installed in parking garages, shopping malls, and office buildings. Experts expect this trend to continue next year.'
    ],
    q3: [ // Describe a picture: chuẩn bị 45s, nói 30s (ảnh thật)
      { photo: 'cooking-demo', desc: 'Một đầu bếp áo trắng đang thái rau trên thớt; trên bàn inox có bát và nồi; phía sau một nhóm người đứng xem.',
        model: 'This picture was taken in a kitchen, probably during a cooking demonstration. In the middle of the picture, a chef in a white uniform is cutting some vegetables on a cutting board. In front of him, there are several metal bowls and a pot on the counter. In the background, a group of people are standing and watching him carefully. It seems like they are learning how to make a new dish.' },
      { photo: 'workshop', desc: 'Một buổi hội thảo: nhiều người ngồi quanh bàn, một người đàn ông áo sọc đang nói, những người khác lắng nghe; có giấy tờ và máy tính bảng trên bàn.',
        model: 'This is a picture of a workshop in a large room. In the foreground, several people are sitting around a table. A man in a striped shirt is talking, and the others are listening to him. There are some papers and a tablet on the table. In the background, I can see more people sitting at other tables near the big windows. Everyone looks focused, so I think they are discussing an important project.' },
      { photo: 'bike-repair', desc: 'Ngoài trời, trên đường đất: một cậu bé áo kẻ xanh ngồi xổm sửa xe đạp, một người đàn ông đứng giữ xe; xung quanh có vài xe đạp khác, phía sau là cây xanh.',
        model: 'This picture was taken outdoors, on a dirt road. In the middle of the picture, a boy in a blue checked shirt is squatting down and repairing a bicycle. Another man is standing next to him and holding the bicycle. There are a few other bicycles around them. In the background, there are many green trees. It looks like a small roadside repair shop.' },
      { photo: 'subway-station', desc: 'Ga tàu điện ngầm đông người: bên trái là đoàn tàu xanh–đỏ đang đỗ; hành khách đi dọc sân ga; phía trước là cầu thang có tay vịn gỗ.',
        model: 'This picture shows a busy subway station. On the left, a green and red train is stopped at the platform. Many passengers are walking along the platform, and some of them are carrying bags. In the foreground, there are some stairs with wooden railings. The ceiling is bright with many lights. It seems that a train has just arrived and people are heading to the exit.' },
      { photo: 'roof-workers', desc: 'Hai công nhân đội mũ vàng lắp tấm pin mặt trời trên mái nhà; giàn giáo và thang dựng bên cạnh; trời xanh.',
        model: 'This picture was taken at a construction site on a sunny day. Two workers are on the roof of a house. The man on the left is kneeling and installing a solar panel, and the man on the right is standing near a ladder. Both of them are wearing yellow helmets and white uniforms. Around the house, there is some metal scaffolding. It seems like they are almost finished with the job.' },
      { photo: 'harbor', desc: 'Bến cảng: nhiều thuyền neo đậu, cầu tàu dài vươn ra biển, phía trước có các ô vàng che bàn ăn ngoài trời.',
        model: 'This picture shows a harbor on a sunny day. In the background, many boats are anchored in the water, including a large sailing ship. On the left, a long wooden pier extends into the sea. In the foreground, there are several yellow umbrellas over some outdoor tables, and a few people are sitting under them. It looks like a peaceful place for tourists to relax.' }
    ],
    q3f: 'Khung 30 giây: ① Địa điểm: This picture was taken in/at… ② Trung tâm: In the middle (of the picture), S + is/are + V-ing… ③ Xung quanh: On the left/right · Next to… · There is/are… ④ Nền: In the background, … ⑤ Kết: It seems like… / I think…',
    q5: [ // Respond to questions — 3 câu: 15s, 15s, 30s
      { intro: 'Imagine that a marketing firm is doing research in your country. You have agreed to participate in a telephone interview about coffee shops.',
        qs: ['How often do you go to coffee shops, and who do you usually go with?', 'How far is the nearest coffee shop from your home?', 'What do you think is the most important factor when choosing a coffee shop? Why?'] },
      { intro: 'Imagine that you are talking to a friend about online shopping.',
        qs: ['When was the last time you bought something online, and what did you buy?', 'Do you prefer shopping online or in stores? Why?', 'What are the disadvantages of shopping online?'] },
      { intro: 'A local newspaper is preparing an article about public transportation in your area. You have agreed to answer some questions.',
        qs: ['How do you usually get to work or school, and how long does it take?', 'Would you take the bus more often if it were cheaper? Why or why not?', 'What would you suggest to improve public transportation in your city?'] }
    ],
    q8: [ // Respond using information — đọc 45s, 3 câu: 15s, 15s, 30s
      {
        info: 'Annual Sales Conference — Grand Plaza Hotel\nFriday, May 10 · Registration fee: $50 (lunch included)\n\n9:00 – 9:30   Opening remarks — Director Alan Brooks\n9:30 – 10:30  Workshop: Closing Deals Faster — Maria Lopez\n10:30 – 11:30 Presentation: New Product Line — James Kim (CANCELED)\n11:30 – 12:30 Lunch (Garden Room)\n1:00 – 2:00   Panel: Customer Trends — Maria Lopez, Ken Ito\n2:00 – 3:00   Awards ceremony',
        qs: ['Hi, I\'m attending the sales conference. Where is it being held, and what time does it begin?', 'I heard the conference fee is fifty dollars, but lunch isn\'t included. Is that right?', 'I\'m particularly interested in Maria Lopez. Could you tell me about all the sessions she\'s leading?'],
        models: ['The conference will be held at the Grand Plaza Hotel on Friday, May 10, and it begins at 9 a.m. with opening remarks by Director Alan Brooks.', 'Actually, the fee is $50, and it does include lunch. Lunch will be served in the Garden Room at 11:30.', 'Sure. Maria Lopez is leading two sessions. First, at 9:30 she\'ll run a workshop called Closing Deals Faster. Then, at 1 p.m., she\'ll join Ken Ito on a panel about customer trends.']
      },
      {
        info: 'Dr. Emily Carter — Business Trip to Tokyo\n\nMon, June 3  Depart Chicago 10:15 a.m., Pacific Air flight 208\nTue, June 4  Arrive Tokyo 1:30 p.m.; check in at Sakura Hotel\nWed, June 5  9:00 a.m. Meeting with Nexa Electronics\n             7:00 p.m. Dinner with the sales team\nThu, June 6  10:00 a.m. Factory tour (Yokohama)\nFri, June 7  Depart Tokyo 5:45 p.m., Pacific Air flight 209',
        qs: ['Hi, this is Emily Carter. What day do I leave Chicago, and what time is my flight?', 'I have a factory tour in Osaka on Thursday, right?', 'Can you tell me everything I have scheduled for Wednesday?'],
        models: ['You leave Chicago on Monday, June 3, on Pacific Air flight 208, which departs at 10:15 a.m.', 'Actually, the factory tour is in Yokohama, not Osaka. It\'s on Thursday, June 6, at 10 a.m.', 'On Wednesday you have two things scheduled. At 9 a.m. you have a meeting with Nexa Electronics, and at 7 p.m. you\'ll have dinner with the sales team.']
      }
    ],
    q11: [ // Express an opinion — chuẩn bị 45s, nói 60s
      'Some people prefer to work for a large company, while others prefer a small company. Which do you prefer and why?',
      'Do you agree or disagree with the following statement? It is better to learn a new skill through online courses than in a classroom.',
      'What is the most important quality for a team leader to have? Give specific reasons and examples.',
      'Some companies allow employees to work from home. Do you think this is a good idea? Why or why not?'
    ]
  },

  /* ================= WRITING ================= */
  writing: {
    q1: [ // Write a sentence based on a picture (2 từ cho sẵn), ảnh thật. f = công thức câu
      { photo: 'park-bench', scene: 'Một người đàn ông đội mũ ngồi trên ghế dài trong công viên đầy cây xanh.', words: ['sit', 'bench'], sample: 'A man is sitting on a bench in the park.',
        f: 'S + is/are + V-ing + giới từ + nơi chốn (sit ON a bench · stand IN FRONT OF · walk ALONG).' },
      { photo: 'handshake', scene: 'Một người đàn ông và một người phụ nữ bắt tay nhau qua bàn làm việc có laptop.', words: ['shake', 'hands'], sample: 'A man and a woman are shaking hands across the desk.',
        f: '2 chủ ngữ (A and B) → động từ số nhiều ARE + V-ing. shake → shaking (bỏ e).' },
      { photo: 'two-laptops', scene: 'Hai laptop đặt cạnh nhau trên bàn gỗ, một người đang gõ phím trên một chiếc.', words: ['type', 'laptop'], sample: 'A woman is typing on one of the two laptops.',
        f: 'type ON + N (gõ trên bàn phím/laptop) · one of the + N số nhiều.' },
      { photo: 'chefs-stove', scene: 'Hai đầu bếp đội mũ trắng đang nấu ăn bên bếp có nhiều nồi lớn bốc hơi.', words: ['cook', 'stove'], sample: 'Two chefs are cooking at the stove.',
        f: 'Chủ ngữ số nhiều (Two chefs) → ARE + V-ing · AT the stove (vị trí làm việc).' },
      { photo: 'rain-run', scene: 'Trời mưa, một người đàn ông chạy qua đường ướt; phía sau có người cầm ô.', words: ['because', 'rain'], sample: 'A man is running because it is raining.',
        f: 'Mệnh đề + because + S + V (because đi với MỆNH ĐỀ; because of đi với danh từ: because of the rain).' },
      { photo: 'mountain-photo', scene: 'Hai người đứng cạnh chiếc ô tô đỏ đang mở cửa, giơ máy lên chụp ảnh núi tuyết.', words: ['take', 'picture'], sample: 'Two people are taking pictures of the mountains.',
        f: 'take a picture OF + N · Có 2 người → pictures / are taking.' },
      { photo: 'apron-smile', scene: 'Một nhân viên nữ đeo tạp dề đen đang mỉm cười trong quán đông khách.', words: ['wear', 'apron'], sample: 'A woman wearing an apron is smiling at the customers.',
        f: 'Rút gọn mệnh đề: N + V-ing (wearing…) + is + V-ing. Hoặc: A woman is wearing an apron.' },
      { photo: 'bookshelf-reach', scene: 'Một người phụ nữ với tay lấy sách trên kệ sách đầy màu sắc.', words: ['reach', 'shelf'], sample: 'A woman is reaching for a book on the shelf.',
        f: 'reach FOR + N (với lấy) · ON the shelf.' },
      { photo: 'hammer-worker', scene: 'Một công nhân đội mũ xanh dùng búa đóng vào các thanh thép trên công trường.', words: ['use', 'hammer'], sample: 'The worker is using a hammer to fix the steel bars.',
        f: 'use + N + to + V (dùng cái gì ĐỂ làm gì).' },
      { photo: 'conference-table', scene: 'Bốn người đàn ông ngồi quanh một chiếc bàn họp dài, có laptop và giấy tờ.', words: ['around', 'table'], sample: 'Four men are sitting around a conference table.',
        f: 'Giới từ vị trí: around (quanh) · at (tại) · next to (cạnh) · across from (đối diện).' },
      { photo: 'train-arriving', scene: 'Một người ngồi trên sân ga trong khi đoàn tàu đang vào ga.', words: ['while', 'train'], sample: 'Someone is sitting on the platform while a train is arriving.',
        f: 'S1 + is V-ing + while + S2 + is V-ing (hai hành động diễn ra song song).' }
    ],
    q6: [ // Respond to a written request — 10 phút
      { from: 'Jessica Hall, Green Valley Apartments', subject: 'Community event',
        body: 'Dear residents,\nWe are planning a community event for everyone in the building next month. We would love to hear your ideas about what kind of activities we should include.\nJessica Hall, Building Manager',
        task: 'Respond to the email as a resident. Make TWO suggestions and ask ONE question.',
        tasks: [{ type: 'suggest', n: 2 }, { type: 'question', n: 1 }] },
      { from: 'Kevin Moore, Sunrise Office Furniture', subject: 'Your recent order',
        body: 'Dear customer,\nThank you for ordering ten desks from Sunrise Office Furniture. Your delivery is scheduled for next Tuesday morning. Please let us know if you have any special instructions.\nKevin Moore, Customer Service',
        task: 'Respond to the email as the customer. Give ONE piece of information and make TWO requests.',
        tasks: [{ type: 'info', n: 1 }, { type: 'request', n: 2 }] },
      { from: 'Westside City Library', subject: 'Volunteers needed',
        body: 'Hello,\nOur library is looking for volunteers to help with weekend reading programs for children. If you are interested, please reply to this email.\nWestside City Library',
        task: 'Respond to the email as someone interested in volunteering. Ask TWO questions and give ONE piece of information about yourself.',
        tasks: [{ type: 'question', n: 2 }, { type: 'info', n: 1 }] },
      { from: 'Ocean View Hotel', subject: 'How was your stay?',
        body: 'Dear guest,\nThank you for staying at Ocean View Hotel last weekend. We would appreciate it if you could tell us about your experience.\nGuest Relations Team',
        task: 'Respond to the email as the guest. Describe TWO problems you had and make ONE request.',
        tasks: [{ type: 'problem', n: 2 }, { type: 'request', n: 1 }] }
    ],
    q8: [ // Opinion essay — 30 phút, ~300 từ
      'Some people believe that employees should be allowed to work from home. Others think working in the office is better. Which do you prefer? Give reasons and examples to support your opinion.',
      'Do you agree or disagree with the following statement? Companies should spend more money on training their employees. Use specific reasons and examples to support your answer.',
      'What is the most important factor when choosing a job: salary, location, or the people you work with? Use specific reasons and examples to support your opinion.',
      'Do you agree or disagree with the following statement? Technology has made people\'s lives less stressful. Give reasons and examples.',
      'Some people prefer to plan everything carefully before a trip, while others prefer to be spontaneous. Which do you prefer and why?'
    ]
  }
};
