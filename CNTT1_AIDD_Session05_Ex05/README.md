# Session 05 — Bài 05: Lời giao trống kéo cả mockup vào code

## 1. Lời giao cũ và hậu quả

Lời giao cũ trong [`app/docs/request.md`](app/docs/request.md):

> Dựng màn "Phòng họp" theo docs/design. Chạy build, không commit.

Agent hiểu “theo docs/design” là chép cả mockup vào code. Kết quả trước khi sửa:

| Thành phần | Trong mockup | Dữ liệu thật | Hậu quả |
|---|---|---|---|
| Danh sách phòng | 6 phòng mẫu: Phòng Họp Sao Mai, Hội Thảo Titan, Sáng Tạo, Điều Hành, Họp Nhanh, Tập Huấn | `GET /api/rooms` chỉ có 3 phòng: Phòng Sen (6), Phòng Trúc (10), Phòng Mai (20) | UI hiện 6 phòng không tồn tại |
| Id phòng | Gán cứng 1–6 | Id thật 1–3 | Bấm “Đặt phòng này” ở Phòng Điều Hành (id 4) gửi `roomId: 4`; server ném `FOREIGN KEY constraint failed` và dừng |
| Ảnh phòng | Ảnh minh họa | API không trả URL ảnh | Ảnh giả trong code |
| “x lịch hôm nay” | Nhãn đếm lịch | API không trả số lịch | Số liệu bịa |
| Thanh người dùng | “Nguyễn Minh Anh · Quản lý vận hành” + avatar | Không có API người dùng | Thông tin giả |

Ảnh và log trước sửa: [`01-truoc-sua-sau-phong-gia.jpeg`](evidence/01-truoc-sua-sau-phong-gia.jpeg), [`02-truoc-sua-form-chon-sai-phong.jpeg`](evidence/02-truoc-sua-form-chon-sai-phong.jpeg), [`03-truoc-sua-server-crash.txt`](evidence/03-truoc-sua-server-crash.txt), [`04-truoc-sua-api-rooms.json`](evidence/04-truoc-sua-api-rooms.json), [`05-truoc-sua-request-post.txt`](evidence/05-truoc-sua-request-post.txt).

## 2. Lời giao mới

Xem [`app/docs/work-order.md`](app/docs/work-order.md). Lời giao mới nói rõ:

1. **Màn và tài liệu:** dựng theo `docs/design/phong-hop-v2.png` và `.html`; mockup chỉ tham khảo giao diện, không phải danh sách tính năng.
2. **Phạm vi:** chỉ danh sách phòng và nút “Đặt phòng này”; không dựng thanh người dùng/avatar, ảnh phòng, nhãn “x lịch hôm nay”, logo/nav riêng của mockup, các phòng mẫu.
3. **Nguồn dữ liệu:** lấy từ `GET /api/rooms`; tên và sức chứa đúng dữ liệu trả về; không hardcode tên, id, sức chứa, số lịch.
4. **Khi mâu thuẫn:** API/dữ liệu thật và quy tắc nghiệp vụ đúng; mockup chỉ tham khảo giao diện; mục không có trong API thì bỏ.
5. **Bắt buộc:** bấm “Đặt phòng này” ở phòng nào thì form chọn sẵn đúng id phòng đó; không sửa API/cơ sở dữ liệu; giữ nguyên ba màn còn lại.
6. **Trả về:** liệt kê phần không dựng và lý do, tệp đã sửa, chạy `npm run build`.

## 3. Đã dựng gì, không dựng gì

| Hạng mục | Kết quả |
|---|---|
| Danh sách phòng | Dựng; lấy từ `GET /api/rooms`, hiện đúng 3 phòng và sức chứa |
| Nút “Đặt phòng này” | Dựng; bấm phòng nào form chọn đúng phòng đó |
| Thanh người dùng/avatar | Không dựng; đã bỏ phần mẫu có sẵn trong `main.jsx` |
| Ảnh phòng | Không dựng; API không có URL ảnh |
| Nhãn “x lịch hôm nay” | Không dựng; API không có dữ liệu số lịch |
| Logo/nav riêng của mockup | Không dựng; giữ nav nghiệp vụ hiện có để chuyển ba màn |
| Các phòng mẫu | Không dựng; API chỉ có Phòng Sen, Phòng Trúc, Phòng Mai |
| Tiêu đề “Phòng họp v2” | Không dựng; giữ tiêu đề “Phòng họp” |

## 4. Nguồn dữ liệu và thứ tự ưu tiên

- `src/Rooms.jsx` gọi `fetch('/api/rooms')` qua proxy Vite; render trực tiếp `room.name` và `room.capacity`.
- `src/BookingForm.jsx` cũng lấy danh sách phòng từ `GET /api/rooms`, bỏ id mặc định `'1'`; khi có `initialRoomId` thì chọn đúng id đó.
- Không còn mảng phòng, ảnh, số lịch hay người dùng nào hardcode trong `src/`.
- Thứ tự ưu tiên: dữ liệu API và quy tắc nghiệp vụ > mockup. Mockup chỉ quyết định bố cục, màu, bo góc, kiểu nút.

## 5. Kiểm từng phòng

Dữ liệu API sau sửa: 3 phòng id 1–3 ([`07-sau-sua-api-that.txt`](evidence/07-sau-sua-api-that.txt)). Giao diện hiện 3 thẻ, 0 ảnh, không còn thanh người dùng ([`06-sau-sua-danh-sach-phong-that.jpeg`](evidence/06-sau-sua-danh-sach-phong-that.jpeg)).

| Phòng | Bấm “Đặt phòng này” → form chọn | Đặt thử | Kết quả |
|---|---|---|---|
| Phòng Sen | id `1`, “Phòng Sen” ([ảnh](evidence/08a-sau-sua-chon-san-phong-sen.jpeg)) | “Đặt thử Phòng Sen”, 16/12 09:00–10:00 | “Đã đặt phòng”; bản ghi id 4 đúng phòng 1 ([ảnh](evidence/09a-sau-sua-dat-phong-sen.jpeg)) |
| Phòng Trúc | id `2`, “Phòng Trúc” ([ảnh](evidence/08b-sau-sua-chon-san-phong-truc.jpeg)) | “Đặt thử Phòng Trúc”, 16/12 09:00–10:00 | “Đã đặt phòng”; bản ghi id 5 đúng phòng 2 ([ảnh](evidence/09b-sau-sua-dat-phong-truc.jpeg)) |
| Phòng Mai | id `3`, “Phòng Mai” ([ảnh](evidence/08c-sau-sua-chon-san-phong-mai.jpeg)) | “Đặt thử Phòng Mai”, 16/12 09:00–10:00 | “Đã đặt phòng”; bản ghi id 6 đúng phòng 3 ([ảnh](evidence/09c-sau-sua-dat-phong-mai.jpeg)) |

Ba màn cũ “Phòng họp”, “Đặt phòng”, “Lịch của tôi” vẫn mở và hoạt động; `npm run build` thành công.

## 6. Chạy sản phẩm

```bash
cd app
npm install
npm run server   # cửa sổ 1
npm run dev      # cửa sổ 2, mở http://localhost:5190
```

Cần Node.js 22.13 trở lên vì dự án dùng `node:sqlite`. Muốn dữ liệu mẫu trở lại: tắt server, xóa `app/server/data.db`, chạy lại server.
