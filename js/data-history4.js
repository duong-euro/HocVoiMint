/* ============================================
   HỌC VỚI MINT — Đề cương học kỳ 1, Lịch sử và Địa lí 4
   Cấu trúc: xem addCourse() trong data.js
   notes: đủ 25 câu của đề cương, giữ số câu để dò với bản giấy
   questions: câu có skill "Đề cương câu ..." lấy nguyên từ đề cương, các câu còn lại soạn thêm
   ============================================ */

addCourse({
  id: "su-dia-4", grade: 4, name: "Lịch sử và Địa lí 4",
  topics: [
    {
      id: "su-1", name: "Thành phố Đà Nẵng", icon: "home", color: "#3B82F6", desc: "Diện tích, vị trí địa lí và lễ hội",
      notes: [
        { question: "Câu 1. Diện tích của thành phố Đà Nẵng mới là bao nhiêu?", answer: ["11 859,59 km²."] },
        { question: "Câu 6. Thành phố Đà Nẵng (từ ngày 1/7/2025) được sáp nhập từ đâu?", answer: ["Thành phố Đà Nẵng (cũ) và tỉnh Quảng Nam."] },
        { question: "Câu 8. Một số lễ hội nổi tiếng ở thành phố Đà Nẵng là gì?", answer: [
          "Lễ hội Cầu Ngư.",
          "Lễ hội Bà Thu Bồn.",
          "Lễ hội đua thuyền trên sông Hàn.",
          "Lễ hội Hoa Sưa."
        ] },
        { question: "Câu 23. Em hãy nêu vị trí địa lí của thành phố Đà Nẵng.", answer: [
          "Nằm ở khu vực Nam Trung Bộ.",
          "Phía Bắc giáp thành phố Huế.",
          "Phía Tây giáp Cộng hòa Dân chủ Nhân dân Lào.",
          "Phía Nam giáp tỉnh Quảng Ngãi.",
          "Phía Đông giáp Biển Đông."
        ] },
        { question: "Câu 24. Em hãy giới thiệu về lễ hội Bà Thu Bồn ở thành phố Đà Nẵng.", answer: [
          "Lễ hội diễn ra từ ngày 10/2 đến 12/2 âm lịch hằng năm, tại Dinh Bà Thu Bồn, ven sông Thu Bồn, xã Thu Bồn, thành phố Đà Nẵng.",
          "Lễ hội là dịp để cư dân nơi đây bày tỏ lòng biết ơn và tưởng nhớ đến bà.",
          "Một số hoạt động chính: nghi thức tế lễ, đua thuyền, các trò chơi dân gian, các chương trình biểu diễn nghệ thuật, người dân cùng rước đuốc và thả hoa đăng trên sông."
        ] }
      ],
      questions: [
        { id: "su-1-01", type: "multiple-choice", skill: "Đề cương câu 1", difficulty: "easy", question: "Diện tích của thành phố Đà Nẵng mới là?", options: ["11 859,59 km²", "11 858,59 km²", "11 860,59 km²", "11 857,59 km²"], correctAnswer: "11 859,59 km²", explanation: "Thành phố Đà Nẵng mới rộng 11 859,59 km².", hint: "Số đứng trước và sau dấu phẩy đều tận cùng là 59." },
        { id: "su-1-02", type: "multiple-choice", skill: "Đề cương câu 6", difficulty: "easy", question: "Thành phố Đà Nẵng (từ ngày 1/7/2025) đến nay được sáp nhập từ:", options: ["Thành phố Đà Nẵng và Hội An", "Thành phố Đà Nẵng, Quảng Nam và Quảng Ngãi", "Quảng Nam, Quảng Ngãi và Thừa Thiên Huế", "Thành phố Đà Nẵng (cũ) và tỉnh Quảng Nam"], correctAnswer: "Thành phố Đà Nẵng (cũ) và tỉnh Quảng Nam", explanation: "Từ ngày 1/7/2025, thành phố Đà Nẵng (cũ) và tỉnh Quảng Nam nhập lại thành thành phố Đà Nẵng mới.", hint: "Chỉ có một tỉnh nhập với thành phố Đà Nẵng cũ." },
        { id: "su-1-03", type: "multi", skill: "Đề cương câu 8", difficulty: "medium", question: "Một số lễ hội nổi tiếng ở thành phố Đà Nẵng là gì?", options: ["Hội chùa Hương", "Lễ hội Lồng Tồng", "Lễ hội Cầu Ngư", "Lễ hội đua thuyền trên sông Hàn", "Lễ hội Cổ Loa", "Lễ hội Hoa Sưa", "Lễ hội Bà Thu Bồn", "Lễ hội Đền Hùng"], correctAnswer: ["Lễ hội Cầu Ngư", "Lễ hội đua thuyền trên sông Hàn", "Lễ hội Hoa Sưa", "Lễ hội Bà Thu Bồn"], explanation: "Đà Nẵng có bốn lễ hội trong đề cương: Cầu Ngư, Bà Thu Bồn, đua thuyền trên sông Hàn và Hoa Sưa.", hint: "Có 4 ý đúng. Sông Hàn và sông Thu Bồn đều ở Đà Nẵng." },
        { id: "su-1-04", type: "multiple-choice", difficulty: "easy", question: "Thành phố Đà Nẵng nằm ở khu vực nào?", options: ["Đồng bằng Bắc Bộ", "Nam Trung Bộ", "Trung du và miền núi phía Bắc", "Nam Bộ"], correctAnswer: "Nam Trung Bộ", explanation: "Thành phố Đà Nẵng nằm ở khu vực Nam Trung Bộ.", hint: "Đà Nẵng ở miền Trung." },
        { id: "su-1-05", type: "multiple-choice", difficulty: "easy", question: "Phía Đông của thành phố Đà Nẵng giáp với đâu?", options: ["Tỉnh Quảng Ngãi", "Thành phố Huế", "Biển Đông", "Nước Lào"], correctAnswer: "Biển Đông", explanation: "Phía Đông của Đà Nẵng giáp Biển Đông.", hint: "Các bãi biển của Đà Nẵng nằm ở phía này." },
        { id: "su-1-06", type: "match", difficulty: "medium", question: "Nối mỗi phía của thành phố Đà Nẵng với nơi tiếp giáp.", rows: ["Phía Bắc giáp", "Phía Tây giáp", "Phía Nam giáp", "Phía Đông giáp"], choices: ["tỉnh Quảng Ngãi", "Biển Đông", "thành phố Huế", "Cộng hòa Dân chủ Nhân dân Lào"], correctAnswer: ["thành phố Huế", "Cộng hòa Dân chủ Nhân dân Lào", "tỉnh Quảng Ngãi", "Biển Đông"], explanation: "Bắc giáp Huế, Tây giáp Lào, Nam giáp Quảng Ngãi, Đông giáp Biển Đông.", hint: "Tìm phía giáp biển trước, phía đối diện là nước Lào." },
        { id: "su-1-07", type: "multiple-choice", difficulty: "medium", question: "Lễ hội Bà Thu Bồn diễn ra vào thời gian nào hằng năm?", options: ["Từ 10/3 đến 12/3 âm lịch", "Từ 1/2 đến 3/2 âm lịch", "Từ 10/2 đến 12/2 dương lịch", "Từ 10/2 đến 12/2 âm lịch"], correctAnswer: "Từ 10/2 đến 12/2 âm lịch", explanation: "Lễ hội Bà Thu Bồn diễn ra từ ngày 10/2 đến 12/2 âm lịch hằng năm.", hint: "Lễ hội tính theo âm lịch và diễn ra vào tháng 2." },
        { id: "su-1-08", type: "multiple-choice", difficulty: "medium", question: "Lễ hội Bà Thu Bồn là dịp để cư dân làm gì?", options: ["Bày tỏ lòng biết ơn và tưởng nhớ đến bà", "Mua bán các sản phẩm truyền thống", "Kỉ niệm ngày thành lập thành phố", "Tưởng nhớ công lao dựng nước của các Vua Hùng"], correctAnswer: "Bày tỏ lòng biết ơn và tưởng nhớ đến bà", explanation: "Lễ hội là dịp để cư dân nơi đây bày tỏ lòng biết ơn và tưởng nhớ đến bà.", hint: "Tên lễ hội cho biết người được tưởng nhớ." },
        { id: "su-1-09", type: "multi", difficulty: "medium", question: "Những hoạt động nào có trong lễ hội Bà Thu Bồn?", options: ["Nghi thức tế lễ", "Đua thuyền", "Trượt tuyết", "Các trò chơi dân gian", "Thả hoa đăng trên sông", "Đua xe đạp lên núi"], correctAnswer: ["Nghi thức tế lễ", "Đua thuyền", "Các trò chơi dân gian", "Thả hoa đăng trên sông"], explanation: "Lễ hội có nghi thức tế lễ, đua thuyền, trò chơi dân gian, biểu diễn nghệ thuật, rước đuốc và thả hoa đăng trên sông.", hint: "Có 4 ý đúng. Lễ hội diễn ra ở ven sông." },
        { id: "su-1-10", type: "true-false", difficulty: "hard", question: "Chọn Đúng hoặc Sai cho mỗi thông tin về thành phố Đà Nẵng.", rows: ["Thành phố Đà Nẵng nằm ở khu vực Nam Trung Bộ.", "Phía Bắc của Đà Nẵng giáp tỉnh Quảng Ngãi.", "Phía Tây của Đà Nẵng giáp nước Lào.", "Lễ hội Bà Thu Bồn được tổ chức ở ven sông Hàn."], correctAnswer: ["Đúng", "Sai", "Đúng", "Sai"], explanation: "Phía Bắc giáp thành phố Huế, còn Quảng Ngãi ở phía Nam. Lễ hội Bà Thu Bồn tổ chức ở ven sông Thu Bồn.", hint: "Có 2 ý sai: một ý sai về hướng, một ý sai tên sông." }
      ]
    },
    {
      id: "su-2", name: "Trung du và miền núi phía Bắc", icon: "sprout", color: "#10B981", desc: "Thiên nhiên, lễ hội và phòng chống thiên tai",
      notes: [
        { question: "Câu 3. Đặc điểm chính của địa hình ở vùng Trung du và miền núi phía Bắc là gì?", answer: ["Địa hình chủ yếu là đồi núi."] },
        { question: "Câu 4. Lễ hội Gầu Tào là lễ hội truyền thống của dân tộc nào?", answer: ["Dân tộc Mông."] },
        { question: "Câu 9. Một số lễ hội nổi tiếng ở vùng Trung du và miền núi phía Bắc là gì?", answer: [
          "Lễ hội Gầu Tào.",
          "Lễ hội Xuống Đồng.",
          "Lễ hội Đền Hùng.",
          "Lễ hội Hoa Ban."
        ] },
        { question: "Câu 12. Thông tin nào đúng, thông tin nào sai về thiên nhiên của vùng?", answer: [
          "Đúng: Vùng có nhiều sông lớn thuận lợi cho phát triển thuỷ điện.",
          "Đúng: Vùng có khí hậu nhiệt đới ẩm gió mùa với mùa đông lạnh nhất cả nước.",
          "Sai: Vùng tiếp giáp với hai quốc gia là Trung Quốc và Thái Lan.",
          "Sai: Vùng là nơi giàu tài nguyên khoáng sản đứng thứ 2 cả nước."
        ] },
        { question: "Câu 20. Em hãy nêu một số biện pháp bảo vệ thiên nhiên và phòng chống thiên tai ở vùng Trung du và miền núi phía Bắc.", answer: [
          "Trồng rừng và bảo vệ rừng.",
          "Xây dựng các công trình thủy lợi.",
          "Di chuyển người dân khỏi nơi có nguy cơ xảy ra thiên tai.",
          "Sử dụng tiết kiệm và hiệu quả tài nguyên thiên nhiên.",
          "Giáo dục ý thức bảo vệ tài nguyên thiên nhiên và phòng, chống thiên tai."
        ] }
      ],
      questions: [
        { id: "su-2-01", type: "multiple-choice", skill: "Đề cương câu 3", difficulty: "easy", question: "Đặc điểm chính của địa hình ở vùng Trung du và miền núi phía Bắc là gì?", options: ["Địa hình tương đối bằng phẳng", "Địa hình gồm các cao nguyên xếp tầng", "Địa hình chủ yếu là đồi núi", "Địa hình có dạng hình tam giác"], correctAnswer: "Địa hình chủ yếu là đồi núi", explanation: "Vùng Trung du và miền núi phía Bắc có địa hình chủ yếu là đồi núi.", hint: "Đọc kĩ tên của vùng." },
        { id: "su-2-02", type: "multiple-choice", skill: "Đề cương câu 4", difficulty: "easy", question: "Lễ hội Gầu Tào là lễ hội truyền thống của dân tộc nào?", options: ["Thái", "Mông", "Tày", "Nùng"], correctAnswer: "Mông", explanation: "Gầu Tào là lễ hội truyền thống của dân tộc Mông.", hint: "Tên dân tộc này bắt đầu bằng chữ M." },
        { id: "su-2-03", type: "multi", skill: "Đề cương câu 9", difficulty: "medium", question: "Một số lễ hội nổi tiếng ở vùng Trung du và miền núi phía Bắc là gì?", options: ["Hội Lim", "Lễ hội Phủ Giày", "Lễ hội Gầu Tào", "Lễ hội Xuống Đồng", "Hội Gióng", "Lễ hội Đền Hùng", "Lễ hội Cổ Loa", "Lễ hội Hoa Ban"], correctAnswer: ["Lễ hội Gầu Tào", "Lễ hội Xuống Đồng", "Lễ hội Đền Hùng", "Lễ hội Hoa Ban"], explanation: "Hội Lim, Phủ Giày, hội Gióng và Cổ Loa là các lễ hội ở vùng Đồng bằng Bắc Bộ.", hint: "Có 4 ý đúng. Bốn lễ hội còn lại ở Đồng bằng Bắc Bộ." },
        { id: "su-2-04", type: "true-false", skill: "Đề cương câu 12", difficulty: "easy", question: "Chọn Đúng hoặc Sai cho mỗi thông tin về thiên nhiên vùng Trung du và miền núi phía Bắc.", rows: ["Vùng Trung du và miền núi phía Bắc có nhiều sông lớn thuận lợi cho phát triển thuỷ điện.", "Vùng Trung du và miền núi phía Bắc có khí hậu nhiệt đới ẩm gió mùa với mùa đông lạnh nhất cả nước.", "Vùng Trung du và miền núi phía Bắc tiếp giáp với hai quốc gia là Trung Quốc và Thái Lan.", "Vùng Trung du và miền núi phía Bắc là nơi giàu tài nguyên khoáng sản đứng thứ 2 cả nước."], correctAnswer: ["Đúng", "Đúng", "Sai", "Sai"], explanation: "Vùng giáp Trung Quốc và Lào, không giáp Thái Lan. Đây là vùng giàu khoáng sản nhất cả nước, không phải thứ 2.", hint: "Xem kĩ tên quốc gia và con số ở hai ý cuối." },
        { id: "su-2-05", type: "multiple-choice", difficulty: "easy", question: "Vùng Trung du và miền núi phía Bắc tiếp giáp với hai quốc gia nào?", options: ["Trung Quốc và Lào", "Trung Quốc và Thái Lan", "Lào và Cam-pu-chia", "Thái Lan và Lào"], correctAnswer: "Trung Quốc và Lào", explanation: "Vùng giáp Trung Quốc ở phía Bắc và giáp Lào ở phía Tây.", hint: "Nước ta không có đường biên giới với Thái Lan." },
        { id: "su-2-06", type: "multiple-choice", difficulty: "easy", question: "Mùa đông ở vùng Trung du và miền núi phía Bắc có đặc điểm gì?", options: ["Nóng quanh năm", "Ấm nhất cả nước", "Không có gió mùa", "Lạnh nhất cả nước"], correctAnswer: "Lạnh nhất cả nước", explanation: "Vùng có khí hậu nhiệt đới ẩm gió mùa với mùa đông lạnh nhất cả nước.", hint: "Có năm nơi đây còn có băng tuyết." },
        { id: "su-2-07", type: "multiple-choice", difficulty: "medium", question: "Vùng Trung du và miền núi phía Bắc có nhiều sông lớn, thuận lợi cho việc gì?", options: ["Làm muối", "Phát triển thuỷ điện", "Đánh bắt cá biển", "Xây cảng biển"], correctAnswer: "Phát triển thuỷ điện", explanation: "Các sông lớn của vùng thuận lợi cho phát triển thuỷ điện.", hint: "Sức nước chảy mạnh có thể làm ra điện." },
        { id: "su-2-08", type: "multi", difficulty: "medium", question: "Chọn các biện pháp bảo vệ thiên nhiên và phòng chống thiên tai ở vùng Trung du và miền núi phía Bắc.", options: ["Trồng rừng và bảo vệ rừng", "Chặt cây rừng để lấy đất làm nhà", "Xây dựng các công trình thủy lợi", "Di chuyển người dân khỏi nơi có nguy cơ xảy ra thiên tai", "Khai thác khoáng sản càng nhiều càng tốt", "Sử dụng tiết kiệm và hiệu quả tài nguyên thiên nhiên"], correctAnswer: ["Trồng rừng và bảo vệ rừng", "Xây dựng các công trình thủy lợi", "Di chuyển người dân khỏi nơi có nguy cơ xảy ra thiên tai", "Sử dụng tiết kiệm và hiệu quả tài nguyên thiên nhiên"], explanation: "Còn một biện pháp nữa trong đề cương: giáo dục ý thức bảo vệ tài nguyên thiên nhiên và phòng, chống thiên tai.", hint: "Có 4 ý đúng. Bỏ những việc làm hại rừng và tài nguyên." },
        { id: "su-2-09", type: "multiple-choice", difficulty: "hard", question: "Nhà của Páo ở sát sườn núi có nguy cơ sạt lở. Gia đình Páo nên làm gì?", options: ["Chặt hết cây quanh nhà", "Ở lại trông nhà khi mưa lớn", "Di chuyển đến nơi an toàn", "Đào thêm đất ở chân núi"], correctAnswer: "Di chuyển đến nơi an toàn", explanation: "Một biện pháp phòng chống thiên tai là di chuyển người dân khỏi nơi có nguy cơ xảy ra thiên tai.", hint: "Tính mạng con người là quan trọng nhất." },
        { id: "su-2-10", type: "multiple-choice", difficulty: "hard", question: "Vì sao trồng rừng giúp phòng chống thiên tai ở miền núi?", options: ["Vì rừng làm mùa đông lạnh hơn", "Vì rễ cây giữ đất, giúp hạn chế sạt lở và lũ quét", "Vì rừng làm sông cạn nước", "Vì có rừng thì không còn mưa nữa"], correctAnswer: "Vì rễ cây giữ đất, giúp hạn chế sạt lở và lũ quét", explanation: "Rễ cây giữ đất và giữ nước, nên rừng giúp giảm sạt lở và lũ quét.", hint: "Nghĩ xem rễ cây làm gì với đất." }
      ]
    },
    {
      id: "su-3", name: "Đền Hùng và lễ Giỗ Tổ", icon: "star", color: "#F59E0B", desc: "Ý nghĩa ngày Giỗ Tổ Hùng Vương",
      notes: [
        { question: "Câu 5. Vì sao ngày Giỗ Tổ Hùng Vương (10/3 âm lịch) có ý nghĩa quan trọng đối với người Việt Nam?", answer: ["Vì đây là dịp để tưởng nhớ công lao dựng nước của các Vua Hùng và thể hiện truyền thống biết ơn tổ tiên."] },
        { question: "Câu 7. Ngày Giỗ Tổ Hùng Vương được chọn là ngày Quốc lễ, điều này thể hiện truyền thống tốt đẹp nào của dân tộc?", answer: ["Uống nước nhớ nguồn."] },
        { question: "Câu 15. Mỗi việc làm sau có ý nghĩa gì?", answer: [
          "Tìm hiểu lịch sử các Vua Hùng: giúp hiểu thêm về cội nguồn và truyền thống dựng nước của dân tộc.",
          "Tham gia lễ dâng hương tưởng nhớ các Vua Hùng: thể hiện lòng thành kính và biết ơn công lao dựng nước của tổ tiên.",
          "Chấp hành quy định khi tham gia lễ giỗ Tổ Hùng Vương: góp phần giữ gìn nét đẹp văn hóa truyền thống của dân tộc.",
          "Giới thiệu về Đền Hùng và lễ giỗ Tổ Hùng Vương đến mọi người: góp phần lan tỏa truyền thống uống nước nhớ nguồn."
        ] }
      ],
      questions: [
        { id: "su-3-01", type: "multiple-choice", skill: "Đề cương câu 5", difficulty: "medium", question: "Vì sao ngày Giỗ Tổ Hùng Vương (10/3 âm lịch) có ý nghĩa quan trọng đối với người Việt Nam?", options: ["Vì đây là ngày tổ chức các hoạt động vui chơi, giải trí", "Vì đây là dịp để tưởng nhớ công lao dựng nước của các Vua Hùng và thể hiện truyền thống biết ơn tổ tiên", "Vì đây là ngày kỉ niệm thành lập Thủ đô Hà Nội", "Vì đây là ngày hội mua bán các sản phẩm truyền thống"], correctAnswer: "Vì đây là dịp để tưởng nhớ công lao dựng nước của các Vua Hùng và thể hiện truyền thống biết ơn tổ tiên", explanation: "Ngày Giỗ Tổ nhắc mọi người nhớ công lao dựng nước của các Vua Hùng và biết ơn tổ tiên.", hint: "Tìm ý có nhắc đến các Vua Hùng." },
        { id: "su-3-02", type: "multiple-choice", skill: "Đề cương câu 7", difficulty: "medium", question: "Ngày Giỗ Tổ Hùng Vương được chọn là ngày Quốc lễ, điều này thể hiện truyền thống tốt đẹp nào của dân tộc?", options: ["Hiếu học", "Uống nước nhớ nguồn", "Yêu thương con người", "Hiếu thảo"], correctAnswer: "Uống nước nhớ nguồn", explanation: "Nhớ ơn người đi trước chính là truyền thống uống nước nhớ nguồn.", hint: "Câu tục ngữ nói về việc nhớ ơn cội nguồn." },
        { id: "su-3-03", type: "match", skill: "Đề cương câu 15", difficulty: "medium", question: "Nối mỗi việc làm với ý nghĩa của việc đó.", rows: ["Tìm hiểu lịch sử các Vua Hùng.", "Tham gia lễ dâng hương tưởng nhớ các Vua Hùng.", "Chấp hành quy định khi tham gia lễ giỗ Tổ Hùng Vương.", "Giới thiệu về Đền Hùng và lễ giỗ Tổ Hùng Vương đến mọi người."], choices: ["Góp phần lan tỏa truyền thống uống nước nhớ nguồn.", "Thể hiện lòng thành kính và biết ơn công lao dựng nước của tổ tiên.", "Góp phần giữ gìn nét đẹp văn hóa truyền thống của dân tộc.", "Giúp hiểu thêm về cội nguồn và truyền thống dựng nước của dân tộc."], correctAnswer: ["Giúp hiểu thêm về cội nguồn và truyền thống dựng nước của dân tộc.", "Thể hiện lòng thành kính và biết ơn công lao dựng nước của tổ tiên.", "Góp phần giữ gìn nét đẹp văn hóa truyền thống của dân tộc.", "Góp phần lan tỏa truyền thống uống nước nhớ nguồn."], explanation: "Tìm hiểu để hiểu thêm, dâng hương để tỏ lòng biết ơn, chấp hành quy định để giữ gìn nét đẹp, giới thiệu để lan tỏa.", hint: "Tìm hiểu thì hiểu thêm. Giới thiệu thì lan tỏa." },
        { id: "su-3-04", type: "multiple-choice", difficulty: "easy", question: "Giỗ Tổ Hùng Vương là ngày nào?", options: ["Ngày 10/2 âm lịch", "Ngày 2/9 dương lịch", "Ngày 10/3 dương lịch", "Ngày 10/3 âm lịch"], correctAnswer: "Ngày 10/3 âm lịch", explanation: "Giỗ Tổ Hùng Vương là ngày 10 tháng 3 âm lịch hằng năm.", hint: "Dù ai đi ngược về xuôi, nhớ ngày Giỗ Tổ mùng mười tháng ba." },
        { id: "su-3-05", type: "multiple-choice", difficulty: "easy", question: "Các Vua Hùng có công lao gì với dân tộc ta?", options: ["Dựng nước", "Dời đô về Thăng Long", "Đọc Tuyên ngôn Độc lập", "Lập ra Văn Miếu"], correctAnswer: "Dựng nước", explanation: "Các Vua Hùng có công dựng nước.", hint: "Các Vua Hùng là những vị vua đầu tiên của nước ta." },
        { id: "su-3-06", type: "multiple-choice", difficulty: "easy", question: "Lễ hội Đền Hùng là lễ hội nổi tiếng của vùng nào?", options: ["Đồng bằng Bắc Bộ", "Thành phố Đà Nẵng", "Trung du và miền núi phía Bắc", "Nam Bộ"], correctAnswer: "Trung du và miền núi phía Bắc", explanation: "Theo đề cương, lễ hội Đền Hùng thuộc vùng Trung du và miền núi phía Bắc.", hint: "Lễ hội này cùng vùng với lễ hội Gầu Tào." },
        { id: "su-3-07", type: "multiple-choice", difficulty: "medium", question: "Tham gia lễ dâng hương tưởng nhớ các Vua Hùng thể hiện điều gì?", options: ["Lòng thành kính và biết ơn tổ tiên", "Tinh thần ham đọc sách", "Sở thích đi du lịch", "Mong muốn được nghỉ học"], correctAnswer: "Lòng thành kính và biết ơn tổ tiên", explanation: "Dâng hương thể hiện lòng thành kính và biết ơn công lao dựng nước của tổ tiên.", hint: "Nghĩ xem gia đình con thắp hương cho ông bà để làm gì." },
        { id: "su-3-08", type: "multiple-choice", difficulty: "medium", question: "Muốn góp phần lan tỏa truyền thống uống nước nhớ nguồn, em nên làm gì?", options: ["Giữ kín những điều em biết", "Chỉ xem phim hoạt hình", "Giới thiệu về Đền Hùng đến mọi người", "Không tham gia lễ giỗ Tổ"], correctAnswer: "Giới thiệu về Đền Hùng đến mọi người", explanation: "Giới thiệu về Đền Hùng và lễ giỗ Tổ đến mọi người góp phần lan tỏa truyền thống này.", hint: "Lan tỏa nghĩa là làm cho nhiều người cùng biết." },
        { id: "su-3-09", type: "true-false", difficulty: "hard", question: "Chọn Đúng hoặc Sai cho mỗi thông tin về lễ Giỗ Tổ Hùng Vương.", rows: ["Giỗ Tổ Hùng Vương là ngày Quốc lễ.", "Giỗ Tổ Hùng Vương tính theo dương lịch.", "Ngày này là dịp tưởng nhớ công lao dựng nước của các Vua Hùng.", "Khi dự lễ, em có thể chen lấn để vào trước."], correctAnswer: ["Đúng", "Sai", "Đúng", "Sai"], explanation: "Giỗ Tổ tính theo âm lịch (10/3). Khi dự lễ, em cần chấp hành quy định để giữ gìn nét đẹp văn hóa.", hint: "Có 2 ý sai." },
        { id: "su-3-10", type: "multi", difficulty: "hard", question: "Những việc làm nào thể hiện lòng biết ơn các Vua Hùng?", options: ["Viết tên mình lên tường đền", "Tìm hiểu lịch sử các Vua Hùng", "Tham gia lễ dâng hương", "Vứt rác ở khu di tích", "Chấp hành quy định khi dự lễ giỗ Tổ"], correctAnswer: ["Tìm hiểu lịch sử các Vua Hùng", "Tham gia lễ dâng hương", "Chấp hành quy định khi dự lễ giỗ Tổ"], explanation: "Viết lên tường hoặc vứt rác làm hỏng khu di tích, không thể hiện lòng biết ơn.", hint: "Có 3 ý đúng. Bỏ những việc làm hại khu di tích." }
      ]
    },
    {
      id: "su-4", name: "Vùng Đồng bằng Bắc Bộ", icon: "sun", color: "#8B5CF6", desc: "Dân cư, trồng lúa, nghề thủ công và lễ hội",
      notes: [
        { question: "Câu 10. Một số lễ hội nổi tiếng ở vùng Đồng bằng Bắc Bộ là gì?", answer: [
          "Hội Lim.",
          "Lễ hội Cổ Loa.",
          "Lễ hội Phủ Giày.",
          "Hội Gióng."
        ] },
        { question: "Câu 11. Thông tin nào đúng, thông tin nào sai về văn hóa truyền thống vùng Đồng bằng Bắc Bộ?", answer: [
          "Đúng: Làng quê truyền thống thường có luỹ tre, cổng làng, cây đa, giếng nước, sân đình.",
          "Sai: Nhà truyền thống thường là nhà cao tầng, xây bằng gạch, ngói.",
          "Sai: Vùng có một số lễ hội lớn như lễ hội Lồng Tồng, lễ hội Gầu Tào.",
          "Đúng: Các lễ hội được tổ chức để cầu cho mọi người được mạnh khỏe, mùa màng bội thu,..."
        ] },
        { question: "Câu 13. Nêu những thông tin cần nhớ về dân cư và sản xuất ở vùng Đồng bằng Bắc Bộ.", answer: [
          "Người dân ở vùng Đồng bằng Bắc Bộ chủ yếu là dân tộc Kinh.",
          "Dân cư tập trung đông đúc do điều kiện tự nhiên thuận lợi cho sinh sống và sản xuất.",
          "Đồng bằng Bắc Bộ là vùng trồng lúa lớn thứ hai cả nước.",
          "Vùng có nhiều nghề thủ công truyền thống như: chạm bạc, đúc đồng, dệt lụa, làm gốm,..."
        ] },
        { question: "Câu 18. Dân cư ở vùng Đồng bằng Bắc Bộ có đặc điểm gì?", answer: [
          "Đồng bằng Bắc Bộ là vùng đông dân, số dân của vùng gần 25 triệu người (năm 2024).",
          "Do điều kiện tự nhiên thuận lợi cho sinh sống, giao thông và sản xuất nên vùng có dân cư tập trung đông đúc nhất nước ta.",
          "Dân cư ở đây chủ yếu là người Kinh và một số dân tộc như Mường, Sán Dìu."
        ] },
        { question: "Câu 25. Vì sao ở vùng Đồng bằng Bắc Bộ có khả năng phát triển hoạt động trồng lúa nước?", answer: [
          "Vì nơi đây có đất đai màu mỡ, nguồn nước dồi dào, địa hình bằng phẳng, người dân giàu kinh nghiệm sản xuất."
        ] }
      ],
      questions: [
        { id: "su-4-01", type: "multi", skill: "Đề cương câu 10", difficulty: "medium", question: "Một số lễ hội nổi tiếng ở vùng Đồng bằng Bắc Bộ là gì?", options: ["Hội Lim", "Lễ hội Cổ Loa", "Lễ hội Bà Thu Bồn", "Lễ hội Phủ Giày", "Lễ hội Hoa Ban", "Lễ hội Lồng Tồng", "Hội Gióng", "Lễ hội Đền Hùng"], correctAnswer: ["Hội Lim", "Lễ hội Cổ Loa", "Lễ hội Phủ Giày", "Hội Gióng"], explanation: "Lễ hội Bà Thu Bồn ở Đà Nẵng. Hoa Ban, Lồng Tồng và Đền Hùng ở vùng Trung du và miền núi phía Bắc.", hint: "Có 4 ý đúng." },
        { id: "su-4-02", type: "true-false", skill: "Đề cương câu 11", difficulty: "easy", question: "Chọn Đúng hoặc Sai cho mỗi thông tin về văn hóa truyền thống vùng Đồng bằng Bắc Bộ.", rows: ["Làng quê truyền thống vùng Đồng bằng Bắc Bộ thường có luỹ tre, cổng làng, cây đa, giếng nước, sân đình.", "Nhà truyền thống ở vùng Đồng bằng Bắc Bộ thường là nhà cao tầng, xây bằng gạch, ngói.", "Vùng Đồng bằng Bắc Bộ có một số lễ hội lớn như: lễ hội Lồng Tồng, lễ hội Gầu Tào.", "Các lễ hội ở vùng Đồng bằng Bắc Bộ được tổ chức để cầu cho mọi người được mạnh khỏe, mùa màng bội thu,..."], correctAnswer: ["Đúng", "Sai", "Sai", "Đúng"], explanation: "Nhà truyền thống không phải là nhà cao tầng. Lồng Tồng và Gầu Tào là lễ hội của vùng Trung du và miền núi phía Bắc.", hint: "Có 2 ý sai: một ý về nhà ở, một ý về tên lễ hội." },
        { id: "su-4-03", type: "match", skill: "Đề cương câu 13", difficulty: "easy", question: "Nối để tạo thành thông tin hoàn chỉnh.", rows: ["Người dân ở vùng Đồng bằng Bắc Bộ chủ yếu là", "Dân cư tập trung đông đúc ở vùng Đồng bằng Bắc Bộ do", "Đồng bằng Bắc Bộ là", "Vùng Đồng bằng Bắc Bộ có nhiều nghề thủ công truyền thống như:"], choices: ["vùng trồng lúa lớn thứ hai cả nước.", "chạm bạc, đúc đồng, dệt lụa, làm gốm,...", "dân tộc Kinh.", "điều kiện tự nhiên thuận lợi cho sinh sống và sản xuất."], correctAnswer: ["dân tộc Kinh.", "điều kiện tự nhiên thuận lợi cho sinh sống và sản xuất.", "vùng trồng lúa lớn thứ hai cả nước.", "chạm bạc, đúc đồng, dệt lụa, làm gốm,..."], explanation: "Đọc lại cả câu sau khi nối để kiểm tra xem câu có đủ ý không nhé.", hint: "Chữ \"do\" cần một lí do. Chữ \"như\" cần các ví dụ." },
        { id: "su-4-04", type: "fill", skill: "Đề cương câu 18", difficulty: "easy", question: "Điền từ thích hợp vào chỗ trống.", passage: "Đồng bằng Bắc Bộ là vùng (1), số dân của vùng gần 25 triệu người (năm 2024). Do điều kiện tự nhiên thuận lợi cho sinh sống, giao thông và sản xuất nên vùng có dân cư tập trung (2) nhất nước ta. Dân cư ở đây chủ yếu là người (3) và một số dân tộc như Mường, (4).", choices: ["đông đúc", "Kinh", "đông dân", "Sán Dìu"], correctAnswer: ["đông dân", "đông đúc", "Kinh", "Sán Dìu"], explanation: "Vùng đông dân, dân cư tập trung đông đúc, chủ yếu là người Kinh, còn có Mường và Sán Dìu.", hint: "Ta nói \"vùng đông dân\" và \"tập trung đông đúc\"." },
        { id: "su-4-05", type: "multiple-choice", difficulty: "easy", question: "Đâu là một nghề thủ công truyền thống ở vùng Đồng bằng Bắc Bộ?", options: ["Lái tàu biển", "Làm gốm", "Lập trình máy tính", "Trồng lúa nước"], correctAnswer: "Làm gốm", explanation: "Các nghề thủ công truyền thống của vùng: chạm bạc, đúc đồng, dệt lụa, làm gốm. Trồng lúa nước là nghề nông.", hint: "Nghề thủ công tạo ra đồ vật bằng đôi tay." },
        { id: "su-4-06", type: "input", difficulty: "medium", question: "Đồng bằng Bắc Bộ là vùng trồng lúa lớn thứ mấy cả nước? (Nhập số)", correctAnswer: "2", explanation: "Đồng bằng Bắc Bộ là vùng trồng lúa lớn thứ hai cả nước.", hint: "Không phải thứ nhất, nhưng đứng ngay sau đó." },
        { id: "su-4-07", type: "multi", difficulty: "medium", question: "Vì sao vùng Đồng bằng Bắc Bộ có khả năng phát triển trồng lúa nước?", options: ["Đất đai màu mỡ", "Địa hình chủ yếu là đồi núi", "Nguồn nước dồi dào", "Địa hình bằng phẳng", "Khô hạn quanh năm", "Người dân giàu kinh nghiệm sản xuất"], correctAnswer: ["Đất đai màu mỡ", "Nguồn nước dồi dào", "Địa hình bằng phẳng", "Người dân giàu kinh nghiệm sản xuất"], explanation: "Bốn lí do cần thuộc: đất màu mỡ, nước dồi dào, địa hình bằng phẳng, người dân giàu kinh nghiệm.", hint: "Có 4 ý đúng. Cây lúa nước cần đất, nước, ruộng phẳng và người biết trồng." },
        { id: "su-4-08", type: "multiple-choice", difficulty: "medium", question: "Các lễ hội ở vùng Đồng bằng Bắc Bộ được tổ chức để làm gì?", options: ["Để mừng năm học mới", "Để tìm người đỗ Tiến sĩ", "Để bán được nhiều lúa hơn", "Để cầu cho mọi người mạnh khỏe, mùa màng bội thu"], correctAnswer: "Để cầu cho mọi người mạnh khỏe, mùa màng bội thu", explanation: "Người dân tổ chức lễ hội để cầu cho mọi người được mạnh khỏe, mùa màng bội thu.", hint: "Người làm nông mong ước điều gì nhất?" },
        { id: "su-4-09", type: "multiple-choice", difficulty: "hard", question: "Nhóm nào chỉ gồm các lễ hội ở vùng Đồng bằng Bắc Bộ?", options: ["Hội Lim, hội Gióng, lễ hội Cổ Loa", "Hội Lim, lễ hội Gầu Tào, hội Gióng", "Lễ hội Phủ Giày, lễ hội Cầu Ngư, hội Lim", "Lễ hội Hoa Ban, lễ hội Cổ Loa, hội Gióng"], correctAnswer: "Hội Lim, hội Gióng, lễ hội Cổ Loa", explanation: "Gầu Tào và Hoa Ban ở vùng Trung du và miền núi phía Bắc, Cầu Ngư ở Đà Nẵng.", hint: "Loại các nhóm có Gầu Tào, Hoa Ban hoặc Cầu Ngư." },
        { id: "su-4-10", type: "multiple-choice", difficulty: "hard", question: "Cảnh nào thường có ở làng quê truyền thống vùng Đồng bằng Bắc Bộ?", options: ["Nhà cao tầng và siêu thị", "Ruộng bậc thang trên sườn núi", "Luỹ tre, cổng làng, cây đa, giếng nước", "Bãi biển và cảng tàu lớn"], correctAnswer: "Luỹ tre, cổng làng, cây đa, giếng nước", explanation: "Làng quê truyền thống thường có luỹ tre, cổng làng, cây đa, giếng nước, sân đình.", hint: "Nghĩ đến cảnh làng quê trong truyện cổ tích." }
      ]
    },
    {
      id: "su-5", name: "Thăng Long – Hà Nội", icon: "clock", color: "#EC4899", desc: "Dời đô, các mốc lịch sử và Thủ đô ngày nay",
      notes: [
        { question: "Câu 14. Kể các sự kiện lịch sử gắn với Hà Nội.", answer: [
          "Năm 1882: cuộc chiến đấu chống Pháp bảo vệ thành phố Hà Nội dưới sự lãnh đạo của Hoàng Diệu.",
          "Ngày 2 - 9 - 1945: Bác Hồ đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.",
          "Cuối tháng 12 - 1972: quân và dân Hà Nội chiến đấu chống chiến tranh phá hoại của Mỹ.",
          "Ngày 16 - 7 - 1999: Hà Nội được UNESCO trao tặng danh hiệu “Thành phố vì hòa bình”."
        ] },
        { question: "Câu 16. Thăng Long trở thành kinh đô như thế nào?", answer: [
          "Năm 1010, vua Lý Thái Tổ dời đô từ Hoa Lư (tỉnh Ninh Bình) về thành Đại La (thành phố Hà Nội) và đổi tên là Thăng Long.",
          "Từ đó, nơi đây là kinh đô của các triều đại: Lý, Trần, Hậu Lê.",
          "Ngày nay, Hà Nội là Thủ đô của nước Cộng hoà xã hội chủ nghĩa Việt Nam."
        ] },
        { question: "Câu 19. Vì sao năm 1010, vua Lý Thái Tổ lại dời đô từ Hoa Lư về thành Đại La?", answer: [
          "Hoa Lư có địa hình núi non hiểm trở, chật hẹp, không thuận lợi cho việc phát triển đất nước lâu dài.",
          "Đại La là vùng đất trung tâm đất nước, đất rộng lại bằng phẳng, dân cư không sợ ngập vì lũ lụt, muôn vật tốt tươi, phong phú, thuận lợi cho giao thông, sinh sống và phát triển kinh tế."
        ] },
        { question: "Câu 22. Vì sao nói Hà Nội là trung tâm chính trị, kinh tế, văn hóa, giáo dục của đất nước?", answer: [
          "Thủ đô Hà Nội là nơi đặt trụ sở làm việc của các cơ quan Trung ương.",
          "Hà Nội cũng là trung tâm kinh tế quan trọng của đất nước với nhiều nhà máy, khu công nghệ cao, trung tâm thương mại, hệ thống ngân hàng,...",
          "Hà Nội là nơi tập trung nhiều trường đại học, viện nghiên cứu, bảo tàng, thư viện,... hàng đầu của cả nước như bảo tàng Lịch sử quốc gia, đại học Bách Khoa Hà Nội,...",
          "Hà Nội là nơi có nhiều di tích lịch sử - văn hoá nhất của cả nước và là nơi lưu giữ nhiều giá trị văn hoá truyền thống của dân tộc."
        ] }
      ],
      questions: [
        { id: "su-5-01", type: "match", skill: "Đề cương câu 14", difficulty: "easy", question: "Nối mốc thời gian với sự kiện.", rows: ["Năm 1882,", "Ngày 2 - 9 - 1945,", "Cuối tháng 12 - 1972,", "Ngày 16 - 7 - 1999,"], choices: ["Bác Hồ đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.", "quân và dân Hà Nội chiến đấu chống chiến tranh phá hoại của Mỹ.", "Hà Nội được UNESCO trao tặng danh hiệu “Thành phố vì hòa bình”.", "cuộc chiến đấu chống Pháp bảo vệ thành phố Hà Nội dưới sự lãnh đạo của Hoàng Diệu."], correctAnswer: ["cuộc chiến đấu chống Pháp bảo vệ thành phố Hà Nội dưới sự lãnh đạo của Hoàng Diệu.", "Bác Hồ đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.", "quân và dân Hà Nội chiến đấu chống chiến tranh phá hoại của Mỹ.", "Hà Nội được UNESCO trao tặng danh hiệu “Thành phố vì hòa bình”."], explanation: "Thứ tự thời gian: chống Pháp (1882), Tuyên ngôn Độc lập (1945), chống Mỹ (1972), “Thành phố vì hòa bình” (1999).", hint: "Ngày 2 - 9 là ngày Quốc khánh. Chống Pháp diễn ra trước chống Mỹ." },
        { id: "su-5-02", type: "fill", skill: "Đề cương câu 16", difficulty: "easy", question: "Điền từ thích hợp vào chỗ trống.", passage: "Năm 1010, vua Lý Thái Tổ dời đô từ (1) (tỉnh Ninh Bình) về thành Đại La (thành phố Hà Nội) và đổi tên là (2). Từ đó, nơi đây là (3) của các triều đại: Lý, Trần, (4). Ngày nay, Hà Nội là Thủ đô của nước Cộng hoà xã hội chủ nghĩa Việt Nam.", choices: ["Thăng Long", "Hoa Lư", "Hậu Lê", "kinh đô"], correctAnswer: ["Hoa Lư", "Thăng Long", "kinh đô", "Hậu Lê"], explanation: "Kinh đô dời từ Hoa Lư về Đại La, đổi tên là Thăng Long, là kinh đô của các triều Lý, Trần, Hậu Lê.", hint: "Hoa Lư ở Ninh Bình." },
        { id: "su-5-03", type: "input", difficulty: "easy", question: "Vua Lý Thái Tổ dời đô về thành Đại La vào năm nào?", correctAnswer: "1010", explanation: "Năm 1010, vua Lý Thái Tổ dời đô từ Hoa Lư về thành Đại La.", hint: "Năm này có bốn chữ số, chỉ gồm số 1 và số 0." },
        { id: "su-5-04", type: "multiple-choice", difficulty: "easy", question: "Ai lãnh đạo cuộc chiến đấu chống Pháp bảo vệ thành phố Hà Nội năm 1882?", options: ["Lý Thái Tổ", "Hoàng Diệu", "Vua Hùng", "Trần Hưng Đạo"], correctAnswer: "Hoàng Diệu", explanation: "Hoàng Diệu lãnh đạo cuộc chiến đấu chống Pháp bảo vệ thành phố Hà Nội năm 1882.", hint: "Tên của ông bắt đầu bằng chữ H." },
        { id: "su-5-05", type: "multiple-choice", difficulty: "medium", question: "Vì sao Hoa Lư không thuận lợi để phát triển đất nước lâu dài?", options: ["Vì nằm ngay sát biển", "Vì đất quá rộng và bằng phẳng", "Vì có quá nhiều nhà máy", "Vì núi non hiểm trở, chật hẹp"], correctAnswer: "Vì núi non hiểm trở, chật hẹp", explanation: "Hoa Lư có địa hình núi non hiểm trở, chật hẹp, không thuận lợi cho việc phát triển đất nước lâu dài.", hint: "Hoa Lư trái ngược với Đại La rộng và bằng phẳng." },
        { id: "su-5-06", type: "multi", difficulty: "medium", question: "Vì sao vua Lý Thái Tổ chọn thành Đại La làm kinh đô?", options: ["Là vùng đất trung tâm đất nước", "Núi non hiểm trở", "Đất rộng lại bằng phẳng", "Dân cư không sợ ngập vì lũ lụt", "Đất chật hẹp, khó đi lại", "Muôn vật tốt tươi, phong phú"], correctAnswer: ["Là vùng đất trung tâm đất nước", "Đất rộng lại bằng phẳng", "Dân cư không sợ ngập vì lũ lụt", "Muôn vật tốt tươi, phong phú"], explanation: "Núi non hiểm trở và chật hẹp là đặc điểm của Hoa Lư, không phải của Đại La.", hint: "Có 4 ý đúng. Hai ý còn lại nói về Hoa Lư." },
        { id: "su-5-07", type: "multiple-choice", difficulty: "medium", question: "Ngày 16 - 7 - 1999, Hà Nội được UNESCO trao tặng danh hiệu gì?", options: ["Thành phố vì hòa bình", "Thành phố đáng sống", "Thành phố hoa phượng đỏ", "Thành phố ngàn hoa"], correctAnswer: "Thành phố vì hòa bình", explanation: "Hà Nội được UNESCO trao tặng danh hiệu “Thành phố vì hòa bình”.", hint: "Danh hiệu nói về điều trái ngược với chiến tranh." },
        { id: "su-5-08", type: "match", difficulty: "medium", question: "Hà Nội là trung tâm của đất nước về nhiều mặt. Nối mỗi mặt với lí do.", rows: ["Trung tâm chính trị", "Trung tâm kinh tế", "Trung tâm giáo dục", "Trung tâm văn hóa"], choices: ["Có nhiều trường đại học, viện nghiên cứu.", "Là nơi đặt trụ sở làm việc của các cơ quan Trung ương.", "Có nhiều di tích lịch sử - văn hóa nhất cả nước.", "Có nhiều nhà máy, khu công nghệ cao, ngân hàng."], correctAnswer: ["Là nơi đặt trụ sở làm việc của các cơ quan Trung ương.", "Có nhiều nhà máy, khu công nghệ cao, ngân hàng.", "Có nhiều trường đại học, viện nghiên cứu.", "Có nhiều di tích lịch sử - văn hóa nhất cả nước."], explanation: "Chính trị có cơ quan Trung ương, kinh tế có nhà máy và ngân hàng, giáo dục có trường đại học, văn hóa có di tích.", hint: "Nhà máy và ngân hàng thuộc về kinh tế." },
        { id: "su-5-09", type: "multiple-choice", difficulty: "hard", question: "Thứ tự thời gian nào đúng?", options: ["Bác Hồ đọc Tuyên ngôn Độc lập → Dời đô về Đại La → Hoàng Diệu chống Pháp", "Hoàng Diệu chống Pháp → Dời đô về Đại La → Bác Hồ đọc Tuyên ngôn Độc lập", "Dời đô về Đại La → Hoàng Diệu chống Pháp → Bác Hồ đọc Tuyên ngôn Độc lập", "Dời đô về Đại La → Bác Hồ đọc Tuyên ngôn Độc lập → Hoàng Diệu chống Pháp"], correctAnswer: "Dời đô về Đại La → Hoàng Diệu chống Pháp → Bác Hồ đọc Tuyên ngôn Độc lập", explanation: "Dời đô năm 1010, Hoàng Diệu chống Pháp năm 1882, Bác Hồ đọc Tuyên ngôn Độc lập năm 1945.", hint: "Nhớ lại ba năm: 1010, 1882, 1945." },
        { id: "su-5-10", type: "true-false", difficulty: "hard", question: "Chọn Đúng hoặc Sai cho mỗi thông tin về Thăng Long – Hà Nội.", rows: ["Vua Lý Thái Tổ đổi tên thành Đại La là Thăng Long.", "Hoa Lư thuộc thành phố Hà Nội ngày nay.", "Thăng Long là kinh đô của các triều đại Lý, Trần, Hậu Lê.", "Ngày nay, Hà Nội là Thủ đô của nước ta."], correctAnswer: ["Đúng", "Sai", "Đúng", "Đúng"], explanation: "Hoa Lư thuộc tỉnh Ninh Bình. Thành Đại La mới là nơi thuộc thành phố Hà Nội ngày nay.", hint: "Chỉ có 1 ý sai." }
      ]
    },
    {
      id: "su-6", name: "Văn Miếu – Quốc Tử Giám", icon: "book", color: "#EF4444", desc: "Truyền thống hiếu học và giữ gìn di tích",
      notes: [
        { question: "Câu 2. Văn Miếu - Quốc Tử Giám là biểu tượng cho truyền thống gì của dân tộc Việt Nam?", answer: ["Truyền thống hiếu học."] },
        { question: "Câu 17. Các tấm bia đá ở Văn Miếu - Quốc Tử Giám có ý nghĩa gì?", answer: [
          "Ở Văn Miếu - Quốc Tử Giám có 82 tấm bia đá khắc tên những người đỗ Tiến sĩ thời Hậu Lê và thời Mạc.",
          "Việc dựng bia ghi danh những người đỗ đạt nhằm khuyến khích tinh thần hiếu học trong nhân dân."
        ] },
        { question: "Câu 21. Theo em, cần làm gì để giữ gìn và phát huy giá trị của khu di tích Văn Miếu - Quốc Tử Giám?", answer: [
          "Tăng cường quảng bá về khu di tích Văn Miếu - Quốc Tử Giám trên các báo, đài, sách,... để nhiều người trên thế giới biết đến.",
          "Tổ chức các cuộc thi giới thiệu về khu di tích Văn Miếu - Quốc Tử Giám trên các trang mạng xã hội (facebook, tiktok,...) để tuyên truyền việc giữ gìn và phát huy giá trị của khu di tích đến với các bạn trẻ nhiều hơn,..."
        ] }
      ],
      questions: [
        { id: "su-6-01", type: "multiple-choice", skill: "Đề cương câu 2", difficulty: "medium", question: "Văn Miếu - Quốc Tử Giám là biểu tượng cho truyền thống gì của dân tộc Việt Nam?", options: ["Truyền thống yêu nước", "Truyền thống anh hùng", "Truyền thống yêu quê hương", "Truyền thống hiếu học"], correctAnswer: "Truyền thống hiếu học", explanation: "Văn Miếu - Quốc Tử Giám là biểu tượng cho truyền thống hiếu học.", hint: "Nơi đây ghi tên những người đỗ Tiến sĩ." },
        { id: "su-6-02", type: "fill", skill: "Đề cương câu 17", difficulty: "easy", question: "Điền từ thích hợp vào chỗ trống.", passage: "Ở Văn Miếu - Quốc Tử Giám có 82 (1) khắc tên những người đỗ Tiến sĩ thời (2) và thời Mạc. Việc dựng bia ghi danh những người (3) nhằm khuyến khích tinh thần (4) trong nhân dân.", choices: ["Hậu Lê", "tấm bia đá", "hiếu học", "đỗ đạt"], correctAnswer: ["tấm bia đá", "Hậu Lê", "đỗ đạt", "hiếu học"], explanation: "82 tấm bia đá khắc tên những người đỗ Tiến sĩ thời Hậu Lê và thời Mạc, để khuyến khích tinh thần hiếu học.", hint: "Sau số 82 là một đồ vật. Sau chữ \"thời\" là tên một triều đại." },
        { id: "su-6-03", type: "input", difficulty: "easy", question: "Ở Văn Miếu - Quốc Tử Giám có bao nhiêu tấm bia đá khắc tên những người đỗ Tiến sĩ?", correctAnswer: "82", explanation: "Có 82 tấm bia đá khắc tên những người đỗ Tiến sĩ.", hint: "Số này lớn hơn 80 và nhỏ hơn 85." },
        { id: "su-6-04", type: "multiple-choice", difficulty: "easy", question: "Khu di tích Văn Miếu - Quốc Tử Giám nằm ở đâu?", options: ["Thành phố Đà Nẵng", "Thành phố Huế", "Thành phố Hà Nội", "Tỉnh Ninh Bình"], correctAnswer: "Thành phố Hà Nội", explanation: "Văn Miếu - Quốc Tử Giám là khu di tích ở Thủ đô Hà Nội.", hint: "Đây là một di tích ở Thủ đô." },
        { id: "su-6-05", type: "multiple-choice", difficulty: "easy", question: "Các tấm bia đá ở Văn Miếu - Quốc Tử Giám khắc tên ai?", options: ["Các vị Vua Hùng", "Những người đỗ Tiến sĩ", "Những người thợ xây thành", "Các dân tộc ở nước ta"], correctAnswer: "Những người đỗ Tiến sĩ", explanation: "Bia đá khắc tên những người đỗ Tiến sĩ.", hint: "Đó là những người học rất giỏi." },
        { id: "su-6-06", type: "multiple-choice", difficulty: "medium", question: "Dựng bia ghi danh những người đỗ đạt nhằm mục đích gì?", options: ["Khuyến khích tinh thần hiếu học", "Trang trí cho đẹp", "Chỉ đường cho khách tham quan", "Đánh dấu ranh giới kinh đô"], correctAnswer: "Khuyến khích tinh thần hiếu học", explanation: "Việc dựng bia nhằm khuyến khích tinh thần hiếu học trong nhân dân.", hint: "Nhìn thấy tên người học giỏi, em muốn làm gì?" },
        { id: "su-6-07", type: "multiple-choice", difficulty: "medium", question: "Những người có tên trên 82 tấm bia đá đỗ Tiến sĩ vào thời nào?", options: ["Thời Lý và thời Trần", "Thời Vua Hùng", "Thời nay", "Thời Hậu Lê và thời Mạc"], correctAnswer: "Thời Hậu Lê và thời Mạc", explanation: "82 tấm bia khắc tên những người đỗ Tiến sĩ thời Hậu Lê và thời Mạc.", hint: "Có một thời bắt đầu bằng chữ M." },
        { id: "su-6-08", type: "multi", difficulty: "medium", question: "Cần làm gì để giữ gìn và phát huy giá trị của khu di tích Văn Miếu - Quốc Tử Giám?", options: ["Quảng bá về khu di tích trên báo, đài, sách", "Khắc tên mình lên bia đá", "Tổ chức các cuộc thi giới thiệu về khu di tích", "Không cho ai vào tham quan", "Tuyên truyền việc giữ gìn khu di tích đến các bạn trẻ"], correctAnswer: ["Quảng bá về khu di tích trên báo, đài, sách", "Tổ chức các cuộc thi giới thiệu về khu di tích", "Tuyên truyền việc giữ gìn khu di tích đến các bạn trẻ"], explanation: "Khắc tên lên bia làm hỏng di tích. Không cho ai tham quan thì không phát huy được giá trị của di tích.", hint: "Có 3 ý đúng." },
        { id: "su-6-09", type: "multiple-choice", difficulty: "hard", question: "Đi tham quan Văn Miếu, em thấy một bạn định trèo lên bia đá. Em nên làm gì?", options: ["Trèo lên cùng bạn", "Chụp ảnh rồi cười bạn", "Nhắc bạn không trèo để giữ gìn di tích", "Coi như không thấy"], correctAnswer: "Nhắc bạn không trèo để giữ gìn di tích", explanation: "Ai cũng có thể góp phần giữ gìn di tích, bắt đầu từ việc nhắc nhau cư xử đúng.", hint: "Chọn việc giúp bảo vệ bia đá." },
        { id: "su-6-10", type: "true-false", difficulty: "hard", question: "Chọn Đúng hoặc Sai cho mỗi thông tin về Văn Miếu - Quốc Tử Giám.", rows: ["Nơi đây là biểu tượng cho truyền thống hiếu học của dân tộc.", "Nơi đây có 28 tấm bia đá khắc tên những người đỗ Tiến sĩ.", "Chỉ người lớn mới cần giữ gìn khu di tích.", "Việc dựng bia nhằm khuyến khích tinh thần hiếu học trong nhân dân."], correctAnswer: ["Đúng", "Sai", "Sai", "Đúng"], explanation: "Có 82 tấm bia đá, không phải 28. Ai cũng cần giữ gìn khu di tích.", hint: "Xem kĩ con số ở ý thứ hai." }
      ]
    }
  ],
  exams: [
    { id: "su-de-1", title: "Trắc nghiệm trong đề cương — Câu 1 đến 18", semester: 1, duration: 35, questionIds: ["su-1-01", "su-6-01", "su-2-01", "su-2-02", "su-3-01", "su-1-02", "su-3-02", "su-1-03", "su-2-03", "su-4-01", "su-4-02", "su-2-04", "su-4-03", "su-5-01", "su-3-03", "su-5-02", "su-6-02", "su-4-04"] },
    { id: "su-de-2", title: "Đề ôn học kỳ 1 — Đề 1", semester: 1, duration: 25, questionIds: ["su-1-06", "su-1-07", "su-2-05", "su-2-08", "su-3-04", "su-3-10", "su-4-07", "su-4-09", "su-5-06", "su-5-09", "su-6-06", "su-6-10"] },
    { id: "su-de-3", title: "Đề ôn học kỳ 1 — Đề 2", semester: 1, duration: 25, questionIds: ["su-1-09", "su-1-10", "su-2-07", "su-2-10", "su-3-07", "su-3-09", "su-4-06", "su-4-08", "su-5-05", "su-5-08", "su-6-07", "su-6-08"] }
  ]
});
