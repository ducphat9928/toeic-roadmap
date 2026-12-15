'use strict';
/* Ngân hàng câu hỏi bổ sung cho mọi Part (tự biên soạn theo định dạng TOEIC, không phải đề ETS). */
(function () {
  const L = window.CONTENT.listening;
  const R = window.CONTENT.reading;

  /* ================= PART 5 — 60 câu mới (10 câu / chủ đề) ================= */
  R.p5.push(
    // --- Từ loại ---
    { q: 'The new accounting software has made it much easier to track expenses ______.', options: ['accurate', 'accuracy', 'accurately', 'more accurate'], answer: 2, topic: 'Từ loại',
      why: 'Cuối câu bổ nghĩa cho động từ "track" → trạng từ accurately. (A)(D) là tính từ, (B) là danh từ.' },
    { q: "Ms. Okada's ______ to the marketing team has resulted in several successful campaigns.", options: ['contribution', 'contribute', 'contributed', 'contributive'], answer: 0, topic: 'Từ loại',
      why: 'Sau sở hữu cách "Ms. Okada\'s" cần DANH TỪ làm chủ ngữ → contribution. (B)(C) là động từ, (D) là tính từ.' },
    { q: 'All visitors must present a valid photo ID at the ______ desk before entering the laboratory.', options: ['register', 'registration', 'registered', 'registers'], answer: 1, topic: 'Từ loại',
      why: 'Danh từ ghép "registration desk" (quầy đăng ký). (A)(D) là động từ; (C) "registered desk" = cái bàn đã được đăng ký, sai nghĩa.' },
    { q: 'The board reviewed the merger proposal ______ before voting on it.', options: ['care', 'carefully', 'careful', 'caring'], answer: 1, topic: 'Từ loại',
      why: 'Câu đã đủ S + V + O ("reviewed the proposal") → chỗ trống cần trạng từ bổ nghĩa động từ: carefully.' },
    { q: 'Customers have responded ______ to the redesigned layout of the downtown store.', options: ['favorably', 'favorable', 'favor', 'favorite'], answer: 0, topic: 'Từ loại',
      why: 'respond (nội động từ) + trạng từ → favorably. (B)(D) tính từ, (C) danh từ/động từ.' },
    { q: 'The Lakeshore Hotel offers ______ shuttle service to and from the airport every thirty minutes.', options: ['compliment', 'complimenting', 'complimentarily', 'complimentary'], answer: 3, topic: 'Từ loại',
      why: 'Trước danh từ "shuttle service" cần TÍNH TỪ → complimentary (miễn phí). Bẫy (A) compliment = lời khen.' },
    { q: 'Despite the heavy rain, attendance at the outdoor festival was ______ high.', options: ['surprise', 'surprised', 'surprisingly', 'surprising'], answer: 2, topic: 'Từ loại',
      why: 'Bổ nghĩa cho tính từ "high" → trạng từ surprisingly. (D) surprising là tính từ, không bổ nghĩa cho tính từ khác.' },
    { q: 'Please direct all ______ about the job opening to Mr. Patel in Human Resources.', options: ['inquire', 'inquiries', 'inquired', 'inquiring'], answer: 1, topic: 'Từ loại',
      why: 'Sau "all" cần danh từ (số nhiều) làm tân ngữ của direct → inquiries.' },
    { q: "The factory's output has become more ______ since the new machinery was installed.", options: ['consistent', 'consistently', 'consistency', 'consist'], answer: 0, topic: 'Từ loại',
      why: 'become + (more) + TÍNH TỪ → consistent. Bẫy (B): sau linking verb "become" không dùng trạng từ.' },
    { q: 'Ms. Romero was chosen to lead the team because of her ______ in managing international projects.', options: ['experienced', 'experiential', 'experiencing', 'experience'], answer: 3, topic: 'Từ loại',
      why: 'Sau tính từ sở hữu "her" cần danh từ → experience. (A)(B) là tính từ, (C) là V-ing.' },

    // --- Thì động từ ---
    { q: 'By the time the new branch opens next spring, the company ______ more than fifty additional employees.', options: ['hires', 'will have hired', 'has hired', 'hired'], answer: 1, topic: 'Thì động từ',
      why: '"By the time + hiện tại đơn (tương lai)" → tương lai hoàn thành: will have hired.' },
    { q: 'Mr. Tanaka ______ the quarterly report when the power went out yesterday afternoon.', options: ['writes', 'has written', 'was writing', 'will write'], answer: 2, topic: 'Thì động từ',
      why: 'Hành động đang diễn ra thì bị hành động khác xen vào trong quá khứ (when + quá khứ đơn) → quá khứ tiếp diễn: was writing.' },
    { q: 'The marketing department ______ three new staff members since January.', options: ['has hired', 'hires', 'is hiring', 'will hire'], answer: 0, topic: 'Thì động từ',
      why: '"since + mốc thời gian" → hiện tại hoàn thành: has hired.' },
    { q: 'If the shipment ______ before Thursday, we will be able to fill all the pending orders.', options: ['will arrive', 'arrived', 'arriving', 'arrives'], answer: 3, topic: 'Thì động từ',
      why: 'Câu điều kiện loại 1: If + hiện tại đơn, S + will V → arrives. Bẫy (A): không dùng will trong mệnh đề if.' },
    { q: 'Ms. Chen ______ for the company for twelve years before she retired last month.', options: ['works', 'had worked', 'has worked', 'will work'], answer: 1, topic: 'Thì động từ',
      why: 'Hành động xảy ra trước một hành động quá khứ khác (retired last month) → quá khứ hoàn thành: had worked.' },
    { q: "Every Monday morning, the sales team ______ to review the previous week's results.", options: ['meets', 'met', 'is meeting', 'has met'], answer: 0, topic: 'Thì động từ',
      why: '"Every Monday" = thói quen lặp lại → hiện tại đơn: meets.' },
    { q: "The CEO ______ the company's new product line at next week's press conference.", options: ['announced', 'has announced', 'will announce', 'announcing'], answer: 2, topic: 'Thì động từ',
      why: '"next week" → tương lai: will announce. (D) V-ing không đứng một mình làm động từ chính.' },
    { q: 'Construction on the parking garage ______ last month, and it is now about half finished.', options: ['begins', 'will begin', 'has begun', 'began'], answer: 3, topic: 'Thì động từ',
      why: '"last month" (mốc quá khứ xác định) → quá khứ đơn: began. Bẫy (C): hiện tại hoàn thành không đi với last month.' },
    { q: "Currently, the IT department ______ the company's entire network to improve security.", options: ['upgrades', 'is upgrading', 'upgraded', 'had upgraded'], answer: 1, topic: 'Thì động từ',
      why: '"Currently" = đang diễn ra lúc này → hiện tại tiếp diễn: is upgrading.' },
    { q: 'Ms. Gomez will review the contract as soon as she ______ from her business trip.', options: ['will return', 'returned', 'returns', 'has been returning'], answer: 2, topic: 'Thì động từ',
      why: 'Mệnh đề thời gian (as soon as) nói về tương lai dùng hiện tại đơn → returns. Không dùng will sau as soon as.' },

    // --- Bị động & dạng động từ ---
    { q: 'All expense reports must ______ to the finance office by the fifth of each month.', options: ['submit', 'be submitted', 'submitting', 'have submitting'], answer: 1, topic: 'Bị động & dạng động từ',
      why: 'Báo cáo "được nộp" → bị động sau động từ khuyết thiếu: must be + V3 → be submitted.' },
    { q: 'The company is considering ______ its customer service hours to include weekends.', options: ['extend', 'to extend', 'extended', 'extending'], answer: 3, topic: 'Bị động & dạng động từ',
      why: 'consider + V-ing → extending. Bẫy (B): consider không đi với to V.' },
    { q: 'The renovated lobby ______ by a well-known local architect.', options: ['designed', 'was designing', 'was designed', 'has designing'], answer: 2, topic: 'Bị động & dạng động từ',
      why: 'Có "by + người thực hiện" và sảnh "được thiết kế" → bị động quá khứ: was designed.' },
    { q: 'Employees who wish ______ the leadership seminar should register by Friday.', options: ['to attend', 'attending', 'attend', 'attended'], answer: 0, topic: 'Bị động & dạng động từ',
      why: 'wish + to V → to attend.' },
    { q: "The handouts ______ at yesterday's meeting are now available on the shared drive.", options: ['distribute', 'distributing', 'distributed', 'to distribute'], answer: 2, topic: 'Bị động & dạng động từ',
      why: 'Rút gọn mệnh đề quan hệ bị động (which were distributed) → V3 distributed. (B) mang nghĩa chủ động, sai.' },
    { q: 'Mr. Hassan was very ______ with the results of the customer survey.', options: ['pleasure', 'please', 'pleasing', 'pleased'], answer: 3, topic: 'Bị động & dạng động từ',
      why: 'Người cảm thấy hài lòng → tính từ V-ed: pleased with. (C) pleasing = gây hài lòng (chỉ vật).' },
    { q: 'Applicants are advised ______ copies of their certificates to the interview.', options: ['bring', 'bringing', 'to bring', 'brought'], answer: 2, topic: 'Bị động & dạng động từ',
      why: 'be advised + to V (bị động của advise sb to V) → to bring.' },
    { q: 'The old warehouse on Fifth Street ______ into a modern office complex next year.', options: ['will convert', 'will be converted', 'converts', 'is converting'], answer: 1, topic: 'Bị động & dạng động từ',
      why: 'Nhà kho "được chuyển đổi" (không tự chuyển đổi) + next year → bị động tương lai: will be converted.' },
    { q: 'Please avoid ______ personal belongings on the desks in the shared workspace.', options: ['leave', 'to leave', 'left', 'leaving'], answer: 3, topic: 'Bị động & dạng động từ',
      why: 'avoid + V-ing → leaving.' },
    { q: 'The keynote speaker had her presentation slides ______ into Spanish for the conference.', options: ['translated', 'translate', 'translating', 'to translate'], answer: 0, topic: 'Bị động & dạng động từ',
      why: 'Cấu trúc nhờ/thuê: have + vật + V3 → had her slides translated.' },

    // --- Giới từ ---
    { q: "The annual shareholders' meeting will be held ______ March 14 at the Grand Hotel.", options: ['in', 'at', 'on', 'by'], answer: 2, topic: 'Giới từ',
      why: 'on + ngày cụ thể (March 14). in + tháng/năm; at + giờ.' },
    { q: 'Please submit your application ______ the end of the week.', options: ['by', 'until', 'within', 'since'], answer: 0, topic: 'Giới từ',
      why: 'by + hạn chót (chậm nhất là). Bẫy (B) until dùng với hành động kéo dài (wait until…), không dùng cho hạn nộp.' },
    { q: 'The museum will remain closed ______ the renovation of its east wing.', options: ['while', 'during', 'between', 'toward'], answer: 1, topic: 'Giới từ',
      why: 'during + danh từ (the renovation). Bẫy (A) while là liên từ, phải theo sau bởi mệnh đề.' },
    { q: 'The new distribution center is conveniently located ______ the highway and the railway station.', options: ['among', 'through', 'between', 'along'], answer: 2, topic: 'Giới từ',
      why: 'between A and B (giữa hai địa điểm). among dùng cho từ 3 đối tượng trở lên.' },
    { q: 'Ms. Diaz has been responsible ______ training new staff since she joined the firm.', options: ['to', 'with', 'of', 'for'], answer: 3, topic: 'Giới từ',
      why: 'Cụm cố định: be responsible for + N/V-ing.' },
    { q: '______ the high cost of materials, the company decided to postpone the expansion.', options: ['Because of', 'Because', 'Although', 'Despite'], answer: 0, topic: 'Giới từ',
      why: 'Sau chỗ trống là cụm danh từ → giới từ; nghĩa nguyên nhân → Because of. (B)(C) là liên từ; (D) Despite sai nghĩa (nhượng bộ).' },
    { q: 'Customers can return any item ______ thirty days of purchase for a full refund.', options: ['during', 'within', 'inside', 'for'], answer: 1, topic: 'Giới từ',
      why: 'within + khoảng thời gian (trong vòng 30 ngày). "within X days of purchase" là cụm quen thuộc.' },
    { q: 'Because so many people registered, the seminar was moved ______ a larger room.', options: ['at', 'on', 'from', 'to'], answer: 3, topic: 'Giới từ',
      why: 'move + to + nơi đến. (C) from chỉ nơi xuất phát, sai nghĩa.' },
    { q: 'Thanks to careful planning, the project was completed ahead ______ schedule.', options: ['to', 'of', 'in', 'for'], answer: 1, topic: 'Giới từ',
      why: 'Cụm cố định: ahead of schedule (trước tiến độ).' },
    { q: 'The price of the tour includes transportation, meals, and admission ______ all attractions.', options: ['for', 'in', 'to', 'at'], answer: 2, topic: 'Giới từ',
      why: 'admission to + nơi (quyền vào cửa). Bẫy (A) "for" hay bị chọn theo cảm tính.' },

    // --- Liên từ ---
    { q: '______ the train was delayed, most participants arrived at the workshop on time.', options: ['Although', 'Because', 'Despite', 'Unless'], answer: 0, topic: 'Liên từ',
      why: 'Hai vế trái ngược (tàu trễ – vẫn đến đúng giờ) + theo sau là mệnh đề → Although. (C) Despite là giới từ, không đi với mệnh đề.' },
    { q: 'Ms. Kim will approve the budget ______ the department provides a detailed cost estimate.', options: ['unless', 'once', 'so that', 'whereas'], answer: 1, topic: 'Liên từ',
      why: 'once = ngay khi/một khi (điều kiện để duyệt). (A) unless = trừ khi, ngược nghĩa.' },
    { q: 'The printer on this floor is not working properly, ______ please send your documents to the one on the third floor.', options: ['but', 'or', 'so', 'yet'], answer: 2, topic: 'Liên từ',
      why: 'Vế sau là kết quả của vế trước → so.' },
    { q: 'Applicants must have ______ a degree in engineering or five years of relevant experience.', options: ['both', 'neither', 'whether', 'either'], answer: 3, topic: 'Liên từ',
      why: 'Cặp liên từ either … or. (A) both đi với and; (B) neither đi với nor.' },
    { q: 'The new laptops are ______ lighter than the old models but also have a longer battery life.', options: ['not only', 'either', 'both', 'as well'], answer: 0, topic: 'Liên từ',
      why: 'Thấy "but also" → not only … but also.' },
    { q: 'Please keep your receipt ______ you need to exchange the item later.', options: ['so that', 'in case', 'even though', 'as soon as'], answer: 1, topic: 'Liên từ',
      why: 'in case = phòng khi. (A) so that = để mà, không hợp nghĩa "để mà bạn cần đổi hàng".' },
    { q: 'The conference room will be unavailable ______ the crew finishes installing the new carpet.', options: ['by', 'during', 'until', 'unless'], answer: 2, topic: 'Liên từ',
      why: 'Theo sau là mệnh đề (the crew finishes…) + nghĩa "cho đến khi" → until. (A)(B) là giới từ.' },
    { q: 'Sales rose sharply in the first quarter, ______ they declined slightly in the second.', options: ['whereas', 'therefore', 'because', 'so that'], answer: 0, topic: 'Liên từ',
      why: 'Hai vế đối lập (tăng – giảm) → whereas. (B) therefore là trạng từ liên kết, không nối 2 mệnh đề bằng dấu phẩy.' },
    { q: 'We will hold the company picnic outdoors ______ it rains heavily on Saturday.', options: ['if', 'unless', 'because', 'since'], answer: 1, topic: 'Liên từ',
      why: 'unless = trừ khi (trời mưa to thì mới không tổ chức ngoài trời). (A) if làm câu vô lý.' },
    { q: 'The manager has not decided ______ to hold the training in the morning or the afternoon.', options: ['that', 'either', 'which', 'whether'], answer: 3, topic: 'Liên từ',
      why: 'decide whether to V … or … (quyết định có nên… hay…). (B) either không đứng sau decide + to V.' },

    // --- Đại từ & đại từ quan hệ ---
    { q: 'The employees ______ have completed the safety course will receive a certificate.', options: ['which', 'who', 'whose', 'whom'], answer: 1, topic: 'Đại từ & đại từ quan hệ',
      why: 'Tiền ngữ chỉ người (employees) + chỗ trống làm chủ ngữ của "have completed" → who. whom chỉ làm tân ngữ.' },
    { q: 'Mr. Davis prefers to review the contracts ______ rather than delegate the task.', options: ['him', 'his', 'himself', 'he'], answer: 2, topic: 'Đại từ & đại từ quan hệ',
      why: 'Đại từ phản thân nhấn mạnh "tự mình làm" → himself.' },
    { q: 'Verdant Foods, ______ headquarters is in Singapore, has opened a branch in Hanoi.', options: ['whose', 'who', 'which', 'that'], answer: 0, topic: 'Đại từ & đại từ quan hệ',
      why: 'Sau chỗ trống là danh từ (headquarters) chỉ sở hữu của công ty → whose. (D) that không dùng sau dấu phẩy.' },
    { q: 'Ms. Ito asked the interns to submit ______ reports before leaving for the day.', options: ['their', 'them', 'theirs', 'themselves'], answer: 0, topic: 'Đại từ & đại từ quan hệ',
      why: 'Trước danh từ "reports" cần tính từ sở hữu → their. (C) theirs là đại từ sở hữu, đứng một mình.' },
    { q: 'The new leave policy applies to all staff members, including ______ who work part-time.', options: ['these', 'those', 'them', 'they'], answer: 1, topic: 'Đại từ & đại từ quan hệ',
      why: 'those who = những người mà. Không dùng "them who".' },
    { q: 'The supplier ______ we signed a contract with last year has raised its prices.', options: ['whom', 'whose', 'what', 'which'], answer: 3, topic: 'Đại từ & đại từ quan hệ',
      why: 'Tiền ngữ là công ty (vật) làm tân ngữ của "with" → which. (A) whom chỉ người; (C) what không có tiền ngữ.' },
    { q: 'If you have any questions about the schedule, please contact Ms. Ruiz or ______.', options: ['I', 'my', 'me', 'mine'], answer: 2, topic: 'Đại từ & đại từ quan hệ',
      why: 'Làm tân ngữ của "contact" (song song với Ms. Ruiz) → đại từ tân ngữ me.' },
    { q: 'The office building ______ was renovated last year now has solar panels on its roof.', options: ['who', 'where', 'what', 'that'], answer: 3, topic: 'Đại từ & đại từ quan hệ',
      why: 'Tiền ngữ là vật, chỗ trống làm chủ ngữ của "was renovated" → that. Bẫy (B) where cần mệnh đề đầy đủ phía sau.' },
    { q: 'Our new office chairs are more durable than ______ of our competitors.', options: ['those', 'that', 'them', 'these'], answer: 0, topic: 'Đại từ & đại từ quan hệ',
      why: 'Thay cho danh từ số nhiều đã nhắc (chairs) trong phép so sánh → those. (B) that thay cho danh từ số ít.' },
    { q: 'Mr. Park visited the factory ______ his grandfather had worked for thirty years.', options: ['which', 'where', 'when', 'what'], answer: 1, topic: 'Đại từ & đại từ quan hệ',
      why: 'Sau chỗ trống là mệnh đề đầy đủ (his grandfather had worked) + tiền ngữ nơi chốn → where. (A) which cần thiếu thành phần (worked at/in which).' }
  );

  /* ================= PART 6 — 8 đoạn mới ================= */
  R.p6.push(
    {
      title: 'Email — Office move',
      text: 'To: All Staff\nFrom: Laura Kent, Office Manager\nDate: June 3\nSubject: Office move\n\nDear colleagues,\n\nAs you know, our team will relocate to the fifth floor of the Harmon Building at the end of this month. The movers [1] all furniture and equipment on the weekend of June 28. Before then, please pack the contents of your desk in the boxes provided. [2] Each box should be clearly labeled with your name and new desk number.\n\nPlease note that the IT department will disconnect all computers on Friday afternoon. [3], you should save any important files to the shared drive before 3:00 P.M. that day.\n\nThank you for your [4] during this busy period.\n\nLaura Kent',
      blanks: [
        { options: ['transported', 'will transport', 'have transported', 'were transporting'], answer: 1, why: 'Email ngày June 3, việc chuyển đồ vào June 28 → tương lai: will transport.' },
        { options: ['Boxes can be picked up from the supply room starting Monday.', 'The Harmon Building was built nearly forty years ago.', 'Our new clients will visit the office in July.', "Thank you for attending the moving company's presentation."], answer: 0, why: 'Câu trước nói "pack … in the boxes provided", câu sau nói về dán nhãn thùng → câu chèn nói nơi lấy thùng. (B)(C)(D) lạc đề.' },
        { options: ['However', 'Therefore', 'Instead', 'Meanwhile'], answer: 1, why: 'Máy tính bị ngắt kết nối → vì vậy cần lưu file trước: Therefore (kết quả).' },
        { options: ['cooperate', 'cooperative', 'cooperatively', 'cooperation'], answer: 3, why: 'Sau tính từ sở hữu "your" cần danh từ → cooperation.' }
      ]
    },
    {
      title: 'Notice — Riverside Public Library',
      text: 'NOTICE\n\nThe Riverside Public Library will be [1] closed from August 5 to August 16 while new shelving and lighting are installed. During this time, books can be returned at the drop box located [2] the main entrance. [3] Library cards that expire during the closure will be automatically extended by one month.\n\nWe apologize for any inconvenience and look forward to [4] you in our improved facility.\n\nRiverside Public Library Board',
      blanks: [
        { options: ['temporary', 'temporarily', 'temporariness', 'temporaries'], answer: 1, why: 'Bổ nghĩa cho tính từ/phân từ "closed" → trạng từ temporarily.' },
        { options: ['beside', 'among', 'throughout', 'into'], answer: 0, why: 'beside = bên cạnh (vị trí thùng trả sách). among cần nhiều đối tượng; into chỉ chuyển động.' },
        { options: ['The library was founded by a local publisher in 1952.', 'The new lighting has been praised by many visitors.', 'Our online catalog and e-book service will remain available.', 'New members must pay an annual fee of $20.'], answer: 2, why: 'Đoạn đang liệt kê dịch vụ vẫn hoạt động khi đóng cửa (trả sách, gia hạn thẻ) → (C). (B) mâu thuẫn: đèn mới chưa lắp xong.' },
        { options: ['welcome', 'welcoming', 'be welcomed', 'welcomed'], answer: 1, why: 'look forward to + V-ing (to là giới từ) → welcoming.' }
      ]
    },
    {
      title: 'Advertisement — Sunrise Language Center',
      text: 'Do you need to improve your business English quickly? Sunrise Language Center offers intensive evening courses designed [1] for working professionals. Classes are small, with no more than eight students, so every learner receives plenty of individual attention. [2]\n\nOur instructors are all certified teachers [3] have experience working in international companies. Courses begin on the first Monday of every month, and the first lesson is free.\n\nSpaces fill up quickly, so we encourage you to register [4]. Visit www.sunrise-lc.com for details.',
      blanks: [
        { options: ['specify', 'specification', 'specific', 'specifically'], answer: 3, why: 'Bổ nghĩa cho phân từ "designed" → trạng từ specifically (được thiết kế riêng cho).' },
        { options: ['Our students come mostly from local high schools.', 'In addition, lessons focus on practical skills such as giving presentations and writing e-mails.', 'Unfortunately, the center will close next year.', 'Please return your textbooks at the end of the course.'], answer: 1, why: 'Tiếp tục liệt kê ưu điểm khóa học → (B) "In addition…". (A) mâu thuẫn với "working professionals"; (C) sai giọng quảng cáo.' },
        { options: ['who', 'whom', 'whose', 'which'], answer: 0, why: 'Tiền ngữ chỉ người (teachers) làm chủ ngữ của "have" → who.' },
        { options: ['lately', 'previously', 'early', 'formerly'], answer: 2, why: 'Chỗ ngồi hết nhanh → nên đăng ký SỚM: early. (A)(B)(D) đều nói về quá khứ.' }
      ]
    },
    {
      title: 'Memo — Visitor registration',
      text: 'MEMO\nTo: All Employees\nFrom: Security Office\nDate: February 10\nRe: Visitor registration\n\nEffective March 1, all visitors to our facility [1] to sign in at the front desk and wear a visitor badge at all times. Employees who are expecting guests should register them online at least one day in advance. [2] This will allow security staff to prepare badges before the visitors arrive.\n\nVisitors must be accompanied by an employee [3] they are inside the building. Anyone found without a badge will be asked to return to the front desk.\n\nWe appreciate your help in keeping our workplace [4].',
      blanks: [
        { options: ['required', 'will be required', 'are requiring', 'have required'], answer: 1, why: 'Áp dụng từ March 1 (tương lai) và khách "được yêu cầu" → bị động tương lai: will be required.' },
        { options: ['Our cafeteria will also be renovated in March.', 'Several visitors praised the lobby design.', 'Visitors may park in any available space.', 'The registration form can be found on the Security page of the intranet.'], answer: 3, why: 'Câu trước nói đăng ký online → câu chèn chỉ nơi có mẫu đăng ký; câu sau "This will allow…" nối tiếp hợp lý. (A)(B)(C) lạc đề.' },
        { options: ['while', 'during', 'since', 'unless'], answer: 0, why: 'Theo sau là mệnh đề + nghĩa "trong khi" → while. (B) during là giới từ.' },
        { options: ['safely', 'safety', 'safe', 'safest'], answer: 2, why: 'keep + O + TÍNH TỪ → keep our workplace safe.' }
      ]
    },
    {
      title: 'Email — Subscription renewal',
      text: 'Dear Ms. Alvarez,\n\nThank you for being a subscriber to Home & Garden Monthly. Our records show that your subscription [1] on April 30. To continue receiving the magazine without interruption, simply renew online before that date.\n\nAs a loyal reader, you are [2] for a special rate of $36 for two years, which is 25 percent off the regular price. [3]\n\nIf you have already renewed, please [4] this message. We truly value your readership.\n\nSincerely,\nCustomer Service Team',
      blanks: [
        { options: ['expiring', 'expired', 'has expired', 'will expire'], answer: 3, why: 'Gia hạn "before that date" → ngày hết hạn chưa tới → tương lai: will expire.' },
        { options: ['eligible', 'possible', 'available', 'capable'], answer: 0, why: 'be eligible for = đủ điều kiện nhận (ưu đãi). (C) available for chỉ vật có sẵn, không dùng cho người.' },
        { options: ['Our first issue was published twenty years ago.', 'Your package has been shipped today.', 'This offer is valid only until the end of the month.', 'Gardening is a popular hobby in many countries.'], answer: 2, why: 'Câu trước nói giá ưu đãi → câu chèn nêu thời hạn ưu đãi. (B) không liên quan đến gia hạn tạp chí.' },
        { options: ['disregard', 'discontinue', 'disapprove', 'disclose'], answer: 0, why: '"Nếu đã gia hạn rồi, vui lòng BỎ QUA thư này" → disregard.' }
      ]
    },
    {
      title: 'Article — Morning Crust Bakery expands',
      text: 'GREENVILLE (October 4) — Morning Crust Bakery, a family-owned business on Elm Street, will open its second location next month. The new shop, [1] on Park Avenue, will be twice as large as the original store and will include a seating area for thirty customers.\n\n"Our customers have been asking for a place to sit and enjoy their coffee," said owner Maria Lopes. [2] The bakery will also begin offering baking classes on weekends.\n\nThe Park Avenue shop is expected to employ about fifteen people. [3] interested in working there can apply in person at the Elm Street store. Ms. Lopes added that the original location will continue to operate [4] its usual hours.',
      blanks: [
        { options: ['locating', 'located', 'location', 'locates'], answer: 1, why: 'Rút gọn mệnh đề bị động (which is located) → located.' },
        { options: ['"The new space will finally allow us to do that."', '"We plan to close the Elm Street store soon."', '"Bread prices have risen across the country."', '"I started working here when I was a student."'], answer: 0, why: 'Câu trước: khách muốn có chỗ ngồi → câu chèn: cửa hàng mới đáp ứng điều đó ("do that"). (B) mâu thuẫn với câu cuối (cửa hàng cũ vẫn hoạt động).' },
        { options: ['They', 'Them', 'Those', 'Theirs'], answer: 2, why: 'Those (who are) interested = những người quan tâm. (A) They không đi trực tiếp với tính từ theo cấu trúc này.' },
        { options: ['along', 'while', 'between', 'during'], answer: 3, why: 'during + danh từ (its usual hours). (B) while là liên từ.' }
      ]
    },
    {
      title: 'Email — Price adjustment',
      text: 'To: Purchasing Department\nFrom: Kenji Mori, Delta Paper Supply\nSubject: Price adjustment\n\nDear valued customer,\n\nWe are writing to inform you that, [1] rising transportation costs, the prices of our paper products will increase by 4 percent beginning July 1. We have worked hard to keep our prices stable for the past three years, and this decision was not made [2].\n\n[3] Orders placed before June 30 will be charged at the current rates. To help you plan, we have attached an updated price list.\n\nShould you have any questions, please contact your account representative, who will be happy to [4] you.\n\nBest regards,\nKenji Mori',
      blanks: [
        { options: ['because', 'although', 'despite', 'due to'], answer: 3, why: 'Theo sau là cụm danh từ (rising transportation costs) + nghĩa nguyên nhân → due to. (A)(B) là liên từ; (C) sai nghĩa.' },
        { options: ['lightly', 'light', 'lighten', 'lighter'], answer: 0, why: 'not made lightly = không được đưa ra một cách tùy tiện → trạng từ lightly bổ nghĩa cho "made".' },
        { options: ['We are pleased to announce a reduction in prices.', 'However, we would like to give you time to prepare.', 'Paper is made from a variety of materials.', 'Our warehouse was recently moved to a new city.'], answer: 1, why: 'Câu sau nói đơn đặt trước June 30 giữ giá cũ → câu chèn "cho bạn thời gian chuẩn bị". (A) mâu thuẫn (giá tăng chứ không giảm).' },
        { options: ['assistance', 'assistant', 'assist', 'assisted'], answer: 2, why: 'be happy to + V nguyên mẫu → assist.' }
      ]
    },
    {
      title: 'Notice — Community Volunteer Day',
      text: 'Join Us for Community Volunteer Day!\n\nOn Saturday, May 18, employees of Brookfield Insurance will spend the day helping to clean up Lakeside Park. This is the fifth year that our company [1] in this event. Last year, more than 120 staff members and their families took part.\n\nVolunteers will meet at the park\'s north gate at 8:30 A.M. Gloves, trash bags, and other supplies [2] by the city. [3] Lunch will be served at noon in the picnic area.\n\nIf you would like to participate, please sign up with Tom Becker in Human Resources [4] May 10.',
      blanks: [
        { options: ['participates', 'has participated', 'will have participated', 'participated'], answer: 1, why: 'Cấu trúc "This is the + số thứ tự + time/year that + hiện tại hoàn thành" → has participated.' },
        { options: ['will provide', 'are providing', 'provide', 'will be provided'], answer: 3, why: 'Đồ dùng "được cung cấp" bởi thành phố (by the city) + sự kiện tương lai → bị động: will be provided.' },
        { options: ['Lakeside Park is the oldest park in the city.', 'The event was canceled because of bad weather.', 'Participants are advised to wear comfortable clothes and bring a water bottle.', 'Brookfield Insurance offers a variety of policies.'], answer: 2, why: 'Đoạn đang hướng dẫn chuẩn bị cho ngày tình nguyện → (C). (B) mâu thuẫn: sự kiện vẫn đang mời đăng ký.' },
        { options: ['no later than', 'as long as', 'in case of', 'prior'], answer: 0, why: 'no later than + ngày = chậm nhất là. (D) thiếu "to" (prior to); (B) là liên từ cần mệnh đề.' }
      ]
    }
  );

  /* ================= PART 7 — 8 bài đơn + 4 bài kép ================= */
  R.p7.push(
    {
      title: 'Email — New room booking system (bài đơn)',
      docs: [
        'From: Priya Nair, Facilities Manager\nTo: All Employees, Coastline Media\nDate: September 9\nSubject: New room booking system\n\nHello everyone,\n\nStarting Monday, September 16, all meeting rooms at our Bay Street office must be reserved through the new RoomLink app instead of the paper sign-up sheets posted outside each room. — [1] — The app can be accessed from any company computer or smartphone.\n\nRoomLink shows the size of each room and the equipment available, such as projectors and video conference cameras. — [2] — Reservations can be made up to four weeks in advance, and each booking is limited to three hours. If you need a room for longer, please contact my office directly.\n\nPlease remember to cancel your booking if your meeting is called off so that colleagues can use the space. — [3] — Rooms that remain empty fifteen minutes after the start of a booking will automatically be released.\n\nA short video tutorial is available on the intranet. — [4] —\n\nPriya Nair'
      ],
      questions: [
        { q: 'What is the purpose of the e-mail?', options: ['To introduce a new reservation method', 'To announce the opening of a new office', 'To request feedback on meeting rooms', 'To explain a change in working hours'], answer: 0,
          why: 'Đoạn 1: phòng họp "must be reserved through the new RoomLink app instead of the paper sign-up sheets" → giới thiệu cách đặt phòng mới.' },
        { q: 'What is indicated about bookings?', options: ['They must be approved by a manager.', 'They cannot exceed three hours.', 'They can be made up to two months ahead.', 'They require a paper form.'], answer: 1,
          why: '"each booking is limited to three hours". (C) sai: chỉ đặt trước tối đa 4 tuần. (D) giấy bị thay thế.' },
        { q: 'What will happen if a room is not used shortly after a booking begins?', options: ['The employee will be charged a fee.', 'The booking will be extended.', 'The room will become available to others.', 'The facilities manager will call the employee.'], answer: 2,
          why: '"Rooms that remain empty fifteen minutes after the start of a booking will automatically be released" → phòng được trả lại cho người khác.' },
        { q: 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "The paper sheets will be removed this Friday."', options: ['[1]', '[2]', '[3]', '[4]'], answer: 0,
          why: '"The paper sheets" phải đứng ngay sau câu nhắc đến "paper sign-up sheets" → vị trí [1].' }
      ]
    },
    {
      title: 'Notice — Pine Hill Apartments (bài đơn)',
      docs: [
        'NOTICE TO RESIDENTS OF PINE HILL APARTMENTS\n\nPlease be advised that water service to Buildings C and D will be shut off on Wednesday, November 6, from 9:00 A.M. to approximately 2:00 P.M. The interruption is necessary so that workers can replace an aging main pipe beneath the parking area. Buildings A and B will not be affected.\n\nResidents are encouraged to store water for drinking and cooking before the work begins. When service resumes, the water may appear cloudy for a short time. This is normal and should clear within a few minutes of running the tap.\n\nDuring the work, part of the parking area will be closed. Vehicles parked in the marked section must be moved by 8:00 A.M. on the day of the work. Questions may be directed to the management office at 555-0192.'
      ],
      questions: [
        { q: 'Why will the water be shut off?', options: ['To repair a damaged roof', 'To replace an old pipe', 'To install new water meters', 'To clean the water tanks'], answer: 1,
          why: '"so that workers can replace an aging main pipe" → aging = old (paraphrase).' },
        { q: 'What is NOT mentioned in the notice?', options: ['The time the work will start', 'The buildings that will be affected', 'The cost of the repairs', 'A change in the appearance of the water'], answer: 2,
          why: 'Có nêu giờ bắt đầu (9:00 A.M.), tòa C và D, nước có thể đục (cloudy). Không nhắc chi phí sửa chữa.' },
        { q: 'What are some residents asked to do by 8:00 A.M.?', options: ['Turn off their taps', 'Visit the management office', 'Collect water containers', 'Move their vehicles'], answer: 3,
          why: '"Vehicles parked in the marked section must be moved by 8:00 A.M." (A)(C) là bẫy liên tưởng tới nước.' }
      ]
    },
    {
      title: 'Text messages — Print shop (bài đơn)',
      docs: [
        'Sofia Reyes [10:12 A.M.]: Hi Ben, are you still at the print shop?\nBen Walsh [10:14 A.M.]: Yes, I\'m waiting for the brochures for tomorrow\'s trade show. They should be ready in twenty minutes.\nSofia Reyes [10:15 A.M.]: Great. Could you also ask them to print fifty business cards for Mr. Ortiz? He just joined the sales team and doesn\'t have any yet.\nBen Walsh [10:17 A.M.]: Sure. Do they have his details?\nSofia Reyes [10:18 A.M.]: I just e-mailed them his title and phone number.\nBen Walsh [10:31 A.M.]: The clerk says business cards take a full day.\nSofia Reyes [10:32 A.M.]: That\'s fine. He won\'t need them until next week.'
      ],
      questions: [
        { q: 'Why is Mr. Walsh at the print shop?', options: ['To pick up materials for an event', 'To apply for a job', 'To repair a printer', 'To meet a new client'], answer: 0,
          why: '"I\'m waiting for the brochures for tomorrow\'s trade show" → brochures = materials, trade show = event.' },
        { q: 'What is indicated about Mr. Ortiz?', options: ['He works at the print shop.', 'He is a new employee.', 'He is organizing the trade show.', 'He lost his business cards.'], answer: 1,
          why: '"He just joined the sales team" → nhân viên mới. (D) sai: anh ấy chưa từng có danh thiếp.' },
        { q: 'At 10:32 A.M., what does Ms. Reyes most likely mean when she writes, "That\'s fine"?', options: ['She is satisfied with the brochure design.', 'She agrees to pay an extra fee.', 'The delay will not cause a problem.', 'Mr. Walsh can leave the shop now.'], answer: 2,
          why: 'Trả lời cho "business cards take a full day" + "He won\'t need them until next week" → việc phải chờ không thành vấn đề.' }
      ]
    },
    {
      title: 'Article — Millbrook bike-sharing program (bài đơn)',
      docs: [
        'MILLBROOK (April 2) — The city of Millbrook will launch a bike-sharing program this summer, giving residents and visitors a new way to travel around the downtown area. Starting June 1, 200 bicycles will be available at 25 stations, most of them located near bus stops and public parking garages.\n\nUsers will be able to unlock a bicycle using a smartphone app and return it to any station. A single ride of up to 30 minutes will cost $2, while a monthly pass will be offered for $15. City officials say the program is intended to ease traffic congestion and reduce the demand for parking spaces downtown.\n\nThe program will be operated by CycleWay, a company that runs similar services in four other cities. According to CycleWay spokesperson Dana Fields, the bicycles are inspected every week and are equipped with lights for evening use. If the program proves popular, the city plans to add stations in the surrounding neighborhoods next year.'
      ],
      questions: [
        { q: 'What is the article mainly about?', options: ['The opening of a parking garage', 'A bicycle race downtown', 'The expansion of a bus route', 'A new transportation service'], answer: 3,
          why: 'Cả bài nói về chương trình xe đạp công cộng "a new way to travel around the downtown area".' },
        { q: 'According to the article, what is one goal of the program?', options: ['To attract tourists to the city', 'To reduce traffic in the downtown area', 'To create jobs for local residents', 'To promote a new smartphone'], answer: 1,
          why: '"intended to ease traffic congestion" → giảm ùn tắc giao thông.' },
        { q: 'What is suggested about CycleWay?', options: ['It is based in Millbrook.', 'It will build new parking garages.', 'It has experience managing bike-sharing programs.', 'It charges $15 for a single ride.'], answer: 2,
          why: '"runs similar services in four other cities" → đã có kinh nghiệm. (D) sai: $15 là vé tháng, $2 là một lượt.' },
        { q: 'The word "ease" in paragraph 2, line 3, is closest in meaning to', options: ['relieve', 'simplify', 'comfort', 'slow'], answer: 0,
          why: 'ease traffic congestion = làm giảm bớt ùn tắc → relieve. (B) simplify = đơn giản hóa, không đi với congestion.' }
      ]
    },
    {
      title: 'Job posting — Harbor Point Hotel (bài đơn)',
      docs: [
        'Harbor Point Hotel — Now Hiring: Front Desk Associate (Full-Time)\n\nHarbor Point Hotel, a 180-room waterfront hotel, is seeking a friendly and organized Front Desk Associate to join our guest services team.\n\nResponsibilities:\n• Check guests in and out and process payments\n• Respond to guest inquiries by phone, e-mail, and in person\n• Coordinate with housekeeping to ensure rooms are ready on time\n\nRequirements:\n• At least one year of customer service experience\n• Ability to work evening and weekend shifts\n• Knowledge of a second language is preferred but not required\n\nWe offer competitive pay, free meals during shifts, and discounted stays at our partner hotels. To apply, send your résumé and a cover letter to jobs@harborpointhotel.com by March 15. Only candidates selected for an interview will be contacted.'
      ],
      questions: [
        { q: 'What is NOT listed as a responsibility of the position?', options: ['Handling payments', 'Answering guest questions', 'Cleaning guest rooms', 'Working with the housekeeping staff'], answer: 2,
          why: 'Chỉ "coordinate with housekeeping" (phối hợp), không tự dọn phòng. (A)(B)(D) đều có trong danh sách.' },
        { q: 'What is a requirement for the position?', options: ['Fluency in two languages', 'Availability on weekends', 'A degree in hotel management', 'Experience as a manager'], answer: 1,
          why: '"Ability to work evening and weekend shifts". Bẫy (A): ngoại ngữ chỉ là "preferred but not required".' },
        { q: 'What benefit is mentioned?', options: ['Free parking', 'A signing bonus', 'Paid language classes', 'Reduced rates at other hotels'], answer: 3,
          why: '"discounted stays at our partner hotels" → giá ưu đãi ở khách sạn khác.' },
        { q: 'What is suggested about applicants who are not selected for an interview?', options: ['They will not be contacted.', 'They will receive an e-mail.', 'They may reapply in March.', 'They should call the hotel.'], answer: 0,
          why: '"Only candidates selected for an interview will be contacted" → người không được chọn sẽ không nhận liên lạc.' }
      ]
    },
    {
      title: 'Letter — NAID membership (bài đơn)',
      docs: [
        'National Association of Interior Designers\n412 Grant Avenue, Chicago, IL 60601\n\nMay 20\n\nMr. Victor Lang\nLang Design Studio\n88 Orchard Street\nMilwaukee, WI 53202\n\nDear Mr. Lang,\n\nThank you for your continued membership in the National Association of Interior Designers (NAID). Your current membership will end on June 30. We hope you will renew so that you can continue to enjoy the benefits of membership, including access to our online library of design resources, discounted registration for our annual convention, and a listing in our directory of certified designers.\n\nThis year, members who renew before June 1 will also receive a free copy of Spaces That Work, a new book written by several of our senior members. To renew, simply complete the enclosed form and return it with your payment, or renew online at www.naid.org/renew.\n\nWe look forward to seeing you at this year\'s convention in Denver.\n\nSincerely,\nGrace Holloway\nMembership Coordinator'
      ],
      questions: [
        { q: 'Why was the letter sent?', options: ['To invite Mr. Lang to speak at a convention', 'To remind Mr. Lang to renew his membership', "To confirm Mr. Lang's registration for an event", 'To thank Mr. Lang for writing a book'], answer: 1,
          why: '"Your current membership will end on June 30. We hope you will renew…" → nhắc gia hạn hội viên.' },
        { q: 'What is NOT mentioned as a membership benefit?', options: ['Access to online materials', 'Reduced convention fees', 'A directory listing', 'Free consultations with senior members'], answer: 3,
          why: 'Lợi ích được nêu: thư viện online, giảm phí hội nghị, có tên trong danh bạ. "senior members" chỉ là tác giả cuốn sách, không có tư vấn miễn phí.' },
        { q: 'How can Mr. Lang receive a free book?', options: ['By renewing before a certain date', 'By attending the convention in Denver', 'By recommending a new member', 'By writing a review'], answer: 0,
          why: '"members who renew before June 1 will also receive a free copy" → gia hạn trước một ngày nhất định.' }
      ]
    },
    {
      title: 'Web page — Greenleaf Electronics return policy (bài đơn)',
      docs: [
        'Greenleaf Electronics — Return Policy\n\nWe want you to be completely satisfied with your purchase. Most items bought at Greenleaf Electronics stores or on our Web site may be returned within 30 days of delivery for a full refund. Items must be returned in their original packaging with all accessories and manuals included.\n\nThe following exceptions apply:\n• Opened software and video games can be exchanged only for the same title.\n• Mobile phones must be returned within 14 days.\n• Items marked "Final Sale" cannot be returned or exchanged.\n\nRefunds are issued to the original method of payment and normally appear within five business days. Customers who purchased items online may return them to any of our stores or ship them back using the prepaid label included with every order. Members of our Greenleaf Plus program enjoy an extended return period of 60 days on all eligible items.'
      ],
      questions: [
        { q: 'What is the purpose of the Web page?', options: ['To advertise a sale', 'To describe a membership program', 'To explain conditions for returning items', 'To announce new store locations'], answer: 2,
          why: 'Tiêu đề "Return Policy" và toàn bộ nội dung là điều kiện trả hàng. (B) Greenleaf Plus chỉ được nhắc một câu.' },
        { q: 'What is indicated about mobile phones?', options: ['They cannot be returned.', 'They have a shorter return period.', 'They can only be exchanged.', 'They must be shipped back.'], answer: 1,
          why: 'Điện thoại phải trả trong 14 ngày, ngắn hơn mức chung 30 ngày.' },
        { q: 'What is true about items purchased online?', options: ['They can be returned in a store.', 'They are not eligible for refunds.', 'They require a return fee.', 'They are refunded in store credit.'], answer: 0,
          why: '"Customers who purchased items online may return them to any of our stores". (C) sai: có nhãn gửi trả trả trước (prepaid).' },
        { q: 'The word "issued" in paragraph 3, line 1, is closest in meaning to', options: ['published', 'given', 'printed', 'discussed'], answer: 1,
          why: 'Refunds are issued = tiền hoàn được trả/cấp → given. (A)(C) là nghĩa "phát hành/in ấn", không hợp với refund.' }
      ]
    },
    {
      title: 'Article — Tessaro Foods wins award (bài đơn)',
      docs: [
        'BRIGHTON BUSINESS NEWS — Tessaro Foods Recognized for Sustainability\n\nTessaro Foods, a maker of frozen meals based in Brighton, received the Regional Green Business Award last Thursday. The award is given each year to a company that has made significant efforts to reduce its environmental impact.\n\nOver the past two years, Tessaro has replaced the plastic trays used in its products with containers made from recycled paper. The company has also installed solar panels on the roof of its production plant, which now supply nearly 40 percent of the facility\'s electricity.\n\n"We started with small changes, like turning off equipment at night," said operations director Lionel Baptiste. "Our employees suggested many of the ideas that made the biggest difference." Tessaro plans to use the $10,000 prize to fund a program that rewards staff for new environmental proposals.'
      ],
      questions: [
        { q: 'Why did Tessaro Foods receive an award?', options: ['For creating new frozen meals', 'For its environmental efforts', 'For hiring local workers', 'For increasing its sales'], answer: 1,
          why: 'Giải thưởng dành cho công ty "made significant efforts to reduce its environmental impact".' },
        { q: 'What is NOT mentioned as a change made by Tessaro?', options: ['Using recycled packaging', 'Generating some of its own electricity', 'Switching off machines at night', 'Reducing the size of its products'], answer: 3,
          why: 'Có nêu: hộp giấy tái chế, pin mặt trời, tắt thiết bị ban đêm. Không nói giảm kích cỡ sản phẩm.' },
        { q: "What is suggested about Tessaro's employees?", options: ["They contributed to the company's success.", 'They will each receive a bonus this year.', 'They installed the solar panels themselves.', 'They nominated the company for the award.'], answer: 0,
          why: '"Our employees suggested many of the ideas that made the biggest difference" → nhân viên góp phần vào thành công. (B) sai: chỉ thưởng cho đề xuất mới, không phải ai cũng nhận.' }
      ]
    },
    {
      title: 'Workshop schedule + Email — Westfield Community College (bài kép)',
      docs: [
        'Westfield Community College — Professional Skills Workshops (Spring)\n\nEffective Business Writing — April 4 — 6:00–8:30 P.M. — $45\nIntroduction to Spreadsheets — April 11 — 6:00–9:00 P.M. — $60\nPublic Speaking Basics — April 18 — 6:00–8:30 P.M. — $45\nProject Management Essentials — April 25 (Saturday) — 9:00 A.M.–4:00 P.M. — $120\n\nAll workshops take place in Room 204 of the Harmon Building except Introduction to Spreadsheets, which is held in Computer Lab B. Participants who register for two or more workshops receive a 10% discount on the total fee. Lunch is provided at full-day workshops.',
        'To: registration@westfieldcc.edu\nFrom: Hannah Cole\nDate: March 20\nSubject: Workshop registration\n\nHello,\n\nI would like to register for the workshops on April 11 and April 18. My manager has asked me to improve my presentation skills, and I also need to learn how to organize data for our monthly reports. Could you tell me whether I should bring my own laptop to the first workshop? Also, I may have to work late on April 18. If that happens, is it possible to transfer to a later session?\n\nThank you,\nHannah Cole'
      ],
      questions: [
        { q: 'What is indicated about the workshops?', options: ['They are all held in the evening.', 'They are taught by the same instructor.', 'They are open only to college students.', 'One of them includes a meal.'], answer: 3,
          why: '"Lunch is provided at full-day workshops" → workshop April 25 có bữa trưa. (A) sai vì April 25 học ban ngày.' },
        { q: "Which workshop will help Ms. Cole meet her manager's request?", options: ['Effective Business Writing', 'Introduction to Spreadsheets', 'Public Speaking Basics', 'Project Management Essentials'], answer: 2,
          why: 'Quản lý yêu cầu "improve my presentation skills" → Public Speaking Basics (April 18).' },
        { q: 'Where will Ms. Cole attend her first workshop?', options: ['In Room 204', 'In Computer Lab B', 'In the college library', 'At her office'], answer: 1,
          why: 'Câu hỏi kết hợp 2 bài: workshop đầu tiên của cô là April 11 (email) = Introduction to Spreadsheets, học ở Computer Lab B (lịch). (A) là phòng của các workshop khác.' },
        { q: 'How much will Ms. Cole most likely pay in total?', options: ['$105.00', '$90.00', '$99.00', '$94.50'], answer: 3,
          why: '$60 + $45 = $105; đăng ký 2 workshop được giảm 10% → $94.50. (A) là bẫy quên giảm giá.' },
        { q: 'What does Ms. Cole ask about?', options: ['The possibility of changing a session date', 'Parking near the college', 'A refund for a canceled workshop', 'The name of an instructor'], answer: 0,
          why: '"is it possible to transfer to a later session?" → hỏi khả năng đổi sang buổi khác.' }
      ]
    },
    {
      title: 'Invoice + Email — Fresh Fields Office Catering (bài kép)',
      docs: [
        'Fresh Fields Office Catering — INVOICE #4471\nCustomer: Marlow Architects, 15 Dock Road\nEvent date: October 8\n\nVegetable wrap platter — 2 × $38.00 — $76.00\nChicken sandwich platter — 3 × $42.00 — $126.00\nFruit tray — 2 × $25.00 — $50.00\nBottled water (case) — 1 × $12.00 — $12.00\nDelivery fee — $15.00\nTOTAL — $279.00\n\nPayment is due within 15 days of the event. Orders over $300 qualify for free delivery.',
        'To: billing@freshfieldscatering.com\nFrom: Owen Pratt, Marlow Architects\nDate: October 10\nSubject: Invoice #4471\n\nHello,\n\nThank you for providing lunch for our client meeting on October 8. Everyone enjoyed the food, especially the fruit. However, I noticed a mistake on the invoice. We ordered only two chicken sandwich platters, not three, and that is also what was delivered. Could you please send a corrected invoice? Also, we are planning a larger event in November for about 60 people, and I would like to discuss menu options with someone from your team.\n\nBest regards,\nOwen Pratt'
      ],
      questions: [
        { q: 'Why did Mr. Pratt write the e-mail?', options: ['To report a billing error', 'To place an order for October 8', 'To complain about food quality', 'To cancel an event'], answer: 0,
          why: '"I noticed a mistake on the invoice" → báo lỗi hóa đơn. (C) sai: mọi người thích đồ ăn.' },
        { q: 'Which item was Marlow Architects overcharged for?', options: ['Vegetable wrap platters', 'Fruit trays', 'Bottled water', 'Chicken sandwich platters'], answer: 3,
          why: 'Email: chỉ đặt 2 khay sandwich gà; hóa đơn ghi 3 → tính dư khay sandwich gà.' },
        { q: 'What will the corrected total most likely be?', options: ['$222.00', '$237.00', '$252.00', '$279.00'], answer: 1,
          why: 'Kết hợp 2 bài: bớt 1 khay $42.00 → $279.00 − $42.00 = $237.00.' },
        { q: 'What is suggested about the event planned for November?', options: ['It will take place at Fresh Fields.', 'It will be smaller than the October event.', 'It may qualify for free delivery.', 'It has already been paid for.'], answer: 2,
          why: 'Sự kiện "larger … about 60 people" → đơn hàng rất có thể trên $300, mà hóa đơn ghi "Orders over $300 qualify for free delivery". (B) ngược với "larger".' },
        { q: 'By what date must Marlow Architects pay the invoice?', options: ['October 10', 'October 15', 'November 8', 'October 23'], answer: 3,
          why: '"Payment is due within 15 days of the event"; sự kiện October 8 → hạn October 23. (A) là ngày viết email.' }
      ]
    },
    {
      title: 'Service notice + Email — Brennan Regional Rail (bài kép)',
      docs: [
        'Brennan Regional Rail — Service Notice\n\nEffective May 6, the following changes will be made to weekday service on the Northline:\n• The 7:15 A.M. train from Oakdale to Central Station will now depart at 7:05 A.M.\n• An additional express train will depart Oakdale at 7:40 A.M., stopping only at Linden Park before arriving at Central Station at 8:20 A.M.\n• The 6:30 P.M. return train from Central Station will be discontinued. Passengers may take the 6:15 P.M. or 6:50 P.M. train instead.\n\nMonthly pass holders may use express trains at no additional charge.',
        'To: Martin Yoo\nFrom: Elise Durand\nDate: May 2\nSubject: Next week\n\nHi Martin,\n\nI just saw that my morning train from Oakdale will leave ten minutes earlier starting Monday. That means I\'ll arrive at Central Station a little before 8:00, so I can open the office for the client visit on Tuesday as you asked. On the other hand, the train I usually take home is being cancelled, so I\'ll probably catch the earlier one. Would it be all right if I left work at 6:00 instead of 6:15 from now on? I\'m happy to start earlier to make up for it.\n\nElise'
      ],
      questions: [
        { q: 'What is the purpose of the notice?', options: ['To introduce new ticket prices', 'To explain a delay', 'To announce schedule changes', 'To advertise a new station'], answer: 2,
          why: 'Thông báo liệt kê các thay đổi giờ tàu từ May 6.' },
        { q: 'What is indicated about the express train?', options: ['It stops at every station.', 'It arrives at Central Station at 8:20 A.M.', 'It costs extra for pass holders.', 'It runs only on weekends.'], answer: 1,
          why: '"arriving at Central Station at 8:20 A.M." (A) sai: chỉ dừng ở Linden Park. (C) sai: vé tháng không mất thêm phí.' },
        { q: 'Which train will Ms. Durand most likely take in the morning?', options: ['The 7:05 A.M. train', 'The 7:15 A.M. train', 'The 7:40 A.M. train', 'The 6:50 A.M. train'], answer: 0,
          why: 'Tàu của cô "will leave ten minutes earlier" → chuyến 7:15 đổi thành 7:05. (B) là giờ cũ.' },
        { q: 'Which train does Ms. Durand usually take home?', options: ['The 6:15 P.M. train', 'The 6:50 P.M. train', 'The 6:30 P.M. train', 'The 7:05 P.M. train'], answer: 2,
          why: 'Email: chuyến về quen thuộc "is being cancelled"; thông báo: chuyến bị hủy là 6:30 P.M. → cần kết hợp 2 bài.' },
        { q: 'What does Ms. Durand ask Mr. Yoo for?', options: ['A ride to the station', 'Information about a client', 'A monthly train pass', 'Permission to change her working hours'], answer: 3,
          why: '"Would it be all right if I left work at 6:00 instead of 6:15" → xin đổi giờ làm.' }
      ]
    },
    {
      title: 'Advertisement + Email — Lumen Studio (bài kép)',
      docs: [
        'LUMEN STUDIO — Professional Photography for Businesses\nMake a strong impression with high-quality images.\n\n• Staff Portraits: $40 per person (minimum 5 people); taken at your office or our studio\n• Product Photography: $25 per item; includes basic editing\n• Event Coverage: $150 per hour (minimum 2 hours)\n\nAll digital images are delivered within 7 business days. Rush delivery (3 business days) is available for an extra 20%. New business clients receive 10% off their first booking. Call 555-0177 or e-mail bookings@lumenstudio.com.',
        'To: bookings@lumenstudio.com\nFrom: Carla Benson, Office Manager, Ridgeway Law Group\nDate: January 14\nSubject: Staff photos\n\nHello,\n\nOur firm is updating its Web site, and we need new portraits of our 12 attorneys. Since several of them have busy court schedules, we would prefer that your photographer come to our office rather than ask everyone to travel to your studio. Our Web designer needs the images by January 31, so would it be possible to schedule the session for the week of January 20? This would be the first time we have worked with your studio.\n\nThank you,\nCarla Benson'
      ],
      questions: [
        { q: 'What service does Ms. Benson request?', options: ['Product photography', 'Event coverage', 'Staff portraits', 'Web site design'], answer: 2,
          why: '"we need new portraits of our 12 attorneys" → chụp chân dung nhân viên. (D) là việc của Web designer, không phải Lumen.' },
        { q: 'Why does Ms. Benson want the photographer to visit her office?', options: ['The studio is too far away.', 'The attorneys have limited time.', 'The office has better lighting.', 'The photos are for an event.'], answer: 1,
          why: '"several of them have busy court schedules" → luật sư ít thời gian.' },
        { q: 'What is suggested about Ridgeway Law Group?', options: ['It will receive a discount.', 'It has used Lumen Studio before.', 'It needs photos of its products.', 'It plans to hire more attorneys.'], answer: 0,
          why: 'Email: "first time we have worked with your studio" + quảng cáo: "New business clients receive 10% off their first booking" → được giảm giá. (B) ngược lại.' },
        { q: 'How much will the portraits cost before any discount is applied?', options: ['$300', '$400', '$560', '$480'], answer: 3,
          why: '12 luật sư × $40 = $480.' },
        { q: 'In the e-mail, the word "session" in paragraph 1, line 4, is closest in meaning to', options: ['course', 'semester', 'appointment', 'conference'], answer: 2,
          why: 'schedule the session = đặt lịch buổi chụp → appointment. (A)(B) là nghĩa "khóa/học kỳ", không hợp ngữ cảnh.' }
      ]
    }
  );

  /* ================= PART 1 — ảnh chưa có câu hỏi (mô tả lấy từ Speaking Q3 / Writing Q1) ================= */
  L.p1.push(
    { photo: 'apron-smile', scene: 'Một nhân viên nữ đeo tạp dề đen đang mỉm cười trong quán đông khách.',
      options: ["A server is wearing an apron.", "A server is putting on an apron.", "The restaurant is empty.", "A woman is washing some dishes."], answer: 0,
      f: 'wearing = ĐANG MẶC SẴN (trạng thái) ≠ putting on = đang mặc vào (hành động). Bẫy kinh điển Part 1.',
      why: '(B) putting on là hành động mặc vào, ảnh chỉ cho thấy cô ấy đã mặc sẵn. (C) quán đông khách. (D) không rửa bát.' },
    { photo: 'bike-repair', scene: 'Trên đường đất ngoài trời: một cậu bé áo kẻ xanh ngồi xổm sửa xe đạp, một người đàn ông đứng giữ xe; xung quanh có vài xe đạp khác, phía sau là cây xanh.',
      options: ["Some bicycles are being ridden on a road.", "A boy is crouching next to a bicycle.", "A man is pumping air into a tire.", "Some trees are being cut down."], answer: 1,
      f: 'squat = crouch = kneel down (gần nghĩa) → nghe từ đồng nghĩa mô tả TƯ THẾ.',
      why: '(A) xe đang dựng, không ai đạp. (C) người đàn ông chỉ giữ xe, không bơm lốp. (D) cây chỉ ở phía sau, không ai chặt.' },
    { photo: 'bookshelf-reach', scene: 'Một người phụ nữ với tay lấy sách trên kệ sách đầy màu sắc.',
      options: ["A woman is arranging books in a box.", "A woman is reading at a table.", "A woman is reaching for a book.", "The shelves are being painted."], answer: 2,
      f: 'reach for + N = với tay lấy. Nhìn TAY: đang với lên kệ.',
      why: '(A) không có hộp. (B) không ngồi đọc. (D) "being painted" cần người đang sơn – không có.' },
    { photo: 'chefs-stove', scene: 'Hai đầu bếp đội mũ trắng đang nấu ăn bên bếp có nhiều nồi lớn bốc hơi.',
      options: ["The chefs are washing some pots.", "A chef is taking off his hat.", "Some plates are being stacked on a counter.", "Steam is rising from some pots."], answer: 3,
      f: 'Mô tả VẬT/hiện tượng cũng là đáp án: Steam is rising (hơi bốc lên). Đừng chỉ nghe động từ của người.',
      why: '(A) nồi có trong ảnh nhưng không ai rửa. (B) đầu bếp vẫn đội mũ. (C) không ai xếp đĩa.' },
    { photo: 'conference-table', scene: 'Bốn người đàn ông ngồi quanh một chiếc bàn họp dài, có laptop và giấy tờ.',
      options: ["Some men are seated around a table.", "Some men are standing by a window.", "A laptop is being repaired.", "Some papers are scattered on the floor."], answer: 0,
      f: 'be seated = be sitting (bị động mang nghĩa trạng thái) – cách diễn đạt rất hay gặp.',
      why: '(B) họ đang ngồi chứ không đứng. (C) laptop đang được dùng, không sửa. (D) giấy ở trên bàn, không phải trên sàn.' },
    { photo: 'cooking-demo', scene: 'Một đầu bếp áo trắng đang thái rau trên thớt; trên bàn inox có bát và nồi; phía sau một nhóm người đứng xem.',
      options: ["Some people are sitting in a dining area.", "A chef is slicing some vegetables.", "A chef is serving a meal to customers.", "Some bowls are being washed in a sink."], answer: 1,
      f: 'cut = slice = chop (thái/cắt) – Part 1 hay đổi sang từ đồng nghĩa.',
      why: '(A) mọi người đang đứng xem, không ngồi. (C) chưa phục vụ món. (D) bát để trên bàn, không ai rửa.' },
    { photo: 'hammer-worker', scene: 'Một công nhân đội mũ xanh dùng búa đóng vào các thanh thép trên công trường.',
      options: ["A worker is taking off his helmet.", "A worker is climbing a ladder.", "A worker is using a tool.", "Some steel bars are being loaded onto a truck."], answer: 2,
      f: 'Từ khái quát thay từ cụ thể: hammer → a tool; car → a vehicle. Đáp án đúng thường dùng từ chung.',
      why: '(A) anh ấy đang đội mũ (wearing), không cởi. (B) không có thang. (D) thép có trong ảnh nhưng không ai chất lên xe.' },
    { photo: 'handshake', scene: 'Một người đàn ông và một người phụ nữ bắt tay nhau qua bàn làm việc có laptop.',
      options: ["Two people are typing on a laptop.", "A man is handing a document to a woman.", "Two people are sitting side by side.", "Two people are greeting each other across a desk."], answer: 3,
      f: 'shake hands ≈ greet each other. across a desk = ở hai bên bàn (đối diện nhau).',
      why: '(A) laptop có trên bàn nhưng không ai gõ. (B) không đưa tài liệu. (C) họ ở hai phía bàn, không ngồi cạnh nhau.' },
    { photo: 'mountain-photo', scene: 'Hai người đứng cạnh chiếc ô tô đỏ đang mở cửa, giơ máy lên chụp ảnh núi tuyết.',
      options: ["Some people are taking photographs.", "Some people are getting into a car.", "A car is being washed.", "Some people are climbing a mountain."], answer: 0,
      f: 'take pictures = take photographs = photograph sth. Cửa xe mở KHÔNG có nghĩa là đang lên xe.',
      why: '(B) bẫy "cửa xe đang mở" – họ đứng chụp ảnh, không lên xe. (C) không ai rửa xe. (D) núi ở xa, họ không leo.' },
    { photo: 'park-bench', scene: 'Một người đàn ông đội mũ ngồi trên ghế dài trong công viên đầy cây xanh.',
      options: ["A man is painting a bench.", "A man is seated outdoors.", "A man is planting some trees.", "A man is taking off his hat."], answer: 1,
      f: 'Đáp án khái quát: in the park → outdoors; sitting → seated.',
      why: '(A) ghế có trong ảnh nhưng không ai sơn. (C) cây có sẵn, không trồng. (D) anh ấy đang đội mũ, không cởi.' },
    { photo: 'rain-run', scene: 'Trời mưa, một người đàn ông chạy qua đường ướt; phía sau có người cầm ô.',
      options: ["A man is opening an umbrella.", "A man is waiting at a bus stop.", "A man is running across a street.", "The street is being cleaned."], answer: 2,
      f: 'across + đường/phố = băng qua. Người ở hậu cảnh đang CẦM ô (holding) ≠ đang mở ô (opening).',
      why: '(A) bẫy: có người cầm ô nhưng không phải đang mở ô. (B) anh ấy đang chạy, không đứng chờ. (D) đường ướt do mưa, không ai lau.' },
    { photo: 'subway-station', scene: 'Ga tàu điện ngầm đông người: bên trái là đoàn tàu xanh–đỏ đang đỗ; hành khách đi dọc sân ga; phía trước là cầu thang có tay vịn gỗ.',
      options: ["A train is leaving a tunnel.", "Passengers are buying tickets.", "Some stairs are being repaired.", "A train is stopped at a platform."], answer: 3,
      f: 'Vị trí tàu: stopped at / pulling into / leaving – phân biệt kỹ trạng thái tàu trong ảnh.',
      why: '(A) tàu đang đỗ, không rời đường hầm. (B) hành khách đi dọc sân ga, không mua vé. (C) cầu thang có trong ảnh nhưng không ai sửa.' },
    { photo: 'train-arriving', scene: 'Một người ngồi trên sân ga trong khi đoàn tàu đang vào ga.',
      options: ["A train is pulling into a station.", "A person is boarding a train.", "Passengers are crowding onto the platform.", "Some tracks are being repaired."], answer: 0,
      f: 'pull into a station = (tàu) đang vào ga ≈ arriving. board = lên tàu.',
      why: '(B) người đó đang ngồi, chưa lên tàu. (C) chỉ có một người, không đông đúc. (D) không có ai sửa đường ray.' },
    { photo: 'two-laptops', scene: 'Hai laptop đặt cạnh nhau trên bàn gỗ, một người đang gõ phím trên một chiếc.',
      options: ["Two people are closing their laptops.", "Two computers have been placed side by side.", "A laptop is being put into a bag.", "A desk is being carried."], answer: 1,
      f: 'have/has been placed = đã được đặt sẵn (trạng thái) → dùng tốt cho ảnh có đồ vật. side by side = cạnh nhau.',
      why: '(A) chỉ có một người và đang gõ phím, không gập máy. (C) không có túi. (D) bàn đứng yên.' },
    { photo: 'workshop', scene: 'Một buổi hội thảo: nhiều người ngồi quanh bàn, một người đàn ông áo sọc đang nói, những người khác lắng nghe; có giấy tờ và máy tính bảng trên bàn.',
      options: ["A man is writing on a whiteboard.", "Some people are leaving the room.", "Some people are gathered around a table.", "Some tablets are being handed out."], answer: 2,
      f: 'be gathered around = tụ họp quanh. Nhóm người → nghe hành động CHUNG của cả nhóm.',
      why: '(A) người đàn ông đang nói, không viết bảng. (B) mọi người vẫn ngồi. (D) máy tính bảng nằm trên bàn, không ai phát.' }
  );

  /* ================= PART 2 — 40 câu mới ================= */
  L.p2.push(
    { type: 'When', q: 'When will the new menu be available?', options: ['The chef designed it.', 'Not until the printing is done.', 'A table for four, please.'], answer: 1,
      f: 'When → thời gian; dạng gián tiếp "Not until…" (mãi đến khi…) rất hay là đáp án.',
      why: '(B) trả lời gián tiếp: khi nào in xong. (A) trả lời Who. (C) bẫy liên tưởng nhà hàng (menu → table).' },
    { type: 'When', q: 'When did you last update the client list?', options: ["Yes, it's up to date.", 'On the shared drive.', 'Sometime last week, I think.'], answer: 2,
      f: 'When + quá khứ (did) → mốc quá khứ: last week, yesterday, two days ago.',
      why: '(A) Yes/No không trả lời câu Wh-; bẫy lặp "update/up to date". (B) trả lời Where.' },
    { type: 'When', q: 'When is the delivery truck supposed to arrive?', options: ['It should have been here already.', 'Two large boxes.', 'By the loading dock.'], answer: 0,
      f: 'Đáp án gián tiếp cho When: "It should have been here already" (đáng lẽ đã đến) = đang trễ.',
      why: '(A) gián tiếp: xe lẽ ra đã tới. (B) trả lời What/How many. (C) trả lời Where.' },
    { type: 'Who', q: "Who's going to lead tomorrow's training session?", options: ["It's in Room 3.", 'Mr. Lopez volunteered.', 'About two hours.'], answer: 1,
      f: 'Who → người: tên riêng/chức danh/phòng ban, hoặc "X volunteered / It hasn\'t been decided".',
      why: '(A) trả lời Where. (C) trả lời How long.' },
    { type: 'Who', q: 'Who approved this purchase order?', options: ['Check the signature at the bottom.', "I'd like to order some more.", 'It costs about three hundred dollars.'], answer: 0,
      f: 'Who → đáp án gián tiếp chỉ cách tìm ra người: "Check the signature" / "Ask Ms. Lee".',
      why: '(A) gián tiếp: xem chữ ký là biết ai duyệt. (B) bẫy lặp từ "order". (C) trả lời How much.' },
    { type: 'Where', q: 'Where should I put these boxes of brochures?', options: ['Three hundred copies.', 'Yes, I put them away.', 'Next to the reception desk is fine.'], answer: 2,
      f: 'Where → nơi chốn: next to / in / on / by + địa điểm.',
      why: '(A) trả lời How many. (B) Yes/No sai dạng câu Wh-, lặp từ "put".' },
    { type: 'Where', q: "Where's the nearest place to get lunch around here?", options: ["There's a food court across the street.", 'About twelve thirty.', "No, I've already eaten."], answer: 0,
      f: 'Where → "There\'s a … across the street / around the corner".',
      why: '(B) trả lời When. (C) Yes/No không dùng cho câu Wh-; bẫy liên tưởng lunch → eaten.' },
    { type: 'What', q: 'What time does the airport shuttle leave?', options: ['From terminal B.', 'Every hour on the hour.', 'It was a short flight.'], answer: 1,
      f: 'What time = When → giờ giấc: "Every hour", "At 3:15", "In ten minutes".',
      why: '(A) trả lời Where. (C) bẫy liên tưởng airport → flight, sai thì.' },
    { type: 'What', q: 'What did you think of the candidate we interviewed this morning?', options: ['She seemed very well prepared.', "At ten o'clock.", "I'll think about it."], answer: 0,
      f: 'What did you think of…? = hỏi Ý KIẾN → đáp bằng nhận xét (seemed…, It was…).',
      why: '(B) trả lời When. (C) bẫy lặp từ "think".' },
    { type: 'What', q: "What's the password for the guest Wi-Fi?", options: ['A strong signal.', "Yes, it's free for guests.", "It's posted on the wall by the door."], answer: 2,
      f: 'Hỏi thông tin → đáp án gián tiếp chỉ nơi xem thông tin: "It\'s posted on…", "Check the manual".',
      why: '(A) bẫy liên tưởng Wi-Fi → signal. (B) Yes/No sai dạng câu Wh-, lặp "guest".' },
    { type: 'Why', q: 'Why is the parking garage closed today?', options: ["They're repainting the lines.", 'Close the door, please.', 'About fifty cars.'], answer: 0,
      f: 'Why → lý do; đáp án KHÔNG nhất thiết có "Because".',
      why: '(A) nêu lý do (đang sơn lại vạch). (B) bẫy âm "closed → Close". (C) trả lời How many.' },
    { type: 'Why', q: 'Why did Ms. Carter leave the meeting early?', options: ['Early next week.', 'She had a flight to catch.', 'I left it on the table.'], answer: 1,
      f: 'Why did…? → lý do trong quá khứ: She had to… / She had a…',
      why: '(A) bẫy lặp từ "early", trả lời When. (C) bẫy "leave → left".' },
    { type: 'Why', q: "Why haven't the sales figures been sent out yet?", options: ['Very good figures.', "I'll send it by express mail.", 'Mark is still checking a few numbers.'], answer: 2,
      f: 'Why haven\'t…? → lý do chậm trễ: "X is still…", "We\'re waiting for…".',
      why: '(A) bẫy lặp "figures". (B) bẫy lặp "send", không giải thích lý do.' },
    { type: 'How (cách thức)', q: 'How do I reserve a meeting room?', options: ['For about an hour.', "Yes, it's been reserved.", 'You can book one through the intranet.'], answer: 2,
      f: 'How do I…? → cách làm: "You can… through/by…", "Just fill out…".',
      why: '(A) trả lời How long. (B) Yes/No sai dạng; bẫy lặp "reserve".' },
    { type: 'How (cách thức)', q: 'How did the product launch go?', options: ['At the convention center.', 'Better than we expected.', 'Two new products.'], answer: 1,
      f: 'How did … go? = diễn ra thế nào → đánh giá: well, smoothly, better than expected.',
      why: '(A) trả lời Where. (C) bẫy lặp "product".' },
    { type: 'How long', q: 'How long will the lobby renovation take?', options: ['About three weeks.', 'The new lobby.', "It's quite long."], answer: 0,
      f: 'How long → khoảng thời gian: about/for + số + đơn vị thời gian.',
      why: '(B) lặp từ "lobby". (C) bẫy lặp "long" (nói về chiều dài).' },
    { type: 'How much', q: 'How much does it cost to ship this package overnight?', options: ['To the head office.', "I'll have to weigh it first.", 'Yes, by tomorrow morning.'], answer: 1,
      f: 'How much → giá; đáp án gián tiếp: "It depends on the weight", "I\'ll have to check".',
      why: '(B) gián tiếp: cần cân trước mới biết giá. (A) trả lời Where. (C) Yes/No sai dạng; liên tưởng overnight → tomorrow.' },
    { type: 'Which', q: 'Which supplier did we choose for the office furniture?', options: ['Two desks and a cabinet.', "It's very comfortable.", "We're still comparing quotes."], answer: 2,
      f: 'Which → lựa chọn; đáp án gián tiếp: "We haven\'t decided yet / still comparing".',
      why: '(A) bẫy liên tưởng furniture → desks. (B) không trả lời nhà cung cấp nào.' },
    { type: 'Yes/No (Is…?)', q: 'Is the conference room on the second floor free this afternoon?', options: ['A team from marketing booked it.', "Yes, I'll take two.", 'On the second floor.'], answer: 0,
      f: 'Yes/No → đáp án có thể bỏ Yes/No, nói luôn lý do: "X booked it" = No.',
      why: '(A) ngụ ý "không trống". (B) có Yes nhưng nội dung lạc đề. (C) lặp "second floor".' },
    { type: 'Yes/No (Is…?)', q: 'Is Mr. Hayes coming to the client dinner tonight?', options: ['At an Italian restaurant.', "He said he'd try to make it.", 'Yes, it was delicious.'], answer: 1,
      f: '"He said he\'d try to make it" = có thể sẽ đến (make it = đến được).',
      why: '(A) trả lời Where. (C) bẫy liên tưởng dinner → delicious, sai thì.' },
    { type: 'Yes/No (Have…?)', q: 'Have you finished reviewing the contract?', options: ['A two-year contract.', "No, she hasn't seen it.", "I'm on the last page now."], answer: 2,
      f: 'Have you…? → "I\'m on the last page" = sắp xong (trả lời gián tiếp).',
      why: '(A) lặp từ "contract". (B) sai chủ ngữ (she ≠ you).' },
    { type: 'Yes/No (Does…?)', q: 'Does this train stop at Hillside Station?', options: ['Only on weekdays.', "Yes, it's a good training.", 'Platform six.'], answer: 0,
      f: 'Yes/No → đáp án giới hạn điều kiện: "Only on weekdays" = có, nhưng chỉ ngày thường.',
      why: '(B) bẫy âm "train → training". (C) trả lời Where.' },
    { type: 'Phủ định (Didn\'t…?)', q: "Didn't you order more printer ink last week?", options: ['The color printer.', "It hasn't arrived yet.", "Sure, I'd like some."], answer: 1,
      f: 'Câu phủ định = câu Yes/No bình thường. "It hasn\'t arrived yet" ngầm hiểu: có đặt, nhưng chưa tới.',
      why: '(A) lặp "printer". (C) trả lời lời mời, không hợp.' },
    { type: 'Phủ định (Aren\'t…?)', q: "Aren't you presenting at the board meeting tomorrow?", options: ["No, it's been postponed.", 'In the boardroom.', 'A new presentation software.'], answer: 0,
      f: 'Aren\'t you…? → trả lời như "Are you…?": No + lý do.',
      why: '(B) trả lời Where, liên tưởng board → boardroom. (C) bẫy "presenting → presentation".' },
    { type: 'Câu hỏi đuôi', q: "The quarterly report is due on Friday, isn't it?", options: ['A ten-page report.', 'I reported it to security.', 'Actually, they moved it to Thursday.'], answer: 2,
      f: 'Câu hỏi đuôi = xác nhận thông tin → đáp án hay bắt đầu bằng "Actually," để đính chính.',
      why: '(A) lặp "report". (B) bẫy "report → reported" (khác nghĩa).' },
    { type: 'Câu hỏi đuôi', q: "You've worked with this client before, haven't you?", options: ['I usually walk to work.', 'Only once, a few years ago.', "At the client's office."], answer: 1,
      f: 'Câu hỏi đuôi → xác nhận kinh nghiệm: "Only once", "Many times", "Not yet".',
      why: '(A) bẫy âm "worked → walk/work". (C) lặp "client", trả lời Where.' },
    { type: 'Lựa chọn (A or B)', q: 'Would you like to meet on Tuesday or Wednesday?', options: ['Either works for me.', "Yes, I'd like to.", 'It was a good meeting.'], answer: 0,
      f: 'Câu lựa chọn → "Either is fine / Neither / Whichever" hoặc chọn 1 bên. Yes/No thường sai.',
      why: '(B) Yes/No không trả lời câu lựa chọn. (C) lặp "meet → meeting", sai thì.' },
    { type: 'Lựa chọn (A or B)', q: 'Should we print the handouts or just e-mail them?', options: ['Printed on both sides.', "Let's send them electronically.", "I haven't received any e-mail."], answer: 1,
      f: 'Đáp án lựa chọn thường DIỄN ĐẠT LẠI một phương án: e-mail → send electronically.',
      why: '(A) lặp "print". (C) lặp "e-mail" nhưng không chọn phương án.' },
    { type: 'Lựa chọn (A or B)', q: 'Are you taking the bus or driving to the conference?', options: ["Yes, I'm going.", "It's a two-day conference.", 'Mr. Kim is giving me a ride.'], answer: 2,
      f: 'Đáp án lựa chọn có thể là phương án THỨ BA: "Mr. Kim is giving me a ride".',
      why: '(C) không chọn bus hay tự lái mà đi nhờ xe. (A) Yes/No sai dạng. (B) lặp "conference".' },
    { type: 'Yêu cầu (Can you…?)', q: 'Could you help me set up the projector?', options: ["It's a new project.", 'Sure, give me a minute.', 'The projection was accurate.'], answer: 1,
      f: 'Yêu cầu → đồng ý: Sure / No problem / Of course; từ chối: Sorry, I\'m…',
      why: '(A) bẫy âm "projector → project". (C) bẫy âm "projection".' },
    { type: 'Yêu cầu (Can you…?)', q: 'Can you send me a copy of the meeting agenda?', options: ["It's already on the shared drive.", 'The meeting went well.', 'Next to the copy machine.'], answer: 0,
      f: 'Yêu cầu → đáp án gián tiếp: "It\'s already on…" (bạn tự lấy được).',
      why: '(B) lặp "meeting". (C) lặp "copy", trả lời Where.' },
    { type: 'Đề xuất (Why don\'t we…?)', q: "Why don't we order lunch for the team today?", options: ["Because I wasn't hungry.", 'It was ordered online.', "Good idea—I'll get the menu."], answer: 2,
      f: 'Why don\'t we…? = ĐỀ XUẤT (không hỏi lý do) → không trả lời bằng "Because".',
      why: '(A) bẫy: trả lời như câu hỏi lý do. (B) lặp "order", sai thì.' },
    { type: 'Đề xuất (Let\'s…)', q: "Let's take a short break before we continue.", options: ['The brake needs to be fixed.', 'Sure, I could use some coffee.', 'Continue to the next page.'], answer: 1,
      f: 'Let\'s… → đồng ý tự nhiên: "Sure, I could use…" (mình đang cần…).',
      why: '(A) bẫy đồng âm break/brake. (C) lặp "continue".' },
    { type: 'Đề nghị (Would you like me to…?)', q: 'Would you like me to book a taxi for you?', options: ['Thanks, but my colleague is driving me.', 'I booked the hotel.', "It's a long ride."], answer: 0,
      f: 'Lời đề nghị → nhận: "That would be great"; từ chối lịch sự: "Thanks, but…".',
      why: '(B) lặp "book". (C) liên tưởng taxi → ride, không trả lời đề nghị.' },
    { type: 'Đề nghị (Would you like me to…?)', q: 'Do you want me to proofread your proposal?', options: ['I proved it.', 'A business proposal.', 'That would be really helpful.'], answer: 2,
      f: 'Do you want me to…? = lời đề nghị giúp → "That would be helpful / I\'d appreciate that".',
      why: '(A) bẫy âm "proofread → proved". (B) lặp "proposal".' },
    { type: 'Câu trần thuật', q: 'The copy machine on the third floor is out of paper again.', options: ['Three copies, please.', "I'll bring some up from the supply room.", "He's out of the office today."], answer: 1,
      f: 'Câu trần thuật nêu VẤN ĐỀ → đáp án đưa GIẢI PHÁP: "I\'ll…".',
      why: '(A) lặp "copy", liên tưởng three. (C) lặp "out of".' },
    { type: 'Câu trần thuật', q: "I can't find the keys to the storage room.", options: ['Try asking the security desk.', 'The room is spacious.', 'Some extra storage.'], answer: 0,
      f: 'Không tìm thấy… → gợi ý: "Try asking…", "Did you check…?".',
      why: '(B) lặp "room". (C) lặp "storage".' },
    { type: 'Câu trần thuật', q: 'The client wants to move our meeting to next week.', options: ['We moved offices last year.', 'A week ago.', 'That gives us more time to prepare.'], answer: 2,
      f: 'Câu trần thuật nêu tin tức → đáp án là PHẢN ỨNG/bình luận hợp lý.',
      why: '(A) lặp "move". (B) lặp "week", sai thì.' },
    { type: 'Gián tiếp (Do you know…?)', q: "Do you know who's in charge of the holiday party this year?", options: ['It was fun.', "I think it's Angela's turn.", 'On December 20.'], answer: 1,
      f: 'Do you know + Wh-? → nghe từ để hỏi bên trong (who) → trả lời NGƯỜI.',
      why: '(A) sai thì, không trả lời ai. (C) trả lời When.' },
    { type: 'Gián tiếp (Do you know…?)', q: 'Can you tell me where the accounting department is?', options: ["He's an accountant.", 'I counted them twice.', "It's at the end of this hallway."], answer: 2,
      f: 'Can you tell me where…? → thực chất là câu Where → trả lời nơi chốn.',
      why: '(A) bẫy "accounting → accountant". (B) bẫy âm "count".' }
  );

  /* ================= PART 3 — 16 hội thoại mới ================= */
  L.p3.push(
    // 1. Máy chiếu hỏng ở khách sạn
    {
      lines: [
        ['M', "Hi, I'm with Anderson Consulting. We're using the Lakeview Room for a workshop this morning, but the projector won't turn on."],
        ['W', "I'm sorry about that. Our technician is on another floor right now, but I can send him up in about ten minutes."],
        ['M', "Our session starts at nine, so that should be OK. Also, could we get more chairs? A few extra people signed up last night."],
        ['W', "Of course. How many do you need?"],
        ['M', "Five more should be enough."],
        ['W', "I'll have them brought up along with the technician."]
      ],
      questions: [
        { q: 'Where most likely does the woman work?', options: ['At a hotel', 'At a consulting firm', 'At an electronics store', 'At a furniture company'], answer: 0,
          why: 'Khách thuê "the Lakeview Room", cô ấy điều kỹ thuật viên và mang ghế lên → nhân viên khách sạn/trung tâm hội nghị. (B) là nơi người đàn ông làm.' },
        { q: 'What problem does the man mention?', options: ['A room is too small.', 'A device is not working.', 'A workshop was canceled.', 'Some participants are late.'], answer: 1,
          why: '"the projector won\'t turn on" → projector = a device (thiết bị).' },
        { q: 'What does the man request?', options: ['A different room', 'A later start time', 'Additional seating', 'A list of participants'], answer: 2,
          why: '"could we get more chairs?" → more chairs = additional seating.' }
      ]
    },
    // 2. Hạn nộp báo cáo bị dời sớm
    {
      lines: [
        ['W', "Jason, the regional sales report—is it still due on Thursday?"],
        ['M', "Actually, the director wants it a day early. She's presenting it to the board on Wednesday afternoon."],
        ['W', "Wednesday? I've got a lot on my plate this week. I'm also preparing for the client visit on Tuesday."],
        ['M', "I understand. How about I put together the charts, and you write the summary?"],
        ['W', "That would help a lot. I'll send you the sales data this afternoon."]
      ],
      questions: [
        { q: 'What are the speakers mainly discussing?', options: ['A client complaint', 'A board election', 'A sales conference', 'A report deadline'], answer: 3,
          why: 'Cả bài nói về việc báo cáo phải nộp sớm hơn (Thursday → Wednesday).' },
        { q: 'What does the woman imply when she says, "I\'ve got a lot on my plate this week"?', options: ['She has already eaten lunch.', 'She is very busy.', 'She needs a larger office.', 'She will be on vacation.'], answer: 1,
          why: 'Thành ngữ "a lot on my plate" = có rất nhiều việc. (A) bẫy hiểu theo nghĩa đen (cái đĩa).' },
        { q: 'What will the woman send this afternoon?', options: ['Some data', 'Some charts', 'A presentation', 'An invitation'], answer: 0,
          why: '"I\'ll send you the sales data this afternoon". (B) charts là phần người đàn ông làm.' }
      ]
    },
    // 3. Giao nhầm màu áo
    {
      lines: [
        ['M', "Hello, I'm calling about a jacket I ordered from your Web site. It arrived yesterday, but it's gray instead of navy blue."],
        ['W', "I apologize for the mistake. Could you give me your order number?"],
        ['M', "Sure, it's 5-8-2-0-1."],
        ['W', "Thank you. I see the navy jacket is in stock, so I'll ship it today by express delivery at no charge. Please send the gray one back using the return label in the box."],
        ['M', "Great. Should I wait until the new one arrives?"],
        ['W', "No, you can send it back anytime this month."]
      ],
      questions: [
        { q: 'Why is the man calling?', options: ['His order has not arrived.', 'He was charged twice.', 'He received the wrong item.', 'He wants to cancel a membership.'], answer: 2,
          why: 'Áo "gray instead of navy blue" → nhận sai hàng. (A) sai: hàng đã đến hôm qua.' },
        { q: 'What does the woman offer to do?', options: ['Give a discount on a future purchase', 'Send a replacement quickly for free', 'Pick up the item from his home', 'Refund the shipping cost'], answer: 1,
          why: '"I\'ll ship it today by express delivery at no charge" → gửi hàng thay thế nhanh, miễn phí.' },
        { q: 'What is the man told about the return?', options: ['There is no need to return it immediately.', 'It must be made in person.', 'It requires a small fee.', 'It must be completed today.'], answer: 0,
          why: '"you can send it back anytime this month" → không cần gửi trả ngay.' }
      ]
    },
    // 4. Đặt bàn tiếp khách
    {
      lines: [
        ['W', "Good afternoon, Bella Vista. How can I help you?"],
        ['M', "Hi, I'd like to reserve a table for eight people this Friday at seven. It's a dinner for some clients from overseas."],
        ['W', "Let me check... I'm afraid the main dining room is fully booked at seven. But our private room upstairs is available, and there's no extra charge for groups of eight or more."],
        ['M', "A private room would actually be better—it'll be quieter for conversation."],
        ['W', "Wonderful. Would you like me to e-mail you our set menu options so you can choose in advance?"],
        ['M', "Yes, please. My address is d.ford@kellmanltd.com."]
      ],
      questions: [
        { q: 'What is the purpose of the dinner?', options: ['To celebrate a retirement', 'To entertain business clients', 'To welcome a new employee', 'To thank volunteers'], answer: 1,
          why: '"It\'s a dinner for some clients from overseas" → tiếp đãi khách hàng.' },
        { q: 'What does the woman say about the private room?', options: ['It is being renovated.', 'It must be reserved a week ahead.', 'It is available at no additional cost.', 'It can hold only six people.'], answer: 2,
          why: '"there\'s no extra charge for groups of eight or more" → không mất thêm phí.' },
        { q: 'What will the woman send the man?', options: ['A bill', 'A map', 'A coupon', 'Some menu options'], answer: 3,
          why: '"e-mail you our set menu options" → gửi các lựa chọn thực đơn.' }
      ]
    },
    // 5. Thực tập sinh nhận thẻ
    {
      lines: [
        ['M', "Hi, Ms. Patel. I'm Leo, one of the new interns. I was told to pick up my ID badge here."],
        ['W', "Welcome, Leo. Yes, but I need to take your photo first. Could you stand against that white wall?"],
        ['M', "Sure. Will the badge get me into the parking garage, too?"],
        ['W', "No, interns aren't given parking permits, unfortunately. But the company reimburses public transportation costs. Just submit your monthly bus or train receipts to the finance office."],
        ['M', "That's good to know. Thanks."]
      ],
      questions: [
        { q: 'Who most likely is the man?', options: ['A security guard', 'A photographer', 'A bus driver', 'A new intern'], answer: 3,
          why: '"I\'m Leo, one of the new interns".' },
        { q: 'What does the woman ask the man to do?', options: ['Fill out a form', 'Stand for a photograph', "Show his driver's license", 'Move his car'], answer: 1,
          why: '"I need to take your photo first. Could you stand against that white wall?"' },
        { q: 'What does the woman say the company will do?', options: ['Provide free lunch', 'Assign him a parking space', 'Pay back transportation expenses', 'Give him a company car'], answer: 2,
          why: '"the company reimburses public transportation costs" → reimburse = pay back. (B) sai: thực tập sinh không có chỗ đỗ xe.' }
      ]
    },
    // 6. Băng rôn hội chợ giao trễ
    {
      lines: [
        ['W', "Hi, Tom. I just heard from the printing company. The banners for the trade show won't be ready until Thursday afternoon."],
        ['M', "The show opens Friday morning at nine. That's cutting it close."],
        ['W', "I know. They said one of their machines broke down. Should we look for another printer?"],
        ['M', "It's too late for that. Let's ask them to deliver the banners straight to the exhibition hall instead of our office. That'll save us a few hours."],
        ['W', "Good idea. I'll call them right now."]
      ],
      questions: [
        { q: 'What problem does the woman report?', options: ['A product is out of stock.', 'A trade show has been canceled.', 'A delivery was sent to the wrong address.', 'An order will be ready later than expected.'], answer: 3,
          why: 'Băng rôn "won\'t be ready until Thursday afternoon" → xong muộn hơn dự kiến.' },
        { q: 'What does the man mean when he says, "That\'s cutting it close"?', options: ['There is very little time left.', 'The price is too high.', 'The banners are too small.', 'The location is nearby.'], answer: 0,
          why: 'Băng rôn xong chiều thứ Năm, hội chợ mở sáng thứ Sáu → "cutting it close" = sát nút, gần như không kịp. (D) bẫy nghĩa đen "close".' },
        { q: 'What will the woman probably do next?', options: ['Search for a new printer', 'Contact the printing company', 'Go to the exhibition hall', 'Repair a machine'], answer: 1,
          why: '"I\'ll call them right now" (them = printing company). (A) người đàn ông nói đã quá muộn để tìm chỗ in khác.' }
      ]
    },
    // 7. Thuê căn hộ
    {
      lines: [
        ['M', "Hello, I'm calling about the one-bedroom apartment on Cedar Street that's listed on your Web site. Is it still available?"],
        ['W', "Yes, it is. It's on the fourth floor, and it gets a lot of sunlight. The rent includes water and Internet."],
        ['M', "That sounds good. Is there an elevator? I have a lot of heavy furniture."],
        ['W', "There is, and you can reserve it for moving day. Would you like to see the apartment? I'm showing it to someone else tomorrow at five."],
        ['M', "I finish work at five thirty. Could I come at six instead?"],
        ['W', "Sure, that works."]
      ],
      questions: [
        { q: 'What is included in the rent?', options: ['Parking', 'Electricity', 'Internet service', 'Furniture'], answer: 2,
          why: '"The rent includes water and Internet". (D) furniture là đồ của người đàn ông.' },
        { q: 'Why does the man ask about an elevator?', options: ['He has heavy items to move.', 'He has difficulty climbing stairs.', 'He works on a high floor.', 'He wants to use it for deliveries.'], answer: 0,
          why: '"I have a lot of heavy furniture" → heavy items.' },
        { q: 'When will the man most likely see the apartment?', options: ['Today at five', 'Tomorrow at five', 'Tomorrow at five thirty', 'Tomorrow at six'], answer: 3,
          why: 'Anh ấy xin đến lúc 6 giờ thay vì 5 giờ ngày mai và người phụ nữ đồng ý. (C) 5:30 là giờ tan làm.' }
      ]
    },
    // 8. Không đăng nhập được hệ thống
    {
      lines: [
        ['W', "Hi, Daniel. Do you have a minute? I can't log in to the new expense system. It keeps saying my password is incorrect."],
        ['M', "Did you change your password after the system was updated on Monday? Everyone had to create a new one."],
        ['W', "Oh, I didn't know that. I've been out of the office since last week."],
        ['M', "No problem. I'll send you a reset link. You should get it in a few minutes."],
        ['W', "Thanks. I need to submit my travel expenses by the end of the day."]
      ],
      questions: [
        { q: 'What problem does the woman have?', options: ['She cannot access a system.', 'She lost her receipts.', 'Her computer is broken.', 'She missed a meeting.'], answer: 0,
          why: '"I can\'t log in to the new expense system" → can\'t log in = cannot access.' },
        { q: "Why didn't the woman know about the change?", options: ['She did not read an e-mail.', 'She was away from the office.', 'She is a new employee.', 'She works in another building.'], answer: 1,
          why: '"I\'ve been out of the office since last week" → vắng mặt.' },
        { q: 'What does the woman need to do today?', options: ['Book a business trip', 'Attend a training session', 'Submit expense information', 'Update her contact details'], answer: 2,
          why: '"I need to submit my travel expenses by the end of the day". (A) bẫy liên tưởng travel.' }
      ]
    },
    // 9. Gara sửa xe
    {
      lines: [
        ['M', "Hi, I brought my car in this morning for an oil change. Is it ready?"],
        ['W', "Almost. But while we were working on it, our mechanic noticed that your front brake pads are quite worn."],
        ['M', "Really? How much would it cost to replace them?"],
        ['W', "About a hundred and twenty dollars, including labor. It would take about an hour."],
        ['M', "Hmm, I have a meeting downtown at two. I'd better come back on Saturday for that."],
        ['W', "OK. Saturday mornings get busy, so I'll put you down for nine o'clock."]
      ],
      questions: [
        { q: 'Why did the man bring his car to the shop?', options: ['For a routine service', 'For a tire replacement', 'For a car wash', 'For a safety inspection'], answer: 0,
          why: '"for an oil change" → thay dầu là bảo dưỡng định kỳ (routine service).' },
        { q: 'What did the mechanic find?', options: ['A broken window', 'A flat tire', 'Worn brake parts', 'An oil leak'], answer: 2,
          why: '"your front brake pads are quite worn" → má phanh mòn. (D) bẫy liên tưởng oil.' },
        { q: 'What does the woman do for the man?', options: ['She gives him a discount.', 'She lends him a car.', 'She calls a taxi.', 'She schedules an appointment.'], answer: 3,
          why: '"I\'ll put you down for nine o\'clock" (Saturday) → đặt lịch hẹn.' }
      ]
    },
    // 10. Xin ngân sách mua phần mềm
    {
      lines: [
        ['W', "Raj, have you heard whether we'll get the budget for the new design software?"],
        ['M', "Finance is reviewing all requests this week. But with the cost cuts this year, I wouldn't count on it."],
        ['W', "That's disappointing. Our current software is so slow that we're missing deadlines."],
        ['M', "Why don't you put together a short report showing how much time we lose each week? Numbers like that might convince them."],
        ['W', "Good point. I'll start tracking our hours tomorrow."]
      ],
      questions: [
        { q: 'What are the speakers discussing?', options: ['A hiring decision', 'A product launch', 'A software purchase request', 'An office relocation'], answer: 2,
          why: 'Họ nói về ngân sách cho "the new design software".' },
        { q: 'What does the man mean when he says, "I wouldn\'t count on it"?', options: ['He has not finished counting.', 'The request will probably not be approved.', 'He does not trust the finance team.', 'The software is not reliable.'], answer: 1,
          why: 'Đi sau "with the cost cuts this year" → "đừng trông mong" = có lẽ không được duyệt. (A) bẫy nghĩa đen "count".' },
        { q: 'What does the man suggest the woman do?', options: ['Use a free program', 'Contact another department', 'Work overtime', 'Gather data to support her request'], answer: 3,
          why: '"put together a short report showing how much time we lose" → thu thập số liệu để thuyết phục.' }
      ]
    },
    // 11. Đổi chuyến bay
    {
      lines: [
        ['W', "Hi, this is Mei Lin. You booked my flight to Toronto for next Tuesday. Unfortunately, my conference has been extended by one day, so I need to fly back on Saturday instead of Friday."],
        ['M', "Let me check... There's a seat on the Saturday morning flight, but there's a change fee of fifty dollars."],
        ['W', "That's fine; my company will cover it. Can you also extend my hotel stay by one night?"],
        ['M', "Sure. I'll contact the hotel and e-mail you the updated itinerary within the hour."]
      ],
      questions: [
        { q: 'Why does the woman need to change her plans?', options: ['Her flight was canceled.', 'A conference will last longer.', 'Her hotel is fully booked.', 'She has a family event.'], answer: 1,
          why: '"my conference has been extended by one day" → hội nghị kéo dài thêm.' },
        { q: 'What does the man say about the change?', options: ['It requires a fee.', 'It is not possible.', 'It must be made in person.', 'It will be free of charge.'], answer: 0,
          why: '"there\'s a change fee of fifty dollars". (D) ngược lại.' },
        { q: 'What will the man send the woman?', options: ['A refund', 'A conference program', 'A revised travel schedule', 'A hotel voucher'], answer: 2,
          why: '"e-mail you the updated itinerary" → itinerary = travel schedule.' }
      ]
    },
    // 12. Máy pha cà phê kêu lạ
    {
      lines: [
        ['M', "Excuse me, Karen. Do you know if anyone has reported the coffee machine in the break room? It's making a strange noise."],
        ['W', "It's been like that since Monday."],
        ['M', "Really? Then someone should call the maintenance department before it breaks completely."],
        ['W', "Actually, I think the machine is still under warranty. I'll check the paperwork and contact the manufacturer instead."],
        ['M', "That makes sense. Let me know if you need any help."]
      ],
      questions: [
        { q: 'What problem does the man mention?', options: ['The break room is closed.', 'Coffee supplies have run out.', 'A door will not lock.', 'A machine is making an unusual sound.'], answer: 3,
          why: '"It\'s making a strange noise" → strange noise = unusual sound.' },
        { q: 'What does the woman imply when she says, "It\'s been like that since Monday"?', options: ['The problem is not new.', 'She reported the problem on Monday.', 'The machine was installed recently.', 'She will fix it on Monday.'], answer: 0,
          why: 'Máy kêu như vậy từ thứ Hai → vấn đề đã có từ vài ngày, không mới. Cô ấy không nói đã báo cáo (B).' },
        { q: 'What will the woman do next?', options: ['Call the maintenance department', 'Buy a new machine', 'Review some documents', 'Move the machine'], answer: 2,
          why: '"I\'ll check the paperwork" (giấy bảo hành) → xem tài liệu. (A) là đề xuất của người đàn ông, cô ấy chọn cách khác ("instead").' }
      ]
    },
    // 13. Sự kiện ký tặng sách
    {
      lines: [
        ['W', "Hi, I saw a sign saying that the author Peter Grant is coming to your store. When is that?"],
        ['M', "He'll be here next Saturday at two o'clock to talk about his new travel book and sign copies."],
        ['W', "Great. Do I need a ticket?"],
        ['M', "The event is free, but seating is limited. If you buy the book in advance, you'll get a reserved seat."],
        ['W', "Then I'll take a copy now."],
        ['M', "Sure. And if you have a membership card, you'll get fifteen percent off."]
      ],
      questions: [
        { q: 'Where most likely are the speakers?', options: ['At a travel agency', 'At a bookstore', 'At a library', 'At a print shop'], answer: 1,
          why: 'Tác giả đến "your store", khách mua sách → hiệu sách. (A) bẫy liên tưởng "travel book"; (C) thư viện không bán sách.' },
        { q: 'According to the man, how can the woman get a reserved seat?', options: ['By arriving early', 'By registering online', 'By paying an entry fee', 'By purchasing a book in advance'], answer: 3,
          why: '"If you buy the book in advance, you\'ll get a reserved seat". (C) sai: sự kiện miễn phí.' },
        { q: 'What does the man say about a membership card?', options: ['It provides a discount.', 'It is required for the event.', 'It can be used online.', 'It expires at the end of the year.'], answer: 0,
          why: '"you\'ll get fifteen percent off" → được giảm giá.' }
      ]
    },
    // 14. Lô hàng thiếu
    {
      lines: [
        ['M', "Lisa, the shipment of laptop bags from Hanson Supplies just came in, but I counted only 180. The order was for 200."],
        ['W', "Did you check the packing slip?"],
        ['M', "Yes, it says 200. So either they made a mistake, or some boxes are still on the truck."],
        ['W', "The driver left already, didn't he?"],
        ['M', "About ten minutes ago."],
        ['W', "Then I'll call Hanson and ask them to look into it. Meanwhile, please don't put the bags on the shelves yet—we may need to count them again."]
      ],
      questions: [
        { q: 'What problem does the man report?', options: ['Some items are damaged.', 'A delivery is incomplete.', 'A driver is late.', 'A packing slip is missing.'], answer: 1,
          why: 'Đếm được 180/200 → giao thiếu (incomplete). (D) sai: anh ấy đã kiểm tra phiếu đóng gói.' },
        { q: 'Why does the woman ask about the driver?', options: ['To give him a payment', 'To ask him for directions', 'To report him to his manager', 'To find out whether he is still there'], answer: 3,
          why: 'Có thể vài thùng còn trên xe → cô hỏi tài xế đã đi chưa (để kiểm tra xe).' },
        { q: 'What does the woman ask the man to do?', options: ['Call the supplier', 'Return the shipment', 'Wait before storing the items', 'Count the boxes in the truck'], answer: 2,
          why: '"please don\'t put the bags on the shelves yet" → khoan cất hàng. (A) là việc cô ấy sẽ tự làm.' }
      ]
    },
    // 15. Nhóm khảo sát nước tăng lực
    {
      lines: [
        ['W', "Hi, Marco. How did the focus group go yesterday for the new energy drink?"],
        ['M', "Mostly positive. People liked the taste, but several of them said the can looks too similar to our competitor's product."],
        ['W', "Hmm, that's important. We don't want customers to confuse the two brands on store shelves."],
        ['M', "Exactly. I've already asked the design team to come up with a few alternative versions."],
        ['W', "Good. Let's review them together before the meeting with the director next Thursday."]
      ],
      questions: [
        { q: 'What product are the speakers discussing?', options: ['A beverage', 'A snack', 'A kitchen appliance', 'A skin-care product'], answer: 0,
          why: '"the new energy drink" → drink = beverage.' },
        { q: 'What concern did focus group participants raise?', options: ['The price was too high.', 'The taste was too sweet.', 'The packaging resembled another brand.', 'The can was difficult to open.'], answer: 2,
          why: '"the can looks too similar to our competitor\'s product" → bao bì giống hãng khác. (B) sai: họ thích vị.' },
        { q: 'What will the speakers do before next Thursday?', options: ['Conduct another survey', 'Look at some new designs', 'Meet a competitor', 'Visit some stores'], answer: 1,
          why: '"Let\'s review them (alternative versions) together before the meeting… next Thursday".' }
      ]
    },
    // 16. Chạy bộ từ thiện
    {
      lines: [
        ['M', "Hi, Grace. Are you signing up for the company charity run next month?"],
        ['W', "I'd like to, but I hurt my ankle playing tennis last weekend. I don't think it'll be healed in time."],
        ['M', "That's too bad. You know, they're also looking for volunteers to hand out water along the route."],
        ['W', "Oh, I could do that. Who should I contact?"],
        ['M', "Ben Torres in HR is organizing it. He sent an e-mail with the details on Monday."],
        ['W', "I must have missed it. I'll look for it right after lunch."]
      ],
      questions: [
        { q: "Why can't the woman participate in the run?", options: ['She has a business trip.', 'She missed the registration deadline.', 'She is not a company employee.', 'She has an injury.'], answer: 3,
          why: '"I hurt my ankle" → bị chấn thương.' },
        { q: 'What does the man suggest the woman do?', options: ['Help at the event', 'Play tennis', 'See a doctor', 'Join a running club'], answer: 0,
          why: 'Anh ấy gợi ý làm tình nguyện viên phát nước → giúp sức tại sự kiện.' },
        { q: 'What will the woman most likely do after lunch?', options: ['Visit the HR office', 'Check her e-mail', 'Call a doctor', 'Buy some water'], answer: 1,
          why: '"I\'ll look for it (the e-mail) right after lunch" → kiểm tra email.' }
      ]
    }
  );

  /* ================= PART 4 — 16 bài nói mới ================= */
  L.p4.push(
    {
      type: 'Tin nhắn thoại',
      text: "Hi, Mr. Bauer, this is Carmen Diaz from Riverside Dental Clinic. I'm calling to remind you about your cleaning appointment this Thursday at ten A.M. Unfortunately, Dr. Kwan will be attending a conference that day, so your appointment will be with Dr. Ellis instead. If you'd prefer to wait and see Dr. Kwan, she has openings next Tuesday afternoon. Either way, please call us back at 555-0136 by Wednesday so we can confirm. Also, remember to bring your new insurance card, since our records show that your old one has expired. Thank you.",
      questions: [
        { q: 'Why is the speaker calling?', options: ['To remind the listener of an appointment', 'To request a payment', 'To announce a new clinic', 'To cancel a conference'], answer: 0,
          why: '"I\'m calling to remind you about your cleaning appointment" → câu mục đích nằm ngay đầu bài.' },
        { q: 'What does the speaker say about Dr. Kwan?', options: ['She has retired.', 'She will be away on Thursday.', 'She is a new employee.', 'She will call the listener.'], answer: 1,
          why: '"Dr. Kwan will be attending a conference that day" → vắng mặt vào thứ Năm.' },
        { q: 'What is the listener asked to bring?', options: ['A medical record', 'A payment receipt', 'An insurance card', 'A referral letter'], answer: 2,
          why: '"remember to bring your new insurance card".' }
      ]
    },
    {
      type: 'Quảng cáo',
      text: "Is your office too crowded? Are you tired of paying high rent for extra space? Then it's time to try Stackwise Storage. We offer secure, climate-controlled storage units in five convenient locations across the city—perfect for files, extra furniture, and seasonal equipment. Our staff will even pick up your items and deliver them back whenever you need them. And this month only, new business customers get their first two months at half price. To see our unit sizes and reserve space, visit stackwise.com or download our free mobile app.",
      questions: [
        { q: 'What is being advertised?', options: ['An office furniture store', 'A storage service', 'A moving company', 'A real estate agency'], answer: 1,
          why: '"try Stackwise Storage… storage units" → dịch vụ lưu kho. (C) bẫy vì có nhắc đến lấy và giao đồ.' },
        { q: 'What service does the speaker mention?', options: ['Pickup and delivery of items', 'Free office cleaning', 'Furniture repair', 'Document shredding'], answer: 0,
          why: '"Our staff will even pick up your items and deliver them back".' },
        { q: 'What special offer is available this month?', options: ['A free mobile phone', 'A free extra unit', 'Free delivery for a year', 'A discount for new customers'], answer: 3,
          why: '"new business customers get their first two months at half price" → half price = discount.' }
      ]
    },
    {
      type: 'Trích đoạn cuộc họp',
      text: "Good morning, everyone. Before we begin, I'd like to share some good news. Our customer satisfaction scores rose by twelve percent last quarter, mostly because of the shorter waiting times on our support line. Thank you all for your hard work. Now, the main item on today's agenda is the new chat feature on our Web site. Starting next month, customers will be able to contact us through live chat as well as by phone. To prepare, each of you will attend a two-hour training session next week. Please check the schedule I posted on the team board and write your name next to the session that suits you.",
      questions: [
        { q: 'Who most likely are the listeners?', options: ['Web designers', 'Sales managers', 'Customer support staff', 'Board members'], answer: 2,
          why: 'Nói về "our support line", khách liên hệ qua điện thoại/chat → nhân viên hỗ trợ khách hàng.' },
        { q: 'What does the speaker say caused an improvement?', options: ['Reduced waiting times', 'Lower prices', 'A new Web site', 'Additional staff'], answer: 0,
          why: '"mostly because of the shorter waiting times" → shorter = reduced.' },
        { q: 'What are the listeners asked to do?', options: ['Test a new feature', 'Contact some customers', 'Submit a report', 'Sign up for a training session'], answer: 3,
          why: '"write your name next to the session that suits you" → đăng ký buổi đào tạo.' }
      ]
    },
    {
      type: 'Bản tin',
      text: "In local news, the Fairview City Council voted last night to approve the construction of a new public swimming pool in Oakwood Park. The project, which will cost about four million dollars, is expected to begin in March and be completed the following summer. Council member Ruth Adams said the pool will be open year-round, thanks to a retractable roof. While some residents raised concerns about increased traffic near the park, the council promised to add a new parking lot on Grove Street. Details of the design will be presented at a public meeting at City Hall next Wednesday.",
      questions: [
        { q: 'What is the news report mainly about?', options: ['A new public facility', 'An election result', 'A traffic accident', 'A park cleanup event'], answer: 0,
          why: 'Hội đồng duyệt xây "a new public swimming pool" → công trình công cộng mới. (B) bẫy từ "voted".' },
        { q: 'What concern did some residents mention?', options: ['The cost of the project', 'The amount of traffic', 'The noise from construction', 'The loss of trees'], answer: 1,
          why: '"some residents raised concerns about increased traffic".' },
        { q: 'What will happen next Wednesday?', options: ['Construction will begin.', 'A pool will open.', 'A parking lot will close.', 'Plans will be shown to the public.'], answer: 3,
          why: '"Details of the design will be presented at a public meeting" → kế hoạch được trình bày công khai. (A) thi công bắt đầu vào March.' }
      ]
    },
    {
      type: 'Hướng dẫn tham quan',
      text: "Welcome to the Brightwater Chocolate factory. My name is Eric, and I'll be leading your tour today. We'll start in the room where cocoa beans are roasted, then move on to the area where our chocolate bars are shaped and wrapped. For safety reasons, please put on the hairnets and shoe covers you received at the entrance. Also, photography is not permitted inside the production area, but you're welcome to take pictures in our gift shop at the end of the tour. And don't worry—everyone will get a free sample at the final stop!",
      questions: [
        { q: 'Where most likely is the talk taking place?', options: ['At a coffee shop', 'At a food factory', 'At a farm', 'At a museum'], answer: 1,
          why: '"Welcome to the Brightwater Chocolate factory" → nhà máy thực phẩm. (A) bẫy liên tưởng "beans… roasted".' },
        { q: 'What are the listeners asked to do?', options: ['Leave their bags', 'Turn off their phones', 'Wear protective items', 'Stay in pairs'], answer: 2,
          why: '"please put on the hairnets and shoe covers" → đồ bảo hộ.' },
        { q: 'What will the listeners receive at the end of the tour?', options: ['A discount coupon', 'A group photograph', 'A souvenir book', 'A product sample'], answer: 3,
          why: '"everyone will get a free sample at the final stop".' }
      ]
    },
    {
      type: 'Thông báo sân bay',
      text: "Attention, passengers on Northstar Airways flight two-twelve to Lisbon. We are sorry to announce that this flight has been delayed by approximately ninety minutes because the incoming aircraft arrived late. The new departure time is eleven forty-five. Each passenger will receive a meal voucher worth fifteen euros, which can be used at any restaurant in the terminal. Please collect your voucher from the agent at gate twenty-two. We will make another announcement when boarding begins.",
      questions: [
        { q: 'What is the cause of the delay?', options: ['Bad weather', 'A mechanical problem', 'The late arrival of a plane', 'A shortage of crew'], answer: 2,
          why: '"because the incoming aircraft arrived late" → máy bay đến trễ.' },
        { q: 'What will passengers receive?', options: ['A meal voucher', 'A free upgrade', 'A hotel room', 'A travel discount'], answer: 0,
          why: '"Each passenger will receive a meal voucher worth fifteen euros".' },
        { q: 'Where should passengers go to get the item?', options: ['To the check-in counter', 'To gate twenty-two', 'To a restaurant', 'To the information desk'], answer: 1,
          why: '"collect your voucher from the agent at gate twenty-two". (C) nhà hàng là nơi DÙNG phiếu, không phải nơi nhận.' }
      ]
    },
    {
      type: 'Giới thiệu diễn giả',
      text: "Good evening, and welcome to the third night of the Westbridge Small Business Series. Tonight's speaker is Naomi Fischer, who started her online furniture store, Nest and Oak, from her garage just six years ago. Today, the company employs over a hundred people and ships to more than twenty countries. Ms. Fischer has been featured in several business magazines for her creative use of social media. In her talk, she'll share practical tips on how small companies can reach international customers without a large marketing budget. There will be time for questions at the end, so please write yours on the cards on your tables.",
      questions: [
        { q: 'Who is Naomi Fischer?', options: ['A magazine editor', 'A business founder', 'A freelance furniture designer', 'A social media consultant'], answer: 1,
          why: '"started her online furniture store… from her garage" → người sáng lập doanh nghiệp. (A) bà ấy chỉ được tạp chí nhắc đến.' },
        { q: 'What will the talk focus on?', options: ['Hiring employees', 'Designing furniture', 'Reaching overseas customers', 'Writing for magazines'], answer: 2,
          why: '"how small companies can reach international customers" → international = overseas.' },
        { q: 'What are listeners asked to do?', options: ['Write their questions on cards', 'Visit a Web site', 'Turn off their phones', 'Buy a book'], answer: 0,
          why: '"please write yours (questions) on the cards on your tables".' }
      ]
    },
    {
      type: 'Tin nhắn thoại',
      text: "Hi, Daniel, it's Olivia from the marketing team. I'm calling about the brochure for the spring product line. I looked over the draft you sent this morning, and overall it looks great. However, the prices on page three are from last year's catalog—they need to be updated. I've attached the current price list to an e-mail I just sent you. Also, the client would like to see the final version before it goes to the printer, so could you send it to me by Thursday? That'll give me time to forward it to them on Friday. Thanks!",
      questions: [
        { q: 'What is the main purpose of the message?', options: ['To schedule a meeting', 'To place a printing order', 'To introduce a new client', 'To give feedback on a draft'], answer: 3,
          why: '"I looked over the draft… overall it looks great. However…" → nhận xét bản nháp.' },
        { q: 'What problem does the speaker mention?', options: ['Some photos are missing.', 'Some prices are outdated.', 'A page is printed upside down.', 'The brochure is too long.'], answer: 1,
          why: '"the prices on page three are from last year\'s catalog" → giá đã cũ (outdated).' },
        { q: 'What does the speaker ask the listener to do by Thursday?', options: ['Call the client', 'Print the brochure', 'Send her the final version', 'Update the catalog'], answer: 2,
          why: '"could you send it (the final version) to me by Thursday?" (A) chính cô ấy sẽ gửi cho khách vào thứ Sáu.' }
      ]
    },
    {
      type: 'Thông báo',
      text: "Good afternoon, shoppers, and thank you for visiting Harlow's Home Center. Just a reminder that our annual garden sale is happening now. All outdoor furniture, plants, and gardening tools are twenty percent off through Sunday. If you're a Harlow's Rewards member, you'll receive an additional five percent off at the register. Not a member yet? You can sign up in less than a minute at the customer service desk near the main entrance. Also, our garden expert, Ms. Lee, will be giving a free workshop on growing vegetables in small spaces at three o'clock in the garden center.",
      questions: [
        { q: 'What is being announced?', options: ['A store opening', 'A seasonal sale', 'A change in hours', 'A new product line'], answer: 1,
          why: '"our annual garden sale is happening now" → đợt giảm giá theo mùa.' },
        { q: 'How can listeners receive an extra discount?', options: ['By shopping online', 'By using a coupon', 'By being a rewards member', 'By spending over $100'], answer: 2,
          why: '"If you\'re a Harlow\'s Rewards member, you\'ll receive an additional five percent off".' },
        { q: 'What will happen at three o\'clock?', options: ['A free class will be held.', 'The store will close.', 'A prize will be awarded.', 'New plants will arrive.'], answer: 0,
          why: '"a free workshop… at three o\'clock" → workshop = class.' }
      ]
    },
    {
      type: 'Trích đoạn cuộc họp',
      text: "OK, the last thing I want to discuss is our office move. As you know, we'll be moving to the new building on Harbor Road in September. The good news is that the new office has a lot more space, including three additional meeting rooms. However, the parking lot there is smaller, so we'll only have forty spaces for sixty employees. The company has agreed to cover the cost of monthly bus passes for anyone willing to take public transportation. If you're interested, please let Kim in Administration know by the end of the month.",
      questions: [
        { q: 'What will happen in September?', options: ['A company will relocate.', 'A new manager will start.', 'A parking lot will be built.', 'Bus fares will increase.'], answer: 0,
          why: '"we\'ll be moving to the new building… in September" → move = relocate.' },
        { q: 'What problem does the speaker mention?', options: ['The new office is far from the city center.', 'There are not enough parking spaces.', 'The meeting rooms are too small.', 'The move has been delayed.'], answer: 1,
          why: '"only forty spaces for sixty employees" → thiếu chỗ đỗ xe. (C) ngược: có thêm 3 phòng họp.' },
        { q: 'Why should listeners contact Kim?', options: ['To reserve a meeting room', 'To request a parking space', 'To help with the move', 'To receive a free bus pass'], answer: 3,
          why: 'Công ty trả tiền vé xe buýt tháng; ai quan tâm thì báo Kim → nhận vé xe miễn phí. (B) bẫy vì nói về chỗ đỗ xe.' }
      ]
    },
    {
      type: 'Bản tin giao thông',
      text: "This is Jenna Park with your morning traffic update. Drivers heading downtown on Highway 9 should expect heavy delays this morning. A truck broke down in the left lane near Exit 14, and crews are working to move it. Until then, only one lane is open. If possible, use Route 22 instead—it's adding only about five minutes to most trips. Also, a reminder that the Elm Street Bridge will be closed all weekend for repairs. I'll be back with another update in fifteen minutes, right after the weather.",
      questions: [
        { q: 'What is causing a delay?', options: ['Road construction', 'A bridge closure', 'Bad weather', 'A vehicle breakdown'], answer: 3,
          why: '"A truck broke down in the left lane" → xe hỏng. (B) cầu Elm Street đóng vào cuối tuần, không phải nguyên nhân sáng nay.' },
        { q: 'What does the speaker recommend?', options: ['Taking public transportation', 'Leaving home later', 'Using a different route', 'Driving in the left lane'], answer: 2,
          why: '"If possible, use Route 22 instead" → đi đường khác.' },
        { q: 'What will the listeners hear next?', options: ['A weather report', 'A sports update', 'An advertisement', 'A music program'], answer: 0,
          why: '"I\'ll be back… right after the weather" → tiếp theo là bản tin thời tiết.' }
      ]
    },
    {
      type: 'Hướng dẫn tham quan',
      text: "Welcome to the Harrington Art Museum. I'm Sophie, and I'll be your guide this afternoon. Our tour will last about an hour and will focus on the museum's collection of modern sculptures, which was recently moved to the newly built west wing. Please stay with the group, as some areas of the wing are still closed to the public. Halfway through the tour, we'll stop at the rooftop terrace, where you can enjoy a great view of the river. And if you'd like to learn more after the tour, audio guides are available for rent at the front desk for five dollars.",
      questions: [
        { q: 'What is the focus of the tour?', options: ['Ancient paintings', 'Local history', 'Photography exhibits', 'Modern sculptures'], answer: 3,
          why: '"will focus on the museum\'s collection of modern sculptures".' },
        { q: 'Why are listeners asked to stay with the group?', options: ['The tour is running late.', 'The museum will close soon.', 'Some areas are not open yet.', 'Photography is not allowed.'], answer: 2,
          why: '"some areas of the wing are still closed to the public".' },
        { q: 'What can listeners rent at the front desk?', options: ['Audio guides', 'Wheelchairs', 'Lockers', 'Cameras'], answer: 0,
          why: '"audio guides are available for rent at the front desk".' }
      ]
    },
    {
      type: 'Quảng cáo',
      text: "Running a small business means keeping track of everything—sales, invoices, and inventory. With BookKeep Pro, you can manage it all from one simple app. BookKeep Pro automatically sends payment reminders to your customers and creates monthly reports with just one click. Plus, it works on your phone, tablet, and computer. Our customers say they save an average of five hours a week. Try BookKeep Pro free for thirty days—no credit card required. Visit bookkeeppro.com to get started today.",
      questions: [
        { q: 'Who is the advertisement most likely intended for?', options: ['Small business owners', 'Software developers', 'Bank employees', 'Students'], answer: 0,
          why: 'Câu mở đầu "Running a small business means…" → nhắm tới chủ doanh nghiệp nhỏ.' },
        { q: 'What feature of the product is mentioned?', options: ['It translates documents.', 'It sends reminders automatically.', 'It designs Web sites.', 'It tracks employee hours.'], answer: 1,
          why: '"automatically sends payment reminders to your customers".' },
        { q: 'What is offered to listeners?', options: ['A discount on a phone', 'A training session', 'A free trial period', 'A gift card'], answer: 2,
          why: '"Try BookKeep Pro free for thirty days" → dùng thử miễn phí.' }
      ]
    },
    {
      type: 'Thông báo',
      text: "Attention, all staff. This is a reminder that the fire alarm system will be tested tomorrow between ten and eleven A.M. You may hear the alarm several times during that hour. There's no need to leave the building unless you hear an announcement telling you to do so. However, the elevators will not be in service during the test, so please plan any deliveries or visitor arrivals accordingly. If you have any questions, contact Facilities at extension 220.",
      questions: [
        { q: 'What will happen tomorrow?', options: ['A fire drill with evacuation', 'A test of a safety system', 'An elevator installation', 'A building inspection by the city'], answer: 1,
          why: '"the fire alarm system will be tested" → kiểm tra hệ thống an toàn. (A) sai: không cần rời tòa nhà.' },
        { q: 'What are listeners told about the elevators?', options: ['They will be replaced.', 'They should be used only by visitors.', 'They will be cleaned.', 'They will be out of service for a while.'], answer: 3,
          why: '"the elevators will not be in service during the test" → tạm ngừng hoạt động.' },
        { q: 'Why would listeners call extension 220?', options: ['To report a fire', 'To schedule a delivery', 'To get more information', 'To request a visitor badge'], answer: 2,
          why: '"If you have any questions, contact Facilities at extension 220" → hỏi thêm thông tin.' }
      ]
    },
    {
      type: 'Bản tin',
      text: "And now for business news. Greenway Motors announced today that it will open a new electric vehicle plant outside Dayton. The plant is expected to create about eight hundred jobs over the next three years. According to company spokesperson Mark Ellison, Greenway chose the location because of its access to major highways and its skilled workforce. The company also said it will partner with Dayton Technical College to offer training programs for future employees. Production at the plant is scheduled to begin in two years.",
      questions: [
        { q: 'What did Greenway Motors announce?', options: ['A merger with another company', 'The opening of a new factory', 'A new line of trucks', 'A change in leadership'], answer: 1,
          why: '"will open a new electric vehicle plant" → plant = factory.' },
        { q: 'Why did the company choose the location?', options: ['Low taxes', 'Cheap land', 'Its headquarters is nearby', 'Convenient highway access'], answer: 3,
          why: '"because of its access to major highways and its skilled workforce".' },
        { q: 'What will the company do with a local college?', options: ['Build a research center', 'Sponsor a sports team', 'Offer job training', 'Hire professors'], answer: 2,
          why: '"partner with Dayton Technical College to offer training programs for future employees".' }
      ]
    },
    {
      type: 'Tin nhắn thoại',
      text: "Hello, this is Rebecca Shaw from Linwood Event Planning, returning your call about the company banquet on June 9. You mentioned that you're expecting around a hundred and fifty guests. Well, the Crystal Ballroom you asked about holds only a hundred and twenty. I know you really liked that room. But the Grand Hall next door is just as elegant, and it holds up to two hundred people. It's also available on that date. I'd be happy to show it to you this week. Just let me know what day works for you.",
      questions: [
        { q: 'What is the purpose of the call?', options: ['To confirm a payment', 'To respond to an inquiry', 'To cancel an event', 'To invite someone to a banquet'], answer: 1,
          why: '"returning your call about the company banquet" → trả lời yêu cầu/thắc mắc của người nghe.' },
        { q: 'Why does the speaker say, "I know you really liked that room"?', options: ['To show understanding that the listener may be disappointed', 'To congratulate the listener', 'To ask for a deposit', "To praise the listener's decorating taste"], answer: 0,
          why: 'Phòng Crystal không đủ chỗ (120 < 150) → câu này thể hiện sự thông cảm trước khi đề xuất phòng khác.' },
        { q: 'What does the speaker offer to do?', options: ['Lower the price', 'Send photos by e-mail', 'Reserve a hotel', 'Show the listener another room'], answer: 3,
          why: '"I\'d be happy to show it (the Grand Hall) to you this week".' }
      ]
    }
  );
})();
