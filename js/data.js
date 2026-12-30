/* ============================================
   HỌC VỚI MINT — Data Layer v2
   Profile, topics, lessons, questions, progress
   ============================================ */

const APP_DATA = {
  profile: {
    nickname: "",
    courseId: "toan-3", // môn đang học
    avatarColor: "#3B82F6",
    streak: 0,
    totalCompleted: 0,
    totalStarted: 0,
    todayCompleted: 0,
    todayCorrect: 0,
    todayTotal: 0,
    todayDate: "", // ngày (YYYY-MM-DD) mà các số today* thuộc về
    totalCorrect: 0,
    totalAnswered: 0,
    recentResults: [],
    badges: []
  },

  topics: [
    { id: "cong-tru", name: "Cộng và trừ", icon: "plus-minus", color: "#3B82F6", desc: "Phép cộng, trừ trong phạm vi 1000" },
    { id: "nhan-chia", name: "Nhân và chia", icon: "grid", color: "#8B5CF6", desc: "Bảng nhân 2-9, phép chia" },
    { id: "loi-van", name: "Toán có lời văn", icon: "book", color: "#10B981", desc: "Giải toán bằng lời văn đơn giản" },
    { id: "do-luong", name: "Đo lường", icon: "ruler", color: "#F59E0B", desc: "Độ dài, khối lượng, dung tích" },
    { id: "thoi-gian", name: "Thời gian", icon: "clock", color: "#EC4899", desc: "Xem đồng hồ, ngày tháng, giờ phút" },
    { id: "hinh-hoc", name: "Hình học", icon: "shapes", color: "#EF4444", desc: "Hình vuông, chữ nhật, chu vi, diện tích" },
    { id: "tong-hop", name: "Ôn tập tổng hợp", icon: "star", color: "#6366F1", desc: "Bài tập tổng hợp nhiều dạng" }
  ],

  lessons: [
    { id: "l01", topicId: "cong-tru", title: "Cộng trong phạm vi 1000", order: 1 },
    { id: "l02", topicId: "cong-tru", title: "Trừ trong phạm vi 1000", order: 2 },
    { id: "l03", topicId: "cong-tru", title: "Tìm thành phần chưa biết", order: 3 },
    { id: "l04", topicId: "nhan-chia", title: "Bảng nhân 2, 3, 4, 5", order: 1 },
    { id: "l05", topicId: "nhan-chia", title: "Bảng nhân 6, 7, 8, 9", order: 2 },
    { id: "l06", topicId: "nhan-chia", title: "Phép chia", order: 3 },
    { id: "l07", topicId: "loi-van", title: "Bài toán nhiều hơn, ít hơn", order: 1 },
    { id: "l08", topicId: "loi-van", title: "Bài toán gấp, giảm", order: 2 },
    { id: "l09", topicId: "do-luong", title: "Đo độ dài", order: 1 },
    { id: "l10", topicId: "do-luong", title: "Đo khối lượng, dung tích", order: 2 },
    { id: "l11", topicId: "thoi-gian", title: "Xem đồng hồ", order: 1 },
    { id: "l12", topicId: "thoi-gian", title: "Ngày, tháng, năm", order: 2 },
    { id: "l13", topicId: "hinh-hoc", title: "Chu vi hình", order: 1 },
    { id: "l14", topicId: "hinh-hoc", title: "Diện tích hình", order: 2 },
    { id: "l15", topicId: "tong-hop", title: "Ôn tập tổng hợp", order: 1 }
  ],

  exams: [
    { id: "e01", title: "Đề ôn học kỳ 1 — Đề 1", semester: 1, questionCount: 8, duration: 25 },
    { id: "e02", title: "Đề ôn học kỳ 1 — Đề 2", semester: 1, questionCount: 8, duration: 25 },
    { id: "e03", title: "Đề ôn học kỳ 1 — Đề 3", semester: 1, questionCount: 8, duration: 30 },
    { id: "e04", title: "Đề ôn học kỳ 2 — Đề 1", semester: 2, questionCount: 8, duration: 25 },
    { id: "e05", title: "Đề ôn học kỳ 2 — Đề 2", semester: 2, questionCount: 8, duration: 30 }
  ],

  questions: [
    // === CỘNG VÀ TRỪ ===
    { id: "q01", topicId: "cong-tru", lessonId: "l01", type: "input", difficulty: "easy", question: "345 + 123 = ?", correctAnswer: "468", explanation: "Cộng từng hàng: 5+3=8, 4+2=6, 3+1=4. Vậy 345 + 123 = 468.", hint: "Cộng hàng đơn vị trước, rồi hàng chục, rồi hàng trăm." },
    { id: "q02", topicId: "cong-tru", lessonId: "l01", type: "multiple-choice", difficulty: "easy", question: "256 + 144 = ?", options: ["390", "400", "410", "300"], correctAnswer: "400", explanation: "256 + 144 = 400. Cộng: 6+4=10 viết 0 nhớ 1.", hint: "Nhớ cộng số nhớ vào hàng tiếp theo." },
    { id: "q03", topicId: "cong-tru", lessonId: "l01", type: "input", difficulty: "medium", question: "475 + 325 = ?", correctAnswer: "800", explanation: "475 + 325 = 800.", hint: "5+5=10, nhớ 1. 7+2+1=10, nhớ 1." },
    { id: "q04", topicId: "cong-tru", lessonId: "l01", type: "multiple-choice", difficulty: "hard", question: "199 + 201 = ?", options: ["300", "400", "398", "401"], correctAnswer: "400", explanation: "199 + 201 = 400. Mẹo: 200 + 200 = 400.", hint: "Thử làm tròn: 199 gần 200, 201 gần 200." },
    { id: "q05", topicId: "cong-tru", lessonId: "l02", type: "input", difficulty: "easy", question: "567 - 234 = ?", correctAnswer: "333", explanation: "Trừ từng hàng: 7-4=3, 6-3=3, 5-2=3.", hint: "Trừ hàng đơn vị trước." },
    { id: "q06", topicId: "cong-tru", lessonId: "l02", type: "multiple-choice", difficulty: "medium", question: "800 - 356 = ?", options: ["454", "444", "544", "434"], correctAnswer: "444", explanation: "800 - 356 = 444.", hint: "Mượn từ hàng trăm khi hàng đơn vị không đủ trừ." },
    { id: "q07", topicId: "cong-tru", lessonId: "l02", type: "input", difficulty: "hard", question: "1000 - 537 = ?", correctAnswer: "463", explanation: "1000 - 537 = 463.", hint: "1000 - 500 = 500, rồi trừ tiếp 37." },
    { id: "q08", topicId: "cong-tru", lessonId: "l03", type: "input", difficulty: "easy", question: "x + 235 = 600. Tìm x.", correctAnswer: "365", explanation: "x = 600 - 235 = 365. Muốn tìm số hạng, lấy tổng trừ số hạng kia.", hint: "Muốn tìm x, lấy 600 trừ đi 235." },
    { id: "q09", topicId: "cong-tru", lessonId: "l03", type: "multiple-choice", difficulty: "medium", question: "x - 148 = 252. Tìm x.", options: ["400", "104", "300", "390"], correctAnswer: "400", explanation: "x = 252 + 148 = 400.", hint: "Muốn tìm số bị trừ, lấy hiệu cộng số trừ." },
    { id: "q10", topicId: "cong-tru", lessonId: "l03", type: "input", difficulty: "hard", question: "450 - x = 120. Tìm x.", correctAnswer: "330", explanation: "x = 450 - 120 = 330.", hint: "Muốn tìm số trừ, lấy số bị trừ trừ hiệu." },

    // === NHÂN VÀ CHIA ===
    { id: "q11", topicId: "nhan-chia", lessonId: "l04", type: "input", difficulty: "easy", question: "3 x 7 = ?", correctAnswer: "21", explanation: "3 x 7 = 21 (bảng nhân 3).", hint: "Đếm 3 lần 7: 7, 14, 21." },
    { id: "q12", topicId: "nhan-chia", lessonId: "l04", type: "multiple-choice", difficulty: "easy", question: "5 x 6 = ?", options: ["25", "30", "35", "36"], correctAnswer: "30", explanation: "5 x 6 = 30.", hint: "5 nhân mấy cũng tận cùng bằng 0 hoặc 5." },
    { id: "q13", topicId: "nhan-chia", lessonId: "l04", type: "input", difficulty: "medium", question: "4 x 8 = ?", correctAnswer: "32", explanation: "4 x 8 = 32.", hint: "4 x 8 = 4 x 4 x 2 = 16 x 2." },
    { id: "q14", topicId: "nhan-chia", lessonId: "l05", type: "input", difficulty: "easy", question: "6 x 7 = ?", correctAnswer: "42", explanation: "6 x 7 = 42.", hint: "6 x 7 = 6 x 5 + 6 x 2 = 30 + 12." },
    { id: "q15", topicId: "nhan-chia", lessonId: "l05", type: "multiple-choice", difficulty: "medium", question: "7 x 8 = ?", options: ["54", "56", "48", "63"], correctAnswer: "56", explanation: "7 x 8 = 56.", hint: "7 x 8 = 7 x 4 x 2 = 28 x 2." },
    { id: "q16", topicId: "nhan-chia", lessonId: "l05", type: "input", difficulty: "hard", question: "9 x 9 = ?", correctAnswer: "81", explanation: "9 x 9 = 81.", hint: "9 x 9 = 9 x 10 - 9 = 90 - 9." },
    { id: "q17", topicId: "nhan-chia", lessonId: "l06", type: "multiple-choice", difficulty: "easy", question: "24 : 4 = ?", options: ["5", "6", "7", "8"], correctAnswer: "6", explanation: "24 : 4 = 6. Vì 4 x 6 = 24.", hint: "4 nhân mấy bằng 24?" },
    { id: "q18", topicId: "nhan-chia", lessonId: "l06", type: "input", difficulty: "medium", question: "63 : 7 = ?", correctAnswer: "9", explanation: "63 : 7 = 9. Vì 7 x 9 = 63.", hint: "7 nhân mấy bằng 63?" },
    { id: "q19", topicId: "nhan-chia", lessonId: "l06", type: "multiple-choice", difficulty: "hard", question: "72 : 8 = ?", options: ["7", "8", "9", "6"], correctAnswer: "9", explanation: "72 : 8 = 9. Vì 8 x 9 = 72.", hint: "8 nhân mấy bằng 72?" },

    // === TOÁN CÓ LỜI VĂN ===
    { id: "q20", topicId: "loi-van", lessonId: "l07", type: "input", difficulty: "easy", question: "Lan có 45 viên bi, Hoa có nhiều hơn Lan 18 viên. Hỏi Hoa có bao nhiêu viên bi?", correctAnswer: "63", explanation: "Hoa có: 45 + 18 = 63 viên bi.", hint: "Nhiều hơn nghĩa là cộng thêm." },
    { id: "q21", topicId: "loi-van", lessonId: "l07", type: "multiple-choice", difficulty: "medium", question: "Thùng thứ nhất có 320 kg gạo, thùng thứ hai ít hơn 75 kg. Thùng thứ hai có bao nhiêu kg?", options: ["395", "255", "245", "235"], correctAnswer: "245", explanation: "Thùng 2: 320 - 75 = 245 kg.", hint: "Ít hơn nghĩa là trừ đi." },
    { id: "q22", topicId: "loi-van", lessonId: "l08", type: "input", difficulty: "easy", question: "Mẹ có 8 quả cam, con có gấp 3 lần. Con có bao nhiêu quả?", correctAnswer: "24", explanation: "Con có: 8 x 3 = 24 quả.", hint: "Gấp 3 lần nghĩa là nhân 3." },
    { id: "q23", topicId: "loi-van", lessonId: "l08", type: "multiple-choice", difficulty: "medium", question: "42 cái kẹo chia đều cho 6 bạn. Mỗi bạn được mấy cái?", options: ["6", "7", "8", "9"], correctAnswer: "7", explanation: "Mỗi bạn: 42 : 6 = 7 cái.", hint: "Chia đều nghĩa là phép chia." },
    { id: "q24", topicId: "loi-van", lessonId: "l08", type: "input", difficulty: "hard", question: "Mẹ mua 5 quyển vở, mỗi quyển 8 nghìn đồng. Mẹ trả bao nhiêu nghìn đồng?", correctAnswer: "40", explanation: "Mẹ trả: 5 x 8 = 40 nghìn đồng.", hint: "Mua nhiều quyển cùng giá thì nhân." },

    // === ĐO LƯỜNG ===
    { id: "q25", topicId: "do-luong", lessonId: "l09", type: "multiple-choice", difficulty: "easy", question: "1 m = ? cm", options: ["10", "100", "1000", "50"], correctAnswer: "100", explanation: "1 m = 100 cm.", hint: "Mét lớn hơn xen-ti-mét 100 lần." },
    { id: "q26", topicId: "do-luong", lessonId: "l09", type: "input", difficulty: "medium", question: "3 km = ? m", correctAnswer: "3000", explanation: "1 km = 1000 m, nên 3 km = 3000 m.", hint: "1 km = 1000 m." },
    { id: "q27", topicId: "do-luong", lessonId: "l10", type: "multiple-choice", difficulty: "easy", question: "1 kg = ? g", options: ["10", "100", "1000", "500"], correctAnswer: "1000", explanation: "1 kg = 1000 g.", hint: "Ki-lô-gam lớn hơn gam 1000 lần." },
    { id: "q28", topicId: "do-luong", lessonId: "l10", type: "input", difficulty: "medium", question: "2 lít = ? ml", correctAnswer: "2000", explanation: "1 lít = 1000 ml, nên 2 lít = 2000 ml.", hint: "1 lít = 1000 mi-li-lít." },

    // === THỜI GIAN ===
    { id: "q29", topicId: "thoi-gian", lessonId: "l11", type: "multiple-choice", difficulty: "easy", question: "Kim ngắn chỉ 3, kim dài chỉ 12. Mấy giờ?", options: ["12 giờ", "3 giờ", "3 giờ 12 phút", "12 giờ 3 phút"], correctAnswer: "3 giờ", explanation: "Kim ngắn chỉ giờ, kim dài ở 12 là đúng giờ. Vậy là 3 giờ.", hint: "Kim ngắn chỉ giờ, kim dài chỉ phút." },
    { id: "q30", topicId: "thoi-gian", lessonId: "l11", type: "input", difficulty: "easy", question: "1 giờ = ? phút", correctAnswer: "60", explanation: "1 giờ = 60 phút.", hint: "Một giờ có 60 phút." },
    { id: "q31", topicId: "thoi-gian", lessonId: "l12", type: "multiple-choice", difficulty: "medium", question: "Tháng 2 (năm không nhuận) có bao nhiêu ngày?", options: ["28", "29", "30", "31"], correctAnswer: "28", explanation: "Tháng 2 năm không nhuận có 28 ngày.", hint: "Tháng 2 là tháng ngắn nhất." },
    { id: "q32", topicId: "thoi-gian", lessonId: "l12", type: "input", difficulty: "easy", question: "1 ngày = ? giờ", correctAnswer: "24", explanation: "1 ngày = 24 giờ.", hint: "Một ngày có 24 giờ." },

    // === HÌNH HỌC ===
    { id: "q33", topicId: "hinh-hoc", lessonId: "l13", type: "multiple-choice", difficulty: "easy", question: "Hình vuông cạnh 5 cm. Chu vi là?", options: ["15 cm", "20 cm", "25 cm", "10 cm"], correctAnswer: "20 cm", explanation: "Chu vi hình vuông = 4 x cạnh = 4 x 5 = 20 cm.", hint: "Chu vi hình vuông = 4 nhân cạnh." },
    { id: "q34", topicId: "hinh-hoc", lessonId: "l13", type: "input", difficulty: "medium", question: "Hình chữ nhật dài 8 cm, rộng 3 cm. Chu vi là bao nhiêu cm?", correctAnswer: "22", explanation: "Chu vi = (8 + 3) x 2 = 22 cm.", hint: "Chu vi HCN = (dài + rộng) x 2." },
    { id: "q35", topicId: "hinh-hoc", lessonId: "l14", type: "multiple-choice", difficulty: "easy", question: "Diện tích hình vuông cạnh 6 cm là?", options: ["24 cm²", "36 cm²", "12 cm²", "30 cm²"], correctAnswer: "36 cm²", explanation: "Diện tích = 6 x 6 = 36 cm².", hint: "Diện tích hình vuông = cạnh nhân cạnh." },
    { id: "q36", topicId: "hinh-hoc", lessonId: "l14", type: "input", difficulty: "medium", question: "Hình chữ nhật dài 9 cm, rộng 4 cm. Diện tích là bao nhiêu cm²?", correctAnswer: "36", explanation: "Diện tích = 9 x 4 = 36 cm².", hint: "Diện tích HCN = dài nhân rộng." },

    // === TỔNG HỢP ===
    { id: "q37", topicId: "tong-hop", lessonId: "l15", type: "input", difficulty: "easy", question: "456 + 327 = ?", correctAnswer: "783", explanation: "456 + 327 = 783.", hint: "Cộng từng hàng từ phải sang trái." },
    { id: "q38", topicId: "tong-hop", lessonId: "l15", type: "multiple-choice", difficulty: "medium", question: "7 x 8 = ?", options: ["54", "56", "48", "64"], correctAnswer: "56", explanation: "7 x 8 = 56.", hint: "Tra bảng nhân 7." },
    { id: "q39", topicId: "tong-hop", lessonId: "l15", type: "input", difficulty: "medium", question: "Chu vi hình vuông cạnh 8 cm?", correctAnswer: "32", explanation: "Chu vi = 4 x 8 = 32 cm.", hint: "Chu vi hình vuông = 4 nhân cạnh." },
    { id: "q40", topicId: "tong-hop", lessonId: "l15", type: "multiple-choice", difficulty: "hard", question: "Số liền sau của 899 là?", options: ["898", "900", "890", "901"], correctAnswer: "900", explanation: "Số liền sau của 899 là 900.", hint: "Liền sau nghĩa là cộng thêm 1." },

    // === THÊM CÂU CHO ĐỀ ÔN THI ===
    { id: "q41", topicId: "cong-tru", lessonId: "l01", type: "input", difficulty: "easy", question: "Số liền trước của 500 là?", correctAnswer: "499", explanation: "Số liền trước của 500 là 499.", hint: "Liền trước nghĩa là trừ đi 1." },
    { id: "q42", topicId: "nhan-chia", lessonId: "l04", type: "multiple-choice", difficulty: "easy", question: "2 x 9 = ?", options: ["16", "18", "20", "14"], correctAnswer: "18", explanation: "2 x 9 = 18.", hint: "Đếm 2 lần 9." },
    { id: "q43", topicId: "nhan-chia", lessonId: "l05", type: "input", difficulty: "medium", question: "8 x 6 = ?", correctAnswer: "48", explanation: "8 x 6 = 48.", hint: "8 x 6 = 8 x 5 + 8 = 40 + 8." },
    { id: "q44", topicId: "hinh-hoc", lessonId: "l13", type: "input", difficulty: "hard", question: "Hình vuông chu vi 36 cm. Cạnh là bao nhiêu cm?", correctAnswer: "9", explanation: "Cạnh = 36 : 4 = 9 cm.", hint: "Cạnh = chu vi chia 4." },
    { id: "q45", topicId: "do-luong", lessonId: "l09", type: "multiple-choice", difficulty: "medium", question: "5 dm = ? cm", options: ["5", "50", "500", "55"], correctAnswer: "50", explanation: "1 dm = 10 cm, nên 5 dm = 50 cm.", hint: "1 dm = 10 cm." },
    { id: "q46", topicId: "loi-van", lessonId: "l07", type: "input", difficulty: "easy", question: "Em có 250 quyển vở, anh có ít hơn em 85 quyển. Anh có bao nhiêu quyển?", correctAnswer: "165", explanation: "Anh có: 250 - 85 = 165 quyển.", hint: "Ít hơn thì trừ đi." },
    { id: "q47", topicId: "cong-tru", lessonId: "l02", type: "multiple-choice", difficulty: "easy", question: "700 - 356 = ?", options: ["344", "354", "346", "334"], correctAnswer: "344", explanation: "700 - 356 = 344.", hint: "Mượn từ hàng trăm." },
    { id: "q48", topicId: "thoi-gian", lessonId: "l11", type: "multiple-choice", difficulty: "medium", question: "8 giờ 30 phút còn gọi là?", options: ["8 giờ rưỡi", "8 giờ kém 30", "9 giờ 30", "7 giờ rưỡi"], correctAnswer: "8 giờ rưỡi", explanation: "8 giờ 30 phút = 8 giờ rưỡi.", hint: "30 phút = nửa giờ = rưỡi." },

    // === BỔ SUNG CHO ĐỦ 10 CÂU MỖI BÀI ===
    // Cộng trong phạm vi 1000
    { id: "q49", topicId: "cong-tru", lessonId: "l01", type: "input", difficulty: "easy", question: "412 + 356 = ?", correctAnswer: "768", explanation: "Cộng từng hàng: 2+6=8, 1+5=6, 4+3=7. Vậy 412 + 356 = 768.", hint: "Cộng hàng đơn vị trước." },
    { id: "q50", topicId: "cong-tru", lessonId: "l01", type: "multiple-choice", difficulty: "medium", question: "368 + 275 = ?", options: ["633", "643", "543", "653"], correctAnswer: "643", explanation: "8+5=13 viết 3 nhớ 1; 6+7+1=14 viết 4 nhớ 1; 3+2+1=6. Kết quả là 643.", hint: "Phép cộng này có nhớ hai lần." },
    { id: "q51", topicId: "cong-tru", lessonId: "l01", type: "input", difficulty: "medium", question: "529 + 184 = ?", correctAnswer: "713", explanation: "9+4=13 viết 3 nhớ 1; 2+8+1=11 viết 1 nhớ 1; 5+1+1=7. Kết quả là 713.", hint: "Đừng quên cộng số nhớ." },
    { id: "q52", topicId: "cong-tru", lessonId: "l01", type: "multiple-choice", difficulty: "medium", question: "Tổng của 407 và 96 là?", options: ["493", "513", "503", "403"], correctAnswer: "503", explanation: "407 + 96 = 503.", hint: "Thử lấy 407 + 100 rồi bớt đi 4." },
    { id: "q53", topicId: "cong-tru", lessonId: "l01", type: "input", difficulty: "hard", question: "125 + 348 + 275 = ?", correctAnswer: "748", explanation: "125 + 275 = 400, rồi 400 + 348 = 748.", hint: "Cộng 125 với 275 trước để được số tròn trăm." },

    // Trừ trong phạm vi 1000
    { id: "q54", topicId: "cong-tru", lessonId: "l02", type: "input", difficulty: "easy", question: "689 - 253 = ?", correctAnswer: "436", explanation: "Trừ từng hàng: 9-3=6, 8-5=3, 6-2=4.", hint: "Trừ hàng đơn vị trước." },
    { id: "q55", topicId: "cong-tru", lessonId: "l02", type: "multiple-choice", difficulty: "easy", question: "478 - 160 = ?", options: ["318", "338", "218", "308"], correctAnswer: "318", explanation: "8-0=8, 7-6=1, 4-1=3. Kết quả là 318.", hint: "Trừ lần lượt từ phải sang trái." },
    { id: "q56", topicId: "cong-tru", lessonId: "l02", type: "input", difficulty: "medium", question: "532 - 217 = ?", correctAnswer: "315", explanation: "12-7=5 nhớ 1; 3-1-1=1; 5-2=3. Kết quả là 315.", hint: "2 không trừ được 7, lấy 12 trừ 7." },
    { id: "q57", topicId: "cong-tru", lessonId: "l02", type: "multiple-choice", difficulty: "medium", question: "624 - 358 = ?", options: ["276", "366", "334", "266"], correctAnswer: "266", explanation: "14-8=6 nhớ 1; 12-5-1=6 nhớ 1; 6-3-1=2. Kết quả là 266.", hint: "Phép trừ này có nhớ hai lần." },
    { id: "q58", topicId: "cong-tru", lessonId: "l02", type: "input", difficulty: "medium", question: "Hiệu của 905 và 467 là?", correctAnswer: "438", explanation: "905 - 467 = 438.", hint: "Hiệu là kết quả của phép trừ." },
    { id: "q59", topicId: "cong-tru", lessonId: "l02", type: "input", difficulty: "hard", question: "1000 - 275 - 325 = ?", correctAnswer: "400", explanation: "275 + 325 = 600, rồi 1000 - 600 = 400.", hint: "Tính xem đã trừ đi tất cả bao nhiêu." },

    // Tìm thành phần chưa biết
    { id: "q60", topicId: "cong-tru", lessonId: "l03", type: "input", difficulty: "easy", question: "x + 120 = 350. Tìm x.", correctAnswer: "230", explanation: "x = 350 - 120 = 230.", hint: "Muốn tìm số hạng, lấy tổng trừ số hạng kia." },
    { id: "q61", topicId: "cong-tru", lessonId: "l03", type: "multiple-choice", difficulty: "easy", question: "x - 50 = 200. Tìm x.", options: ["150", "250", "200", "300"], correctAnswer: "250", explanation: "x = 200 + 50 = 250.", hint: "Muốn tìm số bị trừ, lấy hiệu cộng số trừ." },
    { id: "q62", topicId: "cong-tru", lessonId: "l03", type: "input", difficulty: "easy", question: "300 - x = 100. Tìm x.", correctAnswer: "200", explanation: "x = 300 - 100 = 200.", hint: "Muốn tìm số trừ, lấy số bị trừ trừ hiệu." },
    { id: "q63", topicId: "cong-tru", lessonId: "l03", type: "multiple-choice", difficulty: "medium", question: "275 + x = 500. Tìm x.", options: ["225", "235", "325", "775"], correctAnswer: "225", explanation: "x = 500 - 275 = 225.", hint: "Lấy tổng trừ đi số hạng đã biết." },
    { id: "q64", topicId: "cong-tru", lessonId: "l03", type: "input", difficulty: "medium", question: "x - 364 = 158. Tìm x.", correctAnswer: "522", explanation: "x = 158 + 364 = 522.", hint: "Lấy hiệu cộng số trừ." },
    { id: "q65", topicId: "cong-tru", lessonId: "l03", type: "input", difficulty: "medium", question: "Số nào nhân với 5 thì được 35?", correctAnswer: "7", explanation: "35 : 5 = 7. Thử lại: 7 x 5 = 35.", hint: "Muốn tìm thừa số, lấy tích chia cho thừa số kia." },
    { id: "q66", topicId: "cong-tru", lessonId: "l03", type: "input", difficulty: "hard", question: "x + 145 = 700 - 255. Tìm x.", correctAnswer: "300", explanation: "700 - 255 = 445. Vậy x = 445 - 145 = 300.", hint: "Tính 700 - 255 trước." },

    // Bảng nhân 2, 3, 4, 5
    { id: "q67", topicId: "nhan-chia", lessonId: "l04", type: "input", difficulty: "easy", question: "2 x 6 = ?", correctAnswer: "12", explanation: "2 x 6 = 12 (bảng nhân 2).", hint: "6 + 6 bằng bao nhiêu?" },
    { id: "q68", topicId: "nhan-chia", lessonId: "l04", type: "multiple-choice", difficulty: "medium", question: "5 x 9 = ?", options: ["40", "50", "45", "54"], correctAnswer: "45", explanation: "5 x 9 = 45.", hint: "5 x 10 = 50, bớt đi một lần 5." },
    { id: "q69", topicId: "nhan-chia", lessonId: "l04", type: "input", difficulty: "medium", question: "3 x 9 = ?", correctAnswer: "27", explanation: "3 x 9 = 27.", hint: "3 x 10 = 30, bớt đi 3." },
    { id: "q70", topicId: "nhan-chia", lessonId: "l04", type: "input", difficulty: "medium", question: "4 x 7 = ?", correctAnswer: "28", explanation: "4 x 7 = 28.", hint: "2 x 7 = 14, rồi gấp đôi lên." },
    { id: "q71", topicId: "nhan-chia", lessonId: "l04", type: "multiple-choice", difficulty: "hard", question: "Phép nhân nào có kết quả bằng 4 x 6?", options: ["5 x 5", "3 x 7", "5 x 4", "3 x 8"], correctAnswer: "3 x 8", explanation: "4 x 6 = 24 và 3 x 8 = 24.", hint: "Tính 4 x 6 trước, rồi tính từng đáp án." },
    { id: "q72", topicId: "nhan-chia", lessonId: "l04", type: "input", difficulty: "hard", question: "4 x 9 + 14 = ?", correctAnswer: "50", explanation: "4 x 9 = 36, rồi 36 + 14 = 50.", hint: "Làm phép nhân trước, phép cộng sau." },

    // Bảng nhân 6, 7, 8, 9
    { id: "q73", topicId: "nhan-chia", lessonId: "l05", type: "input", difficulty: "easy", question: "6 x 5 = ?", correctAnswer: "30", explanation: "6 x 5 = 30.", hint: "6 x 5 cũng bằng 5 x 6." },
    { id: "q74", topicId: "nhan-chia", lessonId: "l05", type: "multiple-choice", difficulty: "easy", question: "7 x 3 = ?", options: ["24", "21", "28", "18"], correctAnswer: "21", explanation: "7 x 3 = 21.", hint: "7 + 7 + 7 bằng bao nhiêu?" },
    { id: "q75", topicId: "nhan-chia", lessonId: "l05", type: "input", difficulty: "easy", question: "9 x 2 = ?", correctAnswer: "18", explanation: "9 x 2 = 18.", hint: "9 + 9 bằng bao nhiêu?" },
    { id: "q76", topicId: "nhan-chia", lessonId: "l05", type: "multiple-choice", difficulty: "medium", question: "8 x 9 = ?", options: ["63", "81", "64", "72"], correctAnswer: "72", explanation: "8 x 9 = 72.", hint: "8 x 10 = 80, bớt đi 8." },
    { id: "q77", topicId: "nhan-chia", lessonId: "l05", type: "input", difficulty: "medium", question: "7 x 9 = ?", correctAnswer: "63", explanation: "7 x 9 = 63.", hint: "7 x 10 = 70, bớt đi 7." },
    { id: "q78", topicId: "nhan-chia", lessonId: "l05", type: "input", difficulty: "hard", question: "8 x 7 + 9 x 3 = ?", correctAnswer: "83", explanation: "8 x 7 = 56, 9 x 3 = 27. Vậy 56 + 27 = 83.", hint: "Tính hai phép nhân trước rồi cộng lại." },

    // Phép chia
    { id: "q79", topicId: "nhan-chia", lessonId: "l06", type: "input", difficulty: "easy", question: "18 : 2 = ?", correctAnswer: "9", explanation: "18 : 2 = 9. Vì 2 x 9 = 18.", hint: "2 nhân mấy bằng 18?" },
    { id: "q80", topicId: "nhan-chia", lessonId: "l06", type: "multiple-choice", difficulty: "easy", question: "35 : 5 = ?", options: ["6", "7", "8", "5"], correctAnswer: "7", explanation: "35 : 5 = 7. Vì 5 x 7 = 35.", hint: "5 nhân mấy bằng 35?" },
    { id: "q81", topicId: "nhan-chia", lessonId: "l06", type: "input", difficulty: "easy", question: "30 : 6 = ?", correctAnswer: "5", explanation: "30 : 6 = 5. Vì 6 x 5 = 30.", hint: "6 nhân mấy bằng 30?" },
    { id: "q82", topicId: "nhan-chia", lessonId: "l06", type: "input", difficulty: "medium", question: "56 : 8 = ?", correctAnswer: "7", explanation: "56 : 8 = 7. Vì 8 x 7 = 56.", hint: "8 nhân mấy bằng 56?" },
    { id: "q83", topicId: "nhan-chia", lessonId: "l06", type: "multiple-choice", difficulty: "medium", question: "48 : 6 = ?", options: ["6", "7", "8", "9"], correctAnswer: "8", explanation: "48 : 6 = 8. Vì 6 x 8 = 48.", hint: "6 nhân mấy bằng 48?" },
    { id: "q84", topicId: "nhan-chia", lessonId: "l06", type: "input", difficulty: "medium", question: "81 : 9 = ?", correctAnswer: "9", explanation: "81 : 9 = 9. Vì 9 x 9 = 81.", hint: "9 nhân mấy bằng 81?" },
    { id: "q85", topicId: "nhan-chia", lessonId: "l06", type: "multiple-choice", difficulty: "hard", question: "17 : 5 = ?", options: ["3 dư 2", "2 dư 7", "3 dư 1", "4 dư 3"], correctAnswer: "3 dư 2", explanation: "5 x 3 = 15, 17 - 15 = 2. Vậy 17 : 5 = 3 dư 2.", hint: "Số dư luôn bé hơn số chia." },

    // Bài toán nhiều hơn, ít hơn
    { id: "q86", topicId: "loi-van", lessonId: "l07", type: "multiple-choice", difficulty: "easy", question: "Nam có 24 cái kẹo, Bình có nhiều hơn Nam 9 cái. Hỏi Bình có bao nhiêu cái kẹo?", options: ["15", "32", "33", "34"], correctAnswer: "33", explanation: "Bình có: 24 + 9 = 33 cái kẹo.", hint: "Nhiều hơn nghĩa là cộng thêm." },
    { id: "q87", topicId: "loi-van", lessonId: "l07", type: "input", difficulty: "easy", question: "Lớp 3A có 35 học sinh, lớp 3B có ít hơn lớp 3A 4 học sinh. Hỏi lớp 3B có bao nhiêu học sinh?", correctAnswer: "31", explanation: "Lớp 3B có: 35 - 4 = 31 học sinh.", hint: "Ít hơn nghĩa là trừ đi." },
    { id: "q88", topicId: "loi-van", lessonId: "l07", type: "input", difficulty: "medium", question: "Buổi sáng cửa hàng bán 145 kg gạo, buổi chiều bán nhiều hơn buổi sáng 38 kg. Hỏi buổi chiều bán bao nhiêu kg gạo?", correctAnswer: "183", explanation: "Buổi chiều bán: 145 + 38 = 183 kg gạo.", hint: "Buổi chiều bán nhiều hơn nên lấy số buổi sáng cộng thêm." },
    { id: "q89", topicId: "loi-van", lessonId: "l07", type: "multiple-choice", difficulty: "medium", question: "Vườn nhà Lan có 215 cây cam, số cây bưởi ít hơn số cây cam 87 cây. Hỏi có bao nhiêu cây bưởi?", options: ["128", "138", "302", "132"], correctAnswer: "128", explanation: "Số cây bưởi: 215 - 87 = 128 cây.", hint: "Số cây bưởi ít hơn nên làm phép trừ." },
    { id: "q90", topicId: "loi-van", lessonId: "l07", type: "input", difficulty: "medium", question: "Đội Một trồng được 236 cây, nhiều hơn đội Hai 52 cây. Hỏi đội Hai trồng được bao nhiêu cây?", correctAnswer: "184", explanation: "Đội Một nhiều hơn, tức là đội Hai ít hơn 52 cây: 236 - 52 = 184 cây.", hint: "Đọc kỹ xem đội nào trồng được ít hơn." },
    { id: "q91", topicId: "loi-van", lessonId: "l07", type: "input", difficulty: "hard", question: "Buổi sáng cửa hàng bán 120 lít dầu, buổi chiều bán ít hơn buổi sáng 35 lít. Hỏi cả hai buổi bán bao nhiêu lít dầu?", correctAnswer: "205", explanation: "Buổi chiều bán: 120 - 35 = 85 lít. Cả hai buổi: 120 + 85 = 205 lít.", hint: "Tìm số dầu bán buổi chiều trước." },
    { id: "q92", topicId: "loi-van", lessonId: "l07", type: "multiple-choice", difficulty: "hard", question: "Thùng thứ nhất có 64 lít nước, nhiều hơn thùng thứ hai 18 lít. Hỏi cả hai thùng có bao nhiêu lít nước?", options: ["82", "46", "146", "110"], correctAnswer: "110", explanation: "Thùng thứ hai: 64 - 18 = 46 lít. Cả hai thùng: 64 + 46 = 110 lít.", hint: "Thùng thứ hai có ít nước hơn. Tìm số đó trước." },

    // Bài toán gấp, giảm
    { id: "q93", topicId: "loi-van", lessonId: "l08", type: "input", difficulty: "easy", question: "Em 7 tuổi, tuổi anh gấp 2 lần tuổi em. Hỏi anh bao nhiêu tuổi?", correctAnswer: "14", explanation: "Tuổi anh: 7 x 2 = 14 tuổi.", hint: "Gấp 2 lần nghĩa là nhân 2." },
    { id: "q94", topicId: "loi-van", lessonId: "l08", type: "multiple-choice", difficulty: "easy", question: "Hà có 20 nhãn vở. Sau khi cho bạn, số nhãn vở giảm đi 4 lần. Hỏi Hà còn bao nhiêu nhãn vở?", options: ["16", "5", "4", "24"], correctAnswer: "5", explanation: "Hà còn: 20 : 4 = 5 nhãn vở.", hint: "Giảm đi 4 lần nghĩa là chia cho 4, không phải trừ 4." },
    { id: "q95", topicId: "loi-van", lessonId: "l08", type: "input", difficulty: "easy", question: "Mỗi hộp có 6 cái bánh. Hỏi 5 hộp như thế có bao nhiêu cái bánh?", correctAnswer: "30", explanation: "5 hộp có: 6 x 5 = 30 cái bánh.", hint: "6 cái bánh được lấy 5 lần." },
    { id: "q96", topicId: "loi-van", lessonId: "l08", type: "input", difficulty: "medium", question: "Sợi dây xanh dài 9 m, sợi dây đỏ dài gấp 4 lần sợi dây xanh. Hỏi sợi dây đỏ dài bao nhiêu mét?", correctAnswer: "36", explanation: "Sợi dây đỏ dài: 9 x 4 = 36 m.", hint: "Gấp 4 lần nghĩa là nhân 4." },
    { id: "q97", topicId: "loi-van", lessonId: "l08", type: "multiple-choice", difficulty: "medium", question: "Cửa hàng có 56 kg táo, gấp 7 lần số cam. Hỏi cửa hàng có bao nhiêu kg cam?", options: ["7", "49", "8", "63"], correctAnswer: "8", explanation: "Số cam: 56 : 7 = 8 kg.", hint: "Số táo gấp 7 lần số cam, vậy số cam ít hơn số táo." },
    { id: "q98", topicId: "loi-van", lessonId: "l08", type: "input", difficulty: "medium", question: "45 học sinh xếp đều thành 5 hàng. Hỏi mỗi hàng có bao nhiêu học sinh?", correctAnswer: "9", explanation: "Mỗi hàng có: 45 : 5 = 9 học sinh.", hint: "Xếp đều nghĩa là phép chia." },
    { id: "q99", topicId: "loi-van", lessonId: "l08", type: "input", difficulty: "hard", question: "Mai có 8 bông hoa, Lan có số bông hoa gấp 3 lần của Mai. Hỏi cả hai bạn có bao nhiêu bông hoa?", correctAnswer: "32", explanation: "Lan có: 8 x 3 = 24 bông. Cả hai bạn: 8 + 24 = 32 bông.", hint: "Tìm số hoa của Lan trước, rồi cộng với số hoa của Mai." },

    // Đo độ dài
    { id: "q100", topicId: "do-luong", lessonId: "l09", type: "input", difficulty: "easy", question: "1 km = ? m", correctAnswer: "1000", explanation: "1 km = 1000 m.", hint: "Ki-lô-mét dùng để đo quãng đường dài." },
    { id: "q101", topicId: "do-luong", lessonId: "l09", type: "multiple-choice", difficulty: "easy", question: "1 dm = ? cm", options: ["1", "100", "10", "1000"], correctAnswer: "10", explanation: "1 dm = 10 cm.", hint: "Một đề-xi-mét dài khoảng một gang tay nhỏ." },
    { id: "q102", topicId: "do-luong", lessonId: "l09", type: "input", difficulty: "easy", question: "1 cm = ? mm", correctAnswer: "10", explanation: "1 cm = 10 mm.", hint: "Nhìn trên thước kẻ: mỗi xăng-ti-mét chia thành các vạch nhỏ." },
    { id: "q103", topicId: "do-luong", lessonId: "l09", type: "input", difficulty: "medium", question: "4 m = ? dm", correctAnswer: "40", explanation: "1 m = 10 dm, nên 4 m = 40 dm.", hint: "1 m = 10 dm." },
    { id: "q104", topicId: "do-luong", lessonId: "l09", type: "multiple-choice", difficulty: "medium", question: "2 m 35 cm = ? cm", options: ["37", "235", "2035", "55"], correctAnswer: "235", explanation: "2 m = 200 cm. 200 + 35 = 235 cm.", hint: "Đổi 2 m ra xăng-ti-mét trước." },
    { id: "q105", topicId: "do-luong", lessonId: "l09", type: "input", difficulty: "hard", question: "1 km - 350 m = ? m", correctAnswer: "650", explanation: "1 km = 1000 m. 1000 - 350 = 650 m.", hint: "Đổi 1 km ra mét trước." },
    { id: "q106", topicId: "do-luong", lessonId: "l09", type: "multiple-choice", difficulty: "hard", question: "Độ dài nào lớn nhất?", options: ["3 m", "28 dm", "2 m 90 cm", "305 cm"], correctAnswer: "305 cm", explanation: "Đổi ra cm: 300 cm, 280 cm, 290 cm, 305 cm. Lớn nhất là 305 cm.", hint: "Đổi tất cả ra xăng-ti-mét rồi so sánh." },

    // Đo khối lượng, dung tích
    { id: "q107", topicId: "do-luong", lessonId: "l10", type: "input", difficulty: "easy", question: "5 kg = ? g", correctAnswer: "5000", explanation: "1 kg = 1000 g, nên 5 kg = 5000 g.", hint: "1 kg = 1000 g." },
    { id: "q108", topicId: "do-luong", lessonId: "l10", type: "multiple-choice", difficulty: "easy", question: "1 lít = ? ml", options: ["10", "100", "500", "1000"], correctAnswer: "1000", explanation: "1 lít = 1000 ml.", hint: "Một chai nước nhỏ 500 ml là nửa lít." },
    { id: "q109", topicId: "do-luong", lessonId: "l10", type: "input", difficulty: "easy", question: "300 g + 450 g = ? g", correctAnswer: "750", explanation: "300 + 450 = 750 g.", hint: "Cộng như số tự nhiên, giữ nguyên đơn vị." },
    { id: "q110", topicId: "do-luong", lessonId: "l10", type: "multiple-choice", difficulty: "medium", question: "Túi đường nặng 1 kg, mẹ đã dùng 400 g. Hỏi còn lại bao nhiêu gam đường?", options: ["500 g", "600 g", "700 g", "1400 g"], correctAnswer: "600 g", explanation: "1 kg = 1000 g. Còn lại: 1000 - 400 = 600 g.", hint: "Đổi 1 kg ra gam trước." },
    { id: "q111", topicId: "do-luong", lessonId: "l10", type: "input", difficulty: "medium", question: "Mỗi can chứa 5 lít nước. Hỏi 7 can như thế chứa bao nhiêu lít nước?", correctAnswer: "35", explanation: "7 can chứa: 5 x 7 = 35 lít.", hint: "5 lít được lấy 7 lần." },
    { id: "q112", topicId: "do-luong", lessonId: "l10", type: "input", difficulty: "medium", question: "1 kg 250 g = ? g", correctAnswer: "1250", explanation: "1 kg = 1000 g. 1000 + 250 = 1250 g.", hint: "Đổi 1 kg ra gam rồi cộng thêm." },
    { id: "q113", topicId: "do-luong", lessonId: "l10", type: "input", difficulty: "hard", question: "Chai có 1 lít nước. Bé rót ra 3 cốc, mỗi cốc 200 ml. Hỏi trong chai còn lại bao nhiêu ml nước?", correctAnswer: "400", explanation: "3 cốc: 200 x 3 = 600 ml. Còn lại: 1000 - 600 = 400 ml.", hint: "Tính lượng nước đã rót ra trước. 1 lít = 1000 ml." },
    { id: "q114", topicId: "do-luong", lessonId: "l10", type: "multiple-choice", difficulty: "hard", question: "Khối lượng nào lớn nhất?", options: ["980 g", "1 kg", "1 kg 50 g", "1005 g"], correctAnswer: "1 kg 50 g", explanation: "Đổi ra gam: 980 g, 1000 g, 1050 g, 1005 g. Lớn nhất là 1 kg 50 g.", hint: "Đổi tất cả ra gam rồi so sánh." },

    // Xem đồng hồ
    { id: "q115", topicId: "thoi-gian", lessonId: "l11", type: "multiple-choice", difficulty: "easy", question: "Kim ngắn chỉ 7, kim dài chỉ 12. Mấy giờ?", options: ["12 giờ", "7 giờ", "7 giờ 12 phút", "6 giờ"], correctAnswer: "7 giờ", explanation: "Kim dài chỉ 12 là đúng giờ, kim ngắn chỉ 7. Vậy là 7 giờ.", hint: "Kim ngắn chỉ giờ." },
    { id: "q116", topicId: "thoi-gian", lessonId: "l11", type: "input", difficulty: "easy", question: "Nửa giờ = ? phút", correctAnswer: "30", explanation: "1 giờ = 60 phút, nửa giờ = 60 : 2 = 30 phút.", hint: "Lấy 60 phút chia đôi." },
    { id: "q117", topicId: "thoi-gian", lessonId: "l11", type: "multiple-choice", difficulty: "medium", question: "Đồng hồ chỉ 9 giờ 15 phút. Kim dài chỉ vào số mấy?", options: ["9", "12", "15", "3"], correctAnswer: "3", explanation: "Mỗi số ứng với 5 phút. 15 : 5 = 3 nên kim dài chỉ số 3.", hint: "Kim dài đi từ số này sang số kế tiếp là 5 phút." },
    { id: "q118", topicId: "thoi-gian", lessonId: "l11", type: "input", difficulty: "medium", question: "2 giờ = ? phút", correctAnswer: "120", explanation: "1 giờ = 60 phút, nên 2 giờ = 120 phút.", hint: "60 + 60 bằng bao nhiêu?" },
    { id: "q119", topicId: "thoi-gian", lessonId: "l11", type: "multiple-choice", difficulty: "medium", question: "7 giờ 45 phút còn gọi là?", options: ["8 giờ kém 15 phút", "7 giờ kém 15 phút", "8 giờ 15 phút", "7 giờ rưỡi"], correctAnswer: "8 giờ kém 15 phút", explanation: "Còn 60 - 45 = 15 phút nữa là 8 giờ, nên gọi là 8 giờ kém 15 phút.", hint: "Còn bao nhiêu phút nữa thì đến 8 giờ?" },
    { id: "q120", topicId: "thoi-gian", lessonId: "l11", type: "input", difficulty: "hard", question: "Phim bắt đầu lúc 8 giờ và kết thúc lúc 9 giờ 25 phút. Hỏi phim dài bao nhiêu phút?", correctAnswer: "85", explanation: "Từ 8 giờ đến 9 giờ là 60 phút, thêm 25 phút là 85 phút.", hint: "Tính từ 8 giờ đến 9 giờ trước." },
    { id: "q121", topicId: "thoi-gian", lessonId: "l11", type: "multiple-choice", difficulty: "hard", question: "Bé bắt đầu học lúc 7 giờ 40 phút và học trong 35 phút. Bé học xong lúc nào?", options: ["8 giờ 5 phút", "8 giờ 25 phút", "8 giờ 15 phút", "7 giờ 5 phút"], correctAnswer: "8 giờ 15 phút", explanation: "Từ 7 giờ 40 phút thêm 20 phút là 8 giờ, còn 15 phút nữa là 8 giờ 15 phút.", hint: "Cần thêm bao nhiêu phút để đến 8 giờ?" },

    // Ngày, tháng, năm
    { id: "q122", topicId: "thoi-gian", lessonId: "l12", type: "input", difficulty: "easy", question: "1 năm = ? tháng", correctAnswer: "12", explanation: "1 năm có 12 tháng.", hint: "Tháng cuối cùng của năm là tháng mấy?" },
    { id: "q123", topicId: "thoi-gian", lessonId: "l12", type: "multiple-choice", difficulty: "easy", question: "1 tuần có bao nhiêu ngày?", options: ["5", "6", "7", "10"], correctAnswer: "7", explanation: "1 tuần có 7 ngày, từ thứ Hai đến Chủ nhật.", hint: "Đếm từ thứ Hai đến Chủ nhật." },
    { id: "q124", topicId: "thoi-gian", lessonId: "l12", type: "multiple-choice", difficulty: "easy", question: "Tháng nào đứng ngay sau tháng 8?", options: ["Tháng 7", "Tháng 9", "Tháng 10", "Tháng 12"], correctAnswer: "Tháng 9", explanation: "Sau tháng 8 là tháng 9.", hint: "Đếm tiếp: 7, 8, ..." },
    { id: "q125", topicId: "thoi-gian", lessonId: "l12", type: "input", difficulty: "medium", question: "Tháng 3 có bao nhiêu ngày?", correctAnswer: "31", explanation: "Tháng 3 có 31 ngày.", hint: "Dùng cách đếm trên nắm tay: tháng 3 nằm ở chỗ lồi." },
    { id: "q126", topicId: "thoi-gian", lessonId: "l12", type: "multiple-choice", difficulty: "medium", question: "Tháng nào có 30 ngày?", options: ["Tháng 1", "Tháng 7", "Tháng 12", "Tháng 4"], correctAnswer: "Tháng 4", explanation: "Tháng 4 có 30 ngày. Tháng 1, 7 và 12 đều có 31 ngày.", hint: "Các tháng có 30 ngày là 4, 6, 9, 11." },
    { id: "q127", topicId: "thoi-gian", lessonId: "l12", type: "input", difficulty: "medium", question: "3 tuần = ? ngày", correctAnswer: "21", explanation: "1 tuần có 7 ngày, nên 3 tuần có 7 x 3 = 21 ngày.", hint: "1 tuần = 7 ngày." },
    { id: "q128", topicId: "thoi-gian", lessonId: "l12", type: "multiple-choice", difficulty: "hard", question: "Hôm nay là thứ Hai, ngày 5. Thứ Hai tuần sau là ngày bao nhiêu?", options: ["Ngày 10", "Ngày 11", "Ngày 12", "Ngày 13"], correctAnswer: "Ngày 12", explanation: "Một tuần có 7 ngày: 5 + 7 = 12.", hint: "Hai ngày thứ Hai liền nhau cách nhau 7 ngày." },
    { id: "q129", topicId: "thoi-gian", lessonId: "l12", type: "input", difficulty: "hard", question: "Từ ngày 25 đến hết ngày 30 tháng 4 có tất cả bao nhiêu ngày (tính cả ngày 25)?", correctAnswer: "6", explanation: "Đó là các ngày 25, 26, 27, 28, 29, 30. Có tất cả 6 ngày.", hint: "Viết ra từng ngày rồi đếm." },

    // Chu vi hình
    { id: "q130", topicId: "hinh-hoc", lessonId: "l13", type: "input", difficulty: "easy", question: "Hình vuông cạnh 7 cm. Chu vi là bao nhiêu cm?", correctAnswer: "28", explanation: "Chu vi = 7 x 4 = 28 cm.", hint: "Hình vuông có 4 cạnh bằng nhau." },
    { id: "q131", topicId: "hinh-hoc", lessonId: "l13", type: "multiple-choice", difficulty: "easy", question: "Hình tam giác có ba cạnh dài 3 cm, 4 cm và 5 cm. Chu vi là?", options: ["7 cm", "9 cm", "12 cm", "15 cm"], correctAnswer: "12 cm", explanation: "Chu vi = 3 + 4 + 5 = 12 cm.", hint: "Chu vi hình tam giác bằng tổng ba cạnh." },
    { id: "q132", topicId: "hinh-hoc", lessonId: "l13", type: "input", difficulty: "easy", question: "Hình chữ nhật dài 6 cm, rộng 4 cm. Chu vi là bao nhiêu cm?", correctAnswer: "20", explanation: "Chu vi = (6 + 4) x 2 = 20 cm.", hint: "Lấy dài cộng rộng rồi nhân 2." },
    { id: "q133", topicId: "hinh-hoc", lessonId: "l13", type: "multiple-choice", difficulty: "medium", question: "Hình chữ nhật dài 15 cm, rộng 5 cm. Chu vi là?", options: ["20 cm", "40 cm", "75 cm", "35 cm"], correctAnswer: "40 cm", explanation: "Chu vi = (15 + 5) x 2 = 40 cm.", hint: "Đừng quên nhân 2." },
    { id: "q134", topicId: "hinh-hoc", lessonId: "l13", type: "input", difficulty: "medium", question: "Hình tam giác có ba cạnh đều dài 8 cm. Chu vi là bao nhiêu cm?", correctAnswer: "24", explanation: "Chu vi = 8 x 3 = 24 cm.", hint: "Ba cạnh bằng nhau thì lấy một cạnh nhân 3." },
    { id: "q135", topicId: "hinh-hoc", lessonId: "l13", type: "input", difficulty: "medium", question: "Sân chơi hình vuông có cạnh 25 m. Chu vi sân là bao nhiêu mét?", correctAnswer: "100", explanation: "Chu vi = 25 x 4 = 100 m.", hint: "25 x 2 = 50, rồi gấp đôi lên." },
    { id: "q136", topicId: "hinh-hoc", lessonId: "l13", type: "multiple-choice", difficulty: "hard", question: "Hình chữ nhật có chu vi 30 cm, chiều dài 9 cm. Chiều rộng là?", options: ["21 cm", "12 cm", "15 cm", "6 cm"], correctAnswer: "6 cm", explanation: "Dài cộng rộng: 30 : 2 = 15 cm. Chiều rộng: 15 - 9 = 6 cm.", hint: "Lấy chu vi chia 2 để có tổng chiều dài và chiều rộng." },

    // Diện tích hình
    { id: "q137", topicId: "hinh-hoc", lessonId: "l14", type: "input", difficulty: "easy", question: "Hình vuông cạnh 5 cm. Diện tích là bao nhiêu cm²?", correctAnswer: "25", explanation: "Diện tích = 5 x 5 = 25 cm².", hint: "Diện tích hình vuông = cạnh nhân cạnh." },
    { id: "q138", topicId: "hinh-hoc", lessonId: "l14", type: "multiple-choice", difficulty: "easy", question: "Hình chữ nhật dài 7 cm, rộng 2 cm. Diện tích là?", options: ["18 cm²", "14 cm²", "9 cm²", "28 cm²"], correctAnswer: "14 cm²", explanation: "Diện tích = 7 x 2 = 14 cm².", hint: "Diện tích hình chữ nhật = dài nhân rộng." },
    { id: "q139", topicId: "hinh-hoc", lessonId: "l14", type: "input", difficulty: "easy", question: "Hình chữ nhật dài 6 cm, rộng 5 cm. Diện tích là bao nhiêu cm²?", correctAnswer: "30", explanation: "Diện tích = 6 x 5 = 30 cm².", hint: "Lấy dài nhân rộng." },
    { id: "q140", topicId: "hinh-hoc", lessonId: "l14", type: "multiple-choice", difficulty: "medium", question: "Hình vuông cạnh 9 cm. Diện tích là?", options: ["36 cm²", "18 cm²", "81 cm²", "72 cm²"], correctAnswer: "81 cm²", explanation: "Diện tích = 9 x 9 = 81 cm².", hint: "Diện tích là cạnh nhân cạnh, đừng nhầm với chu vi." },
    { id: "q141", topicId: "hinh-hoc", lessonId: "l14", type: "input", difficulty: "medium", question: "Hình chữ nhật dài 8 cm, rộng 7 cm. Diện tích là bao nhiêu cm²?", correctAnswer: "56", explanation: "Diện tích = 8 x 7 = 56 cm².", hint: "Lấy dài nhân rộng." },
    { id: "q142", topicId: "hinh-hoc", lessonId: "l14", type: "input", difficulty: "medium", question: "Hình vuông cạnh 8 cm. Diện tích là bao nhiêu cm²?", correctAnswer: "64", explanation: "Diện tích = 8 x 8 = 64 cm².", hint: "Lấy cạnh nhân cạnh." },
    { id: "q143", topicId: "hinh-hoc", lessonId: "l14", type: "input", difficulty: "hard", question: "Hình chữ nhật rộng 4 cm, chiều dài gấp 2 lần chiều rộng. Diện tích là bao nhiêu cm²?", correctAnswer: "32", explanation: "Chiều dài: 4 x 2 = 8 cm. Diện tích: 8 x 4 = 32 cm².", hint: "Tìm chiều dài trước." },
    { id: "q144", topicId: "hinh-hoc", lessonId: "l14", type: "multiple-choice", difficulty: "hard", question: "Hình chữ nhật có diện tích 45 cm², chiều rộng 5 cm. Chiều dài là?", options: ["9 cm", "40 cm", "8 cm", "50 cm"], correctAnswer: "9 cm", explanation: "Chiều dài = 45 : 5 = 9 cm.", hint: "5 nhân mấy bằng 45?" },

    // Ôn tập tổng hợp
    { id: "q145", topicId: "tong-hop", lessonId: "l15", type: "multiple-choice", difficulty: "easy", question: "Số nào lớn nhất?", options: ["689", "698", "869", "896"], correctAnswer: "896", explanation: "So sánh hàng trăm: 8 lớn hơn 6. So hàng chục: 9 lớn hơn 6. Vậy 896 lớn nhất.", hint: "So sánh hàng trăm trước, rồi đến hàng chục." },
    { id: "q146", topicId: "tong-hop", lessonId: "l15", type: "input", difficulty: "easy", question: "Số gồm 5 trăm, 3 chục và 7 đơn vị là?", correctAnswer: "537", explanation: "500 + 30 + 7 = 537.", hint: "Viết lần lượt hàng trăm, hàng chục, hàng đơn vị." },
    { id: "q147", topicId: "tong-hop", lessonId: "l15", type: "input", difficulty: "easy", question: "640 - 215 = ?", correctAnswer: "425", explanation: "10-5=5 nhớ 1; 4-1-1=2; 6-2=4. Kết quả là 425.", hint: "0 không trừ được 5, lấy 10 trừ 5." },
    { id: "q148", topicId: "tong-hop", lessonId: "l15", type: "multiple-choice", difficulty: "medium", question: "20 + 5 x 4 = ?", options: ["100", "40", "29", "45"], correctAnswer: "40", explanation: "5 x 4 = 20, rồi 20 + 20 = 40.", hint: "Làm phép nhân trước, phép cộng sau." },
    { id: "q149", topicId: "tong-hop", lessonId: "l15", type: "input", difficulty: "medium", question: "Một phần ba của 27 là?", correctAnswer: "9", explanation: "27 : 3 = 9.", hint: "Muốn tìm một phần ba, lấy số đó chia cho 3." },
    { id: "q150", topicId: "tong-hop", lessonId: "l15", type: "input", difficulty: "hard", question: "Cửa hàng có 8 hộp bút, mỗi hộp 6 cái. Đã bán 19 cái. Hỏi còn lại bao nhiêu cái bút?", correctAnswer: "29", explanation: "Có tất cả: 8 x 6 = 48 cái. Còn lại: 48 - 19 = 29 cái.", hint: "Tính tổng số bút trước." }
  ]
};

