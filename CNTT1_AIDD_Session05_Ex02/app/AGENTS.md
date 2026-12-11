# Quy ước dự án

## Hủy lịch

- Hủy lịch không xóa dòng trong bảng `bookings`; chỉ ghi thời điểm ISO vào cột `cancelled_at`.
- API hủy là `PATCH /api/bookings/:id/cancel`; không dùng `DELETE` để hủy.
- Hủy lịch không tồn tại hoặc đã hủy trả `404` kèm `{error}`; không tạo dòng mới.
- `GET /api/bookings` và `GET /api/bookings?owner=...` chỉ trả lịch có `cancelled_at IS NULL`.
- Kiểm tra trùng giờ chỉ xét lịch có `cancelled_at IS NULL`; khung giờ đã hủy đặt lại được.
- `npm run show:bookings` phải còn dòng đã hủy và hiển thị cột `cancelled_at`.
- Giao diện: nút “Hủy lịch” mở xác nhận ngay trên thẻ; chỉ nút “Chắc chắn hủy” gửi `PATCH`; không dùng `confirm()`.

## Chung

- Mọi thay đổi phải chạy được `npm run build` và kiểm lại bằng `npm run show:bookings`.
