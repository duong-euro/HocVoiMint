# Decision Log

| ID | Decision | Options Considered | Chosen Option | Why | Impact | Date | Owner |
|----|----------|--------------------|---------------|-----|--------|------|-------|
| D-01 | Tech stack | React, Vue, Vanilla JS | Vanilla JS | Đơn giản nhất, không cần build tool, mở file là chạy | Toàn bộ architecture | 2026-05-01 | Kiro |
| D-02 | Hosting | Vercel, Netlify, GitHub Pages | GitHub Pages | Miễn phí, tích hợp sẵn với GitHub repo, đủ cho static site | Deployment | 2026-05-01 | duong-euro |
| D-03 | Lưu tiến độ | localStorage, IndexedDB, Backend | Session only + localStorage cho theme | MVP không cần persistence, giữ đơn giản. Theme lưu localStorage với graceful fallback | Data persistence | 2026-05-01 | Kiro |
| D-04 | Font chữ | Baloo 2 + Comic Neue, Fredoka + Nunito, Nunito only | Nunito (cả heading + body) | Baloo 2 và Comic Neue không hỗ trợ tiếng Việt đầy đủ. Fredoka cũng bị lỗi. Nunito bo tròn, thân thiện, Vietnamese OK | Typography toàn app | 2026-05-01 | Kiro |
| D-05 | Design style | Glassmorphism, Neumorphism, Claymorphism, Flat | Claymorphism | ui-ux-pro-max recommend cho children's/education app. Soft 3D, playful, chunky — phù hợp trẻ em | UI toàn app | 2026-05-01 | Kiro |
| D-06 | Color palette | Indigo (#4F46E5), Blue (#3B82F6), Teal | Blue (#3B82F6) primary + warm background (#FEF7ED) | User yêu cầu không dùng tím gradient SaaS. Blue ấm hơn, kết hợp nền kem tạo cảm giác thân thiện | Colors toàn app | 2026-05-01 | Kiro |
| D-07 | File structure | Single HTML file, Multi-file | Multi-file (HTML + CSS + JS riêng) | Single file quá lớn, tool gặp lỗi khi ghi. Multi-file dễ maintain, dễ đọc | Project structure | 2026-05-01 | Kiro |
| D-08 | Dark mode | Có, Không (anti-pattern cho kids app) | Có | Design system khuyên avoid dark mode cho kids app, nhưng user yêu cầu rõ ràng → ưu tiên yêu cầu user | Theme system | 2026-05-01 | Kiro |
| D-09 | Tên app | Vui học Toán 3, Học Với Mint | Học Với Mint | User yêu cầu đổi tên | Branding | 2026-05-01 | duong-euro |
| D-10 | Lưu tiến độ trên thiết bị (thay phần "Session only" của D-03) | Session only, localStorage | localStorage | Tiến độ mất khi tải lại trang trong khi tổng số bài vẫn được giữ, gây số liệu mâu thuẫn. Lưu hồ sơ, tiến độ và câu hỏi đã nhập; số liệu "hôm nay" đặt lại khi sang ngày mới | Data persistence | 2026-12-28 | duong-euro |
| D-11 | Khi nào một bài được tính hoàn thành | Làm xong là đạt, đúng ít nhất 50% | Đúng ít nhất 50% số câu của bài đó trong lượt luyện chủ đề | Trước đây làm sai hết vẫn tính là xong. Mốc 50% trùng với mốc "Khá tốt" ở màn hình kết quả | Hành trình, gợi ý bài tiếp theo | 2026-12-28 | duong-euro |
| D-12 | Mở rộng sang nhiều môn, bắt đầu với đề cương HK1 Tin học 4 và Công nghệ 4 | Chỉ nhập câu hỏi vào môn Toán, tách thành app riêng, nhiều môn trong một app | Nhiều môn trong một app | Đề cương có nhiều câu tự luận nên mỗi bài gồm phần tự trả lời rồi xem đáp án, sau đó mới luyện câu hỏi. Mỗi môn là một lần gọi `addCourse()` | Data layer, trang chủ, màn hình Học, Tiến bộ | 2026-12-28 | duong-euro |
| D-13 | Phần nghe của Tiếng Anh 4 | File ghi âm, giọng đọc có sẵn của trình duyệt | Giọng đọc có sẵn của trình duyệt | Không cần file âm thanh hay server. Máy không có giọng tiếng Anh thì hiện lời nhắn và lời bài nghe để bố mẹ đọc. App không chấm phần nói, bé nghe mẫu rồi nói theo | Màn hình học, làm bài, `data-english4.js` | 2026-12-29 | duong-euro |
| D-14 | Đề cương Lịch sử và Địa lí 4 có câu đánh dấu nhiều ý, đúng/sai, nối cột, điền từ | Đổi hết thành chọn một đáp án, thêm dạng câu mới | Thêm bốn dạng `multi`, `true-false`, `match`, `fill` | Bé luyện đúng dạng trong đề cương. Phải đúng hết các ý mới tính đúng cả câu. Câu tự luận vẫn học bằng cách tự trả lời rồi xem đáp án | Làm bài, kết quả, `data-history4.js` | 2026-12-30 | duong-euro |

## Notes
- D-04 trải qua 3 lần thay đổi: Comic Neue → Fredoka → Nunito, mỗi lần do phát hiện lỗi tiếng Việt
- D-08 là trường hợp yêu cầu user override khuyến nghị design system
