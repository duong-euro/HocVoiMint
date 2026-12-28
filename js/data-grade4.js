/* ============================================
   HỌC VỚI MINT — Đề cương học kỳ 1, khối lớp 4
   Tin học 4 và Công nghệ 4
   Cấu trúc: xem addCourse() trong data.js
   notes: câu hỏi đề cương và đáp án; extra = phần đề cương không ghi đáp án, app bổ sung
   ============================================ */

addCourse({
  id: "tin-4", grade: 4, name: "Tin học 4",
  topics: [
    {
      id: "tin-1", name: "Phần cứng và phần mềm", icon: "monitor", color: "#3B82F6", desc: "Phần cứng, phần mềm và cách dùng máy an toàn",
      notes: [
        { question: "Kể tên một số phần cứng của máy tính.", answer: [
          "Phần cứng là những bộ phận của máy tính mà em nhận ra được qua hình dạng.",
          "Ví dụ: chuột, bàn phím, màn hình, ổ đĩa, máy in, loa."
        ] },
        { question: "Phần mềm là gì? Cho ví dụ.", answer: [
          "Phần mềm là những ứng dụng như trò chơi, phần mềm trình chiếu.",
          "Em không nhìn thấy phần mềm vì chúng không có hình dạng, chỉ thấy kết quả hoạt động của chúng thông qua phần cứng."
        ] },
        { question: "Phần cứng và phần mềm có mối quan hệ như thế nào?", answer: [
          "Phần mềm được lưu trữ trong phần cứng và điều khiển phần cứng hoạt động.",
          "Máy tính cần có cả phần cứng và phần mềm để làm việc."
        ] },
        { question: "Nêu quy tắc dùng máy tính để an toàn cho phần cứng và phần mềm.", answer: [
          "Thao tác cẩn thận, nhẹ tay và thực hiện quy tắc an toàn về điện.",
          "Tắt máy tính đúng cách để không làm hỏng phần cứng và phần mềm.",
          "Không tùy tiện dùng Internet hoặc phần mềm chưa được phép để tránh nhiễm virus máy tính."
        ] }
      ],
      questions: [
        { id: "tin-1-01", type: "multiple-choice", difficulty: "easy", question: "Đâu là phần cứng của máy tính?", options: ["PowerPoint", "Scratch 3", "Bàn phím", "Trò chơi trên máy tính"], correctAnswer: "Bàn phím", explanation: "Bàn phím có hình dạng, em nhìn thấy và chạm vào được nên là phần cứng.", hint: "Phần cứng có hình dạng." },
        { id: "tin-1-02", type: "multiple-choice", difficulty: "easy", question: "Đâu là phần mềm?", options: ["Trò chơi đua xe trên máy tính", "Màn hình", "Loa", "Máy in"], correctAnswer: "Trò chơi đua xe trên máy tính", explanation: "Trò chơi là một ứng dụng, không có hình dạng nên là phần mềm.", hint: "Phần mềm là các ứng dụng." },
        { id: "tin-1-03", type: "multiple-choice", difficulty: "easy", question: "Nhóm nào chỉ gồm phần cứng?", options: ["Chuột, PowerPoint, loa", "Word, Scratch 3, trò chơi", "Màn hình, máy in, Word", "Chuột, màn hình, loa"], correctAnswer: "Chuột, màn hình, loa", explanation: "Chuột, màn hình và loa đều là các bộ phận có hình dạng.", hint: "Tìm nhóm không có ứng dụng nào." },
        { id: "tin-1-04", type: "multiple-choice", difficulty: "easy", question: "Máy tính cần có gì để làm việc?", options: ["Chỉ phần cứng", "Cả phần cứng và phần mềm", "Chỉ phần mềm", "Chỉ màn hình và loa"], correctAnswer: "Cả phần cứng và phần mềm", explanation: "Thiếu phần cứng hoặc phần mềm thì máy tính đều không làm việc được.", hint: "Hai thứ này luôn cần đến nhau." },
        { id: "tin-1-05", type: "multiple-choice", difficulty: "medium", question: "Phần mềm được lưu trữ ở đâu?", options: ["Trong dây điện", "Trong sách hướng dẫn", "Trong phần cứng", "Không cần lưu ở đâu cả"], correctAnswer: "Trong phần cứng", explanation: "Phần mềm được lưu trữ trong phần cứng, ví dụ như ổ đĩa.", hint: "Nghĩ đến ổ đĩa của máy tính." },
        { id: "tin-1-06", type: "multiple-choice", difficulty: "medium", question: "Câu nào đúng về phần cứng và phần mềm?", options: ["Phần mềm điều khiển phần cứng hoạt động", "Phần cứng và phần mềm không liên quan đến nhau", "Phần mềm có hình dạng như con chuột", "Máy tính chỉ cần có phần mềm"], correctAnswer: "Phần mềm điều khiển phần cứng hoạt động", explanation: "Phần mềm nằm trong phần cứng và điều khiển phần cứng hoạt động.", hint: "Cái nào ra lệnh cho cái nào?" },
        { id: "tin-1-07", type: "multiple-choice", difficulty: "medium", question: "Dùng máy tính xong, em nên làm gì?", options: ["Rút phích cắm khi máy đang chạy", "Chỉ tắt màn hình", "Gập mạnh máy lại", "Tắt máy tính đúng cách"], correctAnswer: "Tắt máy tính đúng cách", explanation: "Tắt máy đúng cách để không làm hỏng phần cứng và phần mềm.", hint: "Chọn cách an toàn nhất cho máy." },
        { id: "tin-1-08", type: "multiple-choice", difficulty: "medium", question: "Vì sao không nên tùy tiện dùng phần mềm chưa được phép?", options: ["Màn hình sẽ to ra", "Máy có thể bị nhiễm virus", "Bàn phím sẽ mất chữ", "Máy in sẽ hết giấy"], correctAnswer: "Máy có thể bị nhiễm virus", explanation: "Phần mềm không rõ nguồn gốc có thể mang theo virus máy tính.", hint: "Nghĩ đến thứ làm hỏng phần mềm trong máy." },
        { id: "tin-1-09", type: "multiple-choice", difficulty: "hard", question: "Khi em nghe nhạc trên máy tính, thứ nào là phần mềm?", options: ["Loa", "Tai nghe", "Ứng dụng phát nhạc", "Dây tai nghe"], correctAnswer: "Ứng dụng phát nhạc", explanation: "Ứng dụng phát nhạc là phần mềm. Nó điều khiển loa hoặc tai nghe là phần cứng.", hint: "Thứ nào không có hình dạng?" },
        { id: "tin-1-10", type: "multiple-choice", difficulty: "hard", question: "Việc nào có thể làm hỏng cả phần cứng và phần mềm?", options: ["Tắt máy không đúng cách", "Gõ phím nhẹ tay", "Dùng phần mềm được thầy cô cho phép", "Lau khô tay trước khi dùng máy"], correctAnswer: "Tắt máy không đúng cách", explanation: "Máy tính là thiết bị lưu trữ thông tin, tắt không đúng cách có thể gây hỏng cả hai.", hint: "Ba việc còn lại đều là việc nên làm." }
      ]
    },
    {
      id: "tin-2", name: "Gõ bàn phím 10 ngón", icon: "grid", color: "#8B5CF6", desc: "Lợi ích và cách gõ các hàng phím",
      notes: [
        { question: "Gõ 10 ngón đúng cách có lợi ích gì?", answer: [
          "Tiết kiệm thời gian và công sức.",
          "Bảo vệ sức khỏe."
        ] },
        { question: "Nêu cách gõ các hàng phím trên bàn phím.", answer: [
          "Bước 1: Đặt các ngón tay ở vị trí xuất phát trên hàng phím cơ sở.",
          "Bước 2: Vươn ngón tay để gõ phím mà ngón tay đó phụ trách.",
          "Bước 3: Gõ xong, đưa ngón tay trở về vị trí xuất phát trên hàng phím cơ sở."
        ] }
      ],
      questions: [
        { id: "tin-2-01", type: "multiple-choice", difficulty: "easy", question: "Khi bắt đầu gõ, em đặt các ngón tay ở hàng phím nào?", options: ["Hàng phím số", "Hàng phím trên", "Hàng phím dưới", "Hàng phím cơ sở"], correctAnswer: "Hàng phím cơ sở", explanation: "Vị trí xuất phát của các ngón tay là hàng phím cơ sở.", hint: "Đây là hàng có hai phím gai F và J." },
        { id: "tin-2-02", type: "multiple-choice", difficulty: "easy", question: "Gõ bàn phím đúng cách có lợi ích gì?", options: ["Làm màn hình sáng hơn", "Tiết kiệm thời gian và công sức", "Giúp máy không cần dùng điện", "Làm ổ đĩa rộng hơn"], correctAnswer: "Tiết kiệm thời gian và công sức", explanation: "Gõ đúng cách giúp em gõ nhanh và đỡ mỏi.", hint: "Nghĩ đến người gõ, không phải máy tính." },
        { id: "tin-2-03", type: "multiple-choice", difficulty: "easy", question: "Ngoài tiết kiệm thời gian, gõ đúng cách còn giúp em điều gì?", options: ["Máy không bị virus", "Có thêm phần mềm mới", "Bảo vệ sức khỏe", "Kết nối được Internet"], correctAnswer: "Bảo vệ sức khỏe", explanation: "Gõ đúng cách giúp em đỡ mỏi tay, bảo vệ sức khỏe.", hint: "Lợi ích này dành cho cơ thể em." },
        { id: "tin-2-04", type: "multiple-choice", difficulty: "easy", question: "Gõ 10 ngón nghĩa là gì?", options: ["Dùng cả mười ngón tay để gõ", "Chỉ gõ 10 phím", "Gõ mỗi phím 10 lần", "Gõ xong trong 10 giây"], correctAnswer: "Dùng cả mười ngón tay để gõ", explanation: "Mỗi ngón tay phụ trách một số phím, dùng cả mười ngón.", hint: "Em có bao nhiêu ngón tay?" },
        { id: "tin-2-05", type: "multiple-choice", difficulty: "medium", question: "Gõ xong một phím, em làm gì với ngón tay đó?", options: ["Để nguyên ở phím vừa gõ", "Nhấc hẳn tay khỏi bàn phím", "Chuyển sang cầm chuột", "Đưa về hàng phím cơ sở"], correctAnswer: "Đưa về hàng phím cơ sở", explanation: "Sau khi gõ, ngón tay trở về vị trí xuất phát trên hàng phím cơ sở.", hint: "Ngón tay trở về nhà của nó." },
        { id: "tin-2-06", type: "multiple-choice", difficulty: "medium", question: "Muốn gõ một phím ở hàng trên, em làm thế nào?", options: ["Dùng ngón trỏ cho mọi phím", "Vươn ngón tay phụ trách phím đó", "Dời cả hai bàn tay lên hàng trên", "Xoay bàn phím lại"], correctAnswer: "Vươn ngón tay phụ trách phím đó", explanation: "Mỗi ngón phụ trách một số phím, em chỉ cần vươn đúng ngón đó.", hint: "Các ngón khác vẫn ở hàng cơ sở." },
        { id: "tin-2-07", type: "multiple-choice", difficulty: "medium", question: "Hàng phím cơ sở có các phím nào?", options: ["Q, W, E, R, T, Y, U, I, O, P", "Z, X, C, V, B, N, M", "A, S, D, F, G, H, J, K, L", "1, 2, 3, 4, 5, 6, 7, 8, 9, 0"], correctAnswer: "A, S, D, F, G, H, J, K, L", explanation: "Hàng cơ sở bắt đầu bằng phím A và có hai phím gai F, J.", hint: "Tìm hàng có phím F và J." },
        { id: "tin-2-08", type: "input", difficulty: "medium", question: "Cách gõ một phím trong đề cương có mấy bước?", correctAnswer: "3", explanation: "Ba bước: đặt tay ở hàng cơ sở, vươn ngón gõ phím, đưa ngón trở về.", hint: "Đặt tay, gõ, rồi trở về." },
        { id: "tin-2-09", type: "multiple-choice", difficulty: "hard", question: "Thứ tự nào đúng khi gõ một phím?", options: ["Đặt tay ở hàng cơ sở → Vươn ngón gõ phím → Đưa ngón trở về", "Vươn ngón gõ phím → Đặt tay ở hàng cơ sở → Đưa ngón trở về", "Đưa ngón trở về → Vươn ngón gõ phím → Đặt tay ở hàng cơ sở", "Đặt tay ở hàng cơ sở → Đưa ngón trở về → Vươn ngón gõ phím"], correctAnswer: "Đặt tay ở hàng cơ sở → Vươn ngón gõ phím → Đưa ngón trở về", explanation: "Đặt tay đúng chỗ trước, gõ phím, rồi đưa ngón tay về vị trí xuất phát.", hint: "Việc đầu tiên là đặt tay đúng chỗ." },
        { id: "tin-2-10", type: "multiple-choice", difficulty: "hard", question: "An gõ xong phím T rồi để nguyên ngón tay ở đó. An quên việc gì?", options: ["Đặt tay ở hàng cơ sở lúc đầu", "Vươn ngón tay để gõ phím", "Nhấn phím Enter", "Đưa ngón tay về vị trí xuất phát"], correctAnswer: "Đưa ngón tay về vị trí xuất phát", explanation: "Bước 3 là đưa ngón tay trở về hàng phím cơ sở.", hint: "An đã làm bước 1 và bước 2 rồi." }
      ]
    },
    {
      id: "tin-3", name: "Thông tin trên trang web", icon: "globe", color: "#10B981", desc: "Các loại thông tin và tác hại của trang web lạ",
      notes: [
        { question: "Nêu tác hại khi truy cập trang web lạ, không phù hợp.", answer: [
          "Có nguy cơ suy nghĩ lệch lạc.",
          "Có thể bị lừa đảo, dụ dỗ, bắt nạt.",
          "Lãng phí thời gian."
        ] },
        { question: "Trên trang web thường có các loại thông tin nào?", answer: [
          "Văn bản, hình ảnh, âm thanh, video và siêu liên kết."
        ] }
      ],
      questions: [
        { id: "tin-3-01", type: "multiple-choice", difficulty: "easy", question: "Trang web thường có những loại thông tin nào?", options: ["Chỉ có văn bản", "Văn bản, hình ảnh, âm thanh, video, siêu liên kết", "Chỉ có hình ảnh", "Chỉ có âm thanh và video"], correctAnswer: "Văn bản, hình ảnh, âm thanh, video, siêu liên kết", explanation: "Trang web có thể có đủ năm loại thông tin này.", hint: "Có tất cả năm loại." },
        { id: "tin-3-02", type: "multiple-choice", difficulty: "easy", question: "Gặp trang web không phù hợp lứa tuổi, em nên làm gì?", options: ["Xem tiếp cho biết", "Gửi cho bạn cùng xem", "Đóng lại và báo cho người lớn", "Nhập tên và địa chỉ nhà vào đó"], correctAnswer: "Đóng lại và báo cho người lớn", explanation: "Em không nên xem trang web không phù hợp. Hãy nhờ bố mẹ, thầy cô giúp.", hint: "Ai có thể giúp em?" },
        { id: "tin-3-03", type: "multiple-choice", difficulty: "easy", question: "Bài hát phát trên trang web là loại thông tin nào?", options: ["Âm thanh", "Văn bản", "Hình ảnh", "Siêu liên kết"], correctAnswer: "Âm thanh", explanation: "Em nghe được bài hát nên đó là âm thanh.", hint: "Em nhận biết bằng tai." },
        { id: "tin-3-04", type: "multiple-choice", difficulty: "easy", question: "Bức ảnh con mèo trên trang web là loại thông tin nào?", options: ["Âm thanh", "Văn bản", "Video", "Hình ảnh"], correctAnswer: "Hình ảnh", explanation: "Bức ảnh là thông tin dạng hình ảnh.", hint: "Bức ảnh này đứng yên và không có tiếng." },
        { id: "tin-3-05", type: "multiple-choice", difficulty: "medium", question: "Nháy chuột vào siêu liên kết thì điều gì xảy ra?", options: ["Máy tính tắt", "Mở ra một nội dung hoặc trang web khác", "Trang web bị xóa", "Bàn phím bị khóa"], correctAnswer: "Mở ra một nội dung hoặc trang web khác", explanation: "Siêu liên kết dẫn em đến nội dung hoặc trang web khác.", hint: "Siêu liên kết giống như một cánh cửa." },
        { id: "tin-3-06", type: "multiple-choice", difficulty: "medium", question: "Đâu KHÔNG phải là tác hại khi xem trang web không phù hợp?", options: ["Bị lừa đảo, dụ dỗ", "Bị bắt nạt", "Học được kiến thức bổ ích", "Lãng phí thời gian"], correctAnswer: "Học được kiến thức bổ ích", explanation: "Trang web không phù hợp không mang lại kiến thức bổ ích.", hint: "Tìm điều tốt trong bốn đáp án." },
        { id: "tin-3-07", type: "multiple-choice", difficulty: "medium", question: "Xem trang web không phù hợp lứa tuổi có thể khiến em thế nào?", options: ["Suy nghĩ lệch lạc", "Học giỏi hơn", "Khỏe mạnh hơn", "Gõ phím nhanh hơn"], correctAnswer: "Suy nghĩ lệch lạc", explanation: "Đó là một trong những nguy cơ khi xem trang web không phù hợp.", hint: "Đây là một điều không tốt." },
        { id: "tin-3-08", type: "multiple-choice", difficulty: "medium", question: "Khi đưa chuột vào siêu liên kết, con trỏ thường có hình gì?", options: ["Đồng hồ cát", "Cái kéo", "Ngôi sao", "Bàn tay"], correctAnswer: "Bàn tay", explanation: "Con trỏ chuột đổi thành hình bàn tay khi ở trên siêu liên kết.", hint: "Hình này như đang chỉ cho em bấm vào." },
        { id: "tin-3-09", type: "input", difficulty: "hard", question: "Một trang web có bài viết, hai bức ảnh và một đoạn video. Trang đó có mấy loại thông tin?", correctAnswer: "3", explanation: "Có 3 loại: văn bản, hình ảnh và video. Hai bức ảnh vẫn là một loại.", hint: "Đếm số loại, không đếm số bức ảnh." },
        { id: "tin-3-10", type: "multiple-choice", difficulty: "hard", question: "Trang web lạ báo em trúng thưởng và hỏi mật khẩu. Đây là nguy cơ gì?", options: ["Hỏng bàn phím", "Bị lừa đảo", "Hết dung lượng ổ đĩa", "Mờ màn hình"], correctAnswer: "Bị lừa đảo", explanation: "Trang lạ hứa quà để lấy thông tin của em là lừa đảo. Đừng nhập gì, hãy báo người lớn.", hint: "Người ta đang muốn lấy thứ gì của em?" }
      ]
    },
    {
      id: "tin-4", name: "Tìm kiếm thông tin trên Internet", icon: "search", color: "#F59E0B", desc: "Bốn bước tìm kiếm bằng từ khóa",
      notes: [
        { question: "Nêu các bước tìm kiếm thông tin trên Internet.", answer: [
          "Bước 1: Xác định từ khóa cần tìm kiếm.",
          "Bước 2: Mở trình duyệt và gõ địa chỉ của máy tìm kiếm.",
          "Bước 3: Gõ từ khóa vào ô tìm kiếm rồi nhấn phím Enter. Trang web hiện danh sách các siêu liên kết.",
          "Bước 4: Nháy chuột vào một siêu liên kết để xem thông tin chi tiết."
        ] }
      ],
      questions: [
        { id: "tin-4-01", type: "multiple-choice", difficulty: "easy", question: "Việc đầu tiên khi tìm kiếm thông tin là gì?", options: ["Nháy vào một siêu liên kết", "Nhấn phím Enter", "Xác định từ khóa", "Đóng trình duyệt"], correctAnswer: "Xác định từ khóa", explanation: "Em cần biết mình tìm gì trước, tức là xác định từ khóa.", hint: "Em phải biết mình muốn tìm gì." },
        { id: "tin-4-02", type: "multiple-choice", difficulty: "easy", question: "Gõ từ khóa xong, em nhấn phím nào để tìm?", options: ["Enter", "Delete", "Esc", "Caps Lock"], correctAnswer: "Enter", explanation: "Nhấn phím Enter để máy tìm kiếm bắt đầu tìm.", hint: "Phím này cũng dùng để xuống dòng." },
        { id: "tin-4-03", type: "multiple-choice", difficulty: "easy", question: "Em gõ từ khóa vào đâu?", options: ["Thùng rác", "Màn hình nền", "Tên thư mục", "Ô tìm kiếm"], correctAnswer: "Ô tìm kiếm", explanation: "Từ khóa được gõ vào ô tìm kiếm của máy tìm kiếm.", hint: "Tên của nó nói lên công dụng." },
        { id: "tin-4-04", type: "multiple-choice", difficulty: "easy", question: "Đâu là một máy tìm kiếm?", options: ["Word", "Google", "PowerPoint", "Scratch 3"], correctAnswer: "Google", explanation: "Google là máy tìm kiếm thông tin trên Internet.", hint: "Ba đáp án còn lại không dùng để tìm tin trên Internet." },
        { id: "tin-4-05", type: "multiple-choice", difficulty: "medium", question: "Sau khi nhấn Enter, trang web hiện ra gì?", options: ["Một thư mục trống", "Bảng chọn phông chữ", "Danh sách các siêu liên kết", "Các tệp trong máy tính"], correctAnswer: "Danh sách các siêu liên kết", explanation: "Kết quả tìm kiếm là danh sách các siêu liên kết.", hint: "Em sẽ nháy chuột vào một trong số đó." },
        { id: "tin-4-06", type: "multiple-choice", difficulty: "medium", question: "Có danh sách kết quả rồi, muốn xem chi tiết em làm gì?", options: ["Nháy chuột vào một siêu liên kết", "Gõ lại địa chỉ máy tìm kiếm", "Nhấn phím Delete", "Đóng trình duyệt"], correctAnswer: "Nháy chuột vào một siêu liên kết", explanation: "Nháy vào siêu liên kết để mở trang có thông tin chi tiết.", hint: "Đây là bước 4." },
        { id: "tin-4-07", type: "multiple-choice", difficulty: "medium", question: "Em muốn tìm hình ảnh hoa sen. Từ khóa nào phù hợp nhất?", options: ["hình ảnh", "hoa", "đẹp nhất", "hình ảnh hoa sen"], correctAnswer: "hình ảnh hoa sen", explanation: "Từ khóa càng rõ ý thì kết quả càng đúng.", hint: "Chọn từ khóa nói đủ điều em cần." },
        { id: "tin-4-08", type: "input", difficulty: "medium", question: "Tìm kiếm thông tin trong đề cương có mấy bước?", correctAnswer: "4", explanation: "Bốn bước: xác định từ khóa, mở máy tìm kiếm, gõ từ khóa và nhấn Enter, chọn siêu liên kết.", hint: "Bước cuối cùng là nháy vào siêu liên kết." },
        { id: "tin-4-09", type: "multiple-choice", difficulty: "hard", question: "Thứ tự nào đúng khi tìm kiếm thông tin?", options: ["Mở máy tìm kiếm → Chọn siêu liên kết → Xác định từ khóa → Gõ từ khóa, nhấn Enter", "Xác định từ khóa → Mở máy tìm kiếm → Gõ từ khóa, nhấn Enter → Chọn siêu liên kết", "Chọn siêu liên kết → Xác định từ khóa → Mở máy tìm kiếm → Gõ từ khóa, nhấn Enter", "Xác định từ khóa → Gõ từ khóa, nhấn Enter → Chọn siêu liên kết → Mở máy tìm kiếm"], correctAnswer: "Xác định từ khóa → Mở máy tìm kiếm → Gõ từ khóa, nhấn Enter → Chọn siêu liên kết", explanation: "Phải mở máy tìm kiếm thì mới gõ được từ khóa và chọn kết quả.", hint: "Chọn siêu liên kết là bước cuối cùng." },
        { id: "tin-4-10", type: "multiple-choice", difficulty: "hard", question: "Kết quả tìm kiếm không đúng điều em cần. Em nên làm gì?", options: ["Mở hết mọi trang, kể cả trang lạ", "Nhấn Enter thật nhiều lần", "Đổi từ khóa rõ hơn rồi tìm lại", "Tắt máy tính"], correctAnswer: "Đổi từ khóa rõ hơn rồi tìm lại", explanation: "Từ khóa rõ hơn giúp máy tìm kiếm cho kết quả đúng hơn.", hint: "Xem lại bước 1." }
      ]
    },
    {
      id: "tin-5", name: "Tệp và thư mục", icon: "folder", color: "#EC4899", desc: "Tạo, sao chép, di chuyển, đổi tên, xóa",
      notes: [
        { question: "Nêu lệnh để tạo thư mục, sao chép, di chuyển, đổi tên và xóa.", answer: [
          "Tạo thư mục: New folder",
          "Sao chép: Copy rồi Paste, hoặc Copy to",
          "Di chuyển: Move to",
          "Đổi tên: Rename",
          "Xóa: Delete"
        ] },
        { question: "Làm thế nào để tạo một tệp mới?", extra: true, answer: [
          "Mở phần mềm, ví dụ Word, soạn nội dung rồi chọn File → Save.",
          "Chọn thư mục, đặt tên tệp rồi nhấn Save."
        ] },
        { question: "Xóa nhầm tệp hoặc thư mục có tác hại gì?", extra: true, answer: [
          "Mất thông tin, mất bài đã làm.",
          "Tốn thời gian và công sức để làm lại.",
          "Vì vậy cần kiểm tra kỹ trước khi xóa."
        ] }
      ],
      questions: [
        { id: "tin-5-01", type: "multiple-choice", difficulty: "easy", question: "Muốn xóa một tệp, em chọn lệnh nào?", options: ["Delete", "Rename", "Copy", "New folder"], correctAnswer: "Delete", explanation: "Delete nghĩa là xóa.", hint: "Trên bàn phím cũng có phím này." },
        { id: "tin-5-02", type: "multiple-choice", difficulty: "easy", question: "Lệnh Rename dùng để làm gì?", options: ["Xóa", "Sao chép", "Di chuyển", "Đổi tên"], correctAnswer: "Đổi tên", explanation: "Rename nghĩa là đổi tên.", hint: "Name nghĩa là tên." },
        { id: "tin-5-03", type: "multiple-choice", difficulty: "easy", question: "Muốn tạo thư mục mới, em chọn lệnh nào?", options: ["Delete", "New folder", "Move to", "Paste"], correctAnswer: "New folder", explanation: "New folder nghĩa là thư mục mới.", hint: "New nghĩa là mới." },
        { id: "tin-5-04", type: "multiple-choice", difficulty: "easy", question: "Lệnh nào dùng để di chuyển tệp?", options: ["Copy to", "Rename", "Move to", "Delete"], correctAnswer: "Move to", explanation: "Move to nghĩa là di chuyển đến.", hint: "Move nghĩa là di chuyển." },
        { id: "tin-5-05", type: "multiple-choice", difficulty: "medium", question: "Để sao chép tệp sang thư mục khác, em dùng hai lệnh nào?", options: ["Copy rồi Paste", "Delete rồi Paste", "Rename rồi Copy", "New folder rồi Delete"], correctAnswer: "Copy rồi Paste", explanation: "Copy để sao chép, sau đó Paste để dán vào thư mục mới.", hint: "Sao chép rồi dán." },
        { id: "tin-5-06", type: "multiple-choice", difficulty: "medium", question: "Sau khi dùng Copy to, tệp ban đầu thế nào?", options: ["Bị xóa", "Bị đổi tên", "Chuyển sang chỗ mới", "Vẫn ở chỗ cũ"], correctAnswer: "Vẫn ở chỗ cũ", explanation: "Sao chép tạo thêm một bản mới, tệp cũ vẫn còn.", hint: "Sao chép khác với di chuyển." },
        { id: "tin-5-07", type: "multiple-choice", difficulty: "medium", question: "Sau khi dùng Move to, tệp nằm ở đâu?", options: ["Chỉ ở thư mục cũ", "Chỉ ở thư mục mới", "Ở cả hai thư mục", "Trong thùng rác"], correctAnswer: "Chỉ ở thư mục mới", explanation: "Di chuyển đưa tệp sang thư mục mới, thư mục cũ không còn tệp đó.", hint: "Giống như em chuyển quyển sách sang ngăn khác." },
        { id: "tin-5-08", type: "multiple-choice", difficulty: "medium", question: "Xóa nhầm tệp bài tập có thể gây hậu quả gì?", options: ["Máy tính nặng hơn", "Màn hình nhỏ lại", "Mất bài, tốn công làm lại", "Bàn phím bị hỏng"], correctAnswer: "Mất bài, tốn công làm lại", explanation: "Xóa nhầm làm mất thông tin và tốn thời gian làm lại.", hint: "Bài tập của em sẽ ra sao?" },
        { id: "tin-5-09", type: "multiple-choice", difficulty: "hard", question: "Em muốn có bài vẽ ở cả hai thư mục. Em dùng lệnh nào?", options: ["Copy to", "Move to", "Rename", "Delete"], correctAnswer: "Copy to", explanation: "Copy to tạo thêm một bản, nên cả hai thư mục đều có bài vẽ.", hint: "Lệnh nào giữ lại tệp cũ?" },
        { id: "tin-5-10", type: "multiple-choice", difficulty: "hard", question: "Trước khi xóa một thư mục, em nên làm gì?", options: ["Đổi tên thư mục đó", "Tắt màn hình", "Tạo thêm một thư mục trống", "Kiểm tra bên trong có tệp cần giữ không"], correctAnswer: "Kiểm tra bên trong có tệp cần giữ không", explanation: "Xóa thư mục là xóa cả các tệp bên trong, nên cần kiểm tra trước.", hint: "Trong thư mục có thể có gì?" }
      ]
    },
    {
      id: "tin-6", name: "Phần mềm miễn phí và trả phí", icon: "star", color: "#6366F1", desc: "Khái niệm và ví dụ",
      notes: [
        { question: "Phần mềm miễn phí là gì? Cho ví dụ.", answer: [
          "Là phần mềm được tác giả cho phép sử dụng miễn phí.",
          "Ví dụ: Kiran’s Typing Tutor, Scratch 3, Bé Tô Màu."
        ] },
        { question: "Phần mềm không miễn phí là gì? Cho ví dụ.", answer: [
          "Là phần mềm phải trả phí mới được sử dụng.",
          "Ví dụ: PowerPoint, Word."
        ] }
      ],
      questions: [
        { id: "tin-6-01", type: "multiple-choice", difficulty: "easy", question: "Phần mềm miễn phí là gì?", options: ["Phần mềm phải trả phí mới được dùng", "Phần mềm được tác giả cho dùng không mất tiền", "Phần mềm đã bị hỏng", "Phần mềm chỉ dùng được một lần"], correctAnswer: "Phần mềm được tác giả cho dùng không mất tiền", explanation: "Phần mềm miễn phí được tác giả cho phép sử dụng miễn phí.", hint: "Miễn phí nghĩa là không mất tiền." },
        { id: "tin-6-02", type: "multiple-choice", difficulty: "easy", question: "Phần mềm nào là phần mềm miễn phí?", options: ["Word", "PowerPoint", "Scratch 3", "Excel"], correctAnswer: "Scratch 3", explanation: "Scratch 3 được tác giả cho phép dùng miễn phí.", hint: "Phần mềm này có chú mèo màu cam." },
        { id: "tin-6-03", type: "multiple-choice", difficulty: "easy", question: "Phần mềm nào phải trả phí?", options: ["PowerPoint", "Scratch 3", "Kiran’s Typing Tutor", "Bé Tô Màu"], correctAnswer: "PowerPoint", explanation: "PowerPoint là phần mềm phải trả phí mới được sử dụng.", hint: "Phần mềm này dùng để làm bài trình chiếu." },
        { id: "tin-6-04", type: "multiple-choice", difficulty: "easy", question: "Phần mềm miễn phí nào giúp em luyện gõ bàn phím?", options: ["Scratch 3", "Bé Tô Màu", "Word", "Kiran’s Typing Tutor"], correctAnswer: "Kiran’s Typing Tutor", explanation: "Kiran’s Typing Tutor là phần mềm luyện gõ miễn phí.", hint: "Typing nghĩa là gõ phím." },
        { id: "tin-6-05", type: "multiple-choice", difficulty: "medium", question: "Nhóm nào chỉ gồm phần mềm miễn phí?", options: ["Word, Scratch 3", "Scratch 3, Bé Tô Màu", "PowerPoint, Word", "Bé Tô Màu, PowerPoint"], correctAnswer: "Scratch 3, Bé Tô Màu", explanation: "Scratch 3 và Bé Tô Màu đều miễn phí.", hint: "Loại các nhóm có Word hoặc PowerPoint." },
        { id: "tin-6-06", type: "multiple-choice", difficulty: "medium", question: "Nhóm nào chỉ gồm phần mềm không miễn phí?", options: ["Word, Bé Tô Màu", "Scratch 3, PowerPoint", "Word, PowerPoint", "Kiran’s Typing Tutor, Scratch 3"], correctAnswer: "Word, PowerPoint", explanation: "Word và PowerPoint đều phải trả phí.", hint: "Loại các nhóm có phần mềm miễn phí." },
        { id: "tin-6-07", type: "multiple-choice", difficulty: "medium", question: "Muốn dùng phần mềm không miễn phí, em và bố mẹ cần làm gì?", options: ["Trả phí để được sử dụng", "Chép lén từ máy người khác", "Tải bản bẻ khóa trên mạng", "Không cần làm gì"], correctAnswer: "Trả phí để được sử dụng", explanation: "Phải trả phí mới được sử dụng phần mềm không miễn phí.", hint: "Không miễn phí nghĩa là mất tiền." },
        { id: "tin-6-08", type: "multiple-choice", difficulty: "medium", question: "Ai cho phép mọi người dùng phần mềm miễn phí?", options: ["Người bán máy tính", "Bất kỳ ai trên mạng", "Người dùng đầu tiên", "Tác giả của phần mềm"], correctAnswer: "Tác giả của phần mềm", explanation: "Tác giả làm ra phần mềm nên có quyền cho phép.", hint: "Ai đã làm ra phần mềm?" },
        { id: "tin-6-09", type: "multiple-choice", difficulty: "hard", question: "Nam chép lén một phần mềm trả phí để dùng. Việc đó đúng hay sai?", options: ["Đúng, vì tiết kiệm tiền", "Sai, vì chưa được phép của tác giả", "Đúng, vì phần mềm nào cũng miễn phí", "Đúng, nếu không ai biết"], correctAnswer: "Sai, vì chưa được phép của tác giả", explanation: "Phần mềm trả phí chỉ được dùng khi đã trả phí.", hint: "Nam đã xin phép tác giả chưa?" },
        { id: "tin-6-10", type: "multiple-choice", difficulty: "hard", question: "Em muốn tô màu tranh mà không mất tiền mua phần mềm. Em chọn phần mềm nào?", options: ["Word", "PowerPoint", "Bé Tô Màu", "Kiran’s Typing Tutor"], correctAnswer: "Bé Tô Màu", explanation: "Bé Tô Màu miễn phí và đúng với việc tô màu.", hint: "Cần vừa miễn phí, vừa đúng việc." }
      ]
    },
    {
      id: "tin-7", name: "Soạn thảo văn bản", icon: "edit", color: "#EF4444", desc: "Gõ Telex, định dạng, chèn hình, lưu bài",
      notes: [
        { question: "Gõ kiểu Telex: để có chữ â, ô, ê, đ, ă, ơ, ư em gõ gì?", answer: [
          "â: aa · ô: oo · ê: ee · đ: dd",
          "ă: aw · ơ: ow · ư: uw"
        ] },
        { question: "Gõ kiểu Telex: để có dấu thanh em gõ phím nào?", answer: [
          "Sắc: s · Huyền: f · Hỏi: r · Ngã: x · Nặng: j"
        ] },
        { question: "Kể tên các nút lệnh định dạng văn bản.", answer: [
          "Phông chữ và cỡ chữ.",
          "Kiểu chữ: B là chữ đậm, I là chữ nghiêng, U là gạch chân.",
          "Màu chữ.",
          "Công cụ gạch đầu dòng."
        ] },
        { question: "Làm thế nào để tìm thông tin đưa vào bài?", answer: [
          "Dùng máy tìm kiếm, nhập từ khóa và chọn thông tin phù hợp để đưa vào bài."
        ] },
        { question: "Làm thế nào để chèn hình và lưu bài?", answer: [
          "Chèn hình: Insert → Picture",
          "Lưu bài: File → Save hoặc Save As, hoặc nhấn Ctrl + S, rồi chọn thư mục."
        ] },
        { question: "Phần thực hành em cần luyện gì?", answer: [
          "Gõ một đoạn văn bản có dấu theo kiểu Telex.",
          "Định dạng văn bản, tìm thông tin, chèn hình và lưu bài vào đúng thư mục."
        ] }
      ],
      questions: [
        { id: "tin-7-01", type: "multiple-choice", difficulty: "easy", question: "Gõ kiểu Telex, muốn có chữ â em gõ gì?", options: ["aa", "aw", "ee", "oo"], correctAnswer: "aa", explanation: "Gõ aa để có chữ â.", hint: "Gõ chữ a hai lần." },
        { id: "tin-7-02", type: "multiple-choice", difficulty: "easy", question: "Gõ kiểu Telex, muốn có chữ đ em gõ gì?", options: ["dw", "ds", "dj", "dd"], correctAnswer: "dd", explanation: "Gõ dd để có chữ đ.", hint: "Gõ chữ d hai lần." },
        { id: "tin-7-03", type: "multiple-choice", difficulty: "easy", question: "Gõ kiểu Telex, phím nào cho dấu sắc?", options: ["f", "s", "r", "x"], correctAnswer: "s", explanation: "Phím s cho dấu sắc.", hint: "Chữ cái đầu của từ “sắc”." },
        { id: "tin-7-04", type: "multiple-choice", difficulty: "easy", question: "Nút B dùng để làm gì?", options: ["Làm chữ nghiêng", "Gạch chân chữ", "Làm chữ đậm", "Đổi màu chữ"], correctAnswer: "Làm chữ đậm", explanation: "B là chữ đậm, I là chữ nghiêng, U là gạch chân.", hint: "Nút này làm nét chữ dày hơn." },
        { id: "tin-7-05", type: "multiple-choice", difficulty: "medium", question: "Gõ kiểu Telex, phím nào cho dấu huyền?", options: ["f", "s", "j", "r"], correctAnswer: "f", explanation: "Phím f cho dấu huyền.", hint: "s là sắc, r là hỏi, j là nặng." },
        { id: "tin-7-06", type: "multiple-choice", difficulty: "medium", question: "Tổ hợp phím nào dùng để lưu bài?", options: ["Ctrl + C", "Ctrl + V", "Ctrl + P", "Ctrl + S"], correctAnswer: "Ctrl + S", explanation: "Ctrl + S dùng để lưu, S là chữ đầu của Save.", hint: "Lưu trong tiếng Anh là Save." },
        { id: "tin-7-07", type: "multiple-choice", difficulty: "medium", question: "Để chèn hình vào bài, em chọn lệnh nào?", options: ["File → Save", "Insert → Picture", "File → Print", "Home → Font"], correctAnswer: "Insert → Picture", explanation: "Insert là chèn, Picture là hình ảnh.", hint: "Picture nghĩa là hình ảnh." },
        { id: "tin-7-08", type: "multiple-choice", difficulty: "medium", question: "Gõ kiểu Telex, muốn có chữ ư em gõ gì?", options: ["uu", "ow", "uw", "aw"], correctAnswer: "uw", explanation: "Gõ uw để có chữ ư.", hint: "Chữ ư, ơ, ă đều cần phím w." },
        { id: "tin-7-09", type: "multiple-choice", difficulty: "hard", question: "Gõ kiểu Telex, em gõ gì để có từ “sữa”?", options: ["suwax", "suwas", "suuax", "suwar"], correctAnswer: "suwax", explanation: "uw cho chữ ư, x cho dấu ngã. Gõ suwax được “sữa”.", hint: "Từ này có chữ ư và dấu ngã." },
        { id: "tin-7-10", type: "multiple-choice", difficulty: "hard", question: "Gõ kiểu Telex “Vieetj Nam” thì được gì?", options: ["Viết Nam", "Viêt Nam", "Viễt Nam", "Việt Nam"], correctAnswer: "Việt Nam", explanation: "ee cho chữ ê, j cho dấu nặng.", hint: "Phím j cho dấu gì?" }
      ]
    }
  ],
  exams: [
    { id: "tin-de-1", title: "Đề ôn học kỳ 1 — Đề 1", semester: 1, duration: 20, questionIds: ["tin-1-01", "tin-1-06", "tin-2-05", "tin-3-01", "tin-4-01", "tin-4-09", "tin-5-05", "tin-6-02", "tin-7-01", "tin-7-06"] },
    { id: "tin-de-2", title: "Đề ôn học kỳ 1 — Đề 2", semester: 1, duration: 20, questionIds: ["tin-1-03", "tin-2-09", "tin-3-02", "tin-3-06", "tin-4-06", "tin-5-01", "tin-5-09", "tin-6-05", "tin-7-03", "tin-7-09"] }
  ]
});

