# Quy ước dự án: Đặt phòng họp

Thiết kế tham chiếu: `docs/design/rooms.png` (Phòng họp), `docs/design/my-bookings.png` (Lịch của tôi). Chỉ lấy bố cục và kiểu dáng, không lấy dữ liệu trong ảnh.

## Quyết định (mỗi dòng kiểm được trên web)

1. **Màu chủ đạo `#b3121b`**: nút chính, mục đang chọn trên thanh điều hướng (gạch chân + chữ đỏ), tiêu đề thương hiệu. Không dùng màu chính khác.
2. **Ngày hiển thị `dd/mm/yyyy`** (vd 14/12/2026) ở mọi nơi người dùng nhìn thấy. Dữ liệu/API giữ `yyyy-mm-dd`. Ô nhập ngày cũng phải hiện `dd/mm/yyyy` bất kể ngôn ngữ trình duyệt: không dùng `<input type="date">` (nó hiện theo locale, vd `12/16/2026`). Ngày không có thật (vd `31/02/2026`) bị server từ chối bằng "Thông tin chưa hợp lệ".
3. **Danh sách là thẻ (card) trên mọi màn**, không dùng `<table>`. Chiều rộng 375px không bị cuộn ngang.
4. **Hủy lịch = đổi trạng thái thành `cancelled`**, hiển thị nhãn "Đã hủy". Không `DELETE` dòng; lịch đã hủy vẫn nằm trong danh sách và nút "Hủy lịch" biến mất.
5. **Hỏi xác nhận trước khi hủy** (hộp thoại tiếng Việt, có "Không hủy" để quay lại). Chọn không thì trạng thái không đổi.
6. **Mọi thông báo/nhãn/lỗi cho người dùng bằng tiếng Việt.**
7. **Không thêm/sửa/xóa phòng**: không có nút, form hay API ghi cho `rooms`.
8. **Chỉ một người dùng là "Nam"**: không đăng nhập, không chọn người dùng. Không chép tên, ảnh hay dữ liệu giả từ mockup (vd "Ôn tập sprint", lịch 11/12) vào app; dữ liệu lấy từ server.
9. **Thanh điều hướng 3 mục**: "Đặt phòng" (màn có sẵn), "Phòng họp", "Lịch của tôi". Màn "Đặt phòng" có sẵn phải còn hoạt động như trước.
10. **Lịch đã hủy không chặn trùng giờ**: đặt lại đúng khung giờ đã hủy phải thành công; lịch còn hiệu lực trùng giờ vẫn bị từ chối bằng thông báo tiếng Việt. *(Giả định, chưa nhóm xác nhận.)*
11. **Dữ liệu còn sau khi tải lại trang** (lưu ở server SQLite, không chỉ trong state). Thêm cột trạng thái phải giữ dữ liệu cũ (`ALTER`, mặc định `booked`).

## Quy trình

- Chỉ dùng thư viện đã có trong `package.json`. Không thêm tính năng ngoài yêu cầu.
- Sau khi sửa: chạy `npm run build`. Chỉ commit khi được yêu cầu. Không commit `server/data.db`, khóa API, mật khẩu hay cấu hình MCP.
