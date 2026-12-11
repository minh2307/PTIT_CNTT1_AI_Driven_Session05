# Nhật ký giao việc — Bài 02

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Dự án ở `CNTT1_AIDD_Session05_Ex02/app`. Đọc `AGENTS.md` và sửa chức năng hủy lịch cho đúng quy ước. Không sửa `AGENTS.md`. Chạy `npm run build` và kiểm bằng `npm run show:bookings`; nếu cần chạy server thì dùng cổng 5191. Trả về các tệp đã sửa, tóm tắt thay đổi, lệnh đã chạy và kết quả kiểm. | Sửa `server/db.js`, `server/index.js`, `src/MyBookings.jsx`: thêm `cancelled_at`, đổi hủy sang `PATCH /api/bookings/:id/cancel`, lọc lịch đã hủy khỏi `GET`, kiểm tra trùng giờ chỉ xét lịch active. Build thành công; `show:bookings` còn dòng đã hủy và có `cancelled_at`. | Chạy `npm run show:bookings`, xem schema, gọi `PATCH` lần 1/lần 2, `DELETE` cũ, đặt lại khung giờ đã hủy, đặt chồng giờ; mở web bấm Hủy lịch → “Chắc chắn hủy” → dòng biến mất; chụp ảnh và lưu log. |

Lời giao trên không nhắc lại quy tắc nghiệp vụ; agent phải đọc `AGENTS.md` trong dự án.

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch gì:** Chức năng hủy ban đầu dùng `DELETE /api/bookings/:id`, xóa hẳn dòng trong bảng `bookings`; schema không có cột `cancelled_at`; `GET /api/bookings` không lọc lịch đã hủy; kiểm tra trùng giờ không loại lịch đã hủy. Vì vậy kế toán không tra lại được ai đã đặt rồi hủy.
- **Phát hiện bằng cách nào:** Đọc `AGENTS.md` cũ (bốn dòng chung chung), chạy web, bấm hủy lịch id 1, rồi chạy `npm run show:bookings`: dòng id 1 biến mất, chỉ còn id 2 và 3. Kiểm `PRAGMA table_info(bookings)`: không có `cancelled_at`. Xem Network: request là `DELETE /api/bookings/1`.
- **Đã xử lý và kiểm lại ra sao:** Viết lại `AGENTS.md` thành các quy ước kiểm được (không xóa dòng, ghi `cancelled_at`, `PATCH /api/bookings/:id/cancel`, lọc lịch đã hủy, kiểm tra trùng giờ chỉ xét lịch active, `show:bookings` phải thấy `cancelled_at`). Mở hội thoại mới, giao đúng việc “đọc AGENTS.md và sửa” mà không nhắc lại quy tắc. Sau sửa: `show:bookings` còn dòng id 1 và 4 với `cancelled_at`; `GET` chỉ trả lịch active; `PATCH` lần hai trả 404; `DELETE` cũ trả 404; đặt lại đúng khung giờ đã hủy trả 201; đặt chồng giờ active trả 409. Ảnh và log trong `evidence/`.
