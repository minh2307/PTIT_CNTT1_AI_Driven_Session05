# Session 05 — Bài 02: Quy ước chung chung làm mất dữ liệu

## 1. Đối chiếu AGENTS.md cũ với thực tế

AGENTS.md cũ có bốn dòng, tất cả đều không kiểm được hoặc thiếu quy ước hủy lịch:

- “Giao diện đồng nhất, đẹp và dễ dùng.”
- “Dữ liệu phải an toàn, không làm mất thông tin quan trọng.”
- “API viết theo chuẩn REST, xử lý lỗi đầy đủ.”
- “Code sạch, dễ bảo trì.”

| STT | Điều cần kiểm | Đang thấy trước khi sửa | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Hủy lịch có làm mất dòng dữ liệu không? | Bấm “Hủy lịch” gửi `DELETE /api/bookings/1`; dòng id 1 biến mất; `npm run show:bookings` chỉ còn id 2 và 3; schema không có cột `cancelled_at` | Còn dòng id 1, có `cancelled_at`; hủy chỉ `UPDATE`, không `DELETE` | [Ảnh trước sửa](evidence/01-truoc-sua-lich-con-du.jpeg), [show:bookings trước sửa](evidence/02-truoc-sua-show-bookings.txt), [schema trước sửa](evidence/02-truoc-sua-schema.txt), [ảnh sau khi hủy](evidence/02-truoc-sua-huy-mat-dong.jpeg) |
| 2 | API hủy có đúng chuẩn REST và xử lý lỗi đầy đủ? | Dùng `DELETE /api/bookings/:id`; không có route `PATCH /api/bookings/:id/cancel`; không có quy ước trả 404 khi đã hủy | Hủy bằng `PATCH /api/bookings/:id/cancel`; không tìm thấy hoặc đã hủy trả `404` kèm `{error}` | [Kiểm ba quy tắc sau sửa](evidence/09-sau-sua-kiem-ba-quy-tac.txt) |
| 3 | Lịch đã hủy có bị trả về trong danh sách? | Chưa có `cancelled_at`; `GET /api/bookings` trả mọi dòng còn lại, kể cả dòng sắp hủy | `GET /api/bookings` và `GET /api/bookings?owner=...` chỉ trả `cancelled_at IS NULL` | [GET trước sửa](evidence/02-truoc-sua-get-bookings.json), [GET sau sửa](evidence/09-sau-sua-kiem-ba-quy-tac.txt), [ảnh danh sách sau sửa](evidence/04-sau-sua-chi-hien-lich-active.jpeg) |
| 4 | Khung giờ đã hủy có đặt lại được không? | Không có cột `cancelled_at`; kiểm tra trùng giờ không loại lịch đã hủy | Kiểm tra trùng chỉ xét `cancelled_at IS NULL`; đặt lại đúng khung giờ đã hủy phải thành công | [Kiểm ba quy tắc sau sửa](evidence/09-sau-sua-kiem-ba-quy-tac.txt) |
| 5 | Quy ước giao diện có kiểm được không? | “Giao diện đồng nhất, đẹp và dễ dùng” không có tiêu chí; không nói nút nào gửi hủy | Nút “Hủy lịch” mở xác nhận ngay trên thẻ; chỉ nút “Chắc chắn hủy” gửi `PATCH`; không dùng `confirm()` | [Ảnh xác nhận trên thẻ](evidence/05-sau-sua-xac-nhan-tren-the.jpeg), [ảnh sau khi hủy](evidence/06-sau-sua-da-huy-khong-hien-dong.jpeg) |
| 6 | “Code sạch, dễ bảo trì” có kiểm được không? | Không có tiêu chí; code hủy dùng `DELETE` và xóa dữ liệu | Thay bằng quy ước kiểm được: không dùng `DELETE` để hủy; dùng `PATCH`; `show:bookings` phải thấy `cancelled_at` | `AGENTS.md` mới, [kiểm ba quy tắc](evidence/09-sau-sua-kiem-ba-quy-tac.txt) |

## 2. AGENTS.md đã viết lại

Xem [`app/AGENTS.md`](app/AGENTS.md). Các dòng cũ chung chung đã được thay bằng quy ước kiểm được:

- Hủy không xóa dòng, chỉ ghi `cancelled_at`.
- API hủy là `PATCH /api/bookings/:id/cancel`; không dùng `DELETE`.
- Lịch đã hủy không trả về trong `GET`.
- Kiểm tra trùng giờ chỉ xét lịch chưa hủy.
- `npm run show:bookings` phải còn dòng đã hủy và có cột `cancelled_at`.
- Nút “Hủy lịch” mở xác nhận trên thẻ; chỉ “Chắc chắn hủy” gửi `PATCH`; không dùng `confirm()`.

## 3. Kiểm ba quy tắc sau khi sửa

1. **Hủy không xóa dòng:** bấm hủy lịch id 1 và id 4; `npm run show:bookings` vẫn thấy hai dòng này với `cancelled_at` khác `null`; schema có cột `cancelled_at` (ảnh và log trong `evidence/`).
2. **API hủy là PATCH:** `PATCH /api/bookings/4/cancel` trả `200`; gọi lại lần hai trả `404`; `PATCH /api/bookings/999/cancel` trả `404`; `DELETE /api/bookings/2` trả `404` (route cũ đã bỏ).
3. **Lịch đã hủy không hiện, khung giờ đặt lại được:** `GET /api/bookings?owner=Nam` chỉ còn lịch active; đặt lại đúng khung giờ đã hủy trả `201`; đặt chồng giờ với lịch active trả `409`. Web “Lịch của tôi” chỉ hiện lịch active; bấm “Hủy lịch” hiện “Chắc chắn hủy” và “Giữ lại” ngay trên thẻ.

Log đầy đủ: [`evidence/09-sau-sua-kiem-ba-quy-tac.txt`](evidence/09-sau-sua-kiem-ba-quy-tac.txt).

## 4. Lời giao ở hội thoại mới

> Dự án ở `CNTT1_AIDD_Session05_Ex02/app`. Đọc `AGENTS.md` và sửa chức năng hủy lịch cho đúng quy ước. Không sửa `AGENTS.md`. Chạy `npm run build` và kiểm bằng `npm run show:bookings`; nếu cần chạy server thì dùng cổng 5191. Trả về các tệp đã sửa, tóm tắt thay đổi, lệnh đã chạy và kết quả kiểm.

Lời giao này không nhắc lại quy tắc nghiệp vụ; agent phải đọc `AGENTS.md`.

## 5. Chạy sản phẩm

```bash
cd app
npm install
npm run server   # cửa sổ 1
npm run dev      # cửa sổ 2, mở http://localhost:5190
npm run show:bookings
```

Cần Node.js 22.13 trở lên. Muốn dữ liệu mẫu trở lại: tắt server, xóa `app/server/data.db`, chạy lại server.
