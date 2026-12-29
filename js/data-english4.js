/* ============================================
   HỌC VỚI MINT — Đề cương học kỳ 1 Tiếng Anh 4 (Unit 1 đến Unit 10)
   Cấu trúc: xem addCourse() trong data.js
   speak: câu máy đọc cho bé nghe; type "text": bé gõ từ; type "order": xếp words thành correctAnswer
   accept: các đáp án khác cũng đúng
   ============================================ */

addCourse({
  id: "tieng-anh-4", grade: 4, name: "Tiếng Anh 4",
  examGuide: [
    "Bài thi có 4 kĩ năng: nghe, nói, đọc, viết. Phần nói thi riêng một buổi.",
    "Nghe: đánh số, đánh dấu tick, viết từ còn thiếu, nối.",
    "Đọc: điền từ còn thiếu, chọn đáp án đúng, nối, chọn tranh đúng.",
    "Viết: sắp xếp từ thành câu, nhìn tranh hoàn thành câu, viết chữ cái còn thiếu.",
    "Nói: chào hỏi, chỉ vào tranh và nói, nhìn tranh và nói về bức tranh."
  ],
  topics: [
    {
      id: "anh-1", name: "Unit 1: My friends", icon: "globe", color: "#3B82F6", desc: "Các nước và hỏi ai đó đến từ đâu",
      vocab: [
        ["America", "nước Mỹ"],
        ["Australia", "nước Úc"],
        ["Britain", "nước Anh"],
        ["Japan", "nước Nhật"],
        ["Malaysia", "nước Ma-lay-xi-a"],
        ["Singapore", "nước Xin-ga-po"],
        ["Thailand", "nước Thái Lan"],
        ["Viet Nam", "nước Việt Nam"]
      ],
      notes: [
        { question: "Hỏi và trả lời bạn đến từ đâu?", answer: [["Where are you from?", "Bạn đến từ đâu?"], ["I'm from Viet Nam.", "Mình đến từ Việt Nam."]] },
        { question: "Hỏi và trả lời bạn ấy đến từ đâu?", answer: [["Where's he from?", "Bạn ấy (nam) đến từ đâu?"], ["He's from Britain.", "Bạn ấy đến từ nước Anh."], ["Where's she from?", "Bạn ấy (nữ) đến từ đâu?"], ["She's from Britain.", "Bạn ấy đến từ nước Anh."]] }
      ],
      questions: [
        { id: "anh-1-01", type: "multiple-choice", skill: "Nghe", difficulty: "easy", question: "Nghe và chọn từ con nghe được.", speak: "Japan", options: ["Britain", "Japan", "Thailand", "Malaysia"], correctAnswer: "Japan", explanation: "Japan là nước Nhật.", hint: "Từ này có hai âm tiết, bắt đầu bằng chữ J." },
        { id: "anh-1-02", type: "multiple-choice", skill: "Nghe", difficulty: "medium", question: "Nghe và chọn đúng thứ tự con nghe được.", speak: "Singapore. Australia. Viet Nam.", options: ["Singapore, Australia, Viet Nam", "Singapore, Viet Nam, Australia", "Australia, Singapore, Viet Nam", "Viet Nam, Australia, Singapore"], correctAnswer: "Singapore, Australia, Viet Nam", explanation: "Singapore: nước Xin-ga-po. Australia: nước Úc. Viet Nam: nước Việt Nam.", hint: "Nghe kĩ từ đầu tiên trước." },
        { id: "anh-1-03", type: "text", skill: "Nghe", difficulty: "medium", question: "Nghe và viết từ còn thiếu: I'm from ______.", speak: "I'm from Australia.", correctAnswer: "Australia", explanation: "Australia là nước Úc.", hint: "Tên nước Úc bằng tiếng Anh." },
        { id: "anh-1-04", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "\"nước Mỹ\" tiếng Anh là gì?", options: ["Australia", "Britain", "Malaysia", "America"], correctAnswer: "America", explanation: "America là nước Mỹ.", hint: "Từ này bắt đầu và kết thúc bằng chữ a." },
        { id: "anh-1-05", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "Chọn câu trả lời đúng: Where are you from?", options: ["I want some jam.", "It's in May.", "I'm from Viet Nam.", "Yes, I can."], correctAnswer: "I'm from Viet Nam.", explanation: "Where are you from? hỏi con đến từ đâu, trả lời bằng I'm from và tên nước.", hint: "Tìm câu có tên một nước." },
        { id: "anh-1-06", type: "multiple-choice", skill: "Đọc", difficulty: "medium", question: "Chọn từ đúng: Where's she from? – ______ from Britain.", options: ["She's", "It's", "I'm", "He's"], correctAnswer: "She's", explanation: "Câu hỏi có she nên trả lời bằng She's.", hint: "Nhìn lại câu hỏi xem đang hỏi về ai." },
        { id: "anh-1-07", type: "multiple-choice", skill: "Đọc", difficulty: "hard", question: "Đọc đoạn văn. Where's Akiko from?", passage: "Hi, I'm Linda. I'm from Britain. My friend is Akiko. She's from Japan.", options: ["She's from Britain.", "She's from Japan.", "I'm from Japan.", "He's from Japan."], correctAnswer: "She's from Japan.", explanation: "Đoạn văn viết: My friend is Akiko. She's from Japan.", hint: "Đọc câu ngay sau tên Akiko." },
        { id: "anh-1-08", type: "text", skill: "Viết", difficulty: "easy", question: "Điền chữ cái còn thiếu rồi viết cả từ: Th_il_nd (nước Thái Lan)", correctAnswer: "Thailand", explanation: "Thailand là nước Thái Lan.", hint: "Cả hai chỗ trống là cùng một chữ cái." },
        { id: "anh-1-09", type: "order", skill: "Viết", difficulty: "medium", question: "Sắp xếp các từ thành câu đúng.", words: ["are", "you", "Where", "from"], correctAnswer: "Where are you from?", explanation: "Câu này nghĩa là: Bạn đến từ đâu?", hint: "Bắt đầu bằng từ để hỏi Where." },
        { id: "anh-1-10", type: "text", skill: "Viết", difficulty: "hard", question: "Viết từ còn thiếu: Where's he ______? – He's from America.", correctAnswer: "from", explanation: "Mẫu câu là Where's he from?", hint: "Từ này có trong câu trả lời." }
      ]
    },
    {
      id: "anh-2", name: "Unit 2: Time and daily routine", icon: "clock", color: "#8B5CF6", desc: "Giờ giấc và việc làm hằng ngày",
      vocab: [
        ["fifteen", "số 15"],
        ["thirty", "số 30"],
        ["forty-five", "số 45"],
        ["o'clock", "giờ đúng"],
        ["get up", "thức dậy"],
        ["have breakfast", "ăn sáng"],
        ["go to school", "đi học"],
        ["have lunch", "ăn trưa"],
        ["do homework", "làm bài tập về nhà"],
        ["chat with friends", "trò chuyện cùng bạn"],
        ["have dinner", "ăn tối"],
        ["go to bed", "đi ngủ"]
      ],
      notes: [
        { question: "Hỏi và trả lời mấy giờ?", answer: [["What time is it?", "Mấy giờ rồi?"], ["It's six thirty.", "Sáu giờ ba mươi."]] },
        { question: "Hỏi xem ai đó làm gì lúc mấy giờ?", answer: [["What time do you get up?", "Bạn thức dậy lúc mấy giờ?"], ["I get up at five forty-five.", "Mình thức dậy lúc năm giờ bốn mươi lăm."]] }
      ],
      questions: [
        { id: "anh-2-01", type: "multiple-choice", skill: "Nghe", difficulty: "easy", question: "Nghe và chọn giờ đúng.", speak: "It's six thirty.", options: ["6:45", "7:30", "6:15", "6:30"], correctAnswer: "6:30", explanation: "Six thirty là 6 giờ 30.", hint: "Thirty là số 30." },
        { id: "anh-2-02", type: "multiple-choice", skill: "Nghe", difficulty: "medium", question: "Nghe và cho biết bạn ấy làm gì lúc 6:15.", speak: "I have breakfast at six fifteen.", options: ["go to school", "have dinner", "have breakfast", "have lunch"], correctAnswer: "have breakfast", explanation: "Have breakfast là ăn sáng.", hint: "Đây là việc làm vào buổi sáng." },
        { id: "anh-2-03", type: "text", skill: "Nghe", difficulty: "medium", question: "Nghe và viết từ còn thiếu: I ______ at nine o'clock.", speak: "I go to bed at nine o'clock.", correctAnswer: "go to bed", explanation: "Go to bed là đi ngủ.", hint: "Cụm này có ba từ, là việc làm buổi tối." },
        { id: "anh-2-04", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "What time is it?", picture: "5:45", options: ["It's five forty-five.", "It's five thirty.", "It's five fifteen.", "It's four forty-five."], correctAnswer: "It's five forty-five.", explanation: "5:45 đọc là five forty-five.", hint: "Đọc số giờ trước, số phút sau." },
        { id: "anh-2-05", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "\"do homework\" có nghĩa là gì?", options: ["trò chuyện cùng bạn", "làm việc nhà", "đi học", "làm bài tập về nhà"], correctAnswer: "làm bài tập về nhà", explanation: "Do homework là làm bài tập về nhà. Làm việc nhà là do housework.", hint: "Đừng nhầm homework với housework." },
        { id: "anh-2-06", type: "multiple-choice", skill: "Đọc", difficulty: "medium", question: "Chọn câu trả lời đúng: What time do you get up?", options: ["I want some jam.", "I get up at six o'clock.", "I'm from Japan.", "It's in the village."], correctAnswer: "I get up at six o'clock.", explanation: "Câu hỏi What time cần trả lời bằng giờ.", hint: "Tìm câu có giờ." },
        { id: "anh-2-07", type: "multiple-choice", skill: "Đọc", difficulty: "hard", question: "Đọc đoạn văn. Nam đi học lúc mấy giờ?", passage: "I'm Nam. I get up at six o'clock. I have breakfast at six fifteen. I go to school at six forty-five.", options: ["six fifteen", "six thirty", "six forty-five", "six o'clock"], correctAnswer: "six forty-five", explanation: "Đoạn văn viết: I go to school at six forty-five.", hint: "Tìm cụm go to school." },
        { id: "anh-2-08", type: "text", skill: "Viết", difficulty: "easy", question: "Điền chữ cái còn thiếu rồi viết cả từ: f_ft_en (số 15)", correctAnswer: "fifteen", explanation: "Fifteen là số 15.", hint: "Hai chữ còn thiếu là i và e." },
        { id: "anh-2-09", type: "order", skill: "Viết", difficulty: "medium", question: "Sắp xếp các từ thành câu đúng.", words: ["time", "do", "get", "What", "up", "you"], correctAnswer: "What time do you get up?", explanation: "Câu này nghĩa là: Bạn thức dậy lúc mấy giờ?", hint: "Bắt đầu bằng What time." },
        { id: "anh-2-10", type: "order", skill: "Viết", difficulty: "hard", question: "Sắp xếp thành câu có nghĩa: Mình ăn tối lúc bảy giờ ba mươi.", words: ["seven", "dinner", "have", "thirty", "at", "I"], correctAnswer: "I have dinner at seven thirty.", accept: ["At seven thirty I have dinner."], explanation: "Have dinner là ăn tối. Trước giờ dùng at.", hint: "Ai, làm gì, rồi đến lúc mấy giờ." }
      ]
    },
    {
      id: "anh-3", name: "Unit 3: My week", icon: "grid", color: "#10B981", desc: "Các ngày trong tuần và việc làm mỗi ngày",
      vocab: [
        ["Monday", "thứ Hai"],
        ["Tuesday", "thứ Ba"],
        ["Wednesday", "thứ Tư"],
        ["Thursday", "thứ Năm"],
        ["Friday", "thứ Sáu"],
        ["Saturday", "thứ Bảy"],
        ["Sunday", "Chủ nhật"],
        ["listen to music", "nghe nhạc"],
        ["do housework", "làm việc nhà"],
        ["study at school", "học ở trường"],
        ["stay at home", "ở nhà"],
        ["at the weekend", "cuối tuần"],
        ["watch TV", "xem ti vi"],
        ["today", "hôm nay"]
      ],
      notes: [
        { question: "Hỏi về các ngày trong tuần?", extra: true, answer: [["What day is it today?", "Hôm nay là thứ mấy?"], ["It's Monday.", "Hôm nay là thứ Hai."]] },
        { question: "Hỏi xem ai đó làm gì vào một ngày nào đó trong tuần?", extra: true, answer: [["What do you do on Mondays?", "Bạn làm gì vào các ngày thứ Hai?"], ["I study at school.", "Mình học ở trường."]] }
      ],
      questions: [
        { id: "anh-3-01", type: "multiple-choice", skill: "Nghe", difficulty: "easy", question: "Nghe và cho biết hôm nay là thứ mấy.", speak: "It's Wednesday today.", options: ["Tuesday", "Sunday", "Thursday", "Wednesday"], correctAnswer: "Wednesday", explanation: "Wednesday là thứ Tư.", hint: "Từ này đọc gần giống \"oen-dây\"." },
        { id: "anh-3-02", type: "multiple-choice", skill: "Nghe", difficulty: "medium", question: "Nghe và chọn đúng thứ tự con nghe được.", speak: "Monday. Thursday. Saturday.", options: ["Monday, Thursday, Saturday", "Saturday, Thursday, Monday", "Thursday, Monday, Saturday", "Monday, Saturday, Thursday"], correctAnswer: "Monday, Thursday, Saturday", explanation: "Monday: thứ Hai. Thursday: thứ Năm. Saturday: thứ Bảy.", hint: "Nghe kĩ từ đầu tiên trước." },
        { id: "anh-3-03", type: "text", skill: "Nghe", difficulty: "medium", question: "Nghe và viết từ còn thiếu: On Fridays, I ______ TV.", speak: "On Fridays, I watch TV.", correctAnswer: "watch", explanation: "Watch TV là xem ti vi.", hint: "Từ này đi với TV, nghĩa là xem." },
        { id: "anh-3-04", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "\"Chủ nhật\" tiếng Anh là gì?", options: ["Friday", "Sunday", "Monday", "Saturday"], correctAnswer: "Sunday", explanation: "Sunday là Chủ nhật.", hint: "Từ này có chữ sun, nghĩa là mặt trời." },
        { id: "anh-3-05", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "Nhìn tranh và chọn đáp án đúng.", picture: "🎧", options: ["watch TV", "study at school", "listen to music", "do housework"], correctAnswer: "listen to music", explanation: "Tai nghe dùng để nghe nhạc: listen to music.", hint: "Đồ vật trong tranh dùng để nghe." },
        { id: "anh-3-06", type: "multiple-choice", skill: "Đọc", difficulty: "medium", question: "Chọn câu trả lời đúng: What day is it today?", options: ["It's in June.", "It's six thirty.", "It's Tuesday.", "I'm from Thailand."], correctAnswer: "It's Tuesday.", explanation: "What day hỏi về thứ trong tuần.", hint: "Tìm câu có tên một thứ trong tuần." },
        { id: "anh-3-07", type: "multiple-choice", skill: "Đọc", difficulty: "hard", question: "Đọc đoạn văn. Mai làm gì vào thứ Bảy?", passage: "I'm Mai. I study at school from Monday to Friday. On Saturdays, I do housework. On Sundays, I stay at home and listen to music.", options: ["study at school", "do housework", "listen to music", "stay at home"], correctAnswer: "do housework", explanation: "Đoạn văn viết: On Saturdays, I do housework.", hint: "Thứ Bảy là Saturday." },
        { id: "anh-3-08", type: "text", skill: "Viết", difficulty: "easy", question: "Điền chữ cái còn thiếu rồi viết cả từ: Th_rsd_y (thứ Năm)", correctAnswer: "Thursday", explanation: "Thursday là thứ Năm.", hint: "Phần cuối giống các ngày khác: day." },
        { id: "anh-3-09", type: "order", skill: "Viết", difficulty: "medium", question: "Sắp xếp các từ thành câu đúng.", words: ["today", "What", "is", "it", "day"], correctAnswer: "What day is it today?", explanation: "Câu này nghĩa là: Hôm nay là thứ mấy?", hint: "Bắt đầu bằng What day." },
        { id: "anh-3-10", type: "order", skill: "Viết", difficulty: "hard", question: "Sắp xếp thành câu có nghĩa: Mình ở nhà vào các ngày Chủ nhật.", words: ["stay", "home", "on", "Sundays", "at", "I"], correctAnswer: "I stay at home on Sundays.", accept: ["On Sundays I stay at home."], explanation: "Stay at home là ở nhà. Trước thứ trong tuần dùng on.", hint: "Ai, làm gì, rồi đến ngày nào." }
      ]
    },
    {
      id: "anh-4", name: "Unit 4: My birthday party", icon: "star", color: "#EC4899", desc: "Các tháng, sinh nhật, đồ ăn và đồ uống",
      vocab: [
        ["January", "tháng 1"],
        ["February", "tháng 2"],
        ["March", "tháng 3"],
        ["April", "tháng 4"],
        ["May", "tháng 5"],
        ["June", "tháng 6"],
        ["July", "tháng 7"],
        ["August", "tháng 8"],
        ["September", "tháng 9"],
        ["October", "tháng 10"],
        ["November", "tháng 11"],
        ["December", "tháng 12"],
        ["birthday", "ngày sinh"],
        ["party", "buổi tiệc"],
        ["grape", "quả nho"],
        ["jam", "mứt"],
        ["chip", "khoai tây chiên"],
        ["juice", "nước ép"],
        ["lemonade", "nước chanh"],
        ["water", "nước"]
      ],
      notes: [
        { question: "Hỏi xem sinh nhật ai đó vào khi nào?", answer: [["When's your birthday?", "Sinh nhật của bạn vào khi nào?"], ["It's in May.", "Vào tháng 5."]] },
        { question: "Hỏi xem ai đó muốn ăn gì?", answer: [["What do you want to eat?", "Bạn muốn ăn gì?"], ["I want some jam.", "Mình muốn một ít mứt."]] },
        { question: "Hỏi xem ai đó muốn uống gì?", answer: [["What do you want to drink?", "Bạn muốn uống gì?"], ["I want some lemonade.", "Mình muốn một ít nước chanh."]] }
      ],
      questions: [
        { id: "anh-4-01", type: "multiple-choice", skill: "Nghe", difficulty: "easy", question: "Nghe và cho biết sinh nhật bạn ấy vào tháng nào.", speak: "My birthday is in August.", options: ["August", "July", "April", "October"], correctAnswer: "August", explanation: "August là tháng 8.", hint: "Từ này là tháng 8 trong tiếng Anh." },
        { id: "anh-4-02", type: "multiple-choice", skill: "Nghe", difficulty: "medium", question: "Nghe và cho biết bạn ấy muốn uống gì.", speak: "What do you want to drink? I want some lemonade.", options: ["grapes", "juice", "water", "lemonade"], correctAnswer: "lemonade", explanation: "Lemonade là nước chanh.", hint: "Đồ uống này làm từ quả chanh." },
        { id: "anh-4-03", type: "text", skill: "Nghe", difficulty: "medium", question: "Nghe và viết từ còn thiếu: My birthday is in ______.", speak: "My birthday is in December.", correctAnswer: "December", explanation: "December là tháng 12.", hint: "Đây là tháng cuối cùng trong năm." },
        { id: "anh-4-04", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "Nhìn tranh và chọn đáp án đúng.", picture: "🍇", options: ["juice", "chips", "jam", "grapes"], correctAnswer: "grapes", explanation: "Trong tranh là chùm nho: grapes.", hint: "Đây là một loại quả." },
        { id: "anh-4-05", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "\"Tháng 9\" tiếng Anh là gì?", options: ["September", "December", "October", "November"], correctAnswer: "September", explanation: "September là tháng 9.", hint: "Từ này bắt đầu bằng chữ S." },
        { id: "anh-4-06", type: "multiple-choice", skill: "Đọc", difficulty: "medium", question: "Chọn câu trả lời đúng: When's your birthday?", options: ["It's Monday.", "It's ten o'clock.", "It's in May.", "I want some jam."], correctAnswer: "It's in May.", explanation: "When's your birthday? hỏi sinh nhật, trả lời bằng It's in và tên tháng.", hint: "Tìm câu có tên một tháng." },
        { id: "anh-4-07", type: "multiple-choice", skill: "Đọc", difficulty: "hard", question: "Chọn từ đúng: What do you want to ______? – I want some juice.", options: ["swim", "drink", "eat", "cook"], correctAnswer: "drink", explanation: "Juice là nước ép nên dùng drink (uống).", hint: "Juice là đồ ăn hay đồ uống?" },
        { id: "anh-4-08", type: "text", skill: "Viết", difficulty: "easy", question: "Điền chữ cái còn thiếu rồi viết cả từ: J_n_ary (tháng 1)", correctAnswer: "January", explanation: "January là tháng 1.", hint: "Hai chữ còn thiếu là a và u." },
        { id: "anh-4-09", type: "order", skill: "Viết", difficulty: "medium", question: "Sắp xếp các từ thành câu đúng.", words: ["want", "do", "eat", "to", "you", "What"], correctAnswer: "What do you want to eat?", explanation: "Câu này nghĩa là: Bạn muốn ăn gì?", hint: "Bắt đầu bằng What do you." },
        { id: "anh-4-10", type: "text", skill: "Viết", difficulty: "hard", question: "Nhìn tranh và viết từ còn thiếu: I want some c_ _ _ _.", picture: "🍟", correctAnswer: "chips", explanation: "Trong tranh là khoai tây chiên: chips.", hint: "Khoai tây chiên, nhớ thêm s vì có nhiều miếng." }
      ]
    },
    {
      id: "anh-5", name: "Unit 5: Things we can do", icon: "award", color: "#F59E0B", desc: "Nói về những việc con biết làm",
      vocab: [
        ["can", "có thể, biết (làm gì)"],
        ["cook", "nấu ăn"],
        ["play the piano", "chơi đàn piano"],
        ["play the guitar", "chơi đàn ghi ta"],
        ["ride a bike", "đạp xe"],
        ["ride a horse", "cưỡi ngựa"],
        ["roller skate", "trượt pa tin"],
        ["swim", "bơi lội"],
        ["draw a picture", "vẽ tranh"],
        ["but", "nhưng"]
      ],
      notes: [
        { question: "Hỏi về khả năng của bạn?", answer: [["Can you play the guitar?", "Bạn có biết chơi đàn ghi ta không?"], ["Yes, I can.", "Có, mình biết."], ["No, I can't.", "Không, mình không biết."]] },
        { question: "Hỏi về khả năng của bạn ấy?", answer: [["Can he ride a bike?", "Bạn ấy (nam) có biết đạp xe không?"], ["Yes, he can. / No, he can't.", "Có. / Không."], ["Can she draw a picture?", "Bạn ấy (nữ) có biết vẽ tranh không?"], ["Yes, she can. / No, she can't.", "Có. / Không."]] }
      ],
      questions: [
        { id: "anh-5-01", type: "multiple-choice", skill: "Nghe", difficulty: "easy", question: "Nghe và cho biết bạn ấy biết làm gì.", speak: "I can swim.", options: ["ride a bike", "swim", "cook", "roller skate"], correctAnswer: "swim", explanation: "Swim là bơi lội.", hint: "Việc này làm ở dưới nước." },
        { id: "anh-5-02", type: "multiple-choice", skill: "Nghe", difficulty: "medium", question: "Nghe và cho biết bạn ấy biết làm gì.", speak: "Can he play the guitar? No, he can't. He can play the piano.", options: ["play the guitar", "ride a horse", "play the piano", "draw a picture"], correctAnswer: "play the piano", explanation: "Bạn ấy không biết chơi ghi ta (he can't), nhưng biết chơi piano.", hint: "Để ý he can và he can't." },
        { id: "anh-5-03", type: "text", skill: "Nghe", difficulty: "medium", question: "Nghe và viết từ còn thiếu: She can ride a ______.", speak: "She can ride a horse.", correctAnswer: "horse", explanation: "Ride a horse là cưỡi ngựa.", hint: "Đây là tên một con vật." },
        { id: "anh-5-04", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "Nhìn tranh và chọn đáp án đúng.", picture: "🎸", options: ["cook", "draw a picture", "play the piano", "play the guitar"], correctAnswer: "play the guitar", explanation: "Trong tranh là đàn ghi ta: play the guitar.", hint: "Trong tranh là một cây đàn." },
        { id: "anh-5-05", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "\"roller skate\" có nghĩa là gì?", options: ["trượt pa tin", "đạp xe", "cưỡi ngựa", "bơi lội"], correctAnswer: "trượt pa tin", explanation: "Roller skate là trượt pa tin.", hint: "Đi giày có bánh xe." },
        { id: "anh-5-06", type: "multiple-choice", skill: "Đọc", difficulty: "medium", question: "Chọn câu trả lời đúng: Can she draw a picture?", options: ["Yes, it is.", "Yes, he can.", "No, I can't.", "Yes, she can."], correctAnswer: "Yes, she can.", explanation: "Câu hỏi Can she thì trả lời Yes, she can hoặc No, she can't.", hint: "Câu hỏi đang nói về she." },
        { id: "anh-5-07", type: "multiple-choice", skill: "Đọc", difficulty: "hard", question: "Chọn từ đúng: I can cook, ______ I can't swim.", options: ["can", "but", "because", "why"], correctAnswer: "but", explanation: "But là nhưng, nối hai ý trái ngược nhau.", hint: "Từ này nghĩa là \"nhưng\"." },
        { id: "anh-5-08", type: "text", skill: "Viết", difficulty: "easy", question: "Điền chữ cái còn thiếu rồi viết cả từ: s_im (bơi lội)", correctAnswer: "swim", explanation: "Swim là bơi lội.", hint: "Chữ còn thiếu là w hay v?" },
        { id: "anh-5-09", type: "order", skill: "Viết", difficulty: "medium", question: "Sắp xếp các từ thành câu đúng.", words: ["the", "play", "guitar", "Can", "you"], correctAnswer: "Can you play the guitar?", explanation: "Câu này nghĩa là: Bạn có biết chơi đàn ghi ta không?", hint: "Câu hỏi về khả năng bắt đầu bằng Can." },
        { id: "anh-5-10", type: "order", skill: "Viết", difficulty: "hard", question: "Sắp xếp thành câu có nghĩa: Bạn ấy biết đạp xe nhưng không biết bơi.", words: ["bike", "can", "ride", "can't", "swim", "but", "He", "a", "he"], correctAnswer: "He can ride a bike but he can't swim.", accept: ["He can't swim but he can ride a bike."], explanation: "Can là biết, can't là không biết, but là nhưng.", hint: "Nói việc biết làm trước, rồi đến but." }
      ]
    },
    {
      id: "anh-6", name: "Unit 6: Our school facilities", icon: "home", color: "#EF4444", desc: "Vị trí và các khu vực của trường",
      vocab: [
        ["in the city", "ở thành phố"],
        ["in the mountains", "ở vùng núi"],
        ["in the town", "ở thị trấn"],
        ["in the village", "ở làng quê"],
        ["garden", "khu vườn"],
        ["playground", "sân chơi"],
        ["building", "tòa nhà"],
        ["computer room", "phòng tin học"]
      ],
      notes: [
        { question: "Hỏi vị trí của trường học?", answer: [["Where's your school?", "Trường của bạn ở đâu?"], ["It's in the village.", "Trường ở làng quê."]] },
        { question: "Hỏi số lượng của danh từ đếm được trong trường học?", answer: [["How many gardens are there at your school?", "Trường bạn có mấy khu vườn?"], ["There are two.", "Có hai khu vườn."], ["There is one.", "Có một khu vườn."]] }
      ],
      questions: [
        { id: "anh-6-01", type: "multiple-choice", skill: "Nghe", difficulty: "easy", question: "Nghe và cho biết trường ở đâu.", speak: "My school is in the mountains.", options: ["in the mountains", "in the city", "in the town", "in the village"], correctAnswer: "in the mountains", explanation: "In the mountains là ở vùng núi.", hint: "Nơi này cao, có nhiều núi." },
        { id: "anh-6-02", type: "multiple-choice", skill: "Nghe", difficulty: "medium", question: "Nghe và cho biết trường có mấy khu vườn.", speak: "How many gardens are there at your school? There are two.", options: ["one", "three", "two", "four"], correctAnswer: "two", explanation: "There are two: có hai khu vườn.", hint: "Nghe số ở câu trả lời." },
        { id: "anh-6-03", type: "text", skill: "Nghe", difficulty: "medium", question: "Nghe và viết từ còn thiếu: There is one ______ at my school.", speak: "There is one playground at my school.", correctAnswer: "playground", explanation: "Playground là sân chơi.", hint: "Nơi các bạn chơi trong giờ ra chơi." },
        { id: "anh-6-04", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "\"computer room\" có nghĩa là gì?", options: ["khu vườn", "sân chơi", "tòa nhà", "phòng tin học"], correctAnswer: "phòng tin học", explanation: "Computer là máy tính, room là phòng.", hint: "Computer là máy tính." },
        { id: "anh-6-05", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "\"ở làng quê\" tiếng Anh là gì?", options: ["in the mountains", "in the city", "in the village", "in the town"], correctAnswer: "in the village", explanation: "In the village là ở làng quê.", hint: "Từ này bắt đầu bằng chữ v." },
        { id: "anh-6-06", type: "multiple-choice", skill: "Đọc", difficulty: "medium", question: "Chọn câu trả lời đúng: Where's your school?", options: ["It's in May.", "It's in the city.", "I'm from Viet Nam.", "There are two."], correctAnswer: "It's in the city.", explanation: "Where hỏi nơi chốn, trả lời nơi trường ở.", hint: "Tìm câu nói về nơi trường ở." },
        { id: "anh-6-07", type: "multiple-choice", skill: "Đọc", difficulty: "hard", question: "Chọn từ đúng: There ______ three buildings at my school.", options: ["are", "can", "is", "was"], correctAnswer: "are", explanation: "Có ba tòa nhà, số nhiều nên dùng There are.", hint: "Ba tòa nhà là số ít hay số nhiều?" },
        { id: "anh-6-08", type: "text", skill: "Viết", difficulty: "easy", question: "Điền chữ cái còn thiếu rồi viết cả từ: g_rd_n (khu vườn)", correctAnswer: "garden", explanation: "Garden là khu vườn.", hint: "Hai chữ còn thiếu là a và e." },
        { id: "anh-6-09", type: "order", skill: "Viết", difficulty: "medium", question: "Sắp xếp các từ thành câu đúng.", words: ["school", "There", "my", "at", "two", "are", "buildings"], correctAnswer: "There are two buildings at my school.", accept: ["At my school there are two buildings."], explanation: "Câu này nghĩa là: Trường mình có hai tòa nhà.", hint: "Bắt đầu bằng There are." },
        { id: "anh-6-10", type: "order", skill: "Viết", difficulty: "hard", question: "Sắp xếp thành câu có nghĩa: Trường bạn có mấy khu vườn?", words: ["school", "there", "are", "How", "at", "your", "gardens", "many"], correctAnswer: "How many gardens are there at your school?", explanation: "How many hỏi số lượng, danh từ theo sau ở số nhiều.", hint: "Bắt đầu bằng How many." }
      ]
    },
    {
      id: "anh-7", name: "Unit 7: Our timetables", icon: "book", color: "#6366F1", desc: "Các môn học và thời khóa biểu",
      vocab: [
        ["art", "môn Mĩ thuật"],
        ["English", "môn Tiếng Anh"],
        ["history and geography", "môn Lịch sử và Địa lí"],
        ["maths", "môn Toán"],
        ["music", "môn Âm nhạc"],
        ["science", "môn Khoa học"],
        ["Vietnamese", "môn Tiếng Việt"],
        ["IT", "môn Tin học"],
        ["PE", "môn Thể dục"],
        ["subject", "môn học"]
      ],
      notes: [
        { question: "Hỏi thời khóa biểu môn học của ngày nào đó?", answer: [["What subjects do you have today?", "Hôm nay bạn có những môn gì?"], ["I have English and maths.", "Mình có môn Tiếng Anh và môn Toán."]] },
        { question: "Hỏi khi nào có môn gì đó?", answer: [["When do you have maths?", "Khi nào bạn có môn Toán?"], ["I have it on Tuesdays and Fridays.", "Mình có môn đó vào thứ Ba và thứ Sáu."]] }
      ],
      questions: [
        { id: "anh-7-01", type: "multiple-choice", skill: "Nghe", difficulty: "easy", question: "Nghe và cho biết hôm nay bạn ấy có môn gì.", speak: "I have science today.", options: ["science", "maths", "art", "music"], correctAnswer: "science", explanation: "Science là môn Khoa học.", hint: "Đây là môn Khoa học." },
        { id: "anh-7-02", type: "multiple-choice", skill: "Nghe", difficulty: "medium", question: "Nghe và cho biết bạn ấy có môn Tiếng Anh vào ngày nào.", speak: "When do you have English? I have it on Mondays and Thursdays.", options: ["Mondays and Tuesdays", "Mondays and Fridays", "Mondays and Thursdays", "Tuesdays and Thursdays"], correctAnswer: "Mondays and Thursdays", explanation: "Mondays and Thursdays là thứ Hai và thứ Năm.", hint: "Nghe kĩ hai ngày ở câu trả lời." },
        { id: "anh-7-03", type: "text", skill: "Nghe", difficulty: "medium", question: "Nghe và viết từ còn thiếu: I have maths and ______ today.", speak: "I have maths and music today.", correctAnswer: "music", explanation: "Music là môn Âm nhạc.", hint: "Môn này có hát và nghe nhạc." },
        { id: "anh-7-04", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "\"PE\" có nghĩa là gì?", options: ["môn Khoa học", "môn Mĩ thuật", "môn Tin học", "môn Thể dục"], correctAnswer: "môn Thể dục", explanation: "PE là môn Thể dục. Môn Tin học là IT.", hint: "Môn này học ở ngoài sân." },
        { id: "anh-7-05", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "Nhìn tranh và chọn môn học đúng.", picture: "🎨", options: ["English", "art", "music", "maths"], correctAnswer: "art", explanation: "Bảng màu dùng trong môn Mĩ thuật: art.", hint: "Đồ vật trong tranh dùng để vẽ." },
        { id: "anh-7-06", type: "multiple-choice", skill: "Đọc", difficulty: "medium", question: "Chọn câu trả lời đúng: What subjects do you have today?", options: ["I have it on Fridays.", "I want some water.", "I have Vietnamese and art.", "It's Friday."], correctAnswer: "I have Vietnamese and art.", explanation: "What subjects hỏi các môn học.", hint: "Tìm câu có tên môn học." },
        { id: "anh-7-07", type: "multiple-choice", skill: "Đọc", difficulty: "hard", question: "Chọn từ đúng: When do you have IT? – I have ______ on Tuesdays.", options: ["them", "it", "is", "he"], correctAnswer: "it", explanation: "Dùng it để thay cho tên một môn học.", hint: "Mẫu câu là: I have ... on Tuesdays and Fridays." },
        { id: "anh-7-08", type: "text", skill: "Viết", difficulty: "easy", question: "Điền chữ cái còn thiếu rồi viết cả từ: s_bj_ct (môn học)", correctAnswer: "subject", explanation: "Subject là môn học.", hint: "Hai chữ còn thiếu là u và e." },
        { id: "anh-7-09", type: "order", skill: "Viết", difficulty: "medium", question: "Sắp xếp các từ thành câu đúng.", words: ["have", "subjects", "do", "today", "you", "What"], correctAnswer: "What subjects do you have today?", explanation: "Câu này nghĩa là: Hôm nay bạn có những môn gì?", hint: "Bắt đầu bằng What subjects." },
        { id: "anh-7-10", type: "text", skill: "Viết", difficulty: "hard", question: "Viết từ còn thiếu: When do you have maths? – I have it ______ Wednesdays.", correctAnswer: "on", explanation: "Trước thứ trong tuần dùng on.", hint: "Từ này có hai chữ cái, đứng trước thứ trong tuần." }
      ]
    },
    {
      id: "anh-8", name: "Unit 8: My favourite subjects", icon: "user", color: "#14B8A6", desc: "Môn học yêu thích và lí do",
      vocab: [
        ["English teacher", "giáo viên dạy Tiếng Anh"],
        ["maths teacher", "giáo viên dạy Toán"],
        ["painter", "họa sĩ"],
        ["singer", "ca sĩ"],
        ["favourite", "yêu thích"],
        ["write a story", "viết truyện"],
        ["why", "tại sao"],
        ["because", "bởi vì"]
      ],
      notes: [
        { question: "Hỏi và trả lời về môn học yêu thích của ai đó?", answer: [["What's your favourite subject?", "Môn học yêu thích của bạn là gì?"], ["It's art.", "Đó là môn Mĩ thuật."]] },
        { question: "Hỏi và trả lời về lí do thích môn học nào đó?", answer: [["Why do you like art?", "Vì sao bạn thích môn Mĩ thuật?"], ["Because I want to be a painter.", "Vì mình muốn trở thành họa sĩ."]] }
      ],
      questions: [
        { id: "anh-8-01", type: "multiple-choice", skill: "Nghe", difficulty: "easy", question: "Nghe và cho biết môn học yêu thích của bạn ấy.", speak: "My favourite subject is music.", options: ["maths", "science", "art", "music"], correctAnswer: "music", explanation: "Music là môn Âm nhạc.", hint: "Môn này có hát." },
        { id: "anh-8-02", type: "multiple-choice", skill: "Nghe", difficulty: "medium", question: "Nghe và cho biết bạn ấy muốn trở thành ai.", speak: "Why do you like art? Because I want to be a painter.", options: ["a painter", "a singer", "an English teacher", "a maths teacher"], correctAnswer: "a painter", explanation: "A painter là họa sĩ.", hint: "Bạn ấy thích môn art." },
        { id: "anh-8-03", type: "text", skill: "Nghe", difficulty: "medium", question: "Nghe và viết từ còn thiếu: I want to be a ______.", speak: "I want to be a singer.", correctAnswer: "singer", explanation: "Singer là ca sĩ.", hint: "Người này hát rất hay." },
        { id: "anh-8-04", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "\"họa sĩ\" tiếng Anh là gì?", options: ["English teacher", "singer", "maths teacher", "painter"], correctAnswer: "painter", explanation: "Painter là họa sĩ.", hint: "Người này vẽ tranh." },
        { id: "anh-8-05", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "\"favourite\" có nghĩa là gì?", options: ["yêu thích", "tại sao", "bởi vì", "viết truyện"], correctAnswer: "yêu thích", explanation: "Favourite là yêu thích.", hint: "Favourite subject là môn con thích nhất." },
        { id: "anh-8-06", type: "multiple-choice", skill: "Đọc", difficulty: "medium", question: "Chọn câu trả lời đúng: What's your favourite subject?", options: ["It's in July.", "It's English.", "It's in the town.", "It's Sunday."], correctAnswer: "It's English.", explanation: "Câu hỏi về môn học nên trả lời bằng tên môn học.", hint: "Tìm câu có tên môn học." },
        { id: "anh-8-07", type: "multiple-choice", skill: "Đọc", difficulty: "hard", question: "Chọn từ đúng: ______ do you like maths? – Because I want to be a maths teacher.", options: ["When", "Where", "Why", "What"], correctAnswer: "Why", explanation: "Câu trả lời có Because (bởi vì) nên câu hỏi dùng Why (tại sao).", hint: "Because trả lời cho câu hỏi nào?" },
        { id: "anh-8-08", type: "text", skill: "Viết", difficulty: "easy", question: "Điền chữ cái còn thiếu rồi viết cả từ: b_c_use (bởi vì)", correctAnswer: "because", explanation: "Because là bởi vì.", hint: "Hai chữ còn thiếu là e và a." },
        { id: "anh-8-09", type: "order", skill: "Viết", difficulty: "medium", question: "Sắp xếp các từ thành câu đúng.", words: ["subject", "What's", "favourite", "your"], correctAnswer: "What's your favourite subject?", explanation: "Câu này nghĩa là: Môn học yêu thích của bạn là gì?", hint: "Bắt đầu bằng What's." },
        { id: "anh-8-10", type: "order", skill: "Viết", difficulty: "hard", question: "Sắp xếp thành câu có nghĩa: Vì mình muốn trở thành họa sĩ.", words: ["to", "be", "painter", "want", "Because", "I", "a"], correctAnswer: "Because I want to be a painter.", explanation: "Want to be là muốn trở thành.", hint: "Bắt đầu bằng Because." }
      ]
    },
    {
      id: "anh-9", name: "Unit 9: Our sports day", icon: "trophy", color: "#F97316", desc: "Hỏi và trả lời về ngày hội thể thao",
      vocab: [
        ["sports day", "ngày hội thể thao"],
        ["sports", "thể thao"],
        ["games", "trò chơi"],
        ["different", "khác nhau"]
      ],
      notes: [
        { question: "Hỏi ngày hội thể thao có phải vào tháng đó không?", answer: [["Is your sports day in July?", "Ngày hội thể thao của bạn vào tháng 7 phải không?"], ["Yes, it is. / No, it isn't.", "Đúng rồi. / Không phải."]] },
        { question: "Hỏi và trả lời về thời gian diễn ra ngày hội thể thao?", answer: [["When's your sports day?", "Ngày hội thể thao của bạn vào khi nào?"], ["It's in September.", "Vào tháng 9."]] }
      ],
      questions: [
        { id: "anh-9-01", type: "multiple-choice", skill: "Nghe", difficulty: "easy", question: "Nghe và cho biết ngày hội thể thao vào tháng nào.", speak: "Our sports day is in September.", options: ["December", "November", "September", "October"], correctAnswer: "September", explanation: "September là tháng 9.", hint: "Nghe âm đầu tiên của tên tháng." },
        { id: "anh-9-02", type: "multiple-choice", skill: "Nghe", difficulty: "medium", question: "Nghe và cho biết ngày hội thể thao vào tháng nào.", speak: "Is your sports day in July? No, it isn't. It's in June.", options: ["May", "July", "January", "June"], correctAnswer: "June", explanation: "Bạn ấy nói No, it isn't với tháng 7, rồi nói It's in June (tháng 6).", hint: "Để ý câu sau No, it isn't." },
        { id: "anh-9-03", type: "text", skill: "Nghe", difficulty: "medium", question: "Nghe và viết từ còn thiếu: When's your sports day? – It's in ______.", speak: "When's your sports day? It's in March.", correctAnswer: "March", explanation: "March là tháng 3.", hint: "Đây là tháng 3." },
        { id: "anh-9-04", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "\"sports day\" có nghĩa là gì?", options: ["ngày sinh", "ngày hội thể thao", "trò chơi", "buổi tiệc"], correctAnswer: "ngày hội thể thao", explanation: "Sports là thể thao, day là ngày.", hint: "Sports là thể thao." },
        { id: "anh-9-05", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "\"different\" có nghĩa là gì?", options: ["khác nhau", "yêu thích", "cuối tuần", "hôm nay"], correctAnswer: "khác nhau", explanation: "Different là khác nhau.", hint: "Ví dụ: different games là những trò chơi không giống nhau." },
        { id: "anh-9-06", type: "multiple-choice", skill: "Đọc", difficulty: "medium", question: "Chọn câu trả lời đúng: Is your sports day in October?", options: ["Yes, I can.", "Yes, I was.", "Yes, I am.", "Yes, it is."], correctAnswer: "Yes, it is.", explanation: "Câu hỏi bắt đầu bằng Is thì trả lời Yes, it is hoặc No, it isn't.", hint: "Câu hỏi bắt đầu bằng Is." },
        { id: "anh-9-07", type: "multiple-choice", skill: "Đọc", difficulty: "hard", question: "Đọc đoạn văn. Các bạn làm gì trong ngày hội thể thao?", passage: "Our sports day is in November. We play different games. I like sports.", options: ["have lunch", "play different games", "do homework", "watch TV"], correctAnswer: "play different games", explanation: "Đoạn văn viết: We play different games.", hint: "Đọc câu thứ hai." },
        { id: "anh-9-08", type: "text", skill: "Viết", difficulty: "easy", question: "Điền chữ cái còn thiếu rồi viết cả từ: g_m_s (trò chơi)", correctAnswer: "games", explanation: "Games là trò chơi.", hint: "Hai chữ còn thiếu là a và e." },
        { id: "anh-9-09", type: "order", skill: "Viết", difficulty: "medium", question: "Sắp xếp các từ thành câu đúng.", words: ["day", "sports", "When's", "your"], correctAnswer: "When's your sports day?", explanation: "Câu này nghĩa là: Ngày hội thể thao của bạn vào khi nào?", hint: "Bắt đầu bằng When's." },
        { id: "anh-9-10", type: "text", skill: "Viết", difficulty: "hard", question: "Viết từ còn thiếu: Is your sports day in April? – No, it ______.", correctAnswer: "isn't", accept: ["is not"], explanation: "Trả lời không: No, it isn't.", hint: "Viết tắt của is not." }
      ]
    },
    {
      id: "anh-10", name: "Unit 10: Our summer holiday", icon: "sun", color: "#0EA5E9", desc: "Hỏi ai đó đã ở đâu trong quá khứ",
      vocab: [
        ["beach", "bãi biển"],
        ["campsite", "địa điểm cắm trại"],
        ["countryside", "nông thôn, vùng quê"],
        ["last", "trước, lần trước"],
        ["Bangkok", "Băng Cốc (thủ đô của nước Thái Lan)"],
        ["Sydney", "Xít-ni (thành phố của nước Úc)"],
        ["Tokyo", "Tô-ky-ô (thủ đô của nước Nhật)"],
        ["London", "Luân Đôn (thủ đô của nước Anh)"]
      ],
      notes: [
        { question: "Hỏi ai đó có ở một nơi trong quá khứ không?", answer: [["Were you at the zoo last weekend?", "Cuối tuần trước bạn ở sở thú phải không?"], ["Yes, I was.", "Đúng rồi."], ["No, I wasn't.", "Không phải."]] },
        { question: "Hỏi ai đó đã ở đâu trong quá khứ?", answer: [["Where were you last summer?", "Mùa hè trước bạn ở đâu?"], ["I was in London.", "Mình đã ở Luân Đôn."]] }
      ],
      questions: [
        { id: "anh-10-01", type: "multiple-choice", skill: "Nghe", difficulty: "easy", question: "Nghe và cho biết mùa hè trước bạn ấy ở đâu.", speak: "I was in Tokyo last summer.", options: ["Tokyo", "London", "Sydney", "Bangkok"], correctAnswer: "Tokyo", explanation: "Tokyo là thủ đô của nước Nhật.", hint: "Đây là thủ đô của nước Nhật." },
        { id: "anh-10-02", type: "multiple-choice", skill: "Nghe", difficulty: "medium", question: "Nghe và cho biết cuối tuần trước bạn ấy ở đâu.", speak: "Were you at the beach last weekend? No, I wasn't. I was at the campsite.", options: ["at the beach", "in the countryside", "at the campsite", "at the zoo"], correctAnswer: "at the campsite", explanation: "Bạn ấy nói No, I wasn't với bãi biển, rồi nói I was at the campsite.", hint: "Để ý câu sau No, I wasn't." },
        { id: "anh-10-03", type: "text", skill: "Nghe", difficulty: "medium", question: "Nghe và viết từ còn thiếu: I was in the ______ last summer.", speak: "I was in the countryside last summer.", correctAnswer: "countryside", explanation: "Countryside là nông thôn, vùng quê.", hint: "Từ ghép: country và side." },
        { id: "anh-10-04", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "Nhìn tranh và chọn đáp án đúng.", picture: "🏖️", options: ["campsite", "beach", "countryside", "zoo"], correctAnswer: "beach", explanation: "Trong tranh là bãi biển: beach.", hint: "Nơi này có cát và nước biển." },
        { id: "anh-10-05", type: "multiple-choice", skill: "Đọc", difficulty: "easy", question: "Thủ đô của nước Anh là thành phố nào?", options: ["Sydney", "Bangkok", "Tokyo", "London"], correctAnswer: "London", explanation: "London (Luân Đôn) là thủ đô của nước Anh.", hint: "Thành phố này bắt đầu bằng chữ L." },
        { id: "anh-10-06", type: "multiple-choice", skill: "Đọc", difficulty: "medium", question: "Chọn câu trả lời đúng: Where were you last summer?", options: ["Yes, I was.", "I want to be a singer.", "I was in Bangkok.", "I'm from Bangkok."], correctAnswer: "I was in Bangkok.", explanation: "Câu hỏi về quá khứ dùng were nên trả lời I was in và nơi chốn.", hint: "Câu hỏi về mùa hè trước, tìm câu có was và nơi chốn." },
        { id: "anh-10-07", type: "multiple-choice", skill: "Đọc", difficulty: "hard", question: "Chọn từ đúng: ______ you at the zoo last weekend? – Yes, I was.", options: ["Were", "Are", "Was", "Do"], correctAnswer: "Were", explanation: "Last weekend là quá khứ, đi với you dùng Were.", hint: "Với you, quá khứ của are là gì?" },
        { id: "anh-10-08", type: "text", skill: "Viết", difficulty: "easy", question: "Điền chữ cái còn thiếu rồi viết cả từ: b_a_h (bãi biển)", correctAnswer: "beach", explanation: "Beach là bãi biển.", hint: "Hai chữ còn thiếu là e và c." },
        { id: "anh-10-09", type: "order", skill: "Viết", difficulty: "medium", question: "Sắp xếp các từ thành câu đúng.", words: ["summer", "you", "last", "Where", "were"], correctAnswer: "Where were you last summer?", explanation: "Câu này nghĩa là: Mùa hè trước bạn ở đâu?", hint: "Bắt đầu bằng Where." },
        { id: "anh-10-10", type: "order", skill: "Viết", difficulty: "hard", question: "Sắp xếp thành câu có nghĩa: Cuối tuần trước bạn ở bãi biển phải không?", words: ["you", "last", "beach", "weekend", "the", "at", "Were"], correctAnswer: "Were you at the beach last weekend?", explanation: "Câu hỏi có hay không trong quá khứ với you bắt đầu bằng Were.", hint: "Bắt đầu bằng Were you." }
      ]
    }
  ],
  exams: [
    { id: "anh-de-1", title: "Đề ôn học kỳ 1 — Đề 1", semester: 1, duration: 35, questionIds: ["anh-1-01", "anh-2-02", "anh-3-03", "anh-6-01", "anh-8-02", "anh-10-03", "anh-1-06", "anh-2-07", "anh-3-05", "anh-4-04", "anh-5-06", "anh-6-07", "anh-7-06", "anh-9-04", "anh-2-08", "anh-4-09", "anh-5-10", "anh-7-09", "anh-8-10", "anh-10-09"] },
    { id: "anh-de-2", title: "Đề ôn học kỳ 1 — Đề 2", semester: 1, duration: 35, questionIds: ["anh-1-02", "anh-4-02", "anh-5-03", "anh-7-02", "anh-9-01", "anh-10-02", "anh-1-07", "anh-2-04", "anh-3-07", "anh-5-07", "anh-6-05", "anh-8-07", "anh-9-06", "anh-10-07", "anh-1-09", "anh-3-08", "anh-4-10", "anh-6-10", "anh-9-09", "anh-10-10"] }
  ]
});
