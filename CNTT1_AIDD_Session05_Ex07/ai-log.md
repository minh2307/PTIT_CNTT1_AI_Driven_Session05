# Nhật ký giao việc — Bài 07

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Dự án `CNTT1_AIDD_Session05_Ex07/app` hiện có ba màn nhưng chưa có `AGENTS.md`. Hãy đọc code hiện có và cùng tôi soạn `AGENTS.md` tối đa 15 dòng, mỗi dòng kiểm được, phục vụ dựng màn “Lịch theo phòng” cho lễ tân (chỉ đọc, lọc theo phòng, chỉ hiện lịch chưa hủy, xếp theo ngày rồi giờ, có lời nhắn khi phòng trống, đồng nhất giao diện và định dạng ngày/giờ, không sửa API/DB hoặc ba màn cũ). Bỏ những dòng mà code hiện có đã thể hiện rõ. | Đã soạn `AGENTS.md` gồm 10 quy ước (12 dòng), mỗi quy ước đều có tiêu chí kiểm được cụ thể. | Đọc lại từng dòng trong `AGENTS.md`, đối chiếu với 4 quy tắc nghiệp vụ và kiểm tra số dòng (12 ≤ 15 dòng), không chứa câu chung chung. |
| 2 | Dự án: `CNTT1_AIDD_Session05_Ex07/app`. Đọc `AGENTS.md` và dựng màn “Lịch theo phòng” cho lễ tân: chọn một phòng, xem ai đặt giờ nào để trả lời điện thoại nhanh. Màn này chỉ để xem, không sửa, không hủy. Dùng API hiện có, không sửa API hoặc cơ sở dữ liệu. Thêm màn vào nav chính. Chạy `npm run build` và mở lại ba màn cũ để kiểm. Trả về: tệp đã sửa, tóm tắt thay đổi, lệnh đã chạy và kết quả kiểm. | Đã tạo `src/RoomSchedule.jsx`, cập nhật `src/main.jsx` (thêm tab “Lịch theo phòng” vào nav chính) và `src/styles.css` (style `.room-schedule-filter`, `.booking-owner`, `.booking-room`). Không sửa `server/`. `npm run build` thành công. | Chạy `npm run server` và `npm run dev` (cổng 5190/5191), mở màn “Lịch theo phòng”, kiểm tra lần lượt Phòng Sen, Phòng Trúc (sau khi hủy lịch id 3 để kiểm trạng thái rỗng), Phòng Mai; đối chiếu thứ tự ngày/giờ với `GET /api/bookings`; mở lại 3 màn cũ và chụp ảnh vào `evidence/`. |

Lời giao lần 2 được lưu trong [`app/docs/request.md`](app/docs/request.md).

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Thiếu gì:** Sau khi agent dựng xong `RoomSchedule.jsx` và chạy `npm run build`, thư mục nộp bài mới chỉ có log kiểm API (`02-kiem-api-sap-xep.txt`, `03-kiem-huy-lich.txt`), chưa có ảnh chụp màn hình kiểm chứng từng quy ước, chưa có bảng đối chiếu 10 dòng `AGENTS.md` và chưa có `ai-log.md`.
- **Phát hiện bằng cách nào:** Kiểm tra danh sách tệp nộp bài theo yêu cầu (cần sản phẩm, `ai-log.md`, ảnh trong `evidence/`, bảng đối chiếu từng dòng quy ước và kiểm tra lại 3 màn cũ).
- **Đã xử lý và kiểm lại ra sao:** Mở ứng dụng thực tế tại `http://localhost:5190`, bấm thử từng phòng trên màn “Lịch theo phòng” (Phòng Sen có 4 lịch xếp đúng ngày rồi giờ; Phòng Trúc hiện đúng lời nhắn “Phòng chưa có lịch đặt.” sau khi lịch id 3 đã hủy; Phòng Mai hiện 1 lịch), mở lại cả 3 màn cũ (“Phòng họp”, “Đặt phòng”, “Lịch của tôi”), chụp đầy đủ 6 ảnh vào `evidence/` và hoàn thiện `README.md`, `ai-log.md`.