// Exam question sets — IDs of questions for each exam
APP_DATA.examQuestions = {
  "e01": ["q01","q05","q11","q17","q20","q25","q33","q41"],
  "e02": ["q02","q06","q12","q18","q21","q29","q34","q42"],
  "e03": ["q03","q08","q13","q22","q26","q30","q35","q37"],
  "e04": ["q04","q07","q14","q23","q27","q31","q36","q38"],
  "e05": ["q09","q10","q15","q16","q19","q24","q28","q39"]
};

// ========== MÔN HỌC ==========
APP_DATA.courses = [{ id: "toan-3", grade: 3, name: "Toán 3" }];
[...APP_DATA.topics, ...APP_DATA.exams].forEach(item => { item.courseId = "toan-3"; });

// Thêm một môn từ đề cương. Mỗi bài trong đề cương là một topic:
//   { id, name, icon, color, desc, vocab?: [[từ tiếng Anh, nghĩa]], notes: [{ question, answer: [dòng], extra? }], questions: [...] }
// Dòng đáp án dạng [câu tiếng Anh, nghĩa] có nút nghe phát âm.
// Dạng câu nhiều đáp án (correctAnswer là mảng): multi { options }, true-false { rows },
// match { rows, choices }, fill { passage có (1), (2)..., choices }. skill là nhãn nhỏ cạnh số câu.
// Câu hỏi không cần ghi topicId/lessonId. Mỗi đề trong exams liệt kê questionIds.
function addCourse({ id, grade, name, topics, exams, examGuide }) {
  APP_DATA.courses.push({ id, grade, name, examGuide });
  topics.forEach(({ questions, ...topic }) => {
    const lessonId = topic.id + "-bai";
    APP_DATA.topics.push({ ...topic, courseId: id });
    APP_DATA.lessons.push({ id: lessonId, topicId: topic.id, title: topic.name, order: 1 });
    questions.forEach(q => APP_DATA.questions.push({ ...q, topicId: topic.id, lessonId }));
  });
  exams.forEach(({ questionIds, ...exam }) => {
    APP_DATA.exams.push({ ...exam, courseId: id, questionCount: questionIds.length });
    APP_DATA.examQuestions[exam.id] = [...questionIds];
  });
}
