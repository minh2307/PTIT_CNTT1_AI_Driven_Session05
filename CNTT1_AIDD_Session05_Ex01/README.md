# Session 05 — Bài 01: Màn mới không theo quyết định thiết kế

## 1. Đối chiếu năm quyết định

Tài liệu chuẩn: [`app/docs/design-decisions.md`](app/docs/design-decisions.md).

| STT | Điều cần kiểm | Đang thấy trước khi sửa | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Kiểu danh sách | Bảng `<table class="booking-table">`, mỗi lịch là một hàng | Thẻ `<article class="booking-card">` | [Ảnh trước sửa](evidence/01-truoc-sua-bang-sai-dinh-dang.jpeg) |
| 2 | Định dạng ngày | `2026-12-14`, `2026-12-15` | `Thứ Hai, 14/12`, `Thứ Ba, 15/12` | [Ảnh trước sửa](evidence/01-truoc-sua-bang-sai-dinh-dang.jpeg), [ảnh sau sửa](evidence/03-sau-sua-the-dung-ngay-gio.jpeg) |
| 3 | Định dạng giờ | `09:00 - 10:00` (gạch nối, có dấu cách) | `09:00–10:00` (gạch ngang en dash, không dấu cách) | [Ảnh trước sửa](evidence/01-truoc-sua-bang-sai-dinh-dang.jpeg), [ảnh sau sửa](evidence/03-sau-sua-the-dung-ngay-gio.jpeg) |
| 4 | Màu chính và bo góc nút | Nút “Hủy” nền xanh `rgb(29, 78, 216)` = `#1d4ed8`, bo góc `2px` | Màu chính `#b3121b`, nút bo góc `8px` | [Ảnh trước sửa](evidence/02-truoc-sua-huy-khong-xac-nhan.jpeg), [ảnh sau sửa](evidence/04-sau-sua-xac-nhan-tren-the.jpeg); computed style ghi bên dưới |
| 5 | Hủy lịch | Bấm “Hủy” là gửi `PATCH` hủy ngay, dòng biến mất; không có bước xác nhận | Xác nhận ngay trên thẻ bằng nút “Chắc chắn hủy”, không dùng `confirm()` | [Ảnh trước sửa](evidence/02-truoc-sua-huy-khong-xac-nhan.jpeg), [ảnh sau sửa](evidence/04-sau-sua-xac-nhan-tren-the.jpeg), [ảnh đã hủy](evidence/05-sau-sua-da-huy-mot-lich.jpeg) |
| 6 | Trạng thái không còn lịch | Chỉ hiện dòng chữ “Không có dữ liệu.” | Lời nhắn và nút “Đặt phòng” | [Ảnh sau sửa](evidence/06-sau-sua-trang-thai-rong.jpeg), [ảnh bấm Đặt phòng](evidence/07-sau-sua-bam-dat-phong.jpeg) |

Quyết định 1 trong tài liệu gồm cả ngày và giờ, nên bảng tách thành hai dòng 2 và 3; sáu dòng trên phủ đủ năm quyết định.

## 2. Cách kiểm từng quyết định

1. Chạy `npm run server` và `npm run dev`, mở http://localhost:5190, bấm **Lịch của tôi**.
2. Trước khi sửa: chụp màn hình bảng, đối chiếu ngày/giờ, đo computed style của nút hủy.
3. Bấm **Hủy** ở một lịch: trước khi sửa không có hộp thoại `confirm()` và dòng biến mất ngay; mạng ghi nhận `PATCH /api/bookings/2/cancel`.
4. Sau khi sửa: bấm **Hủy lịch** → trên thẻ hiện **Chắc chắn hủy** và **Giữ lại**, không có hộp thoại native.
5. Bấm **Chắc chắn hủy** → lịch biến mất, mạng ghi nhận `PATCH /api/bookings/1/cancel`.
6. Hủy nốt lịch còn lại → hiện lời nhắn “Bạn chưa có lịch đặt phòng nào.” và nút **Đặt phòng**.
7. Bấm **Đặt phòng** → mở form đặt phòng, chọn sẵn phòng mặc định.

Computed style ghi nhận bằng DevTools/trình duyệt:

- Trước sửa, nút “Hủy”: `background-color: rgb(29, 78, 216)` = `#1d4ed8`, `border-radius: 2px`.
- Sau sửa, nút “Chắc chắn hủy” (nút hành động chính): `background-color: rgb(179, 18, 27)` = `#b3121b`, `border-radius: 8px`. Nút “Hủy lịch” và “Giữ lại” dùng kiểu phụ, cũng bo góc 8px.

## 3. Lời giao agent

> Đọc `docs/design-decisions.md` và sửa màn “Lịch của tôi” trong `src/MyBookings.jsx`, `src/styles.css` cho đúng cả năm quyết định. Giữ nguyên API và dữ liệu. Không dùng `confirm()`. Kiểm lại bằng cách bấm Hủy lịch, bấm “Chắc chắn hủy”, hủy hết để xem trạng thái rỗng và bấm “Đặt phòng”. Trả về danh sách thay đổi và kết quả kiểm.

## 4. Chạy sản phẩm

```bash
cd app
npm install
npm run server   # cửa sổ 1
npm run dev      # cửa sổ 2, mở http://localhost:5190
```

Cần Node.js 22.13 trở lên (dự án dùng `node:sqlite`). Nếu muốn dữ liệu mẫu trở lại: tắt server, xóa `app/server/data.db`, chạy lại server.
