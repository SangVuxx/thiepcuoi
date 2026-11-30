# Thiệp cưới Vũ Sang & Hồng Ngọc – Olive / Lily of the Valley

Mở `index.html` (nhà trai) hoặc `nha-gai.html` (nhà gái). Tạo link cá nhân tại `danh-sach-khach.html`, ví dụ `index.html?to=Anh%20Nam`.

## Lịch theo thiệp in
- Nhà trai: bữa cơm thân mật thứ Bảy 19/12/2026 (chưa xác nhận giờ); lễ Thành Hôn 12:00 chủ Nhật 20/12/2026. Cả hai tại tư gia nhà trai, Xóm 6 Phúc Thắng, xã Rạng Đông, tỉnh Ninh Bình.
- Nhà gái: bữa cơm thân mật thứ Bảy 19/12/2026 tại Nhà hàng Sơn Tám (chưa xác nhận giờ); lễ Vu Quy 06:00 chủ Nhật 20/12/2026 tại tư gia nhà gái. Cả hai ở Khu 6, xã Yên Kỳ, tỉnh Phú Thọ.
- Ngày âm: 19/12 là 11/11 và 20/12 là 12/11 năm Bính Ngọ.
- Giờ tiệc được hiển thị theo lời mời riêng; lịch tiệc là sự kiện cả ngày, không tự đặt giờ. Đếm ngược đến nghi lễ theo UTC+7. Lịch nghi lễ dùng thời lượng tạm 1 giờ khi lưu Google Calendar.

## Mã nguồn
`wedding-details.js` là cấu hình lịch dùng chung cho hai trang; phần HTML tĩnh hiển thị tương ứng (nếu chỉnh lịch cần cập nhật cả HTML dự phòng và mẫu lời mời). `olive-theme.css` là giao diện chung. `config.js`, `style.css`, `script.js` là mã cũ giữ lại để tham khảo; config.js cần load wedding-details.js trước nếu dùng riêng.

Website tĩnh, có thể deploy lên Netlify hoặc GitHub Pages; Netlify Forms cần cấu hình và kiểm thử trên host thật. Ảnh và nhạc gốc được giữ. Không đưa lịch sử .git vào ZIP.