addCourse({
  id: "cong-nghe-4", grade: 4, name: "Công nghệ 4",
  topics: [
    {
      id: "cn-1", name: "Lợi ích của hoa, cây cảnh", icon: "sprout", color: "#10B981", desc: "Lợi ích đối với đời sống, làm sạch không khí",
      notes: [
        { question: "Nêu các lợi ích của hoa, cây cảnh đối với đời sống.", answer: [
          "Trang trí nhà ở, trường học, nơi làm việc, khu vui chơi, đường phố.",
          "Làm sạch không khí, cung cấp oxygen cho con người.",
          "Thể hiện tình cảm.",
          "Làm thuốc chữa bệnh, làm nước hoa.",
          "Rèn luyện sức khỏe, yêu thiên nhiên, mang lại niềm vui.",
          "Mang lại lợi ích kinh tế."
        ] },
        { question: "Kể tên một số cây có khả năng làm sạch không khí.", answer: [
          "Cây phát lộc, cây ngọc ngân, cây nha đam, cây lan ý, cây lưỡi hổ, cây vạn niên thanh."
        ] },
        { question: "Hoa, cây cảnh giúp làm sạch không khí như thế nào?", answer: [
          "Hấp thụ một số loại khí có mùi hôi và khí độc.",
          "Mang lại bầu không khí trong lành, tươi mát."
        ] }
      ],
      questions: [
        { id: "cn-1-01", type: "multiple-choice", difficulty: "easy", question: "Hoa, cây cảnh cung cấp khí nào cho con người?", options: ["Khí độc", "Oxygen", "Khói bụi", "Khí có mùi hôi"], correctAnswer: "Oxygen", explanation: "Cây xanh cung cấp oxygen cho con người.", hint: "Đây là khí em cần để thở." },
        { id: "cn-1-02", type: "multiple-choice", difficulty: "easy", question: "Đặt chậu hoa đẹp ở phòng khách chủ yếu để làm gì?", options: ["Che mưa", "Làm đồ chơi", "Trang trí", "Làm nước uống"], correctAnswer: "Trang trí", explanation: "Hoa, cây cảnh dùng để trang trí nhà ở.", hint: "Phòng khách sẽ trông thế nào?" },
        { id: "cn-1-03", type: "multiple-choice", difficulty: "easy", question: "Theo đề cương, cây nào có khả năng làm sạch không khí?", options: ["Cây lưỡi hổ", "Cây hoa giấy", "Cây quất", "Cây hoa đào"], correctAnswer: "Cây lưỡi hổ", explanation: "Cây lưỡi hổ nằm trong nhóm cây giúp làm sạch không khí.", hint: "Lá cây này dài và dựng đứng." },
        { id: "cn-1-04", type: "multiple-choice", difficulty: "easy", question: "Đâu là một lợi ích của hoa, cây cảnh?", options: ["Gây ô nhiễm không khí", "Làm hỏng nhà cửa", "Gây tiếng ồn", "Làm nước hoa"], correctAnswer: "Làm nước hoa", explanation: "Một số loài hoa được dùng để làm nước hoa.", hint: "Tìm điều có ích." },
        { id: "cn-1-05", type: "multiple-choice", difficulty: "medium", question: "Hoa, cây cảnh làm sạch không khí bằng cách nào?", options: ["Thổi bụi ra ngoài cửa sổ", "Hấp thụ khí độc và khí có mùi hôi", "Tạo ra nhiều khói", "Làm không khí nóng lên"], correctAnswer: "Hấp thụ khí độc và khí có mùi hôi", explanation: "Cây hấp thụ một số khí độc và khí có mùi hôi, giúp không khí trong lành.", hint: "Cây hút vào những thứ không tốt." },
        { id: "cn-1-06", type: "multiple-choice", difficulty: "medium", question: "Theo đề cương, nhóm cây nào giúp làm sạch không khí?", options: ["Hoa đào, hoa mai, quất cảnh", "Hoa giấy, mào gà, vạn thọ", "Lan ý, lưỡi hổ, nha đam", "Hoa sen, hoa cúc, thược dược"], correctAnswer: "Lan ý, lưỡi hổ, nha đam", explanation: "Lan ý, lưỡi hổ và nha đam đều nằm trong nhóm cây này.", hint: "Tìm nhóm có cây lưỡi hổ." },
        { id: "cn-1-07", type: "multiple-choice", difficulty: "medium", question: "Em tặng hoa cho cô giáo ngày 20 tháng 11. Đó là lợi ích nào của hoa?", options: ["Thể hiện tình cảm", "Làm thuốc chữa bệnh", "Làm nước hoa", "Làm sạch không khí"], correctAnswer: "Thể hiện tình cảm", explanation: "Tặng hoa là cách thể hiện tình cảm.", hint: "Em muốn nói gì với cô qua bó hoa?" },
        { id: "cn-1-08", type: "multiple-choice", difficulty: "medium", question: "Chăm sóc cây cảnh mỗi ngày giúp em điều gì?", options: ["Không cần học bài", "Không cần ăn sáng", "Làm bẩn không khí", "Rèn luyện sức khỏe, yêu thiên nhiên"], correctAnswer: "Rèn luyện sức khỏe, yêu thiên nhiên", explanation: "Chăm cây giúp em vận động, yêu thiên nhiên và thấy vui.", hint: "Nghĩ đến điều tốt cho em." },
        { id: "cn-1-09", type: "multiple-choice", difficulty: "hard", question: "Người dân trồng hoa để bán dịp Tết. Đó là lợi ích nào?", options: ["Làm thuốc chữa bệnh", "Lợi ích kinh tế", "Làm sạch không khí", "Làm nước hoa"], correctAnswer: "Lợi ích kinh tế", explanation: "Bán hoa có thu nhập, đó là lợi ích kinh tế.", hint: "Bán hoa thì thu được gì?" },
        { id: "cn-1-10", type: "multiple-choice", difficulty: "hard", question: "Đâu KHÔNG phải là lợi ích của hoa, cây cảnh?", options: ["Làm thuốc chữa bệnh", "Trang trí đường phố", "Làm tăng khí độc trong nhà", "Cung cấp oxygen"], correctAnswer: "Làm tăng khí độc trong nhà", explanation: "Một số hoa, cây cảnh giúp hấp thụ khí độc chứ không làm tăng.", hint: "Tìm điều có hại." }
      ]
    },
    {
      id: "cn-2", name: "Một số loại hoa quen thuộc", icon: "star", color: "#EC4899", desc: "Hoa hồng, đào, mai, sen và hoa ngày Tết",
      notes: [
        { question: "Nêu đặc điểm của cây hoa hồng.", answer: [
          "Lá màu xanh, mép lá có hình răng cưa.",
          "Hoa có nhiều màu sắc (đỏ, xanh, vàng, hồng, đen, trắng), mọc đơn lẻ hoặc thành chùm.",
          "Thân cây có gai."
        ] },
        { question: "Nêu đặc điểm của cây hoa đào.", answer: [
          "Trồng phổ biến ở miền Bắc, nở vào mùa xuân.",
          "Hoa thường có màu đỏ, màu trắng hoặc màu hồng nhạt."
        ] },
        { question: "Nêu đặc điểm của cây hoa mai.", answer: [
          "Trồng phổ biến ở miền Nam, nở vào mùa xuân.",
          "Hoa thường có màu vàng, màu trắng."
        ] },
        { question: "Nêu đặc điểm của cây hoa sen.", answer: [
          "Sống dưới nước, hoa nở vào mùa hè.",
          "Cánh hoa thường có màu hồng, màu trắng, màu vàng. Nhị hoa màu vàng."
        ] },
        { question: "Kể tên một số loài hoa trồng trong dịp Tết ở mỗi miền.", answer: [
          "Miền Bắc: hoa đào, quất cảnh, hoa thủy tiên, hoa thược dược, hoa cúc.",
          "Miền Trung: hoa mai, hoa cúc, hoa vạn thọ, hoa giấy.",
          "Miền Nam: hoa mai vàng, hoa cúc mâm xôi, hoa vạn thọ, hoa mào gà, hoa giấy."
        ] }
      ],
      questions: [
        { id: "cn-2-01", type: "multiple-choice", difficulty: "easy", question: "Hoa nào sống dưới nước?", options: ["Hoa sen", "Hoa hồng", "Hoa mai", "Hoa đào"], correctAnswer: "Hoa sen", explanation: "Cây hoa sen sống dưới nước.", hint: "Em thường thấy hoa này trong ao, hồ." },
        { id: "cn-2-02", type: "multiple-choice", difficulty: "easy", question: "Thân có gai, mép lá hình răng cưa là đặc điểm của cây nào?", options: ["Cây hoa sen", "Cây hoa mai", "Cây hoa đào", "Cây hoa hồng"], correctAnswer: "Cây hoa hồng", explanation: "Cây hoa hồng có thân gai, mép lá hình răng cưa.", hint: "Cầm cành hoa này phải cẩn thận kẻo đau tay." },
        { id: "cn-2-03", type: "multiple-choice", difficulty: "easy", question: "Cây hoa đào được trồng phổ biến ở đâu?", options: ["Miền Nam", "Miền Bắc", "Miền Trung", "Tây Nguyên"], correctAnswer: "Miền Bắc", explanation: "Cây hoa đào trồng phổ biến ở miền Bắc.", hint: "Đây là hoa ngày Tết ở Hà Nội." },
        { id: "cn-2-04", type: "multiple-choice", difficulty: "easy", question: "Cây hoa mai nở vào mùa nào?", options: ["Mùa hè", "Mùa thu", "Mùa xuân", "Mùa đông"], correctAnswer: "Mùa xuân", explanation: "Hoa mai nở vào mùa xuân, đúng dịp Tết.", hint: "Tết Nguyên đán vào mùa nào?" },
        { id: "cn-2-05", type: "multiple-choice", difficulty: "medium", question: "Cây hoa sen nở vào mùa nào?", options: ["Mùa hè", "Mùa xuân", "Mùa thu", "Mùa đông"], correctAnswer: "Mùa hè", explanation: "Hoa sen nở vào mùa hè.", hint: "Lúc em được nghỉ dài." },
        { id: "cn-2-06", type: "multiple-choice", difficulty: "medium", question: "Hoa nào trồng phổ biến ở miền Nam, thường màu vàng, nở vào mùa xuân?", options: ["Hoa đào", "Hoa sen", "Hoa hồng", "Hoa mai"], correctAnswer: "Hoa mai", explanation: "Đó là đặc điểm của hoa mai.", hint: "Đây là hoa ngày Tết ở miền Nam." },
        { id: "cn-2-07", type: "multiple-choice", difficulty: "medium", question: "Mép lá của cây hoa hồng có hình gì?", options: ["Tròn nhẵn", "Hình răng cưa", "Hình ngôi sao", "Hình trái tim"], correctAnswer: "Hình răng cưa", explanation: "Lá hoa hồng màu xanh, mép lá hình răng cưa.", hint: "Giống như lưỡi cưa." },
        { id: "cn-2-08", type: "multiple-choice", difficulty: "medium", question: "Nhị của hoa sen có màu gì?", options: ["Màu xanh dương", "Màu đen", "Màu vàng", "Màu tím"], correctAnswer: "Màu vàng", explanation: "Nhị hoa sen có màu vàng.", hint: "Nhớ câu “lại chen nhị…”." },
        { id: "cn-2-09", type: "multiple-choice", difficulty: "hard", question: "Theo đề cương, nhóm nào thường có trong dịp Tết ở miền Bắc?", options: ["Hoa đào, quất cảnh, thủy tiên", "Mai vàng, cúc mâm xôi, mào gà", "Hoa giấy, mào gà, mai vàng", "Hoa sen, hoa giấy, mào gà"], correctAnswer: "Hoa đào, quất cảnh, thủy tiên", explanation: "Hoa đào, quất cảnh và thủy tiên là hoa, cây Tết ở miền Bắc.", hint: "Tìm nhóm có hoa đào." },
        { id: "cn-2-10", type: "multiple-choice", difficulty: "hard", question: "Hoa đào và hoa mai giống nhau ở điểm nào?", options: ["Đều sống dưới nước", "Đều có thân nhiều gai", "Đều nở vào mùa hè", "Đều nở vào mùa xuân"], correctAnswer: "Đều nở vào mùa xuân", explanation: "Hoa đào ở miền Bắc, hoa mai ở miền Nam, cùng nở vào mùa xuân.", hint: "Cả hai đều là hoa ngày Tết." }
      ]
    },
    {
      id: "cn-3", name: "Chậu, giá thể và dụng cụ", icon: "shapes", color: "#F59E0B", desc: "Các loại chậu, giá thể và dụng cụ trồng cây",
      notes: [
        { question: "Nêu đặc điểm của chậu gốm, sứ.", answer: [
          "Bền, đẹp, giữ ẩm tốt, có nhiều hoa văn trang trí.",
          "Nhưng nặng và dễ vỡ khi va đập mạnh."
        ] },
        { question: "Nêu đặc điểm của chậu nhựa.", answer: [
          "Nhẹ, bền, không lo bị vỡ, giá rẻ, nhiều màu sắc.",
          "Nhưng giữ ẩm kém hơn chậu gốm sứ, dễ giòn và phai màu nếu để ngoài nắng lâu."
        ] },
        { question: "Nêu đặc điểm của chậu xi măng.", answer: [
          "Rất chắc chắn, bền, chịu được thời tiết khắc nghiệt, giá hợp lý.",
          "Nhưng rất nặng, khó di chuyển và không đẹp bằng chậu sứ."
        ] },
        { question: "Tất cả các loại chậu trồng cây đều cần có gì?", answer: [
          "Lỗ thoát nước ở đáy chậu."
        ] },
        { question: "Kể tên những loại giá thể thường dùng.", answer: [
          "Đất trộn (đất phù sa, đất thịt nhẹ), xơ dừa, trấu hun, mùn cưa, than bùn, hoặc trộn nhiều loại với nhau.",
          "Giá thể giúp giữ ẩm, thoáng khí và cung cấp dinh dưỡng cho cây."
        ] },
        { question: "Nêu công dụng của một số dụng cụ trồng hoa, cây cảnh.", extra: true, answer: [
          "Xẻng nhỏ: xúc đất, xúc giá thể.",
          "Bình tưới: tưới nước cho cây.",
          "Găng tay: bảo vệ đôi tay.",
          "Kéo: cắt tỉa cành, lá."
        ] }
      ],
      questions: [
        { id: "cn-3-01", type: "multiple-choice", difficulty: "easy", question: "Loại chậu nào nhẹ, không lo bị vỡ và giá rẻ?", options: ["Chậu gốm", "Chậu nhựa", "Chậu sứ", "Chậu xi măng"], correctAnswer: "Chậu nhựa", explanation: "Chậu nhựa nhẹ, bền, không lo vỡ và giá rẻ.", hint: "Vật liệu này cũng dùng để làm chai nước." },
        { id: "cn-3-02", type: "multiple-choice", difficulty: "easy", question: "Loại chậu nào đẹp, nhiều hoa văn nhưng dễ vỡ?", options: ["Chậu nhựa", "Chậu xi măng", "Chậu gốm, sứ", "Chậu làm từ vỏ chai nhựa"], correctAnswer: "Chậu gốm, sứ", explanation: "Chậu gốm, sứ đẹp, có nhiều hoa văn nhưng dễ vỡ khi va đập mạnh.", hint: "Giống như bát đĩa trong nhà." },
        { id: "cn-3-03", type: "multiple-choice", difficulty: "easy", question: "Đáy chậu trồng cây cần có gì?", options: ["Lỗ thoát nước", "Nắp đậy kín", "Bánh xe", "Lớp kính"], correctAnswer: "Lỗ thoát nước", explanation: "Tất cả các loại chậu trồng cây đều cần lỗ thoát nước.", hint: "Để nước thừa chảy ra ngoài." },
        { id: "cn-3-04", type: "multiple-choice", difficulty: "easy", question: "Dụng cụ nào dùng để tưới cây?", options: ["Xẻng nhỏ", "Găng tay", "Kéo", "Bình tưới"], correctAnswer: "Bình tưới", explanation: "Bình tưới dùng để tưới nước cho cây.", hint: "Dụng cụ này đựng nước." },
        { id: "cn-3-05", type: "multiple-choice", difficulty: "medium", question: "Vật liệu nào dùng làm giá thể được?", options: ["Thủy tinh", "Xơ dừa", "Giấy bóng kính", "Túi ni lông"], correctAnswer: "Xơ dừa", explanation: "Xơ dừa là một loại giá thể thường dùng.", hint: "Vật liệu này lấy từ một loại quả." },
        { id: "cn-3-06", type: "multiple-choice", difficulty: "medium", question: "Nhược điểm của chậu xi măng là gì?", options: ["Dễ giòn khi để ngoài nắng", "Không chịu được mưa nắng", "Rất nặng, khó di chuyển", "Quá nhẹ, dễ bị gió thổi bay"], correctAnswer: "Rất nặng, khó di chuyển", explanation: "Chậu xi măng chắc chắn, chịu được thời tiết nhưng rất nặng.", hint: "Thử tưởng tượng em phải bê nó." },
        { id: "cn-3-07", type: "multiple-choice", difficulty: "medium", question: "Chậu nhựa để ngoài nắng lâu sẽ thế nào?", options: ["Dễ bị giòn và phai màu", "Nặng hơn trước", "Giữ ẩm tốt hơn", "Cứng như xi măng"], correctAnswer: "Dễ bị giòn và phai màu", explanation: "Nắng lâu làm chậu nhựa giòn và phai màu.", hint: "Nghĩ đến đồ nhựa cũ để ngoài sân." },
        { id: "cn-3-08", type: "multiple-choice", difficulty: "medium", question: "Giá thể có tác dụng gì với cây?", options: ["Thay cho ánh sáng", "Thay cho việc tưới nước", "Làm hoa đổi màu", "Giữ ẩm, thoáng khí, cung cấp dinh dưỡng"], correctAnswer: "Giữ ẩm, thoáng khí, cung cấp dinh dưỡng", explanation: "Giá thể giúp giữ ẩm, thoáng khí và cung cấp dinh dưỡng.", hint: "Rễ cây nằm trong giá thể." },
        { id: "cn-3-09", type: "multiple-choice", difficulty: "hard", question: "Nhóm nào gồm toàn vật liệu làm giá thể?", options: ["Xơ dừa, thủy tinh, trấu hun", "Xơ dừa, trấu hun, mùn cưa", "Than bùn, túi ni lông, mùn cưa", "Mùn cưa, giấy màu, than bùn"], correctAnswer: "Xơ dừa, trấu hun, mùn cưa", explanation: "Xơ dừa, trấu hun và mùn cưa đều là giá thể thường dùng.", hint: "Loại nhóm có thủy tinh, ni lông hoặc giấy màu." },
        { id: "cn-3-10", type: "multiple-choice", difficulty: "hard", question: "Nhà em hay dời chậu cây và sợ làm vỡ chậu. Em nên chọn loại nào?", options: ["Chậu gốm", "Chậu sứ", "Chậu nhựa", "Chậu xi măng"], correctAnswer: "Chậu nhựa", explanation: "Chậu nhựa nhẹ nên dễ dời, lại không lo bị vỡ.", hint: "Cần loại vừa nhẹ, vừa khó vỡ." }
      ]
    },
    {
      id: "cn-4", name: "Gieo hạt trong chậu", icon: "target", color: "#3B82F6", desc: "Bốn bước gieo hạt hoa, cây cảnh",
      notes: [
        { question: "Nêu các bước gieo hạt hoa, cây cảnh trong chậu.", answer: [
          "Bước 1: Chuẩn bị vật liệu, vật dụng, dụng cụ.",
          "Bước 2: Cho giá thể vào chậu.",
          "Bước 3: Gieo hạt.",
          "Bước 4: Tưới nước."
        ] },
        { question: "Phần thực hành em cần luyện gì?", answer: [
          "Biết cách sử dụng một số dụng cụ trồng hoa, cây cảnh.",
          "Thực hành gieo hạt trong chậu theo đủ 4 bước."
        ] }
      ],
      questions: [
        { id: "cn-4-01", type: "multiple-choice", difficulty: "easy", question: "Bước đầu tiên khi gieo hạt trong chậu là gì?", options: ["Chuẩn bị vật liệu, vật dụng, dụng cụ", "Gieo hạt", "Tưới nước", "Cho giá thể vào chậu"], correctAnswer: "Chuẩn bị vật liệu, vật dụng, dụng cụ", explanation: "Phải chuẩn bị đủ đồ dùng trước khi làm.", hint: "Chưa có đồ dùng thì chưa làm được." },
        { id: "cn-4-02", type: "multiple-choice", difficulty: "easy", question: "Bước cuối cùng khi gieo hạt trong chậu là gì?", options: ["Gieo hạt", "Cho giá thể vào chậu", "Chuẩn bị dụng cụ", "Tưới nước"], correctAnswer: "Tưới nước", explanation: "Gieo hạt xong thì tưới nước.", hint: "Hạt cần gì để nảy mầm?" },
        { id: "cn-4-03", type: "input", difficulty: "easy", question: "Gieo hạt trong chậu gồm mấy bước?", correctAnswer: "4", explanation: "Bốn bước: chuẩn bị, cho giá thể vào chậu, gieo hạt, tưới nước.", hint: "Bước cuối là tưới nước." },
        { id: "cn-4-04", type: "multiple-choice", difficulty: "easy", question: "Trước khi gieo hạt, em cho gì vào chậu?", options: ["Giấy màu", "Giá thể", "Cây đã lớn", "Nước đầy chậu"], correctAnswer: "Giá thể", explanation: "Hạt được gieo vào giá thể.", hint: "Hạt cần có chỗ để bám rễ." },
        { id: "cn-4-05", type: "multiple-choice", difficulty: "medium", question: "Cho giá thể vào chậu xong, em làm gì tiếp theo?", options: ["Tưới nước", "Chuẩn bị dụng cụ", "Gieo hạt", "Bỏ bớt chậu"], correctAnswer: "Gieo hạt", explanation: "Sau bước cho giá thể là bước gieo hạt.", hint: "Đây là bước 3." },
        { id: "cn-4-06", type: "multiple-choice", difficulty: "medium", question: "Bước 2 khi gieo hạt trong chậu là gì?", options: ["Cho giá thể vào chậu", "Gieo hạt", "Tưới nước", "Trồng cây con"], correctAnswer: "Cho giá thể vào chậu", explanation: "Chuẩn bị xong thì cho giá thể vào chậu.", hint: "Việc này ngay sau bước chuẩn bị." },
        { id: "cn-4-07", type: "multiple-choice", difficulty: "medium", question: "Dụng cụ nào giúp em xúc giá thể vào chậu?", options: ["Bình tưới", "Com-pa", "Bút màu", "Xẻng nhỏ"], correctAnswer: "Xẻng nhỏ", explanation: "Xẻng nhỏ dùng để xúc đất, xúc giá thể.", hint: "Dụng cụ này có cán và lưỡi xúc." },
        { id: "cn-4-08", type: "multiple-choice", difficulty: "medium", question: "Em nên tưới hạt vừa gieo như thế nào?", options: ["Dội nước thật mạnh", "Tưới nhẹ để hạt không bị trôi", "Tưới ngập cả chậu", "Không cần tưới"], correctAnswer: "Tưới nhẹ để hạt không bị trôi", explanation: "Tưới nhẹ giúp giá thể đủ ẩm mà hạt không bị trôi.", hint: "Hạt nhỏ và rất nhẹ." },
        { id: "cn-4-09", type: "multiple-choice", difficulty: "hard", question: "Thứ tự nào đúng khi gieo hạt trong chậu?", options: ["Chuẩn bị → Gieo hạt → Cho giá thể vào chậu → Tưới nước", "Cho giá thể vào chậu → Chuẩn bị → Tưới nước → Gieo hạt", "Chuẩn bị → Cho giá thể vào chậu → Gieo hạt → Tưới nước", "Tưới nước → Chuẩn bị → Cho giá thể vào chậu → Gieo hạt"], correctAnswer: "Chuẩn bị → Cho giá thể vào chậu → Gieo hạt → Tưới nước", explanation: "Có giá thể rồi mới gieo hạt, cuối cùng là tưới nước.", hint: "Đầu tiên là chuẩn bị, cuối cùng là tưới nước." },
        { id: "cn-4-10", type: "multiple-choice", difficulty: "hard", question: "Hoa bỏ hạt vào chậu trống rồi mới đổ giá thể vào. Hoa làm sai điều gì?", options: ["Phải cho giá thể vào trước khi gieo hạt", "Phải tưới nước trước khi chuẩn bị", "Không được dùng giá thể", "Phải dùng cây con thay cho hạt"], correctAnswer: "Phải cho giá thể vào trước khi gieo hạt", explanation: "Bước 2 là cho giá thể, bước 3 mới gieo hạt.", hint: "So với thứ tự 4 bước." }
      ]
    },
    {
      id: "cn-5", name: "Trồng cây trong chậu", icon: "award", color: "#8B5CF6", desc: "Năm bước trồng cây và phần thi thực hành",
      notes: [
        { question: "Nêu các bước trồng hoa, cây cảnh trong chậu.", answer: [
          "Bước 1: Chuẩn bị vật liệu, vật dụng và dụng cụ.",
          "Bước 2: Đậy bớt lỗ thoát nước.",
          "Bước 3: Cho giá thể vào chậu.",
          "Bước 4: Trồng cây.",
          "Bước 5: Tưới nước."
        ] },
        { question: "Em cần chuẩn bị gì cho phần thi thực hành?", answer: [
          "1 vỏ chai nhựa, kéo, com-pa, bút màu, giấy màu, các vật liệu trang trí.",
          "Đất, giá thể, cây cảnh hoặc cây hoa.",
          "Lưu ý: chậu không được làm sẵn ở nhà."
        ] }
      ],
      questions: [
        { id: "cn-5-01", type: "input", difficulty: "easy", question: "Trồng cây trong chậu gồm mấy bước?", correctAnswer: "5", explanation: "Năm bước: chuẩn bị, đậy bớt lỗ thoát nước, cho giá thể, trồng cây, tưới nước.", hint: "Nhiều hơn gieo hạt một bước." },
        { id: "cn-5-02", type: "multiple-choice", difficulty: "easy", question: "Bước đầu tiên khi trồng cây trong chậu là gì?", options: ["Trồng cây", "Đậy bớt lỗ thoát nước", "Tưới nước", "Chuẩn bị vật liệu, vật dụng và dụng cụ"], correctAnswer: "Chuẩn bị vật liệu, vật dụng và dụng cụ", explanation: "Luôn chuẩn bị đủ đồ dùng trước.", hint: "Giống bước đầu tiên khi gieo hạt." },
        { id: "cn-5-03", type: "multiple-choice", difficulty: "easy", question: "Bước cuối cùng khi trồng cây trong chậu là gì?", options: ["Trồng cây", "Tưới nước", "Cho giá thể vào chậu", "Đậy bớt lỗ thoát nước"], correctAnswer: "Tưới nước", explanation: "Trồng cây xong thì tưới nước.", hint: "Cây mới trồng cần gì?" },
        { id: "cn-5-04", type: "multiple-choice", difficulty: "easy", question: "Phần thi thực hành dùng vật nào để làm chậu tái chế?", options: ["Bát sứ", "Cốc thủy tinh", "Vỏ chai nhựa", "Chậu xi măng"], correctAnswer: "Vỏ chai nhựa", explanation: "Học sinh chuẩn bị một vỏ chai nhựa để làm chậu.", hint: "Vật này cắt được bằng kéo." },
        { id: "cn-5-05", type: "multiple-choice", difficulty: "medium", question: "Chuẩn bị xong, em làm gì tiếp theo khi trồng cây trong chậu?", options: ["Đậy bớt lỗ thoát nước", "Trồng cây", "Cho giá thể vào chậu", "Tưới nước"], correctAnswer: "Đậy bớt lỗ thoát nước", explanation: "Bước 2 là đậy bớt lỗ thoát nước.", hint: "Việc này làm khi chậu còn trống." },
        { id: "cn-5-06", type: "multiple-choice", difficulty: "medium", question: "Em trồng cây vào chậu ngay sau bước nào?", options: ["Tưới nước", "Chuẩn bị dụng cụ", "Đậy bớt lỗ thoát nước", "Cho giá thể vào chậu"], correctAnswer: "Cho giá thể vào chậu", explanation: "Bước 3 là cho giá thể, bước 4 là trồng cây.", hint: "Rễ cây cần nằm trong gì?" },
        { id: "cn-5-07", type: "multiple-choice", difficulty: "medium", question: "Vì sao chỉ đậy bớt mà không bịt kín lỗ thoát nước?", options: ["Để chậu nặng hơn", "Để nước thừa vẫn thoát ra được", "Để chậu nhiều màu hơn", "Để hạt rơi ra ngoài"], correctAnswer: "Để nước thừa vẫn thoát ra được", explanation: "Đậy bớt để giá thể không rơi ra, nhưng nước thừa vẫn cần thoát.", hint: "Đọc lại tên của cái lỗ." },
        { id: "cn-5-08", type: "multiple-choice", difficulty: "medium", question: "Bước nào có khi trồng cây mà không có khi gieo hạt?", options: ["Cho giá thể vào chậu", "Tưới nước", "Đậy bớt lỗ thoát nước", "Chuẩn bị dụng cụ"], correctAnswer: "Đậy bớt lỗ thoát nước", explanation: "Gieo hạt trong đề cương không có bước đậy bớt lỗ thoát nước.", hint: "So sánh bước 2 của hai cách." },
        { id: "cn-5-09", type: "multiple-choice", difficulty: "hard", question: "Thứ tự nào đúng khi trồng cây trong chậu?", options: ["Chuẩn bị → Đậy bớt lỗ → Cho giá thể → Trồng cây → Tưới nước", "Chuẩn bị → Cho giá thể → Đậy bớt lỗ → Trồng cây → Tưới nước", "Đậy bớt lỗ → Chuẩn bị → Trồng cây → Cho giá thể → Tưới nước", "Chuẩn bị → Đậy bớt lỗ → Trồng cây → Tưới nước → Cho giá thể"], correctAnswer: "Chuẩn bị → Đậy bớt lỗ → Cho giá thể → Trồng cây → Tưới nước", explanation: "Đậy bớt lỗ trước, rồi cho giá thể, trồng cây và tưới nước.", hint: "Đậy bớt lỗ là bước 2." },
        { id: "cn-5-10", type: "multiple-choice", difficulty: "hard", question: "Điều nào đúng về phần thi thực hành?", options: ["Chậu phải làm sẵn ở nhà", "Không cần mang cây hoặc hoa", "Phải mua chậu sứ mới", "Chậu không được làm sẵn ở nhà"], correctAnswer: "Chậu không được làm sẵn ở nhà", explanation: "Đề cương lưu ý chậu không được làm sẵn ở nhà.", hint: "Đọc lại phần lưu ý." }
      ]
    }
  ],
  exams: [
    { id: "cn-de-1", title: "Đề ôn học kỳ 1 — Đề 1", semester: 1, duration: 20, questionIds: ["cn-1-01", "cn-1-05", "cn-2-01", "cn-2-09", "cn-3-01", "cn-3-06", "cn-4-03", "cn-4-05", "cn-5-05", "cn-5-09"] },
    { id: "cn-de-2", title: "Đề ôn học kỳ 1 — Đề 2", semester: 1, duration: 20, questionIds: ["cn-1-03", "cn-1-09", "cn-2-02", "cn-2-06", "cn-3-03", "cn-3-09", "cn-4-02", "cn-4-09", "cn-5-06", "cn-5-08"] }
  ]
});
