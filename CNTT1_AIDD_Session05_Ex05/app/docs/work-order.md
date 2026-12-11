# Lời giao mới — Màn Phòng họp

Dự án: `CNTT1_AIDD_Session05_Ex05/app`.

1. **Màn và tài liệu:** Dựng lại màn “Phòng họp” theo `docs/design/phong-hop-v2.png` và `docs/design/phong-hop-v2.html`. Mockup chỉ là tham khảo giao diện, không phải danh sách tính năng.
2. **Phạm vi:** Chỉ dựng danh sách phòng và nút “Đặt phòng này”. Không dựng các thành phần mẫu khác trong mockup: thanh người dùng/avatar, ảnh phòng, nhãn “x lịch hôm nay”, logo/nav riêng của mockup, các phòng mẫu.
3. **Nguồn dữ liệu:** Danh sách phòng lấy từ API thật `GET /api/rooms` (qua proxy `/api/rooms`); tên và sức chứa hiển thị đúng dữ liệu trả về. Không hardcode tên phòng, id, sức chứa hoặc số lịch.
4. **Khi mâu thuẫn:** API/dữ liệu thật và quy tắc nghiệp vụ là đúng; mockup chỉ tham khảo giao diện. Nếu mockup có phòng hoặc tính năng không có trong API thì bỏ.
5. **Bắt buộc:** Bấm “Đặt phòng này” ở phòng nào thì form “Đặt phòng” phải chọn sẵn đúng phòng đó (đúng id từ API). Không sửa API hoặc cơ sở dữ liệu. Giữ nguyên ba màn còn lại.
6. **Trả về:** Liệt kê rõ những phần trong mockup không dựng và lý do; liệt kê tệp đã sửa; chạy `npm run build`.
