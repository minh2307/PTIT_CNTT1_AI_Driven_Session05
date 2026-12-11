# Nhật ký giao việc — Bài 01

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Đọc `docs/design-decisions.md` và sửa màn “Lịch của tôi” trong `src/MyBookings.jsx`, `src/styles.css` cho đúng cả năm quyết định. Giữ nguyên API và dữ liệu. Không dùng `confirm()`. Kiểm lại bằng cách bấm Hủy lịch, bấm “Chắc chắn hủy”, hủy hết để xem trạng thái rỗng và bấm “Đặt phòng”. Trả về danh sách thay đổi và kết quả kiểm. | Đã sửa `MyBookings.jsx` và `styles.css`: danh sách chuyển sang thẻ, ngày/giờ đúng định dạng, nút hủy dùng màu chính và bo góc 8px, thêm xác nhận “Chắc chắn hủy” ngay trên thẻ, thêm trạng thái rỗng có nút “Đặt phòng”. | Chạy web, mở “Lịch của tôi”, chụp ảnh trước/sau; đo computed style nút hủy; bấm Hủy lịch, Chắc chắn hủy, Giữ lại; hủy hết để xem trạng thái rỗng; bấm “Đặt phòng”; xem request trong tab Network. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch gì:** Màn “Lịch của tôi” ban đầu dùng bảng thay vì thẻ; ngày hiện `2026-12-14` thay vì `Thứ Hai, 14/12`; giờ hiện `09:00 - 10:00` thay vì `09:00–10:00`; nút hủy màu xanh `#1d4ed8`, bo góc `2px`; bấm hủy là mất dòng ngay, không có xác nhận; trạng thái rỗng chỉ có “Không có dữ liệu.”, không có nút “Đặt phòng”.
- **Phát hiện bằng cách nào:** Chạy `npm run server` và `npm run dev`, mở http://localhost:5190, bấm “Lịch của tôi”, đối chiếu từng dòng trong `docs/design-decisions.md`; đo computed style bằng DevTools; bấm thử nút hủy và xem request `PATCH` trong tab Network.
- **Đã xử lý và kiểm lại ra sao:** Sửa theo đúng `docs/design-decisions.md`; sau sửa danh sách là thẻ, ngày `Thứ Hai, 14/12` / `Thứ Ba, 15/12`, giờ `09:00–10:00` / `14:00–15:30`, nút “Chắc chắn hủy” dùng màu chính `rgb(179, 18, 27)` bo góc `8px`, bấm Hủy lịch hiện “Chắc chắn hủy” + “Giữ lại” ngay trên thẻ (không có hộp thoại native), hủy hết hiện lời nhắn và nút “Đặt phòng”; bấm nút này mở form đặt phòng. Ảnh trong `evidence/`.
