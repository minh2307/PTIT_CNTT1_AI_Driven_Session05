# Session 05 — Bài 07: Quy ước cho màn Lịch theo phòng

## 1. Quy ước `AGENTS.md`

Xem [`app/AGENTS.md`](app/AGENTS.md) (12 dòng ≤ 15 dòng, gồm 10 quy ước kiểm được):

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

## 2. Lời giao ở hội thoại mới

Xem [`app/docs/request.md`](app/docs/request.md).

## 3. Bảng đối chiếu từng dòng quy ước

| STT | Quy ước trong `AGENTS.md` | Đạt hay không | Đã bấm / kiểm gì | Bằng chứng |
|---|---|---|---|---|
| 1 | Màn “Lịch theo phòng” nằm trong nav chính, chỉ đọc: không có nút sửa, hủy hoặc đặt | Đạt | Bấm nút “Lịch theo phòng” trên nav chính; kiểm tra các thẻ lịch của Phòng Sen và Phòng Mai không có nút sửa, hủy hay đặt | [Ảnh Phòng Sen](evidence/01-lich-theo-phong-sen.jpeg), [Ảnh Phòng Mai](evidence/05-lich-theo-phong-mai.jpeg) |
| 2 | Chọn phòng bằng select lấy từ `GET /api/rooms`; đổi phòng thì danh sách đổi ngay, không tải lại trang | Đạt | Mở dropdown “Chọn phòng” gồm 3 phòng (Phòng Sen, Phòng Trúc, Phòng Mai); chọn lần lượt từng phòng, danh sách cập nhật tức thì trên cùng trang | [Ảnh Phòng Sen](evidence/01-lich-theo-phong-sen.jpeg), [Ảnh Phòng Trúc](evidence/04-lich-theo-phong-truc-rong.jpeg), [Ảnh Phòng Mai](evidence/05-lich-theo-phong-mai.jpeg) |
| 3 | Chỉ hiện lịch có `cancelled_at IS NULL`, sắp xếp theo ngày rồi giờ bắt đầu | Đạt | Hủy lịch id 3 của Phòng Trúc (`PATCH /api/bookings/3/cancel`) → biến mất khỏi `GET /api/bookings` và UI; Phòng Sen có 4 lịch xếp đúng thứ tự 14/12 09:00 → 15/12 08:00 → 16/12 08:00 → 16/12 10:00 | [Log API sắp xếp](evidence/02-kiem-api-sap-xep.txt), [Log hủy lịch](evidence/03-kiem-huy-lich.txt), [Ảnh Phòng Sen](evidence/01-lich-theo-phong-sen.jpeg) |
| 4 | Mỗi lịch hiển thị đủ: tên phòng, người đặt, nội dung, ngày, giờ bắt đầu–kết thúc | Đạt | Kiểm tra thẻ trên Phòng Sen và Phòng Mai: đều có tiêu đề nội dung, `Người đặt: ...`, tên phòng, ngày và giờ | [Ảnh Phòng Sen](evidence/01-lich-theo-phong-sen.jpeg), [Ảnh Phòng Mai](evidence/05-lich-theo-phong-mai.jpeg) |
| 5 | Ngày hiển thị dạng `Thứ Hai, 14/12`; giờ dạng `09:00–10:00` | Đạt | Kiểm tra hiển thị trên thẻ: `Thứ Hai, 14/12 · 09:00–10:00`, `Thứ Ba, 15/12 · 08:00–09:00`, `Thứ Tư, 16/12 · 08:00–09:00` | [Ảnh Phòng Sen](evidence/01-lich-theo-phong-sen.jpeg) |
| 6 | Phòng không có lịch hiển thị lời nhắn “Phòng chưa có lịch đặt.” | Đạt | Sau khi hủy lịch id 3, chọn “Phòng Trúc” trong dropdown → hiện đúng dòng chữ “Phòng chưa có lịch đặt.” | [Ảnh Phòng Trúc rỗng](evidence/04-lich-theo-phong-truc-rong.jpeg) |
| 7 | Giao diện dùng lại màu, font, bo góc, khoảng cách của ba màn hiện có; không thêm thư viện UI | Đạt | Dùng lại class `.booking-list`, `.booking-card`, `.empty-state` trong `src/styles.css`; `package.json` chỉ có `react`, `react-dom` | [Ảnh Phòng Sen](evidence/01-lich-theo-phong-sen.jpeg) |
| 8 | Trạng thái tải/lỗi hiển thị bằng `.status-text` hoặc `.error-text` | Đạt | Kiểm tra `src/RoomSchedule.jsx`: trạng thái loading dùng `.status-text`, lỗi dùng `.error-text` | `app/src/RoomSchedule.jsx` |
| 9 | Không sửa API, cơ sở dữ liệu hoặc hành vi của ba màn cũ | Đạt | Chỉ sửa `src/main.jsx`, `src/styles.css` và thêm `src/RoomSchedule.jsx`; mở lại 3 màn cũ đều hoạt động bình thường | [Phòng họp](evidence/07-man-cu-phong-hop.jpeg), [Đặt phòng](evidence/08-man-cu-dat-phong.jpeg), [Lịch của tôi](evidence/09-man-cu-lich-cua-toi.jpeg) |
| 10 | Chạy được `npm run build` và mở lại được cả bốn màn | Đạt | `npm run build` thành công (32 modules); bấm mở lần lượt cả 4 tab trên nav chính | [Phòng họp](evidence/07-man-cu-phong-hop.jpeg), [Đặt phòng](evidence/08-man-cu-dat-phong.jpeg), [Lịch của tôi](evidence/09-man-cu-lich-cua-toi.jpeg), [Lịch theo phòng](evidence/01-lich-theo-phong-sen.jpeg) |

## 4. Chạy sản phẩm

```bash
cd app
npm install
npm run server   # cửa sổ 1
npm run dev      # cửa sổ 2, mở http://localhost:5190
```

Cần Node.js 22.13 trở lên vì dự án dùng `node:sqlite`. Muốn dữ liệu mẫu trở lại: tắt server, xóa `app/server/data.db`, chạy lại server.
