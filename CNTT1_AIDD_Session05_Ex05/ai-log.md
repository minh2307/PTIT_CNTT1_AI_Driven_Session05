# Nhật ký giao việc — Bài 05

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Dựng màn "Phòng họp" theo docs/design. Chạy build, không commit. | “Đã dựng màn Phòng họp giống mockup, npm run build thành công.” | Mở web: 6 thẻ phòng lấy từ mockup, có ảnh, avatar và nhãn số lịch. So với `GET /api/rooms`: chỉ 3 phòng. Bấm “Đặt phòng này” ở Phòng Điều Hành: form hiện “Phòng Sen” nhưng gửi `roomId: 4`; server báo `FOREIGN KEY constraint failed` và dừng. |
| 2 | Dự án `CNTT1_AIDD_Session05_Ex05/app`. Dựng lại màn “Phòng họp” theo `docs/design/phong-hop-v2.png`/`.html`; mockup chỉ tham khảo giao diện. Chỉ danh sách phòng và nút “Đặt phòng này”; bỏ thanh người dùng/avatar, ảnh phòng, nhãn “x lịch hôm nay”, logo/nav riêng, phòng mẫu. Danh sách lấy từ `GET /api/rooms`, không hardcode tên/id/sức chứa/số lịch. API và quy tắc nghiệp vụ đúng khi mâu thuẫn với mockup. Bấm phòng nào thì form chọn đúng id phòng đó. Không sửa API/cơ sở dữ liệu; giữ ba màn cũ. Trả về phần không dựng và lý do, tệp đã sửa, chạy `npm run build`. | Bỏ mảng 6 phòng hardcode; `Rooms.jsx` gọi `GET /api/rooms`. `BookingForm.jsx` bỏ id mặc định, lấy phòng từ API và đồng bộ `initialRoomId`. `main.jsx` bỏ thanh người dùng/avatar. `styles.css` chỉnh thẻ phòng, bỏ style ảnh/avatar. Build thành công. | `GET /api/rooms` trả 3 phòng; web hiện đúng 3 thẻ, 0 ảnh, không thanh người dùng. Bấm lần lượt Phòng Sen/Trúc/Mai: form chọn id 1/2/3, đúng tên. Đặt thử cả ba phòng: đều báo “Đã đặt phòng”, `GET /api/bookings` có thêm bản ghi id 4/5/6 đúng phòng. |

Lời giao lần 2 nằm trong [`app/docs/work-order.md`](app/docs/work-order.md).

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch gì:** Với lời giao “dựng theo docs/design”, agent đầu tiên chép nguyên dữ liệu mẫu của mockup vào code: 6 phòng và id 1–6, ảnh phòng, nhãn “x lịch hôm nay”, thanh người dùng/avatar. API thật chỉ có 3 phòng id 1–3.
- **Phát hiện bằng cách nào:** So danh sách trên web (6 phòng) với `GET /api/rooms` (3 phòng); thấy `Rooms.jsx` hardcode mảng phòng và `main.jsx` hardcode người dùng. Bấm “Đặt phòng này” ở Phòng Điều Hành (id 4): form hiển thị “Phòng Sen” nhưng request gửi `roomId: 4`; `POST /api/bookings` trả 500 và log server có `FOREIGN KEY constraint failed`.
- **Đã xử lý và kiểm lại ra sao:** Viết lời giao mới nêu rõ màn/tài liệu, phạm vi, nguồn dữ liệu, thứ tự ưu tiên khi mâu thuẫn và yêu cầu trả về phần không dựng. Giao lại cho agent mới. Sau sửa, `src/` không còn phòng/ảnh/người dùng hardcode; web hiện đúng 3 phòng từ API; bấm từng phòng form chọn đúng id; đặt thử cả ba phòng đều thành công và lưu đúng `room_id`. Ảnh và log trong `evidence/`.
