'use strict';
/* Lộ trình L&R "qua cửa": 3 giai đoạn × nhiều bài. Mỗi bài = Học (công thức/bảng) → Kiểm tra (số câu + điểm đạt quy định).
   Phải ĐẠT bài kiểm tra thì bài tiếp theo mới mở khóa. Câu hỏi tự biên soạn theo dạng TOEIC. */
window.PATHDATA = (function () {
  const T = (title, head, rows) => ({ table: title, head, rows });
  const R = (rule, formula, examples, tip) => ({ rule, formula, examples, tip });

  const phases = [
    { id: 1, title: 'Giai đoạn 1 · Xây nền tảng', weeks: 'Tuần 1–4', focus: 'Ngữ pháp trọng tâm + từ vựng theo họ từ & cụm cố định; nghe chép chính tả Part 1–2.' },
    { id: 2, title: 'Giai đoạn 2 · Luyện kỹ năng từng Part', weeks: 'Tuần 5–8', focus: 'Tách lẻ từng Part, áp dụng mẹo + quản lý thời gian; ghi sổ lỗi sai và cặp paraphrase.' },
    { id: 3, title: 'Giai đoạn 3 · Giải đề thực chiến', weeks: 'Tuần 9–12', focus: 'Đề mini bấm giờ, rèn sức bền; chữa đề kỹ hơn làm đề.' }
  ];

  /* ---------- Ngân hàng câu hỏi cho từng bài (q, options, answer, why) ---------- */
  const banks = {
    wf: [
      { q: 'The new software will ___ improve our efficiency.', options: ['significant', 'significantly', 'significance', 'signify'], answer: 1, why: 'Giữa will và động từ nguyên mẫu (improve) → trạng từ (-ly).' },
      { q: 'Ms. Tran gave a very ___ presentation at the conference.', options: ['inform', 'information', 'informative', 'informatively'], answer: 2, why: 'very + TÍNH TỪ + danh từ (presentation). -ive là đuôi tính từ.' },
      { q: 'All ___ must submit their résumés by Friday.', options: ['apply', 'applicants', 'applicable', 'applied'], answer: 1, why: 'Chỗ trống là chủ ngữ sau All → danh từ chỉ người số nhiều.' },
      { q: 'The ___ of the new branch has been delayed.', options: ['open', 'opened', 'opening', 'opens'], answer: 2, why: 'The + DANH TỪ + of → opening (sự khai trương).' },
      { q: 'Customers were ___ satisfied with the service.', options: ['high', 'higher', 'highly', 'height'], answer: 2, why: 'be + TRẠNG TỪ + tính từ/V3: highly satisfied (rất hài lòng).' },
      { q: 'The manager made a ___ decision to expand the team.', options: ['care', 'careful', 'carefully', 'carefulness'], answer: 1, why: 'a + TÍNH TỪ + danh từ (decision).' },
      { q: 'Please read the instructions ___ before using the machine.', options: ['careful', 'carefully', 'care', 'caring'], answer: 1, why: 'V + O + TRẠNG TỪ: bổ nghĩa cho động từ read.' },
      { q: 'The new policy is ___ to all full-time employees.', options: ['apply', 'application', 'applicable', 'applicably'], answer: 2, why: 'be + TÍNH TỪ: be applicable to (áp dụng cho). -able là đuôi tính từ.' },
      { q: 'He has worked as a ___ consultant for ten years.', options: ['finance', 'financial', 'financially', 'financed'], answer: 1, why: 'a + TÍNH TỪ + danh từ (consultant). -al là đuôi tính từ.' },
      { q: "The company's profits increased ___ last quarter.", options: ['dramatic', 'dramatically', 'drama', 'dramatize'], answer: 1, why: 'Sau nội động từ (increased) → trạng từ.' },
      { q: 'We need to find an ___ solution to the problem.', options: ['effect', 'effective', 'effectively', 'effectiveness'], answer: 1, why: 'an + TÍNH TỪ + danh từ (solution).' },
      { q: 'The hotel offers ___ rooms at reasonable prices.', options: ['comfort', 'comfortable', 'comfortably', 'comforts'], answer: 1, why: 'Trước danh từ rooms → tính từ.' },
      { q: 'Please make sure the files are stored ___.', options: ['secure', 'securely', 'security', 'securing'], answer: 1, why: 'Sau động từ bị động (are stored) → trạng từ.' },
      { q: 'The ___ of the project depends on teamwork.', options: ['succeed', 'successful', 'success', 'successfully'], answer: 2, why: 'The + DANH TỪ + of.' },
      { q: 'Her ___ to the team has been greatly appreciated.', options: ['contribute', 'contribution', 'contributed', 'contributing'], answer: 1, why: 'Tính từ sở hữu (Her) + DANH TỪ. -tion là đuôi danh từ.' },
      { q: 'The meeting room is ___ available on Mondays.', options: ['usual', 'usually', 'usage', 'use'], answer: 1, why: 'be + TRẠNG TỪ + tính từ (available).' },
      { q: 'The new design looks very ___.', options: ['attract', 'attraction', 'attractive', 'attractively'], answer: 2, why: 'Động từ nối (look, seem, become, remain) + TÍNH TỪ, không dùng trạng từ.' },
      { q: 'All products are ___ inspected before shipping.', options: ['thorough', 'thoroughly', 'thoroughness', 'more thorough'], answer: 1, why: 'are + TRẠNG TỪ + V3 (inspected).' },
      { q: 'We received many ___ from customers about the delay.', options: ['complain', 'complaints', 'complained', 'complaining'], answer: 1, why: 'many + DANH TỪ số nhiều.' },
      { q: 'The training session was ___ useful for new staff.', options: ['extreme', 'extremely', 'extremity', 'extremes'], answer: 1, why: 'Trạng từ bổ nghĩa cho tính từ (useful).' },
      { q: 'Mr. Wong is ___ for the company\'s overseas sales.', options: ['response', 'responsible', 'responsibly', 'responsibility'], answer: 1, why: 'be + TÍNH TỪ: be responsible for (chịu trách nhiệm).' },
      { q: 'Please submit your expense reports in a ___ manner.', options: ['time', 'timely', 'timing', 'timed'], answer: 1, why: 'a + TÍNH TỪ + manner. Bẫy: timely đuôi -ly nhưng là TÍNH TỪ (giống friendly, costly, lively).' }
    ],
    families: [
      { q: 'The ___ for the marketing position must have three years of experience.', options: ['application', 'applicant', 'apply', 'applicable'], answer: 1, why: '"có 3 năm kinh nghiệm" → NGƯỜI: applicant (ứng viên). application = lá đơn.' },
      { q: 'Please complete the ___ form and return it to HR.', options: ['application', 'applicant', 'applying', 'applied'], answer: 0, why: 'application form = mẫu đơn (danh từ ghép).' },
      { q: 'The company hired ten new ___ this month.', options: ['employ', 'employees', 'employment', 'employer'], answer: 1, why: 'ten new + danh từ số nhiều chỉ người được thuê → employees (-ee = người được…).' },
      { q: 'Mr. Lopez is looking for full-time ___.', options: ['employ', 'employee', 'employment', 'employed'], answer: 2, why: 'full-time employment = việc làm toàn thời gian (danh từ không đếm được). employee cần mạo từ "a".' },
      { q: 'The ___ of the contract must be completed by June 1.', options: ['renew', 'renewal', 'renewable', 'renewed'], answer: 1, why: 'The + danh từ + of → renewal (sự gia hạn). -al ở đây là đuôi danh từ.' },
      { q: 'Please send the invoice to our ___ department.', options: ['account', 'accounting', 'accountant', 'accountable'], answer: 1, why: 'accounting department = phòng kế toán.' },
      { q: 'Ms. Park is an experienced ___.', options: ['account', 'accounting', 'accountant', 'accountable'], answer: 2, why: 'an experienced + NGƯỜI → accountant (kế toán viên).' },
      { q: 'The factory increased its ___ by 20 percent.', options: ['produce', 'product', 'production', 'productive'], answer: 2, why: 'production = sản lượng. product = một sản phẩm (đếm được).' },
      { q: 'The team had a very ___ meeting.', options: ['produce', 'production', 'productive', 'productively'], answer: 2, why: 'very + tính từ + meeting → productive (hiệu quả).' },
      { q: 'All ___ must wear their name badges.', options: ['attend', 'attendees', 'attendance', 'attentive'], answer: 1, why: 'Người tham dự đeo thẻ → attendees.' },
      { q: '___ at the workshop is mandatory for new staff.', options: ['Attend', 'Attendee', 'Attendance', 'Attentive'], answer: 2, why: 'Việc tham dự (danh từ trừu tượng) là bắt buộc → Attendance.' },
      { q: 'Please accept our ___ for the delay.', options: ['apologize', 'apologies', 'apologetic', 'apologetically'], answer: 1, why: 'our + danh từ → apologies.' },
      { q: 'The new system will ___ the ordering process.', options: ['simple', 'simplify', 'simplicity', 'simply'], answer: 1, why: 'will + ĐỘNG TỪ. -ify là đuôi động từ.' },
      { q: 'The ___ of our products is our top priority.', options: ['reliable', 'reliably', 'reliability', 'rely'], answer: 2, why: 'The + danh từ + of. -ity là đuôi danh từ.' },
      { q: 'Customers can ___ on our fast delivery service.', options: ['rely', 'reliable', 'reliability', 'reliably'], answer: 0, why: 'can + động từ: rely on (tin cậy vào).' },
      { q: 'The company offers ___ salaries and benefits.', options: ['compete', 'competition', 'competitive', 'competitor'], answer: 2, why: 'competitive salaries = lương cạnh tranh (tính từ + danh từ).' },
      { q: 'Our main ___ has lowered its prices.', options: ['compete', 'competitive', 'competition', 'competitor'], answer: 3, why: 'Our main + đối thủ (một công ty) → competitor.' },
      { q: 'The manager will ___ the survey results before the meeting.', options: ['analysis', 'analyze', 'analyst', 'analytical'], answer: 1, why: 'will + động từ. -ize là đuôi động từ.' },
      { q: 'The ___ of the sales data took three days.', options: ['analyze', 'analyst', 'analysis', 'analytical'], answer: 2, why: 'Việc phân tích mất 3 ngày → analysis. analyst = nhà phân tích (người).' },
      { q: 'There has been a significant ___ in costs.', options: ['reduce', 'reduction', 'reduced', 'reducing'], answer: 1, why: 'a significant + danh từ → reduction.' },
      { q: 'The ___ of the new director was announced yesterday.', options: ['appoint', 'appointment', 'appointed', 'appointing'], answer: 1, why: 'The + danh từ + of → appointment (việc bổ nhiệm).' },
      { q: 'The hotel is known for its excellent ___.', options: ['hospitable', 'hospitality', 'hospitably', 'hospital'], answer: 1, why: 'its excellent + danh từ → hospitality (sự hiếu khách). Bẫy: hospital (bệnh viện) khác nghĩa.' }
    ],
    colloc: [
      { q: 'We must work overtime to ___ the deadline.', options: ['meet', 'reach', 'do', 'make'], answer: 0, why: 'meet the deadline = kịp hạn chót.' },
      { q: 'The marketing team will ___ a survey of customers next month.', options: ['conduct', 'make', 'take', 'give'], answer: 0, why: 'conduct a survey = tiến hành khảo sát.' },
      { q: 'Only full-time employees are ___ for the annual bonus.', options: ['eligible', 'capable', 'available', 'possible'], answer: 0, why: 'be eligible for = đủ điều kiện nhận.' },
      { q: 'Please ___ a reservation for four people at 7 p.m.', options: ['make', 'do', 'take', 'set'], answer: 0, why: 'make a reservation = đặt chỗ.' },
      { q: 'The two companies ___ an agreement last week.', options: ['reached', 'arrived', 'got', 'met'], answer: 0, why: 'reach an agreement = đạt được thỏa thuận.' },
      { q: 'Applicants must ___ the requirements listed below.', options: ['meet', 'fill', 'make', 'reach'], answer: 0, why: 'meet the requirements = đáp ứng yêu cầu.' },
      { q: 'Please ___ out the form and return it to the front desk.', options: ['fill', 'write', 'do', 'make'], answer: 0, why: 'fill out a form = điền đơn.' },
      { q: 'The company plans to ___ a contract with a new supplier.', options: ['sign', 'write', 'do', 'take'], answer: 0, why: 'sign a contract = ký hợp đồng.' },
      { q: 'Payment is ___ within 30 days of receipt of the invoice.', options: ['due', 'owed', 'ready', 'late'], answer: 0, why: 'Payment is due = đến hạn thanh toán.' },
      { q: 'We offer a 10 percent discount ___ all orders over $100.', options: ['on', 'for', 'at', 'in'], answer: 0, why: 'a discount ON + hàng hóa/đơn hàng.' },
      { q: 'Please ___ in touch with me if you have any questions.', options: ['get', 'make', 'do', 'take'], answer: 0, why: 'get in touch with = liên lạc với.' },
      { q: 'The new policy will ___ effect on January 1.', options: ['take', 'make', 'have', 'give'], answer: 0, why: 'take effect = có hiệu lực.' },
      { q: 'Our sales ___ the target by 15 percent this year.', options: ['exceeded', 'excelled', 'extended', 'expanded'], answer: 0, why: 'exceed the target = vượt chỉ tiêu.' },
      { q: 'All orders are subject ___ availability.', options: ['to', 'for', 'of', 'with'], answer: 0, why: 'be subject to = tùy thuộc vào.' },
      { q: 'Please ___ the attached file for more details.', options: ['refer to', 'look', 'see at', 'check to'], answer: 0, why: 'refer to = tham khảo.' },
      { q: 'The company will ___ a new product line in March.', options: ['launch', 'start up', 'open up', 'throw'], answer: 0, why: 'launch a product = ra mắt sản phẩm.' },
      { q: 'Customers may ___ a full refund within 14 days of purchase.', options: ['request', 'ask', 'demand to', 'require for'], answer: 0, why: 'request a refund = yêu cầu hoàn tiền (request + tân ngữ trực tiếp).' },
      { q: 'We need to ___ costs to remain competitive.', options: ['cut', 'break', 'drop', 'fall'], answer: 0, why: 'cut costs = cắt giảm chi phí.' },
      { q: 'The hotel is ___ walking distance of the station.', options: ['within', 'inside', 'among', 'into'], answer: 0, why: 'within walking distance of = trong khoảng đi bộ được.' },
      { q: 'Ms. Chen will be in ___ of the project while I am away.', options: ['charge', 'responsibility', 'head', 'lead'], answer: 0, why: 'be in charge of = phụ trách.' },
      { q: 'The manager asked us to ___ priority to customer complaints.', options: ['give', 'make', 'do', 'set'], answer: 0, why: 'give priority to = ưu tiên.' },
      { q: 'Please ___ attention to the safety instructions.', options: ['pay', 'give out', 'take', 'make'], answer: 0, why: 'pay attention to = chú ý tới.' }
    ],
    tenses: [
      { q: 'Ms. Garcia ___ for this company since 2018.', options: ['works', 'worked', 'has worked', 'will work'], answer: 2, why: 'since + mốc thời gian → hiện tại hoàn thành.' },
      { q: 'The shipment ___ yesterday afternoon.', options: ['arrives', 'arrived', 'has arrived', 'will arrive'], answer: 1, why: 'yesterday → quá khứ đơn.' },
      { q: 'By the time the manager arrived, the meeting ___.', options: ['already started', 'had already started', 'has already started', 'starts already'], answer: 1, why: 'By the time + quá khứ đơn → mệnh đề chính quá khứ hoàn thành.' },
      { q: 'We ___ the new office next week.', options: ['opened', 'have opened', 'will open', 'had opened'], answer: 2, why: 'next week → tương lai.' },
      { q: 'Currently, the team ___ on the annual report.', options: ['works', 'worked', 'is working', 'has worked'], answer: 2, why: 'Currently / now / at the moment → hiện tại tiếp diễn.' },
      { q: 'Mr. Lee usually ___ to work by subway.', options: ['go', 'goes', 'is going', 'went'], answer: 1, why: 'usually (thói quen) + chủ ngữ số ít → hiện tại đơn, thêm -es.' },
      { q: 'The company ___ its profits every year for the last five years.', options: ['increases', 'increased', 'has increased', 'will increase'], answer: 2, why: 'for the last/past + khoảng thời gian → hiện tại hoàn thành.' },
      { q: 'By next March, we ___ this project.', options: ['complete', 'completed', 'will have completed', 'have completed'], answer: 2, why: 'By + mốc tương lai → tương lai hoàn thành.' },
      { q: 'When I called her, she ___ a report.', options: ['writes', 'was writing', 'has written', 'is writing'], answer: 1, why: 'Hành động đang diễn ra (quá khứ tiếp diễn) thì hành động khác xen vào (quá khứ đơn).' },
      { q: 'The board ___ the proposal at last week\'s meeting.', options: ['approves', 'approved', 'has approved', 'will approve'], answer: 1, why: 'last week → quá khứ đơn.' },
      { q: 'The store ___ at 9 a.m. every day.', options: ['opens', 'opened', 'is opening', 'has opened'], answer: 0, why: 'every day → hiện tại đơn.' },
      { q: 'The new manager ___ in two weeks.', options: ['start', 'started', 'will start', 'has started'], answer: 2, why: 'in + khoảng thời gian (sau 2 tuần nữa) → tương lai.' },
      { q: 'Please wait here until the technician ___ the repair.', options: ['finish', 'finishes', 'will finish', 'finished'], answer: 1, why: 'Mệnh đề thời gian (until/when/before/as soon as) nói về tương lai → dùng HIỆN TẠI ĐƠN, không dùng will.' },
      { q: 'Over the past year, sales ___ steadily.', options: ['rise', 'rose', 'have risen', 'will rise'], answer: 2, why: 'Over the past year → hiện tại hoàn thành.' },
      { q: 'The conference ___ in Singapore two years ago.', options: ['holds', 'held', 'was held', 'has been held'], answer: 2, why: 'ago → quá khứ; hội nghị "được tổ chức" → bị động: was held.' },
      { q: 'Our team ___ the client at 3 p.m. tomorrow.', options: ['met', 'has met', 'is meeting', 'had met'], answer: 2, why: 'Lịch hẹn đã sắp xếp trong tương lai → hiện tại tiếp diễn.' },
      { q: 'Mr. Park ___ the report before he left the office.', options: ['finishes', 'had finished', 'has finished', 'will finish'], answer: 1, why: 'Hành động xảy ra TRƯỚC một hành động quá khứ khác → quá khứ hoàn thành.' },
      { q: 'The price of fuel ___ recently.', options: ['increases', 'has increased', 'will increase', 'increase'], answer: 1, why: 'recently / lately / so far / already / yet → hiện tại hoàn thành.' },
      { q: 'As soon as the documents ___, we will send them to you.', options: ['are signed', 'will be signed', 'signed', 'were signed'], answer: 0, why: 'As soon as + hiện tại (đơn, bị động) cho tương lai.' },
      { q: 'The CEO ___ a speech at the annual dinner next Friday.', options: ['gave', 'has given', 'will give', 'had given'], answer: 2, why: 'next Friday → tương lai.' }
    ],
    agree: [
      { q: 'The list of new products ___ on the company website.', options: ['is', 'are', 'be', 'being'], answer: 0, why: 'Chủ ngữ thật là "The list" (số ít); "of new products" là cụm xen giữa → bỏ qua.' },
      { q: 'Each of the employees ___ a parking permit.', options: ['receive', 'receives', 'receiving', 'have received'], answer: 1, why: 'Each of + N số nhiều → động từ SỐ ÍT.' },
      { q: 'The managers in the sales department ___ meeting on Friday.', options: ['is', 'are', 'was', 'has'], answer: 1, why: 'Chủ ngữ thật "The managers" (số nhiều); "in the sales department" là cụm xen giữa.' },
      { q: 'Neither the manager nor the assistants ___ available today.', options: ['is', 'are', 'was', 'has been'], answer: 1, why: 'Neither A nor B / Either A or B → chia theo B (gần động từ nhất): assistants → are.' },
      { q: 'The number of applicants ___ increased this year.', options: ['have', 'has', 'are', 'were'], answer: 1, why: 'THE number of + N → số ít (has).' },
      { q: 'A number of customers ___ complained about the delay.', options: ['has', 'have', 'is', 'was'], answer: 1, why: 'A number of + N (= nhiều) → số nhiều (have).' },
      { q: 'Everyone in the office ___ invited to the party.', options: ['are', 'is', 'were', 'have been'], answer: 1, why: 'Everyone / Everybody / Each / Every + N → số ít.' },
      { q: 'The information in these reports ___ confidential.', options: ['is', 'are', 'were', 'have been'], answer: 0, why: 'information không đếm được → số ít. Bẫy: "these reports" là cụm xen giữa.' },
      { q: 'One of our suppliers ___ raised its prices.', options: ['have', 'has', 'are', 'were'], answer: 1, why: 'One of + N số nhiều → số ít.' },
      { q: 'The documents that Ms. Lee requested ___ ready.', options: ['is', 'was', 'are', 'has been'], answer: 2, why: 'Chủ ngữ "The documents" (số nhiều); "that Ms. Lee requested" là mệnh đề xen giữa.' },
      { q: 'The director, along with her assistants, ___ attending the conference.', options: ['is', 'are', 'were', 'have been'], answer: 0, why: 'A, along with / as well as / together with B → chia theo A (The director).' },
      { q: 'Both the hotel and the restaurant ___ fully booked.', options: ['is', 'are', 'was', 'has been'], answer: 1, why: 'Both A and B → số nhiều.' },
      { q: 'The equipment in the labs ___ checked every month.', options: ['is', 'are', 'were', 'have been'], answer: 0, why: 'equipment không đếm được → số ít.' },
      { q: 'Customers who order online ___ free delivery.', options: ['gets', 'get', 'is getting', 'has got'], answer: 1, why: 'Chủ ngữ "Customers" (số nhiều); "who order online" là mệnh đề xen giữa.' },
      { q: 'There ___ several issues to discuss at the meeting.', options: ['is', 'are', 'was', 'has been'], answer: 1, why: 'There is/are chia theo danh từ phía sau: several issues → are.' },
      { q: 'Ten miles ___ too far to walk to the office.', options: ['is', 'are', 'were', 'have been'], answer: 0, why: 'Khoảng cách / số tiền / thời gian được xem là một tổng → số ít.' }
    ],
    conj: [
      { q: '___ the heavy rain, the outdoor event was held as planned.', options: ['Although', 'Despite', 'Because', 'Even'], answer: 1, why: 'Sau chỗ trống là CỤM DANH TỪ (the heavy rain) → giới từ Despite.' },
      { q: '___ it rained heavily, the outdoor event was held as planned.', options: ['Despite', 'In spite of', 'Although', 'However'], answer: 2, why: 'Sau chỗ trống là MỆNH ĐỀ (it rained) → liên từ Although.' },
      { q: 'The flight was delayed ___ bad weather.', options: ['because', 'because of', 'although', 'since'], answer: 1, why: 'bad weather là cụm danh từ → because of.' },
      { q: 'The flight was delayed ___ the weather was bad.', options: ['because of', 'due to', 'because', 'despite'], answer: 2, why: 'the weather was bad là mệnh đề → because.' },
      { q: 'Please turn off your mobile phones ___ the presentation.', options: ['while', 'during', 'when', 'meanwhile'], answer: 1, why: 'the presentation là danh từ → during.' },
      { q: 'Please turn off your mobile phones ___ the speaker is presenting.', options: ['during', 'while', 'for', 'throughout'], answer: 1, why: 'Sau là mệnh đề → while.' },
      { q: '___ the budget is approved, we will hire two more staff members.', options: ['Once', 'Upon', 'Due to', 'Despite'], answer: 0, why: 'Sau là mệnh đề → liên từ Once (một khi).' },
      { q: '___ arrival at the hotel, guests should go to the front desk.', options: ['Upon', 'Because', 'Although', 'So that'], answer: 0, why: 'arrival là danh từ → giới từ Upon (ngay khi).' },
      { q: 'The store will be closed this week ___ renovations.', options: ['because', 'due to', 'although', 'so'], answer: 1, why: 'renovations là danh từ → due to.' },
      { q: '___ Ms. Kim nor Mr. Lee could attend the meeting.', options: ['Either', 'Neither', 'Both', 'Not only'], answer: 1, why: 'Cặp cố định: Neither … nor.' },
      { q: 'The new printer is ___ affordable but also very fast.', options: ['both', 'either', 'not only', 'neither'], answer: 2, why: 'Cặp cố định: not only … but also.' },
      { q: 'We will extend the deadline ___ everyone can finish the survey.', options: ['so that', 'in order to', 'because of', 'despite'], answer: 0, why: 'so that + MỆNH ĐỀ (để mà). in order to + V nguyên mẫu.' },
      { q: '___ to reduce costs, the company moved to a smaller office.', options: ['So that', 'In order', 'Because', 'Although'], answer: 1, why: 'In order to + V nguyên mẫu.' },
      { q: '___ the manager\'s approval, we cannot place the order.', options: ['Without', 'Unless', 'Except', 'If not'], answer: 0, why: 'Sau là cụm danh từ → giới từ Without. Unless + mệnh đề.' },
      { q: 'We cannot place the order ___ the manager approves it.', options: ['without', 'unless', 'except', 'despite'], answer: 1, why: 'Sau là mệnh đề → unless (trừ khi).' },
      { q: 'The meeting ran late; ___, we missed the last train.', options: ['although', 'because', 'therefore', 'despite'], answer: 2, why: 'Sau dấu chấm phẩy và trước dấu phẩy → trạng từ liên kết: therefore / however / moreover.' },
      { q: 'Sales increased sharply ___ the first quarter.', options: ['while', 'during', 'when', 'as'], answer: 1, why: 'the first quarter là danh từ → during.' },
      { q: 'You can pay either by credit card ___ by bank transfer.', options: ['or', 'and', 'nor', 'but'], answer: 0, why: 'Cặp cố định: either … or.' }
    ],
    relative: [
      { q: 'The woman ___ is standing by the door is our new manager.', options: ['who', 'which', 'whose', 'whom'], answer: 0, why: 'Thay cho NGƯỜI, làm CHỦ NGỮ (theo sau là động từ is) → who.' },
      { q: 'The report ___ you requested is on your desk.', options: ['who', 'which', 'whose', 'where'], answer: 1, why: 'Thay cho VẬT (report) → which/that.' },
      { q: 'Mr. Patel, ___ office is on the third floor, will meet you.', options: ['who', 'whom', 'whose', 'which'], answer: 2, why: 'whose + DANH TỪ (office) = sở hữu.' },
      { q: 'This is the hotel ___ we stayed last year.', options: ['which', 'where', 'who', 'whose'], answer: 1, why: 'Nơi chốn + mệnh đề đầy đủ (we stayed) → where (= in which).' },
      { q: 'The candidate ___ we interviewed yesterday has accepted the offer.', options: ['whom', 'whose', 'which', 'where'], answer: 0, why: 'Thay cho NGƯỜI, làm TÂN NGỮ (we interviewed + người) → whom.' },
      { q: 'Employees ___ in the program will receive a certificate.', options: ['participate', 'participating', 'participated', 'to participate'], answer: 1, why: 'Rút gọn CHỦ ĐỘNG: who participate → participating (V-ing).' },
      { q: 'The documents ___ by the manager are in the blue folder.', options: ['sign', 'signing', 'signed', 'to sign'], answer: 2, why: 'Rút gọn BỊ ĐỘNG: which were signed → signed (V3).' },
      { q: 'Anyone ___ to attend the seminar should register by Friday.', options: ['wish', 'wishing', 'wished', 'wishes'], answer: 1, why: 'Rút gọn chủ động: who wishes → wishing.' },
      { q: 'The products ___ in this catalog are now on sale.', options: ['list', 'listing', 'listed', 'lists'], answer: 2, why: 'Sản phẩm ĐƯỢC liệt kê → bị động → listed.' },
      { q: 'Brightline Corp., ___ was founded in 1990, has over 500 employees.', options: ['that', 'which', 'who', 'where'], answer: 1, why: 'Mệnh đề có dấu phẩy (không xác định) → KHÔNG dùng that → which.' },
      { q: 'Visitors ___ cars are parked in the red zone must move them.', options: ['who', 'whose', 'which', 'whom'], answer: 1, why: 'whose + danh từ (cars).' },
      { q: 'Monday is the day ___ the new store opens.', options: ['when', 'where', 'which', 'who'], answer: 0, why: 'Thời gian + mệnh đề đầy đủ → when.' },
      { q: 'All packages ___ after 5 p.m. will be delivered the next day.', options: ['receive', 'receiving', 'received', 'to receive'], answer: 2, why: 'Gói hàng ĐƯỢC nhận → bị động → received.' },
      { q: 'The team ___ the project won an award for innovation.', options: ['leads', 'leading', 'led by', 'is leading'], answer: 1, why: 'Đội DẪN DẮT dự án (chủ động, có tân ngữ the project) → leading.' },
      { q: 'The person to ___ you should send the form is Ms. Wong.', options: ['who', 'whom', 'which', 'whose'], answer: 1, why: 'Sau giới từ (to) + người → whom.' },
      { q: 'The conference room, ___ seats 50 people, is available on Friday.', options: ['that', 'which', 'where', 'what'], answer: 1, why: 'Có dấu phẩy + làm chủ ngữ cho seats → which. (where cần mệnh đề đầy đủ có chủ ngữ.)' }
    ],
    cond: [
      { q: 'If the shipment arrives today, we ___ it to you tomorrow.', options: ['deliver', 'will deliver', 'would deliver', 'delivered'], answer: 1, why: 'Loại 1: If + hiện tại đơn, S + will + V.' },
      { q: 'If I ___ more time, I would join the training program.', options: ['have', 'had', 'will have', 'had had'], answer: 1, why: 'Loại 2: If + quá khứ đơn, S + would + V.' },
      { q: 'If we had left earlier, we ___ the train.', options: ['would catch', 'will catch', 'would have caught', 'caught'], answer: 2, why: 'Loại 3: If + had V3, S + would have + V3.' },
      { q: '___ you have any questions, please contact our office.', options: ['Should', 'Were', 'Had', 'Would'], answer: 0, why: 'Đảo ngữ loại 1: Should + S + V = If + S + V (rất hay gặp trong email).' },
      { q: '___ I in your position, I would accept the offer.', options: ['Should', 'Were', 'Had', 'If'], answer: 1, why: 'Đảo ngữ loại 2: Were + S = If + S + were.' },
      { q: '___ we known about the problem, we would have fixed it.', options: ['Should', 'Were', 'Had', 'Did'], answer: 2, why: 'Đảo ngữ loại 3: Had + S + V3 = If + S + had V3.' },
      { q: 'If the price ___ lower, more customers would buy the product.', options: ['is', 'were', 'will be', 'had been'], answer: 1, why: 'Loại 2 (không có thật ở hiện tại): be → were cho mọi ngôi.' },
      { q: 'Unless the weather improves, the event ___ canceled.', options: ['is', 'will be', 'would be', 'was'], answer: 1, why: 'Unless = If … not → loại 1: will be.' },
      { q: 'If you heat ice, it ___.', options: ['melt', 'melts', 'would melt', 'melted'], answer: 1, why: 'Loại 0 (sự thật hiển nhiên): If + hiện tại, hiện tại.' },
      { q: 'Not only ___ sales increase, but costs also fell.', options: ['do', 'did', 'does', 'have'], answer: 1, why: 'Not only đầu câu → đảo trợ động từ; thì quá khứ (fell) → did.' },
      { q: 'Rarely ___ such a strong performance from a new employee.', options: ['we see', 'do we see', 'we do see', 'seeing'], answer: 1, why: 'Rarely / Seldom / Never đầu câu → đảo: trợ động từ + S + V.' },
      { q: 'Only after the contract was signed ___ the work begin.', options: ['did', 'does', 'will', 'has'], answer: 0, why: 'Only after … đầu câu → đảo ở mệnh đề chính: did + S + V.' },
      { q: '___ the manager approve the budget, we will start next week.', options: ['If', 'Should', 'Were', 'Had'], answer: 1, why: 'Should + S + V nguyên mẫu (approve) = If the manager approves.' },
      { q: 'If Ms. Lee had not helped us, we ___ the deadline.', options: ['will miss', 'would miss', 'would have missed', 'missed'], answer: 2, why: 'Loại 3 → would have + V3.' },
      { q: 'Never before ___ the company received so many orders.', options: ['has', 'have', 'did', 'was'], answer: 0, why: 'Never before → đảo; received là V3 → has (chủ ngữ số ít).' }
    ],
    para: [
      { q: 'Bài đọc: "The meeting has been POSTPONED." → câu nào cùng nghĩa?', options: ['The meeting has been put off.', 'The meeting has been canceled.', 'The meeting was moved earlier.', 'The meeting is over.'], answer: 0, why: 'postpone = put off / reschedule (dời lại), KHÔNG phải cancel (hủy).' },
      { q: 'Bài đọc: "Refreshments will be provided COMPLIMENTARY."', options: ['Snacks will be free of charge.', 'Snacks must be ordered early.', 'Snacks are on sale.', 'Snacks are not allowed.'], answer: 0, why: 'complimentary = free (of charge); refreshments = snacks and drinks.' },
      { q: 'Bài đọc: "Attendance is MANDATORY for all new hires."', options: ['New employees are required to attend.', 'New employees may attend if interested.', 'Only managers attend.', 'Attendance is limited.'], answer: 0, why: 'mandatory = required / compulsory; new hires = new employees.' },
      { q: 'Bài đọc: "The item is currently OUT OF STOCK."', options: ['The product is unavailable right now.', 'The product has been discontinued forever.', 'The product is on sale.', 'The product is being shipped.'], answer: 0, why: 'out of stock = unavailable / sold out (tạm hết hàng).' },
      { q: 'Bài đọc: "Our HEADQUARTERS will RELOCATE to Denver."', options: ['The main office is moving to Denver.', 'A new branch is opening in Denver.', 'Denver staff will be hired.', 'The office in Denver is closing.'], answer: 0, why: 'headquarters = main office; relocate = move.' },
      { q: 'Bài đọc: "Employees will be REIMBURSED for travel expenses."', options: ['Staff will be paid back for travel costs.', 'Staff must pay for travel themselves.', 'Travel is no longer allowed.', 'Staff will travel for free.'], answer: 0, why: 'reimburse = pay back / refund.' },
      { q: 'Bài đọc: "Please submit the form PRIOR TO May 5."', options: ['Hand in the form before May 5.', 'Hand in the form after May 5.', 'Hand in the form on May 5 only.', 'The form is not required.'], answer: 0, why: 'prior to = before; submit = hand in / turn in.' },
      { q: 'Bài đọc: "The position has been VACANT since March."', options: ['Nobody has filled the job since March.', 'The job was created in March.', 'The employee quit in May.', 'The job is part-time.'], answer: 0, why: 'vacant = unfilled / open / available.' },
      { q: 'Bài đọc: "Customers may INQUIRE ABOUT bulk discounts."', options: ['Customers can ask about discounts for large orders.', 'Customers must pay more for large orders.', 'Discounts have ended.', 'Customers can return items.'], answer: 0, why: 'inquire about = ask about; bulk = large quantity.' },
      { q: 'Bài đọc: "The warranty EXPIRES after two years."', options: ['The warranty is valid for two years.', 'The warranty starts in two years.', 'The warranty costs two dollars.', 'The warranty can be extended twice.'], answer: 0, why: 'expire = end / is no longer valid → nghĩa là có hiệu lực 2 năm.' },
      { q: 'Bài đọc: "Mr. Ito will STEP DOWN as CEO next month."', options: ['Mr. Ito is leaving his position.', 'Mr. Ito is being promoted.', 'Mr. Ito is joining the company.', 'Mr. Ito is taking a vacation.'], answer: 0, why: 'step down = resign / leave the position.' },
      { q: 'Bài đọc: "The changes were announced ON SHORT NOTICE."', options: ['The changes were announced with little warning.', 'The changes were announced in a short memo.', 'The changes were small.', 'The changes were announced early.'], answer: 0, why: 'on short notice = with little advance warning.' },
      { q: 'Bài đọc: "The prices are very REASONABLE."', options: ['The prices are affordable.', 'The prices are rising.', 'The prices are fixed.', 'The prices are not shown.'], answer: 0, why: 'reasonable / inexpensive = affordable.' },
      { q: 'Bài đọc: "Participants must ENROLL by Friday."', options: ['People must sign up by Friday.', 'People must pay by Friday.', 'The course ends on Friday.', 'Classes are on Fridays.'], answer: 0, why: 'enroll = register / sign up.' },
      { q: 'Bài đọc: "The elevator is MALFUNCTIONING."', options: ['The elevator is not working properly.', 'The elevator is being installed.', 'The elevator is very fast.', 'The elevator is reserved.'], answer: 0, why: 'malfunction = not working / out of order.' },
      { q: 'Bài đọc: "Please contact us to RESCHEDULE your appointment."', options: ['Call us to change the time of your appointment.', 'Call us to cancel your appointment permanently.', 'Call us to confirm your appointment.', 'Call us to pay for your appointment.'], answer: 0, why: 'reschedule = change the date/time.' }
    ]
  };

  /* ---------- Các bài trong lộ trình ---------- */
  const units = [
    { id: 'wf', phase: 1, title: 'Từ loại: đuôi từ & vị trí', skill: 'Part 5–6', why: 'Khoảng 30% câu Part 5–6 hỏi từ loại. Nhìn đuôi và vị trí là chọn được trong 10 giây, không cần dịch cả câu.',
      learn: [
        T('Nhận diện từ loại qua ĐUÔI', ['Từ loại', 'Đuôi hay gặp', 'Ví dụ'], [
          ['Danh từ', '-tion, -sion, -ment, -ness, -ity, -ance/-ence, -er/-or/-ant/-ee (người), -ship, -al (một số)', 'application, payment, ability, attendance, employee, renewal'],
          ['Tính từ', '-ive, -ous, -able/-ible, -al, -ful, -less, -ic, -ent/-ant, -y', 'effective, various, available, financial, careful, specific, efficient'],
          ['Trạng từ', '-ly (tính từ + ly)', 'quickly, significantly, carefully'],
          ['Động từ', '-ize/-ise, -ify, -en, -ate', 'organize, simplify, strengthen, generate']]),
        R('VỊ TRÍ của từng từ loại', 'a/an/the/my/this + (adv) + ADJ + NOUN\nbe / become / seem / look / remain + ADJ\nwill / can / should + (ADV) + V\nhave + (ADV) + V3   ·   be + ADV + V3/V-ing\nV + O + ADV   ·   ADV, + mệnh đề\nADV + ADJ (very useful → extremely useful)', ['an effective solution', 'The design looks attractive.', 'will significantly improve', 'are thoroughly inspected'], 'Bẫy: friendly, timely, costly, lively, likely có đuôi -ly nhưng là TÍNH TỪ.'),
        R('Quy trình 10 giây', '1. Nhìn 4 đáp án: cùng gốc từ khác đuôi → câu từ loại.\n2. Nhìn 1–2 từ TRƯỚC và SAU chỗ trống.\n3. Xác định vị trí cần loại từ gì → chọn đuôi tương ứng.', null, 'Không dịch cả câu! Chỉ dịch khi 2 đáp án cùng từ loại (ví dụ applicant / application).')
      ],
      links: [['Bài học: Từ loại', '#/lesson?id=word-forms']],
      test: { src: [{ from: 'bank', id: 'wf', n: 10 }], pass: 80 } },

    { id: 'families', phase: 1, title: 'Họ từ (Word families) công sở', skill: 'Từ vựng', why: 'Học 1 từ gốc → nhớ luôn danh từ (vật/người), động từ, tính từ, trạng từ. Đề hay bẫy người (-ant/-ee/-or) với vật (-tion/-ment).',
      learn: [
        T('30 họ từ TOEIC cốt lõi', ['Động từ', 'Danh từ (vật / người)', 'Tính từ', 'Trạng từ'], [
          ['apply (nộp đơn; áp dụng)', 'application · applicant', 'applicable', '—'], ['employ (thuê)', 'employment · employee / employer', 'employed', '—'],
          ['produce (sản xuất)', 'production / product · producer', 'productive', 'productively'], ['attend (tham dự)', 'attendance · attendee', 'attentive', 'attentively'],
          ['compete (cạnh tranh)', 'competition · competitor', 'competitive', 'competitively'], ['analyze (phân tích)', 'analysis · analyst', 'analytical', 'analytically'],
          ['account (giải thích)', 'accounting · accountant', 'accountable', '—'], ['rely (tin cậy)', 'reliability', 'reliable', 'reliably'],
          ['reduce (giảm)', 'reduction', 'reduced', '—'], ['renew (gia hạn)', 'renewal', 'renewable', '—'],
          ['appoint (bổ nhiệm)', 'appointment · appointee', '—', '—'], ['succeed (thành công)', 'success', 'successful', 'successfully'],
          ['decide (quyết định)', 'decision', 'decisive', 'decisively'], ['inform (thông báo)', 'information', 'informative', 'informatively'],
          ['manage (quản lý)', 'management · manager', 'manageable', '—'], ['expand (mở rộng)', 'expansion', 'expansive', '—'],
          ['invest (đầu tư)', 'investment · investor', '—', '—'], ['deliver (giao)', 'delivery', '—', '—'],
          ['respond (phản hồi)', 'response', 'responsive', 'responsively'], ['—', 'responsibility', 'responsible', 'responsibly'],
          ['satisfy (làm hài lòng)', 'satisfaction', 'satisfied / satisfactory', 'satisfactorily'], ['consider (cân nhắc)', 'consideration', 'considerable / considerate', 'considerably'],
          ['require (yêu cầu)', 'requirement', 'required', '—'], ['assist (hỗ trợ)', 'assistance · assistant', '—', '—'],
          ['complete (hoàn thành)', 'completion', 'complete', 'completely'], ['improve (cải thiện)', 'improvement', 'improved', '—'],
          ['simplify (đơn giản hóa)', 'simplicity', 'simple', 'simply'], ['participate (tham gia)', 'participation · participant', '—', '—'],
          ['apologize (xin lỗi)', 'apology', 'apologetic', 'apologetically'], ['access (truy cập)', 'access', 'accessible', '—']]),
        R('Người hay vật?', '-ant / -ent / -ee / -er / -or / -ist  → NGƯỜI (đếm được: a/an/-s)\n-tion / -ment / -ance / -ity / -sis  → VẬT, SỰ VIỆC', ['The applicant has 3 years of experience. (người)', 'Please complete the application form. (vật)'], 'Danh từ chỉ người số ít PHẢI có mạo từ: "an accountant", không thể đứng trơn.'),
        R('Cặp tính từ dễ nhầm', 'satisfied (người cảm thấy hài lòng) ≠ satisfactory (đạt yêu cầu)\nconsiderable (đáng kể) ≠ considerate (chu đáo)\nreliable (đáng tin) ≠ reliant (phụ thuộc)', null, null)
      ],
      test: { src: [{ from: 'bank', id: 'families', n: 10 }], pass: 80 } },

    { id: 'colloc', phase: 1, title: 'Collocations công sở theo chủ đề', skill: 'Từ vựng', why: 'Nhớ CỤM đi kèm → đoán đáp án không cần dịch. Năm chủ đề hay gặp: Hợp đồng, Tuyển dụng, Văn phòng, Tài chính, Mua sắm.',
      learn: [
        T('Cụm cố định theo 5 chủ đề', ['Chủ đề', 'Collocations (nghĩa)'], [
          ['Hợp đồng', 'sign / renew / terminate a contract · reach an agreement (đạt thỏa thuận) · the terms and conditions · take effect (có hiệu lực) · be subject to (tùy thuộc)'],
          ['Tuyển dụng', 'apply for a position · meet the requirements · be eligible for · job opening · submit a résumé · conduct an interview · hire / recruit staff'],
          ['Văn phòng', 'meet the deadline · be in charge of · fill out a form · refer to the manual · pay attention to · give priority to · get in touch with'],
          ['Tài chính', 'cut / reduce costs · exceed the target · payment is due · issue a refund · within budget · annual revenue · outstanding balance (nợ chưa trả)'],
          ['Mua sắm', 'place an order · make a reservation · a discount on · in stock / out of stock · request a refund · free of charge · launch a product']]),
        R('Động từ "nhẹ" hay bị bẫy', 'MAKE: a reservation, a decision, a payment, a change\nDO: business, research, a job\nTAKE: effect, place, part in, charge of, a break\nMEET: the deadline, the requirements, expectations\nCONDUCT: a survey, an interview, research', null, 'Đáp án sai thường là động từ "nghe hợp nghĩa" nhưng không đi với danh từ đó (do a reservation ✗).')
      ],
      test: { src: [{ from: 'bank', id: 'colloc', n: 10 }], pass: 80 } },

    { id: 'tenses', phase: 1, title: 'Thì & dấu hiệu nhận biết', skill: 'Part 5–6', why: 'TOEIC không hỏi lý thuyết thì; chỉ cần bắt DẤU HIỆU thời gian trong câu.',
      learn: [
        T('Dấu hiệu → thì', ['Dấu hiệu', 'Thì', 'Công thức'], [
          ['every day, usually, always, often', 'Hiện tại đơn', 'S + V(s/es)'], ['now, currently, at the moment, Look!', 'Hiện tại tiếp diễn', 'S + am/is/are + V-ing'],
          ['since + mốc, for + khoảng, recently, so far, already, yet, over the past…', 'Hiện tại hoàn thành', 'S + have/has + V3'],
          ['yesterday, last…, … ago, in 2020', 'Quá khứ đơn', 'S + V2/ed'], ['By the time + quá khứ, before + quá khứ', 'Quá khứ hoàn thành', 'S + had + V3'],
          ['tomorrow, next…, in + khoảng (in two weeks)', 'Tương lai đơn', 'S + will + V'], ['By + mốc tương lai, by the time + hiện tại', 'Tương lai hoàn thành', 'S + will have + V3']]),
        R('Mệnh đề thời gian KHÔNG dùng will', 'When / Before / After / Until / As soon as / Once + HIỆN TẠI, S + will + V', ['As soon as the documents are signed, we will send them.'], 'Đáp án có "will" sau when/as soon as gần như chắc chắn sai.'),
        R('Chủ động hay bị động?', 'Chủ ngữ TỰ làm → chủ động.  Chủ ngữ BỊ/ĐƯỢC làm → be + V3.\nSau chỗ trống có tân ngữ → chủ động; không có tân ngữ → thường là bị động.', ['The conference was held in Singapore.'], null)
      ],
      links: [['Bài học: Các thì', '#/lesson?id=tenses'], ['Bài học: Bị động', '#/lesson?id=passive']],
      test: { src: [{ from: 'bank', id: 'tenses', n: 10 }], pass: 80 } },

    { id: 'agree', phase: 1, title: 'Hòa hợp chủ ngữ – động từ', skill: 'Part 5–6', why: 'Bẫy kinh điển: cụm giới từ / mệnh đề chen giữa chủ ngữ và động từ.',
      learn: [
        R('Gạch bỏ phần chen giữa', 'S + [of … / in … / with … / who … / that …] + V\n→ chia động từ theo S, bỏ qua phần trong ngoặc', ['The list [of new products] IS online.', 'Customers [who order online] GET free delivery.'], 'Đọc lướt: tìm danh từ ĐẦU TIÊN không nằm sau giới từ.'),
        T('Quy tắc số ít / số nhiều', ['Chủ ngữ', 'Động từ'], [
          ['Each / Every / Everyone / One of + N', 'SỐ ÍT'], ['THE number of + N', 'SỐ ÍT'], ['A number of + N', 'SỐ NHIỀU'],
          ['Both A and B', 'SỐ NHIỀU'], ['Either A or B / Neither A nor B', 'chia theo B'], ['A, along with / as well as B', 'chia theo A'],
          ['N không đếm được: information, equipment, furniture, advice', 'SỐ ÍT'], ['Tiền / khoảng cách / thời gian (Ten miles, $500)', 'SỐ ÍT'], ['There is/are + N', 'chia theo N phía sau']])
      ],
      test: { src: [{ from: 'bank', id: 'agree', n: 8 }], pass: 75 } },

    { id: 'conj', phase: 1, title: 'Liên từ vs Giới từ', skill: 'Part 5–6', why: 'Câu hỏi kinh điển: 4 đáp án cùng nghĩa (because / because of / although / despite). Nhìn phía sau chỗ trống là chọn được.',
      learn: [
        T('Phân nhóm theo thứ đi SAU', ['Nghĩa', '+ MỆNH ĐỀ (S + V)', '+ CỤM DANH TỪ / V-ing'], [
          ['Vì', 'because, since, as', 'because of, due to, owing to'], ['Mặc dù', 'although, though, even though', 'despite, in spite of'],
          ['Trong khi', 'while', 'during'], ['Trừ khi / không có', 'unless', 'without, except (for)'], ['Ngay khi', 'once, as soon as', 'upon'],
          ['Để', 'so that, in order that', 'in order to + V, to + V']]),
        R('Cặp liên từ & trạng từ liên kết', 'both … and · either … or · neither … nor · not only … but also\n; therefore, / ; however, / ; moreover, (trạng từ: đứng sau dấu chấm/chấm phẩy, trước dấu phẩy)', null, 'however KHÔNG nối 2 mệnh đề bằng dấu phẩy như although.')
      ],
      links: [['Bài học: Liên từ', '#/lesson?id=conjunctions'], ['Bài học: Giới từ', '#/lesson?id=prepositions']],
      test: { src: [{ from: 'bank', id: 'conj', n: 10 }], pass: 80 } },

    { id: 'relative', phase: 1, title: 'Mệnh đề quan hệ & rút gọn', skill: 'Part 5–6', why: 'Phân biệt who / whom / which / whose / where và rút gọn V-ing (chủ động) / V3 (bị động).',
      learn: [
        T('Đại từ quan hệ', ['Từ', 'Thay cho', 'Theo sau là'], [
          ['who', 'người (chủ ngữ)', 'động từ: the woman who IS…'], ['whom', 'người (tân ngữ)', 'S + V: the candidate whom WE interviewed'],
          ['which', 'vật', 'V hoặc S + V; dùng được sau dấu phẩy'], ['that', 'người/vật', 'KHÔNG dùng sau dấu phẩy, sau giới từ'],
          ['whose', 'sở hữu', 'DANH TỪ: Mr. Patel, whose office…'], ['where / when', 'nơi / thời gian', 'mệnh đề ĐẦY ĐỦ (S + V + O)']]),
        R('Rút gọn mệnh đề quan hệ', 'N + who/which + V (chủ động)  →  N + V-ing\nN + which/who + be + V3 (bị động)  →  N + V3', ['Employees participating in the program… (= who participate)', 'The documents signed by the manager… (= which were signed)'], 'Có tân ngữ ngay sau → V-ing; có "by" hoặc không có tân ngữ → V3.')
      ],
      test: { src: [{ from: 'bank', id: 'relative', n: 8 }], pass: 75 } },

    { id: 'cond', phase: 1, title: 'Câu điều kiện & Đảo ngữ', skill: 'Part 5–6', why: 'Công thức cố định; đề hay dùng Should / Were / Had thay If.',
      learn: [
        T('3 loại câu điều kiện', ['Loại', 'Mệnh đề If', 'Mệnh đề chính', 'Đảo ngữ (bỏ If)'], [
          ['0 (sự thật)', 'If + hiện tại', 'hiện tại', '—'], ['1 (có thể xảy ra)', 'If + hiện tại', 'will + V', 'Should + S + V'],
          ['2 (trái hiện tại)', 'If + quá khứ (were)', 'would + V', 'Were + S + (to V)'], ['3 (trái quá khứ)', 'If + had V3', 'would have + V3', 'Had + S + V3']]),
        R('Đảo ngữ với trạng từ phủ định', 'Never / Rarely / Seldom / Not only / Only after… + TRỢ ĐỘNG TỪ + S + V', ['Rarely do we see such results.', 'Not only did sales increase, but…'], 'Unless = If … not → vẫn chia như loại 1.')
      ],
      test: { src: [{ from: 'bank', id: 'cond', n: 8 }], pass: 75 } },

    { id: 'l1', phase: 1, title: 'Nghe Part 1 + Chép chính tả', skill: 'Listening', why: 'Câu ngắn: chép chính tả để quen nối âm, nuốt âm; nhận diện bẫy being / been.', dictation: 'p1',
      learn: [
        R('Công thức Part 1', 'Người: S + is/are + V-ing + O\nVật (không có người): have/has been + V3 · is/are + V3 · There is/are…\nis/are BEING + V3 → chỉ đúng khi CÓ người đang làm\nwearing (đang mặc) ≠ putting on / taking off (hành động)', null, 'Loại trước: câu có danh từ KHÔNG có trong ảnh, câu có động từ sai hành động.'),
        R('Cách chép chính tả', '1. Nghe cả câu 1 lần, không viết.\n2. Nghe lại, chép từng cụm.\n3. Bấm "Kiểm tra" → so với transcript, chú ý từ bị nuốt (has been, are being, some).\n4. Đọc to lại câu đúng 2 lần.', null, null)
      ],
      links: [['Bài học: Part 1', '#/lesson?id=part1'], ['Luyện Part 1', '#/listen?part=1']],
      test: { src: [{ from: 'l1', n: 6 }], pass: 80, note: 'Thi ở chế độ thi thật: không hiện chữ, chỉ nghe.' } },

    { id: 'l2', phase: 1, title: 'Nghe Part 2 + Chép chính tả', skill: 'Listening', why: 'Nghe CHUẨN từ để hỏi đầu câu là làm được 60% câu Part 2.', dictation: 'p2',
      learn: [
        T('Dạng câu hỏi → kiểu trả lời', ['Câu hỏi', 'Đáp án đúng thường là'], [
          ['When', 'mốc thời gian: At 9 · Next week · Not until Friday'], ['Where', 'nơi chốn / người để hỏi: In the cabinet · Ask Ms. Lee'],
          ['Who', 'tên, chức danh, phòng ban'], ['Why', 'lý do (thường không có "Because")'], ['How long / How much / How often', 'khoảng thời gian / giá / tần suất'],
          ['A or B?', 'chọn 1, cả hai, không cái nào: KHÔNG Yes/No'], ['Yes/No, phủ định, đuôi', 'Yes/No hoặc trả lời gián tiếp'],
          ['Why don\'t we…? / Can you…?', 'đề xuất / yêu cầu → Sure, Good idea, Sorry…'], ['Câu trần thuật', 'phản hồi hoặc hỏi lại']]),
        R('3 bẫy loại ngay', '1. Lặp âm / lặp từ với câu hỏi (printer → print).\n2. Yes/No cho câu hỏi Wh-.\n3. Sai thì hoặc sai chủ ngữ (hỏi you, đáp he).', null, null)
      ],
      links: [['Bài học: Part 2', '#/lesson?id=part2'], ['Luyện Part 2', '#/listen?part=2']],
      test: { src: [{ from: 'l2', n: 12 }], pass: 75, note: 'Chế độ thi thật: không hiện chữ.' } },

    { id: 'l3', phase: 2, title: 'Part 3 · Đọc trước câu hỏi, bắt từ khóa', skill: 'Listening', why: 'Đọc trước 3 câu hỏi trong lúc băng đọc hướng dẫn; nghe đúng chỗ chứa từ khóa.', shadow: 'p3',
      learn: [
        R('Chiến thuật 3 bước', '1. Đọc 3 câu hỏi, gạch từ khóa: WHO (man/woman), WHAT, WHEN.\n2. Thứ tự đáp án theo thứ tự hội thoại: câu 1 ở đầu, câu 3 ở cuối.\n3. Chọn ngay khi nghe xong ý → chuyển sang đọc câu hỏi nhóm tiếp.', null, 'Câu "What will the man probably do next?" → đáp án ở câu nói CUỐI.'),
        R('Shadowing', 'Bấm ▶ từng câu → nói đuổi theo ngay sau băng 0,5 giây, bắt chước ngữ điệu.\nLàm 3 lượt: nhìn chữ → nửa nhìn → không nhìn.', null, 'Shadowing giúp quen tốc độ thật; giọng Mỹ / Anh / Úc đổi trong mục Tốc độ đọc.')
      ],
      links: [['Bài học: Part 3–4', '#/lesson?id=part34'], ['Luyện Part 3', '#/listen?part=3']],
      test: { src: [{ from: 'l3', n: 9 }], pass: 65 } },

    { id: 'l4', phase: 2, title: 'Part 4 · Bài nói ngắn', skill: 'Listening', why: 'Một người nói: thông báo, quảng cáo, tin nhắn thoại. Nắm khung bài là đoán được vị trí thông tin.', shadow: 'p4',
      learn: [
        T('Khung các loại bài Part 4', ['Loại', 'Thông tin theo thứ tự'], [
          ['Tin nhắn thoại', 'Người gọi → lý do gọi → yêu cầu (Please call back…)'], ['Thông báo', 'Đối tượng → sự việc (delay, change) → việc người nghe cần làm'],
          ['Quảng cáo', 'Sản phẩm → ưu điểm → khuyến mãi / hạn chót'], ['Giới thiệu diễn giả', 'Tên → kinh nghiệm → chủ đề bài nói']]),
        R('Câu hỏi hàm ý', '"Why does the speaker say, \'…\'?" → nghe 1–2 câu TRƯỚC và SAU câu trích dẫn.', null, null)
      ],
      links: [['Luyện Part 4', '#/listen?part=4']],
      test: { src: [{ from: 'l4', n: 9 }], pass: 65 } },

    { id: 'p5', phase: 2, title: 'Part 5 · Tốc độ 20 giây/câu', skill: 'Reading', why: 'Mục tiêu: 30 câu Part 5 trong ≤ 10 phút để dành giờ cho Part 7.',
      learn: [
        R('Thứ tự phân loại câu', '1. Từ loại (cùng gốc, khác đuôi) → 5–10 giây\n2. Thì / bị động / hòa hợp → nhìn dấu hiệu\n3. Liên từ – giới từ → nhìn phía sau chỗ trống\n4. Từ vựng / collocation → đọc cả câu (để cuối)', null, 'Câu nào quá 30 giây: chọn tạm, đánh dấu, đi tiếp.')
      ],
      links: [['Luyện Part 5', '#/read?part=5']],
      test: { src: [{ from: 'mix', ids: ['r5', 'wf', 'families', 'colloc', 'tenses', 'agree', 'conj', 'relative', 'cond'], n: 15 }], pass: 80, time: 15 * 20, note: '15 câu trong 5 phút (20 giây/câu). Hết giờ tự nộp.' } },

    { id: 'p6', phase: 2, title: 'Part 6 · Điền đoạn văn', skill: 'Reading', why: 'Giống Part 5 nhưng phải đọc câu TRƯỚC/SAU để chọn thì, đại từ, từ nối và câu điền.',
      learn: [
        R('Chiến thuật', 'Chỗ trống ngữ pháp → làm như Part 5.\nChỗ trống thì → tìm mốc thời gian ở đoạn (ngày gửi email, "next week").\nChỗ trống từ nối (However / Therefore / In addition) → đọc câu trước và sau.\nChỗ trống điền CÂU → câu phải nối ý với cả câu trước lẫn câu sau.', null, null)
      ],
      links: [['Luyện Part 6', '#/read?part=6']],
      test: { src: [{ from: 'r6', n: 3 }], pass: 75, time: 9 * 60 } },

    { id: 'p7', phase: 2, title: 'Part 7 · Skimming, Scanning & Paraphrase', skill: 'Reading', why: 'Đọc câu hỏi trước → quét bài tìm thông tin; đáp án đúng thường DIỄN ĐẠT LẠI bằng từ đồng nghĩa.', notebook: true,
      learn: [
        R('Skim & Scan', '1. Đọc câu hỏi, gạch từ khóa (tên, số, ngày).\n2. SCAN: quét tìm đúng từ khóa đó trong bài (tên riêng, con số dễ thấy nhất).\n3. Đọc kỹ 1–2 câu quanh từ khóa.\n4. Tìm đáp án là PARAPHRASE của câu đó.\nCâu "What is the purpose…?" → SKIM đoạn đầu.  Câu "NOT true" → loại trừ từng đáp án.', null, 'Đáp án copy nguyên văn từ trong bài thường là BẪY.'),
        T('Bảng paraphrase hay gặp', ['Trong bài', 'Trong đáp án'], [
          ['postpone', 'put off / reschedule / delay'], ['complimentary', 'free (of charge)'], ['purchase', 'buy'], ['inexpensive / reasonable', 'affordable'],
          ['reimburse', 'pay back / refund'], ['commence', 'begin / start'], ['terminate', 'end / cancel'], ['inquire about', 'ask about'],
          ['relocate', 'move'], ['submit', 'hand in / turn in'], ['on short notice', 'with little warning'], ['out of stock', 'unavailable / sold out'],
          ['mandatory', 'required'], ['vacant', 'available / unoccupied / open'], ['malfunction', 'not working / out of order'], ['prior to', 'before'],
          ['expire', 'no longer valid / end'], ['revenue', 'income / earnings'], ['enroll', 'register / sign up'], ['step down / resign', 'leave the position'],
          ['refreshments', 'snacks and drinks'], ['headquarters', 'main office'], ['colleague', 'coworker'], ['itinerary', 'travel schedule'],
          ['renovate', 'remodel / upgrade'], ['acquire', 'buy / take over'], ['in person', 'face-to-face'], ['outstanding balance', 'unpaid amount']]),
        R('Sổ paraphrase cá nhân', 'Sau MỖI đề: ghi lại các cặp "từ trong bài → từ trong đáp án" vào sổ bên dưới.\nTrước buổi thi thử: đọc lại toàn bộ sổ.', null, null)
      ],
      links: [['Bài học: Part 7', '#/lesson?id=part7'], ['Luyện Part 7', '#/read?part=7']],
      test: { src: [{ from: 'bank', id: 'para', n: 8 }, { from: 'r7', n: 2 }], pass: 70, time: 16 * 60 } },

    { id: 'mock-l', phase: 3, title: 'Mini test Listening (Part 1–4)', skill: 'Listening', why: 'Nghe liên tục cả 4 Part như thi thật: không hiện chữ Part 1–2, không dừng giữa chừng.',
      learn: [R('Quy tắc phòng thi', 'Part 1–2: chọn ngay, không tiếc câu đã qua.\nPart 3–4: lúc băng đọc đáp án Part trước → đọc trước câu hỏi nhóm sau.\nKhông chắc → chọn 1 chữ cái "ruột" cho mọi câu bỏ dở.', null, null)],
      test: { src: [{ from: 'l1', n: 4 }, { from: 'l2', n: 8 }, { from: 'l3', n: 9 }, { from: 'l4', n: 9 }], pass: 70 } },

    { id: 'mock-r', phase: 3, title: 'Mini test Reading bấm giờ (Part 5–7)', skill: 'Reading', why: 'Rèn phân bổ thời gian: Part 5 ≤ 20 giây/câu, Part 6 ≤ 2 phút/đoạn, phần còn lại cho Part 7.',
      learn: [R('Phân bổ 75 phút đề thật', 'Part 5 (30 câu): 10 phút\nPart 6 (16 câu): 8 phút\nPart 7 (54 câu): 55 phút\nCòn 2 phút: tô nốt câu bỏ trống (không bỏ trống câu nào).', null, 'Mini test này tỉ lệ thời gian giống đề thật.')],
      test: { src: [{ from: 'r5', n: 12 }, { from: 'r6', n: 2 }, { from: 'r7', n: 3 }], pass: 70, time: 30 * 60 } },

    { id: 'ets', phase: 3, title: '🏁 Thi cuối khóa: Đề full ETS 120 phút', chapterTest: true, skill: 'L&R', external: true, why: 'Sức bền 120 phút liên tục: 45 phút Nghe + 75 phút Đọc, bấm giờ nghiêm ngặt, chữa đề thật kỹ.',
      learn: [
        R('Cách làm & chữa một đề', '1. Làm liền 120 phút, không dừng (sách ETS gần nhất).\n2. Chấm, quy đổi điểm, ghi vào "Điểm thi thử" (mục Đề full L&R).\n3. Chữa: tra hết từ mới; mỗi câu sai ghi rõ VÌ SAO chọn sai và VÌ SAO đáp án đúng → Sổ tay lỗi.\n4. Ghi cặp paraphrase mới vào sổ ở bài Part 7.', null, 'Một đề chữa kỹ có giá trị hơn 3 đề chỉ chấm điểm rồi bỏ qua.')
      ],
      test: { external: true, target: 650, note: 'Đạt khi bạn ghi một điểm đề full L&R ≥ 650 trong mục "Điểm thi thử".' } }
  ];

  /* ---------- 600 từ vựng: 3 bài × 200 từ ---------- */
  const vocabUnit = (k, part) => ({ id: 'v' + part, title: `600 từ TOEIC · Phần ${part}/3 (200 từ)`, skill: 'Từ vựng',
    why: 'Nạp từ theo CHỦ ĐỀ công sở. Mỗi từ có cụm đi kèm; bấm 🔊 để nghe phát âm. Thêm vào bộ thẻ để ôn ngắt quãng mỗi ngày.',
    learn: [{ vocab: part }, R('Cách học 200 từ trong 1–2 tuần', 'Mỗi ngày 1 chủ đề (40 từ): đọc → nghe → che nghĩa tự nhớ → đọc to cụm đi kèm.\nBấm "Thêm vào bộ thẻ ôn" để ôn theo hộp Leitner ở mục Từ vựng.\nTrước khi thi: lướt lại các từ đã đánh dấu khó.', null, 'Bài kiểm tra hỏi cả 2 chiều: Anh → Việt, Việt → Anh, và điền từ vào cụm.')],
    links: [['🧠 Ôn tập ngắt quãng phần này', `#/review?part=${part}`]],
    test: { src: [{ from: 'vocab', part, n: 25 }], pass: 80 } });

  /* ---------- Bài thi chương: tổng hợp các bài trong chương ---------- */
  const chapters = [
    { id: 1, phase: 1, title: 'Chương 1 · Từ loại & từ vựng nền', weeks: 'Tuần 1–2' },
    { id: 2, phase: 1, title: 'Chương 2 · Ngữ pháp trọng tâm', weeks: 'Tuần 3–4' },
    { id: 3, phase: 2, title: 'Chương 3 · Nghe Part 1–4', weeks: 'Tuần 5–6' },
    { id: 4, phase: 2, title: 'Chương 4 · Đọc Part 5–7', weeks: 'Tuần 7–8' },
    { id: 5, phase: 3, title: 'Chương 5 · Giải đề thực chiến', weeks: 'Tuần 9–12' }
  ];
  const chTest = (ch, title, src, pass, time) => ({ id: 'ch' + ch, chapterTest: true, title: `🏁 Thi chương ${ch}: ${title}`, skill: 'Tổng hợp',
    why: 'Bài thi chung cuối chương: câu hỏi lấy ngẫu nhiên từ TẤT CẢ các bài trong chương. Đạt mới được sang chương mới.',
    learn: [R('Ôn trước khi thi chương', '1. Mở Sổ tay lỗi: đọc lại các câu sai của chương này.\n2. Lướt lại công thức / bảng ở từng bài (bấm tên bài trong trang Lộ trình).\n3. Làm bài thi một mạch, không tra cứu.', null, 'Không đạt: xem lại giải thích các câu sai, ôn đúng bài đó rồi thi lại (đề mới).')],
    test: { src, pass, time } });
  const extra = {
    v1: vocabUnit('v1', 1), v2: vocabUnit('v2', 2), v3: vocabUnit('v3', 3),
    ch1: chTest(1, 'Từ loại & từ vựng', [{ from: 'mix', ids: ['wf', 'families', 'colloc'], n: 12 }, { from: 'vocab', part: 1, n: 8 }, { from: 'l1', n: 4 }], 75, 15 * 60),
    ch2: chTest(2, 'Ngữ pháp trọng tâm', [{ from: 'mix', ids: ['tenses', 'agree', 'conj', 'relative', 'cond'], n: 16 }, { from: 'vocab', part: 2, n: 6 }, { from: 'l2', n: 6 }], 75, 20 * 60),
    ch3: chTest(3, 'Nghe Part 1–4', [{ from: 'l1', n: 3 }, { from: 'l2', n: 6 }, { from: 'l3', n: 6 }, { from: 'l4', n: 6 }, { from: 'vocab', part: 3, n: 6 }], 70),
    ch4: chTest(4, 'Đọc Part 5–7', [{ from: 'mix', ids: ['r5', 'wf', 'families', 'colloc', 'tenses', 'agree', 'conj', 'relative', 'cond'], n: 12 }, { from: 'r6', n: 1 }, { from: 'r7', n: 2 }, { from: 'bank', id: 'para', n: 4 }], 70, 25 * 60)
  };
  const byId = Object.fromEntries(units.map((u) => [u.id, u]));
  Object.assign(byId, extra);
  const ORDER = [
    [1, ['wf', 'families', 'colloc', 'v1', 'l1', 'ch1']],
    [2, ['tenses', 'agree', 'conj', 'relative', 'cond', 'v2', 'l2', 'ch2']],
    [3, ['v3', 'l3', 'l4', 'ch3']],
    [4, ['p5', 'p6', 'p7', 'ch4']],
    [5, ['mock-l', 'mock-r', 'ets']]
  ];
  const ordered = ORDER.flatMap(([ch, ids]) => ids.map((id) => Object.assign(byId[id], { ch, phase: chapters[ch - 1].phase })));
  return { phases, chapters, units: ordered, banks };
})();
