'use strict';
/* Bổ sung Listening Part 3–4 (tự biên soạn theo định dạng TOEIC, không phải đề ETS). */
(function () {
  const L = window.CONTENT.listening;

  L.p3.push(
    // 1. Đổi số lượng đặt tiệc (catering)
    {
      lines: [
        ['M', "Hello, this is Kevin Lee from Norton Consulting. I placed a catering order with you yesterday for our staff lunch on Friday."],
        ['W', "Yes, Mr. Lee, I have it here. Sandwich platters and salads for twenty people, delivered at noon."],
        ['M', "Actually, our director just invited the team from our branch office, so we'll need food for thirty-five people instead."],
        ['W', "That's no problem. But for orders of more than thirty people, we ask for a fifty percent deposit two days in advance."],
        ['M', "I see. Can I pay that by credit card right now, over the phone?"],
        ['W', "Of course. Go ahead whenever you're ready."]
      ],
      questions: [
        { q: 'Why is the man calling?', options: ['To cancel a staff lunch', 'To change the size of an order', 'To complain about a delivery', 'To arrange a branch office visit'], answer: 1,
          why: 'Người đàn ông nói "we\'ll need food for thirty-five people instead", tức là muốn thay đổi số lượng đơn đặt.' },
        { q: 'What does the woman say is required?', options: ['A signed contract', 'A list of guests', 'A deposit', 'A delivery address'], answer: 2,
          why: 'Người phụ nữ nói đơn trên 30 người cần "a fifty percent deposit" (đặt cọc).' },
        { q: 'What will the man most likely do next?', options: ['Make a payment', 'Call the branch office', 'Visit the restaurant', 'Choose a new menu'], answer: 0,
          why: 'Người đàn ông hỏi "Can I pay that by credit card right now", tức là sắp thanh toán.' }
      ]
    },
    // 2. Mất thẻ ngân hàng
    {
      lines: [
        ['W', "Hi, I'd like to report a lost debit card. I think I left it at a gas station this morning."],
        ['M', "I'm sorry to hear that. I've just blocked the card, so no one else can use it. I can order a replacement for you right away."],
        ['W', "Thanks. How long will it take to arrive? I'm leaving on a business trip on Monday."],
        ['M', "By regular mail, it takes about seven business days. But if you come to any of our branches, we can print a new card for you in about ten minutes."],
        ['W', "Oh, there's a branch right next to my office. I'll stop by during my lunch break."]
      ],
      questions: [
        { q: 'What problem does the woman mention?', options: ['She lost a card.', 'She was charged twice.', 'She forgot her password.', 'She missed a payment.'], answer: 0,
          why: 'Người phụ nữ nói "I\'d like to report a lost debit card", tức là cô ấy làm mất thẻ.' },
        { q: 'Why is the woman concerned about timing?', options: ['Her office is closing early.', 'She is going on a trip soon.', 'The branch is far away.', 'Her card expires next week.'], answer: 1,
          why: 'Cô ấy nói "I\'m leaving on a business trip on Monday", tức là sắp đi công tác.' },
        { q: 'What will the woman probably do during her lunch break?', options: ['Go back to a gas station', 'Mail a form', 'Visit a bank branch', 'Call her manager'], answer: 2,
          why: 'Cô ấy nói có chi nhánh cạnh văn phòng và "I\'ll stop by during my lunch break".' }
      ]
    },
    // 3. Hẹn lịch phỏng vấn (implied meaning)
    {
      lines: [
        ['M', "Hello, Ms. Patel? This is Daniel from the human resources department at Westbrook Engineering. We received your application for the project coordinator position."],
        ['W', "Oh, thank you for calling! I'm very interested in the job."],
        ['M', "We'd like to invite you for an interview next Tuesday at ten in the morning."],
        ['W', "Hmm, I'm giving a presentation at my current job all Tuesday morning."],
        ['M', "That's fine. Our manager is also available on Wednesday afternoon at two thirty."],
        ['W', "Wednesday works perfectly. Should I bring anything with me?"],
        ['M', "Yes, please bring two examples of project schedules you've created. The interview panel likes to see real work."]
      ],
      questions: [
        { q: 'Who most likely is the man?', options: ['A project coordinator', 'A human resources employee', 'A presentation coach', 'An engineering professor'], answer: 1,
          why: 'Người đàn ông giới thiệu "This is Daniel from the human resources department".' },
        { q: 'What does the woman imply when she says, "I\'m giving a presentation at my current job all Tuesday morning"?', options: ['She has prepared well for the interview.', 'She would like to present her work.', 'She will be leaving her job soon.', 'She cannot attend at the suggested time.'], answer: 3,
          why: 'Cô ấy bận cả sáng thứ Ba, tức là không thể đến phỏng vấn lúc 10 giờ sáng thứ Ba như đề nghị.' },
        { q: 'What is the woman asked to bring?', options: ['A reference letter', 'A copy of her degree', 'A presentation file', 'Examples of project schedules'], answer: 3,
          why: 'Người đàn ông nói "please bring two examples of project schedules you\'ve created".' }
      ]
    },
    // 4. Giao hàng nhầm địa chỉ
    {
      lines: [
        ['W', "Hi, I'm calling from Lakeside Dental Clinic. We were expecting a delivery of medical supplies yesterday, but the tracking information says it went to four-twelve Oak Street. Our address is four-twenty Oak Street."],
        ['M', "Let me check. Yes, it looks like the driver made a mistake. I'm very sorry about that."],
        ['W', "We really need those supplies. We have a full schedule of patients tomorrow."],
        ['M', "I'll contact the driver now and have him pick up the package from the other address. He should be able to bring it to you by five o'clock this afternoon."],
        ['W', "Thank you. Please tell him to come to the back entrance. The front door is locked after four."]
      ],
      questions: [
        { q: 'Where does the woman most likely work?', options: ['At a delivery company', 'At a dental clinic', 'At a supply warehouse', 'At a real estate agency'], answer: 1,
          why: 'Người phụ nữ nói "I\'m calling from Lakeside Dental Clinic".' },
        { q: 'What problem does the woman report?', options: ['A package was damaged.', 'An order was incomplete.', 'A package went to the wrong address.', 'A driver was rude.'], answer: 2,
          why: 'Thông tin theo dõi cho thấy hàng giao tới "four-twelve Oak Street" trong khi địa chỉ đúng là "four-twenty", tức là giao nhầm địa chỉ.' },
        { q: 'What does the woman ask the man to do?', options: ['Tell the driver to use the back entrance', 'Refund the delivery charge', 'Call her before four o\'clock', 'Send a new tracking number'], answer: 0,
          why: 'Cô ấy nói "Please tell him to come to the back entrance".' }
      ]
    },
    // 5. Điều hòa văn phòng hỏng
    {
      lines: [
        ['M', "Hi, this is Robert in the accounting department on the sixth floor. The air conditioning in our office stopped working about an hour ago, and it's getting really hot in here."],
        ['W', "Thanks for letting us know. Several other offices on your floor have called about the same thing. It seems the main unit on the roof has a problem."],
        ['M', "How long do you think it'll take to fix?"],
        ['W', "The repair company is sending a technician, but he won't arrive until three o'clock. In the meantime, there are some portable fans in the storage room on the first floor."],
        ['M', "Great. I'll send someone down to get a few."]
      ],
      questions: [
        { q: 'Where does the man work?', options: ['In the accounting department', 'In the maintenance office', 'In a storage room', 'At a repair company'], answer: 0,
          why: 'Người đàn ông nói "this is Robert in the accounting department".' },
        { q: 'What does the woman say about the problem?', options: ['It was caused by a power outage.', 'It was fixed this morning.', 'It happens every summer.', 'It is affecting other offices.'], answer: 3,
          why: 'Người phụ nữ nói "Several other offices on your floor have called about the same thing".' },
        { q: 'What will the man most likely do next?', options: ['Call a repair company', 'Go up to the roof', 'Send someone to get fans', 'Move to another floor'], answer: 2,
          why: 'Người đàn ông nói "I\'ll send someone down to get a few" (lấy vài cái quạt).' }
      ]
    },
    // 6. Chuyến bay quá tải chỗ (implied meaning)
    {
      lines: [
        ['W', "Good afternoon. I'd like to check in for flight two-seventeen to Chicago."],
        ['M', "Certainly. Unfortunately, this flight is overbooked. We're asking for volunteers to take the next flight at seven o'clock, and we're offering a two-hundred-dollar travel voucher."],
        ['W', "Well, my meeting in Chicago isn't until tomorrow afternoon."],
        ['M', "Wonderful, thank you. We'll also give you a meal coupon for any restaurant in the terminal."],
        ['W', "Great. Could you also check whether there's an aisle seat available on the later flight?"],
        ['M', "Let me see. Yes, I can give you seat fourteen C."]
      ],
      questions: [
        { q: 'What problem does the man mention?', options: ['A flight has been canceled.', 'A flight has too many passengers.', 'A meeting has been moved.', 'A seat is broken.'], answer: 1,
          why: 'Người đàn ông nói "this flight is overbooked", tức là quá nhiều hành khách đặt chỗ.' },
        { q: 'What does the woman imply when she says, "my meeting in Chicago isn\'t until tomorrow afternoon"?', options: ['She is willing to take a later flight.', 'She wants to reschedule her meeting.', 'She needs a hotel room tonight.', 'She is worried about being late.'], answer: 0,
          why: 'Cuộc họp tận chiều mai nên cô ấy không vội, tức là sẵn lòng đổi sang chuyến bay muộn hơn.' },
        { q: 'What does the woman request?', options: ['A travel voucher', 'A meal coupon', 'A window seat', 'An aisle seat'], answer: 3,
          why: 'Cô ấy hỏi "whether there\'s an aisle seat available", tức là muốn ghế cạnh lối đi.' }
      ]
    },
    // 7. Đổi trả áo khoác
    {
      lines: [
        ['M', "Excuse me, I'd like to return this jacket. I bought it last week, but it's too small."],
        ['W', "I'm sorry about that. Do you have your receipt?"],
        ['M', "No, I think I threw it away. But I paid with my credit card."],
        ['W', "That's OK. If you show me the card, I can look up the purchase. Then we can give you a full refund, or you can exchange the jacket for a larger size."],
        ['M', "I really like the style, so I'll exchange it. Do you have it in extra large?"],
        ['W', "Let me check in the stockroom. It'll just take a minute."]
      ],
      questions: [
        { q: 'Why does the man want to return the jacket?', options: ['It is damaged.', 'It is the wrong color.', 'It is the wrong size.', 'It was too expensive.'], answer: 2,
          why: 'Người đàn ông nói "it\'s too small", tức là sai kích cỡ.' },
        { q: 'What does the woman say she can use to look up the purchase?', options: ['A receipt', 'A phone number', 'A store coupon', 'A credit card'], answer: 3,
          why: 'Người phụ nữ nói "If you show me the card, I can look up the purchase" (thẻ tín dụng, vì anh ấy đã vứt hóa đơn).' },
        { q: 'What will the woman do next?', options: ['Process a refund', 'Check the stockroom', 'Call a manager', 'Print a receipt'], answer: 1,
          why: 'Cô ấy nói "Let me check in the stockroom".' }
      ]
    },
    // 8. Chuẩn bị gian hàng hội chợ (implied meaning)
    {
      lines: [
        ['W', "Hi Tom, have you finished the plans for our booth at the Home Design Trade Fair next month?"],
        ['M', "Almost. I've ordered the banners and the display tables. But I'm still not sure who will work at the booth on Saturday."],
        ['W', "Well, Jenny and Mark both worked at last year's fair."],
        ['M', "Good point. They'd know what to expect. I'll ask them this afternoon."],
        ['W', "Also, the organizers just emailed us. They're offering booths near the main entrance for an extra three hundred dollars."],
        ['M', "That might be worth it, since more visitors would see our products. Let me check with the finance manager first."]
      ],
      questions: [
        { q: 'What event are the speakers preparing for?', options: ['A trade fair', 'A product launch', 'A staff training', 'A design competition'], answer: 0,
          why: 'Người phụ nữ nhắc đến "our booth at the Home Design Trade Fair next month".' },
        { q: 'What does the woman imply when she says, "Jenny and Mark both worked at last year\'s fair"?', options: ['Jenny and Mark are too busy this year.', 'The booth design should be changed.', 'Jenny and Mark could work at the booth.', 'Last year\'s fair was very successful.'], answer: 2,
          why: 'Anh ấy chưa biết ai trực gian hàng; cô ấy gợi ý Jenny và Mark có kinh nghiệm nên có thể đảm nhận.' },
        { q: 'Why will the man contact the finance manager?', options: ['To order more banners', 'To request a staff schedule', 'To discuss product prices', 'To get approval for an extra cost'], answer: 3,
          why: 'Gian hàng gần lối vào tốn thêm "three hundred dollars", anh ấy muốn "check with the finance manager first" để duyệt chi phí.' }
      ]
    }
  );

  L.p4.push(
    // 1. Tin nhắn thoại – xưởng sửa xe
    {
      type: 'Tin nhắn thoại',
      text: "Hello, this message is for Ms. Rivera. This is Alan from Parkside Auto Repair. We've finished the inspection of your car, and the brakes are in good condition. However, we found that the front tires are badly worn, and we recommend replacing them before winter. We have the right size in stock, so we could do it today for three hundred and twenty dollars, including installation. If you'd like us to go ahead, please call us back before four o'clock. Otherwise, your car will be ready for pick-up at five. Just a reminder: please use our Elm Street entrance, since the main entrance is closed for construction this week.",
      questions: [
        { q: 'Who most likely is the speaker?', options: ['A car salesperson', 'An auto mechanic', 'A parking attendant', 'A construction worker'], answer: 1,
          why: 'Người nói là "Alan from Parkside Auto Repair" và vừa kiểm tra xe, tức là thợ sửa xe.' },
        { q: 'What does the speaker recommend?', options: ['Replacing some tires', 'Repairing the brakes', 'Buying a new car', 'Scheduling another inspection'], answer: 0,
          why: 'Người nói: "the front tires are badly worn, and we recommend replacing them".' },
        { q: 'Why should the listener use the Elm Street entrance?', options: ['It is closer to the office.', 'Parking there is free.', 'The shop has moved.', 'The main entrance is closed for construction.'], answer: 3,
          why: 'Người nói giải thích "since the main entrance is closed for construction this week".' }
      ]
    },
    // 2. Thông báo – cửa hàng bách hóa
    {
      type: 'Thông báo',
      text: "Attention, shoppers. Thank you for shopping at Maple Department Store. Please note that the store will be closing in thirty minutes, at nine o'clock tonight. Before you leave, don't miss our end-of-season sale on the third floor, where all winter coats and boots are fifty percent off. This sale ends tonight. Also, starting next Monday, our store will open one hour earlier, at nine in the morning, for the holiday shopping season. If you need help carrying large items to your car, please ask any staff member at the customer service counter near the main entrance.",
      questions: [
        { q: 'Where is the announcement being made?', options: ['At a clothing factory', 'In a parking garage', 'At a department store', 'At a call center'], answer: 2,
          why: 'Người nói: "Thank you for shopping at Maple Department Store".' },
        { q: 'What is available on the third floor?', options: ['Holiday decorations', 'Discounted winter clothing', 'A customer service counter', 'A café'], answer: 1,
          why: 'Tầng ba có đợt giảm giá: "all winter coats and boots are fifty percent off".' },
        { q: 'What will change starting next Monday?', options: ['The store will open earlier.', 'A new sale will begin.', 'The main entrance will move.', 'Parking will be free.'], answer: 0,
          why: 'Người nói: "starting next Monday, our store will open one hour earlier".' }
      ]
    },
    // 3. Quảng cáo – văn phòng chia sẻ (implied meaning)
    {
      type: 'Quảng cáo',
      text: "Tired of working at your kitchen table? Come to Summit Workspace, the newest shared office space downtown. We offer private desks, meeting rooms, and high-speed internet, all for one low monthly fee. Our members include designers, writers, and small business owners from all kinds of industries. And what about getting here? We're just one block from Central Station. This month only, new members who sign up for a six-month plan get their first month free. Want to see the space before you decide? Visit our website to book a free one-day pass, and spend a day working with us.",
      questions: [
        { q: 'What is being advertised?', options: ['A furniture store', 'A shared office space', 'An internet provider', 'A design school'], answer: 1,
          why: 'Quảng cáo giới thiệu "Summit Workspace, the newest shared office space downtown".' },
        { q: 'What does the speaker imply when he says, "We\'re just one block from Central Station"?', options: ['The office can be noisy.', 'The station is under construction.', 'Parking is not available nearby.', 'The office is convenient to get to.'], answer: 3,
          why: 'Câu này trả lời "what about getting here?", ngụ ý văn phòng rất thuận tiện để đi lại.' },
        { q: 'How can listeners try the service?', options: ['By calling a sales representative', 'By attending a special event', 'By booking a free pass online', 'By signing up for six months'], answer: 2,
          why: 'Người nói: "Visit our website to book a free one-day pass".' }
      ]
    },
    // 4. Bản tin – sửa cầu
    {
      type: 'Bản tin',
      text: "And now for the local news. The city council announced yesterday that repair work on the Harbor Bridge will begin on March first and is expected to last about four months. During the repairs, only one lane will be open in each direction, so drivers should expect long delays, especially during rush hour. To reduce traffic, the city will add extra buses on routes ten and twelve, and the ferry across the river will run every fifteen minutes instead of every thirty. Council member Laura Kim said the project will keep the bridge safe for the next fifty years. Stay tuned, because the weather report is coming up next.",
      questions: [
        { q: 'What is the news report mainly about?', options: ['A new ferry terminal', 'A bridge repair project', 'A city council election', 'A bus fare increase'], answer: 1,
          why: 'Bản tin nói về "repair work on the Harbor Bridge".' },
        { q: 'According to the speaker, what will the city do to reduce traffic?', options: ['Lower parking fees', 'Close the bridge at night', 'Increase public transportation', 'Build a new road'], answer: 2,
          why: 'Thành phố sẽ "add extra buses" và tăng tần suất phà, tức là tăng phương tiện công cộng.' },
        { q: 'What will listeners most likely hear next?', options: ['An interview with Laura Kim', 'A traffic update', 'Sports news', 'A weather report'], answer: 3,
          why: 'Người nói: "the weather report is coming up next".' }
      ]
    },
    // 5. Giới thiệu diễn giả
    {
      type: 'Giới thiệu diễn giả',
      text: "Good evening, and welcome to the annual Small Business Awards dinner. I'm pleased to introduce our keynote speaker, Ms. Helen Ortiz. Ms. Ortiz started her first company, a small bakery, when she was only twenty-two. Today, she runs a chain of forty cafés across the region and teaches business management at Eastfield University. Her new book, which explains how small companies can grow without taking out large loans, has been a bestseller since it came out in the spring. After her talk, Ms. Ortiz will be signing copies of the book in the lobby. Now, please join me in welcoming Ms. Helen Ortiz.",
      questions: [
        { q: 'Where is the introduction taking place?', options: ['At a bakery opening', 'At a university lecture', 'At a bookstore', 'At an awards dinner'], answer: 3,
          why: 'Người nói: "welcome to the annual Small Business Awards dinner".' },
        { q: 'What is Ms. Ortiz\'s new book about?', options: ['Baking techniques', 'Managing a café chain', 'Growing a business without large loans', 'Teaching at a university'], answer: 2,
          why: 'Cuốn sách "explains how small companies can grow without taking out large loans".' },
        { q: 'What will Ms. Ortiz do after her talk?', options: ['Sign copies of her book', 'Present an award', 'Answer questions from reporters', 'Visit one of her cafés'], answer: 0,
          why: 'Người nói: "After her talk, Ms. Ortiz will be signing copies of the book in the lobby".' }
      ]
    },
    // 6. Hướng dẫn tham quan nhà máy (implied meaning)
    {
      type: 'Hướng dẫn tham quan',
      text: "Welcome to the Redwood Furniture factory. My name is Sam, and I'll be your guide this morning. Our tour will last about an hour. We'll start in the wood workshop, where our craftspeople cut and shape every chair and table by hand. Then we'll visit the painting area. Please stay behind the yellow lines at all times, and keep on the safety glasses you received at the entrance. There's also a box of earplugs by the workshop door. The machines are much louder than you might expect. At the end of the tour, we'll stop by our showroom, where visitors can buy any item at a fifteen percent discount.",
      questions: [
        { q: 'How long will the tour last?', options: ['About one hour', 'About thirty minutes', 'About two hours', 'About four hours'], answer: 0,
          why: 'Người hướng dẫn nói "Our tour will last about an hour".' },
        { q: 'What does the speaker imply when he says, "The machines are much louder than you might expect"?', options: ['The tour will be shorter than planned.', 'The machines are being repaired.', 'Listeners should use the earplugs.', 'Visitors cannot enter the workshop.'], answer: 2,
          why: 'Ngay trước đó anh ấy nhắc hộp nút tai ở cửa, nên câu này ngụ ý khách nên đeo nút tai.' },
        { q: 'What can visitors do at the showroom?', options: ['Order custom furniture', 'Watch a painting demonstration', 'Pick up safety glasses', 'Buy items at a discount'], answer: 3,
          why: 'Tại phòng trưng bày, khách "can buy any item at a fifteen percent discount".' }
      ]
    },
    // 7. Trích đoạn cuộc họp – hệ thống báo cáo chi phí (implied meaning)
    {
      type: 'Trích đoạn cuộc họp',
      text: "Okay, everyone, let's move on to the last item on the agenda. Starting next month, we'll be using a new online system for expense reports. Instead of filling out paper forms, you'll take a photo of each receipt with your phone and upload it through the app. Reimbursements should arrive in about three days, rather than two weeks. Now, I know some of you are worried about learning new software. Well, the app takes about ten minutes to learn. The IT department will hold a short training session on Thursday at two o'clock in Conference Room B. Please bring your phones so you can install the app during the session.",
      questions: [
        { q: 'What is the main topic of the talk?', options: ['A new expense reporting system', 'A phone upgrade program', 'A change in travel policy', 'A budget reduction'], answer: 0,
          why: 'Người nói: "we\'ll be using a new online system for expense reports".' },
        { q: 'What does the speaker mean when she says, "the app takes about ten minutes to learn"?', options: ['The meeting will end in ten minutes.', 'The app is easy to use.', 'The app was released recently.', 'Reports must be submitted quickly.'], answer: 1,
          why: 'Đáp lại nỗi lo học phần mềm mới, câu này ngụ ý ứng dụng rất dễ dùng.' },
        { q: 'What should listeners bring to the training session?', options: ['Paper receipts', 'Their laptops', 'Their phones', 'Expense forms'], answer: 2,
          why: 'Người nói: "Please bring your phones so you can install the app".' }
      ]
    },
    // 8. Thông báo sân bay – đổi cổng
    {
      type: 'Thông báo',
      text: "May I have your attention, please. This is an announcement for passengers on Bluewing Airlines flight six-forty to Denver. The departure gate for this flight has been changed from gate twelve to gate thirty-one in Terminal B. Because Terminal B is about a ten-minute walk from here, we recommend that you start moving now. A free shuttle is also available near the information desk for passengers who need assistance. Boarding will begin at four fifteen, and the doors will close fifteen minutes before departure. Passengers traveling with small children will be invited to board first. Thank you for flying with Bluewing Airlines.",
      questions: [
        { q: 'What is the announcement mainly about?', options: ['A flight cancellation', 'A baggage problem', 'A weather delay', 'A gate change'], answer: 3,
          why: 'Người nói: "The departure gate for this flight has been changed".' },
        { q: 'Why does the speaker suggest leaving now?', options: ['Boarding has already started.', 'The new gate is a long walk away.', 'The shuttle will stop running soon.', 'The security lines are long.'], answer: 1,
          why: 'Người nói: "Terminal B is about a ten-minute walk from here, we recommend that you start moving now".' },
        { q: 'Who will be invited to board first?', options: ['Passengers with small children', 'Passengers using the shuttle', 'Business class passengers', 'Frequent flyer members'], answer: 0,
          why: 'Người nói: "Passengers traveling with small children will be invited to board first".' }
      ]
    }
  );
})();
