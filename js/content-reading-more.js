'use strict';
/* Bổ sung Reading Part 6–7 (tự biên soạn theo định dạng TOEIC, không phải đề ETS). */
(function () {
  const R = window.CONTENT.reading;

  /* ================= PART 6 — 6 đoạn mới ================= */
  R.p6.push(
    {
      title: 'Email — New customer database',
      text: 'To: Sales Department Staff\nFrom: Rachel Moon, IT Coordinator\nDate: April 2\nSubject: New customer database\n\nDear team,\n\nBeginning on April 15, all sales records [1] in our new customer database, ClientTrack. To help everyone prepare, the IT department will hold two training sessions next week. Each session will last approximately two hours and will cover the most [2] features of the system. [3] Attendance at one of the sessions is mandatory for all sales representatives. Please sign up using the form on the company intranet by Friday.\n\n[4], if you have any questions before the training, feel free to contact me directly at extension 314.\n\nBest regards,\nRachel Moon',
      blanks: [
        { options: ['were stored', 'will be stored', 'have been stored', 'are storing'], answer: 1, why: 'Email ngày April 2, việc bắt đầu từ April 15 → tương lai. Hồ sơ "được" lưu → bị động: will be stored.' },
        { options: ['importantly', 'importance', 'import', 'important'], answer: 3, why: 'the most + TÍNH TỪ + danh từ "features" → important.' },
        { options: ['Our sales team won a regional award last year.', 'Thank you for attending yesterday\'s workshop.', 'Sessions will be held on Tuesday morning and Thursday afternoon.', 'Sales figures improved slightly last quarter.'], answer: 2, why: 'Câu trước nói về 2 buổi đào tạo, câu sau "Attendance at one of the sessions…" → câu chèn phải cho biết thời gian các buổi. "yesterday\'s workshop" sai thời điểm (buổi học là tuần sau).' },
        { options: ['In addition', 'Nevertheless', 'Instead', 'Otherwise'], answer: 0, why: 'Bổ sung thêm một thông tin (liên hệ khi có câu hỏi) → In addition. Không có ý đối lập/thay thế.' }
      ]
    },
    {
      title: 'Memo — Changes to expense reimbursement',
      text: 'MEMO\nTo: All Employees\nFrom: Finance Department\nDate: September 8\nRe: Changes to expense reimbursement\n\nStarting next month, employees will submit all travel expense reports online instead of on paper. The new system will allow the finance team to process requests more [1]. As a result, reimbursements will be made within five business days rather than three weeks.\n\nReceipts must still be attached to every report. [2] Reports without the required receipts will be returned to the employee.\n\nManagers [3] review their team members\' reports within two days of submission. A short guide explaining each step of the process is attached to this memo. Please read [4] carefully before submitting your first report.',
      blanks: [
        { options: ['quickness', 'quick', 'quicker', 'quickly'], answer: 3, why: 'Bổ nghĩa cho động từ "process" → trạng từ: more quickly. "more quicker" sai (so sánh kép).' },
        { options: ['The finance department is located on the third floor.', 'These can be scanned or photographed with a mobile phone.', 'Paper forms are available at the front desk.', 'Travel to the annual conference has been canceled.'], answer: 1, why: '"These" = receipts ở câu trước; phù hợp hệ thống nộp online. "Paper forms" mâu thuẫn với việc bỏ giấy tờ.' },
        { options: ['are expected to', 'expecting', 'expectation', 'have expected'], answer: 0, why: 'Chủ ngữ "Managers" cần động từ chính; be expected to + V0 = được yêu cầu/kỳ vọng làm gì. "have expected review" sai cấu trúc.' },
        { options: ['they', 'it', 'its', 'itself'], answer: 1, why: 'Thay cho "A short guide" (số ít), làm tân ngữ của "read" → it.' }
      ]
    },
    {
      title: 'Notice — Maple Court recycling program',
      text: 'NOTICE TO ALL TENANTS — Maple Court Business Center\n\nBeginning Monday, March 3, Maple Court will introduce a new recycling program. Next week, blue bins for paper and green bins for plastic and glass [1] on every floor next to the elevators. Tenants are asked to sort their waste [2] placing it in the bins. [3] Each office will also receive a small desk container for collecting paper. Cleaning staff will empty the bins every evening.\n\nWe believe this program will significantly reduce the [4] of waste that the building sends to landfills. Thank you for your cooperation.\n\nBuilding Management',
      blanks: [
        { options: ['were placed', 'had been placed', 'will be placed', 'are placing'], answer: 2, why: '"Next week" → tương lai; thùng rác "được" đặt → bị động: will be placed.' },
        { options: ['before', 'during', 'unless', 'although'], answer: 0, why: 'Phân loại TRƯỚC KHI bỏ vào thùng → before + V-ing. unless/although cần mệnh đề và sai nghĩa.' },
        { options: ['The elevators will be inspected on Friday.', 'Parking fees will increase next month.', 'The cleaning staff was hired last year.', 'A chart showing which items can be recycled will be posted above each bin.'], answer: 3, why: 'Câu sau dùng "also receive" → câu trước phải là một vật hỗ trợ khác cho việc phân loại (bảng hướng dẫn trên thùng). Các câu khác lạc đề.' },
        { options: ['count', 'amount', 'sum', 'majority'], answer: 1, why: 'the amount of + danh từ không đếm được (waste). count/sum không đi với waste; majority sai nghĩa.' }
      ]
    },
    {
      title: 'Advertisement — Golden Spoon Catering',
      text: 'Looking for a reliable caterer for your next business event? Golden Spoon Catering has served companies across the region for over fifteen years. [1] you are planning a small breakfast meeting or a banquet for 300 guests, our experienced team can help. We prepare every dish using fresh, [2] sourced ingredients.\n\n[3] Simply tell us your budget and the number of guests, and we will design a menu that suits your needs. Moreover, all orders placed before the end of this month will receive a 10 percent discount.\n\nTo request a free consultation, call 555-0148 or visit our Web site. One of our event planners will contact [4] within 24 hours.',
      blanks: [
        { options: ['Either', 'Despite', 'Unless', 'Whether'], answer: 3, why: 'Cấu trúc Whether … or … (dù là … hay …). Either đi với or nhưng không mở đầu mệnh đề như vậy; Despite + danh từ.' },
        { options: ['local', 'localize', 'locally', 'locality'], answer: 2, why: 'Bổ nghĩa cho phân từ "sourced" (tính từ) → trạng từ: locally sourced.' },
        { options: ['We also offer customized menus for clients with special requirements.', 'Our restaurant is closed on Mondays.', 'Please return the completed survey by Friday.', 'The banquet hall was renovated last year.'], answer: 0, why: 'Câu sau "tell us your budget… we will design a menu" → câu chèn giới thiệu dịch vụ thực đơn theo yêu cầu.' },
        { options: ['your', 'you', 'yours', 'yourself'], answer: 1, why: 'Tân ngữ của "contact" → đại từ tân ngữ you. yourself chỉ dùng khi chủ ngữ cũng là "you".' }
      ]
    },
    {
      title: 'Article — Northfield Textiles to build second factory',
      text: 'DALTON CITY (May 20) — Northfield Textiles announced yesterday that it will open a second factory in the Eastgate Industrial Park. Construction [1] in August and is expected to take about eighteen months. The new facility will create approximately 250 jobs, most of them in production and quality control.\n\n"Demand for our fabrics has grown steadily over the past three years," said company president Helen Okafor. "[2], our current factory can no longer keep up with orders." [3] Those interested in applying can find more details on the company\'s Web site.\n\nLocal business leaders say the factory will have a [4] effect on the regional economy.',
      blanks: [
        { options: ['will begin', 'began', 'has begun', 'had begun'], answer: 0, why: 'Bài báo ngày May 20, xây dựng vào August → chưa xảy ra → tương lai will begin (song song "is expected").' },
        { options: ['However', 'As a result', 'For example', 'Even so'], answer: 1, why: 'Nhu cầu tăng → hệ quả: nhà máy hiện tại không đáp ứng kịp → As a result.' },
        { options: ['The company was founded by Ms. Okafor\'s father.', 'Fabric prices fell sharply last year.', 'The original factory will be closed permanently.', 'Recruitment for the new positions will start early next year.'], answer: 3, why: 'Câu sau "Those interested in applying…" → câu trước phải nói về tuyển dụng. Đóng cửa nhà máy cũ mâu thuẫn với ý mở rộng.' },
        { options: ['eager', 'grateful', 'favorable', 'pleased'], answer: 2, why: 'a favorable effect = tác động tích cực. eager/grateful/pleased dùng cho người, không dùng cho "effect".' }
      ]
    },
    {
      title: 'Letter — Order delay',
      text: 'October 2\n\nDear Mr. Castillo,\n\nThank you for your recent order of 40 office chairs (Order #58213). Unfortunately, the model you selected is temporarily out of stock because of [1] high demand. Our supplier has informed us that new stock will arrive on October 18. [2] Please let us know which option you prefer by replying to this letter or calling our customer service line.\n\nIf you decide to wait, we will [3] the shipping fee as a thank-you for your patience. Once the chairs arrive, your order [4] within two business days.\n\nWe apologize for any inconvenience.\n\nSincerely,\nDaniel Reyes\nCustomer Relations, Brightline Office Supply',
      blanks: [
        { options: ['unusual', 'unusualness', 'unusually', 'more unusual'], answer: 2, why: 'Bổ nghĩa cho tính từ "high" → trạng từ: unusually high demand.' },
        { options: ['In the meantime, we can either ship a similar model right away or hold your order until that date.', 'Your chairs were delivered to your office yesterday.', 'Our store will be closed for the holidays.', 'We have enclosed a copy of our latest catalog.'], answer: 0, why: 'Câu sau "which option you prefer" → câu chèn phải nêu các lựa chọn (gửi mẫu tương tự / chờ hàng). Câu "were delivered" mâu thuẫn.' },
        { options: ['retire', 'waive', 'vacate', 'dismiss'], answer: 1, why: 'waive a fee = miễn phí. Các từ còn lại không đi với "fee".' },
        { options: ['shipped', 'was shipped', 'has shipped', 'will be shipped'], answer: 3, why: 'Thư ngày Oct 2, hàng về Oct 18 → tương lai; đơn hàng "được" gửi → bị động: will be shipped.' }
      ]
    }
  );

  /* ================= PART 7 — 8 bộ mới ================= */
  R.p7.push(
    /* ---------- Bài đơn 1: chuỗi tin nhắn ---------- */
    {
      title: 'Text messages — Delivery change (bài đơn)',
      docs: ['Tomas Weber [9:58 A.M.]\nHi Priya, are you still at the warehouse? The client from Harlow Interiors just called. They want to move their delivery from Thursday to tomorrow morning.\n\nPriya Nair [10:02 A.M.]\nI\'m here. Tomorrow could be difficult. Both of our trucks are already booked for the Fenwick order.\n\nTomas Weber [10:05 A.M.]\nI know. Could we rent a van for the day?\n\nPriya Nair [10:09 A.M.]\nMaybe. It\'s only twelve boxes, so a van would be big enough. I\'ll call the rental company on Bridge Street.\n\nTomas Weber [10:13 A.M.]\nOK. They\'re often fully booked at the end of the month, though.\n\nPriya Nair [10:15 A.M.]\nWe\'re in luck. They have one left for tomorrow.\n\nTomas Weber [10:17 A.M.]\nGreat. I\'ll tell Harlow to expect the delivery before noon.\n\nPriya Nair [10:18 A.M.]\nSounds good. I\'ll load the boxes this afternoon so we can leave early.'],
      questions: [
        { q: 'What problem are the writers discussing?', options: ['A shipment was damaged.', 'A truck has broken down.', 'A client has requested an earlier delivery date.', 'An order was sent to the wrong address.'], answer: 2, why: '9:58: "move their delivery from Thursday to tomorrow morning" → giao sớm hơn. Xe tải "already booked" (đã kín lịch), không phải hỏng.' },
        { q: 'At 10:15 A.M., what does Ms. Nair most likely mean when she writes, "We\'re in luck"?', options: ['A vehicle can be rented for the next day.', 'The client has agreed to wait until Thursday.', 'The Fenwick order has been canceled.', 'The rental cost is lower than expected.'], answer: 0, why: 'Ông Weber lo công ty thuê xe hết chỗ; câu ngay sau: "They have one left for tomorrow" → vẫn thuê được xe cho ngày mai.' },
        { q: 'What does Ms. Nair say she will do?', options: ['Call the client', 'Visit Fenwick\'s office', 'Check the price with a coworker', 'Prepare the order for transport later today'], answer: 3, why: '10:18: "I\'ll load the boxes this afternoon" → paraphrase: chuẩn bị hàng để vận chuyển chiều nay. Người gọi khách là ông Weber.' },
        { q: 'What is suggested about the Harlow Interiors order?', options: ['It was originally scheduled for Friday.', 'It will be delivered by a rented vehicle.', 'It will be delivered in the afternoon.', 'It is part of the Fenwick order.'], answer: 1, why: 'Hai xe tải bận → thuê van (10:05–10:15) để giao đơn Harlow. Lịch gốc là Thursday, giao "before noon".' }
      ]
    },
    /* ---------- Bài đơn 2: quảng cáo ---------- */
    {
      title: 'Advertisement — Clearwater Workspace (bài đơn)',
      docs: ['CLEARWATER WORKSPACE — Now Open on Linden Street!\n\nTired of working from your kitchen table? Clearwater Workspace offers flexible office space for freelancers, start-ups, and remote employees. Our bright, quiet building is just two blocks from Ashford Central Station.\n\nMembership options:\n• Day Pass — $25: access to shared desks from 8 A.M. to 6 P.M.\n• Monthly Flex — $220: unlimited access to shared desks, 24 hours a day\n• Private Office — $650 per month: a lockable room for up to three people\n\nAll memberships include high-speed Internet, free coffee and tea, and use of our printers. Monthly Flex and Private Office members may also reserve our meeting room for up to ten hours per month at no additional charge.\n\nSign up before June 30 and receive your first week free. To arrange a tour, call 555-0193 or stop by any weekday.'],
      questions: [
        { q: 'For whom is the advertisement mainly intended?', options: ['Train commuters looking for parking', 'People who need a place to work', 'Companies seeking to hire freelancers', 'Owners of cafés and restaurants'], answer: 1, why: 'Đoạn 1: "offers flexible office space for freelancers, start-ups, and remote employees" → người cần chỗ làm việc.' },
        { q: 'What is NOT included with a Day Pass?', options: ['An Internet connection', 'Access to printing equipment', 'Complimentary beverages', 'Free use of the meeting room'], answer: 3, why: '"All memberships include" Internet, cà phê/trà, máy in. Phòng họp miễn phí chỉ dành cho Monthly Flex và Private Office.' },
        { q: 'The word "arrange" in paragraph 4, line 1, is closest in meaning to', options: ['schedule', 'sort', 'decorate', 'settle'], answer: 0, why: 'arrange a tour = sắp xếp/đặt lịch một buổi tham quan → schedule.' },
        { q: 'What is suggested about Clearwater Workspace?', options: ['It is open only on weekdays.', 'It has been in business for several years.', 'It is conveniently located for train users.', 'It offers discounts to groups of three.'], answer: 2, why: '"two blocks from Ashford Central Station" → thuận tiện cho người đi tàu. Gói Monthly Flex mở 24 giờ; "Now Open" → mới mở.' }
      ]
    },
    /* ---------- Bài đơn 3: bài báo ---------- */
    {
      title: 'Article — Hanley\'s Hardware moves (bài đơn)',
      docs: ['PORTVILLE (August 12) — After nearly three decades in the Old Market district, Hanley\'s Hardware will move to a larger building on Route 9 this fall. Owner Marcus Hanley said the decision was driven mainly by the lack of space at the current store. "We stock more than 20,000 items now, compared with about 5,000 when my father opened the shop," he explained. "Customers sometimes leave without finding what they need simply because we have nowhere to display it."\n\nThe new location, a former furniture showroom, offers nearly three times the floor area as well as a 60-space parking lot — a significant improvement over the street parking available in Old Market. Mr. Hanley also plans to use part of the extra space for free weekend workshops on basic home repairs.\n\nThe current store will hold a clearance sale throughout September. The new store is scheduled to open on October 6.'],
      questions: [
        { q: 'What is the article mainly about?', options: ['A business relocating to bigger premises', 'The opening of a furniture showroom', 'Changes to parking rules in Old Market', 'A new school for home-repair training'], answer: 0, why: 'Câu đầu: "will move to a larger building" → chuyển tới cơ sở rộng hơn (relocating to bigger premises).' },
        { q: 'According to the article, why is the store moving?', options: ['Its rent has increased.', 'Its building will be demolished.', 'It does not have enough room to display its products.', 'It wants to be closer to its suppliers.'], answer: 2, why: '"the lack of space" + "we have nowhere to display it" → thiếu chỗ trưng bày.' },
        { q: 'What is NOT mentioned about the new location?', options: ['It was previously used by another business.', 'It is near public transportation.', 'It has its own parking area.', 'It will host instructional sessions.'], answer: 1, why: 'Có nêu: former furniture showroom, 60-space parking lot, weekend workshops. Không hề nói gần phương tiện công cộng.' },
        { q: 'The word "driven" in paragraph 1, line 2, is closest in meaning to', options: ['operated', 'transported', 'traveled', 'motivated'], answer: 3, why: 'the decision was driven by… = quyết định được thúc đẩy bởi… → motivated.' }
      ]
    },
    /* ---------- Bài đơn 4: hóa đơn ---------- */
    {
      title: 'Invoice — Pinecrest Printing Services (bài đơn)',
      docs: ['PINECREST PRINTING SERVICES — INVOICE\nInvoice No. 4471 · Date: November 3\nBill to: Ortega Dental Clinic, 88 Willow Lane\n\nItem | Qty | Unit price | Total\nBusiness cards (two-sided) | 500 | $0.12 | $60.00\nAppointment reminder cards | 1,000 | $0.08 | $80.00\nWindow poster (A2, color) | 2 | $35.00 | $70.00\nDesign fee (poster) | 1 | $45.00 | $45.00\n\nSubtotal: $255.00\nReturning-customer discount (10%): –$25.50\nTOTAL DUE: $229.50\n\nPayment is due within 30 days of the invoice date. Orders are held at our Main Street shop for pickup unless delivery is requested; delivery within city limits costs $15.\nNote: The design fee applies only to new artwork. Reprints of existing designs are charged at the item price only.'],
      questions: [
        { q: 'What is indicated about Ortega Dental Clinic?', options: ['It requested delivery of the items.', 'It paid the invoice on November 3.', 'It has done business with Pinecrest before.', 'It ordered 1,000 business cards.'], answer: 2, why: 'Có dòng "Returning-customer discount" → khách quen. Không có phí giao hàng $15 → không yêu cầu giao; danh thiếp chỉ 500.' },
        { q: 'By when must the invoice be paid?', options: ['By November 3', 'By November 15', 'By the end of January', 'By early December'], answer: 3, why: '"within 30 days of the invoice date" (Nov 3) → khoảng ngày 3/12 → early December.' },
        { q: 'What is suggested about the window posters?', options: ['They will be delivered for an extra fee.', 'They feature a newly created design.', 'They are printed in black and white.', 'They were reprinted from an earlier order.'], answer: 1, why: 'Hóa đơn có "Design fee (poster)", mà phí thiết kế "applies only to new artwork" → poster dùng thiết kế mới. Poster in màu (color).' }
      ]
    },
    /* ---------- Bài kép 1 ---------- */
    {
      title: 'Web page + Email — Lakeview Conference Center (bài kép)',
      docs: [
        'LAKEVIEW CONFERENCE CENTER — Meeting Rooms\n\nRoom | Capacity | Half day | Full day\nBirch Room | 15 | $120 | $200\nAspen Room | 30 | $200 | $350\nCedar Room | 40 | $250 | $420\nWillow Hall | 120 | $600 | $1,000\n\nAll rooms include a projector and a whiteboard. Video-conferencing equipment is available in the Cedar Room and Willow Hall only. Willow Hall may be booked by groups of 80 or more only. Catering can be arranged for groups of 20 or more. Bookings made at least 60 days in advance receive a 15% discount on the room rate.',
        'To: bookings@lakeviewcc.com\nFrom: Sofia Lindqvist <slindqvist@marrowfinancial.com>\nDate: March 4\nSubject: Room inquiry\n\nHello,\n\nI am organizing a full-day training session for our regional sales staff on May 20. We expect 32 participants, and two of our trainers will be joining remotely from our Denver office, so we will need to connect with them on screen. Could you confirm whether a suitable room is available on that date? We would also like lunch to be provided for everyone.\n\nIn addition, I would appreciate it if you could send me directions from the airport, as several attendees will be flying in.\n\nBest regards,\nSofia Lindqvist'
      ],
      questions: [
        { q: 'Why did Ms. Lindqvist write the e-mail?', options: ['To ask about reserving a space for an event', 'To cancel a training session', 'To request a refund for a booking', 'To apply for a sales position'], answer: 0, why: 'Email: "Could you confirm whether a suitable room is available…" → hỏi về việc đặt phòng (paraphrase: reserving a space).' },
        { q: 'Which room will Ms. Lindqvist most likely book?', options: ['Birch Room', 'Aspen Room', 'Cedar Room', 'Willow Hall'], answer: 2, why: 'KẾT HỢP 2 bài: 32 người (Birch 15, Aspen 30 quá nhỏ), cần họp trực tuyến (chỉ Cedar & Willow có), Willow chỉ cho nhóm ≥ 80 → Cedar Room.' },
        { q: 'How much will Ms. Lindqvist most likely pay for the room rental?', options: ['$250', '$357', '$420', '$850'], answer: 1, why: 'KẾT HỢP: Cedar full day $420; email ngày March 4 cho sự kiện May 20 (hơn 60 ngày) → giảm 15%: 420 × 0,85 = $357.' },
        { q: 'What is indicated about the training session?', options: ['It will last half a day.', 'It is intended for newly hired employees.', 'It will take place in Denver.', 'Some of the people leading it will not be present in person.'], answer: 3, why: '"two of our trainers will be joining remotely" → một số người hướng dẫn không có mặt trực tiếp. Buổi học kéo dài cả ngày.' },
        { q: 'What is suggested about Ms. Lindqvist\'s lunch request?', options: ['It can be met because of the size of her group.', 'It will be provided free of charge.', 'It must be made 60 days in advance.', 'It cannot be handled by Lakeview.'], answer: 0, why: 'KẾT HỢP: Catering chỉ cho nhóm ≥ 20; nhóm cô ấy 32 người → đáp ứng được.' }
      ]
    },
    /* ---------- Bài kép 2 ---------- */
    {
      title: 'Online review + Response — Tidewell Home Cleaning (bài kép)',
      docs: [
        'Rating: ★★★☆☆ — Posted by K. Adeyemi, June 9\n\nI hired Tidewell Home Cleaning for a deep clean of my apartment before moving out. The two-person team arrived right on time and did an excellent job in the kitchen and bathroom; the oven looked brand new. However, they ran out of time before finishing the windows, even though windows were listed in the service package I booked. When I called the office, I was told someone would return the next day, but nobody came. I had to finish the job myself before handing over my keys. I would use Tidewell again for regular cleaning, but I was disappointed by the lack of follow-up.',
        'Response from Martin Osei, Customer Care Manager, Tidewell Home Cleaning — June 11\n\nDear Ms. Adeyemi,\nThank you for your honest feedback, and I am sorry that our team was unable to complete every task in your Move-Out Package. After reviewing our records, I found that the return visit was scheduled for the wrong address because of an error in our booking system. This has since been corrected. As an apology, we have refunded the portion of your payment that covered window cleaning. We would also like to offer you a free two-hour regular cleaning session at your new home. Please call me directly at 555-0172 to arrange a convenient time.'
      ],
      questions: [
        { q: 'What did Ms. Adeyemi praise?', options: ['The speed of the office\'s response', 'The quality of the kitchen cleaning', 'The low price of the service', 'The condition of the windows'], answer: 1, why: 'Review: "did an excellent job in the kitchen… the oven looked brand new". Văn phòng không quay lại; cửa sổ chưa xong.' },
        { q: 'What is NOT indicated in the review?', options: ['The cleaners arrived at the scheduled time.', 'Ms. Adeyemi was preparing to leave her apartment.', 'Ms. Adeyemi contacted the company about a problem.', 'Ms. Adeyemi received a discount when booking.'], answer: 3, why: 'Có nêu: "arrived right on time", "before moving out", "When I called the office". Không nhắc đến giảm giá.' },
        { q: 'In the response, the word "covered" in line 4 is closest in meaning to', options: ['paid for', 'hid', 'protected', 'reported on'], answer: 0, why: 'the portion of your payment that covered window cleaning = phần tiền chi trả cho việc lau cửa sổ → paid for.' },
        { q: 'What is suggested about the offer made by Mr. Osei?', options: ['It must be used before the end of June.', 'It includes window cleaning at her old apartment.', 'It matches a service Ms. Adeyemi said she would consider using.', 'It was specifically requested in Ms. Adeyemi\'s review.'], answer: 2, why: 'KẾT HỢP: Review: "I would use Tidewell again for regular cleaning"; phản hồi tặng "a free two-hour regular cleaning session" → đúng dịch vụ cô sẵn lòng dùng. Cô không hề yêu cầu bồi thường.' },
        { q: 'According to Mr. Osei, why did no one return to finish the job?', options: ['The cleaning team was fully booked.', 'The return visit was booked for the wrong location.', 'Ms. Adeyemi had already returned her keys.', 'The office never received Ms. Adeyemi\'s call.'], answer: 1, why: '"the return visit was scheduled for the wrong address because of an error in our booking system" → paraphrase: wrong location.' }
      ]
    },
    /* ---------- Bài ba 1 ---------- */
    {
      title: 'Price list + Order form + Email — Ridgeline Uniform Supply (bài ba)',
      docs: [
        'RIDGELINE UNIFORM SUPPLY — Spring Price List\n\nItem code | Description | Colors | Price\nRU-210 | Short-sleeve polo shirt | white, navy, gray | $18\nRU-215 | Long-sleeve work shirt | navy, khaki | $24\nRU-330 | Fleece jacket | black, navy | $45\nRU-405 | Canvas apron | black, brown | $15\n\nEmbroidery of your company logo: $4 per item.\nOrders of 50 items or more ship free; otherwise, a $20 shipping fee applies.',
        'ORDER FORM — Order #7731\nCustomer: Bayside Bistro (contact: Lena Park)\nOrder date: April 2\n\nRU-210 · navy · qty 20\nRU-405 · brown · qty 20\nRU-330 · black · qty 6\nLogo embroidery: Yes (all items)\nRequested delivery: by April 20 (before our second location opens)',
        'To: orders@ridgelineuniform.com\nFrom: Lena Park\nDate: April 22\nSubject: Order #7731\n\nHello,\n\nOur order arrived yesterday, and the polo shirts look great. However, the aprons we received are black instead of the color we selected. Since our new restaurant is decorated in warm wood tones, the black ones don\'t match. Could you exchange them?\n\nI also noticed that our logo was not stitched on the jackets. We\'d like to keep the jackets anyway, so please remove the embroidery charge for them from our bill.\n\nThank you,\nLena Park, Bayside Bistro'
      ],
      questions: [
        { q: 'What is indicated about Ridgeline Uniform Supply?', options: ['It sells each product in only one color.', 'It offers free shipping on all orders.', 'It charges extra to add a logo.', 'It specializes in restaurant furniture.'], answer: 2, why: 'Bảng giá: "Embroidery of your company logo: $4 per item" → tính thêm phí thêu logo. Miễn phí ship chỉ cho đơn ≥ 50 món.' },
        { q: 'How much was Bayside Bistro most likely charged for shipping?', options: ['$0', '$4', '$15', '$20'], answer: 3, why: 'KẾT HỢP: Đơn hàng 20 + 20 + 6 = 46 món (< 50) → phí ship $20.' },
        { q: 'What is suggested about Order #7731?', options: ['It arrived later than requested.', 'It was sent to the wrong restaurant.', 'It included uniforms for managers.', 'It was paid for in advance.'], answer: 0, why: 'KẾT HỢP: Yêu cầu giao "by April 20"; email ngày April 22 nói hàng đến "yesterday" (April 21) → giao trễ.' },
        { q: 'Which item does Ms. Park want to exchange?', options: ['RU-210', 'RU-215', 'RU-330', 'RU-405'], answer: 3, why: 'KẾT HỢP: Email muốn đổi tạp dề (aprons) → bảng giá: Canvas apron = RU-405 (đặt màu brown, nhận màu black).' },
        { q: 'How much does Ms. Park ask to have removed from the bill?', options: ['$4', '$20', '$24', '$45'], answer: 2, why: 'KẾT HỢP: Bỏ phí thêu cho áo khoác: 6 chiếc (order form) × $4 (price list) = $24.' }
      ]
    },
    /* ---------- Bài ba 2 ---------- */
    {
      title: 'Program + Email + Reply — Harborview Business Forum (bài ba)',
      docs: [
        'HARBORVIEW BUSINESS FORUM — Program\n\nDay 1 — Thursday, March 11\n9:00 A.M. Keynote: "The Future of Regional Trade," Dr. Naomi Fischer (Main Hall)\n2:00 P.M. Sessions: Supply Chain Risks (Room A) · Digital Payments (Room B)\n\nDay 2 — Friday, March 12\n9:30 A.M. Workshops: Negotiation Skills (Room A, limited to 25 participants) · Export Regulations (Room B)\n\nRegistration: Full forum $380 · One day $220\nMembers of the Harborview Chamber of Commerce receive 20% off all registration fees.',
        'To: registration@harborviewforum.org\nFrom: Carla Benedetti\nDate: February 20\nSubject: My registration\n\nHello,\n\nI registered for the full forum last week as a Chamber of Commerce member. Unfortunately, I have just learned that I must attend a client meeting on March 12. Could I change my registration to Day 1 only and receive a refund for the difference?\n\nAlso, my colleague Yusuf Adler would like to take my place in the Friday negotiation workshop, if possible.\n\nThank you,\nCarla Benedetti',
        'To: Carla Benedetti\nFrom: Forum Registration Office\nDate: February 21\nSubject: RE: My registration\n\nDear Ms. Benedetti,\n\nWe have changed your registration to Day 1 only. A refund of the difference will be issued to your credit card within ten business days.\n\nUnfortunately, the workshop you mentioned is already full, and registrations cannot be transferred to other individuals. However, Mr. Adler is welcome to register separately for the other Friday workshop, which still has seats available.\n\nPlease also note that Dr. Fischer is no longer able to attend. Her colleague, Mr. Paul Grady, will deliver the opening address at the same time and location.\n\nSincerely,\nForum Registration Office'
      ],
      questions: [
        { q: 'What is the purpose of Ms. Benedetti\'s e-mail?', options: ['To sign up as a speaker', 'To modify an existing registration', 'To become a Chamber of Commerce member', 'To complain about a workshop'], answer: 1, why: '"Could I change my registration to Day 1 only…" → thay đổi đăng ký đã có (paraphrase: modify).' },
        { q: 'How much will Ms. Benedetti most likely receive as a refund?', options: ['$128', '$160', '$176', '$304'], answer: 0, why: 'KẾT HỢP: Hội viên giảm 20%: trọn gói 380 × 0,8 = $304; một ngày 220 × 0,8 = $176 → hoàn 304 − 176 = $128. ($160 là mức chênh lệch của người không phải hội viên.)' },
        { q: 'Which session will Mr. Adler most likely be able to attend?', options: ['Supply Chain Risks', 'Digital Payments', 'Negotiation Skills', 'Export Regulations'], answer: 3, why: 'KẾT HỢP: Workshop Negotiation Skills đã đầy; "the other Friday workshop" theo chương trình là Export Regulations.' },
        { q: 'What is indicated about the opening address?', options: ['It has been moved to Friday.', 'It has been canceled.', 'It will be given by Mr. Grady in the Main Hall.', 'It will be given by Dr. Fischer as planned.'], answer: 2, why: 'KẾT HỢP: Thư trả lời: Mr. Grady thay Dr. Fischer "at the same time and location"; chương trình: keynote ở Main Hall.' },
        { q: 'What is NOT mentioned in the reply from the registration office?', options: ['A new venue for the forum', 'When a payment will be returned', 'A policy about transferring registrations', 'A change to the program'], answer: 0, why: 'Có nêu: hoàn tiền trong 10 ngày làm việc, không được chuyển nhượng đăng ký, đổi diễn giả. Không nói đổi địa điểm tổ chức.' }
      ]
    }
  );
})();
