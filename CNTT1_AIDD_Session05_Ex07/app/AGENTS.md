# Quy ước dự án

1. Màn “Lịch theo phòng” nằm trong nav chính, chỉ đọc: không có nút sửa, hủy hoặc đặt.
2. Chọn phòng bằng một select lấy từ `GET /api/rooms`; đổi phòng thì danh sách đổi ngay, không tải lại trang.
3. Danh sách chỉ gồm lịch có `cancelled_at IS NULL`, sắp xếp theo ngày rồi giờ bắt đầu.
4. Mỗi lịch hiển thị đủ: tên phòng, người đặt, nội dung, ngày, giờ bắt đầu–kết thúc.
5. Ngày hiển thị dạng `Thứ Hai, 14/12`; giờ dạng `09:00–10:00`, giống màn “Lịch của tôi”.
6. Phòng không có lịch hiển thị lời nhắn “Phòng chưa có lịch đặt.”.
7. Giao diện dùng lại màu, font, bo góc, khoảng cách của ba màn hiện có; không thêm thư viện UI.
8. Mọi trạng thái tải/lỗi hiển thị bằng `.status-text` hoặc `.error-text` như các màn hiện có.
9. Không sửa API, cơ sở dữ liệu hoặc hành vi của ba màn cũ.
10. Phải chạy được `npm run build` và mở lại được cả bốn màn.
