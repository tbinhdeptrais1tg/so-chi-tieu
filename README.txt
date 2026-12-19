PHẠM THANH BÌNH — PERSONAL WEBSITE
===================================

CẤU TRÚC THƯ MỤC
- index.html       Trang web chính
- style.css        Giao diện và responsive cho iPhone
- app.js           Danh sách liên hệ, năm ở chân trang
- assets/          Ảnh đại diện mẫu và favicon

1. THAY ẢNH ĐẠI DIỆN
- Chuẩn bị ảnh chân dung của bạn.
- Đổi tên ảnh thành avatar.jpg.
- Tải ảnh vào thư mục assets.
- Mở index.html và tìm:
  src="assets/avatar-placeholder.svg"
- Đổi thành:
  src="assets/avatar.jpg"

2. THAY LINK MẠNG XÃ HỘI
Mở app.js và chỉnh mảng socialLinks:
- href: đường dẫn tài khoản thật.
- label: tên tài khoản hiển thị.
- icon: ký hiệu ngắn.
- enabled: true để hiện, false để ẩn.

Ví dụ:
{ name: "Facebook", label: "facebook.com/tenban",
  href: "https://www.facebook.com/tenban", icon: "f", enabled: true }

Lưu ý: các đường dẫn hiện tại chỉ là mẫu. Hãy thay trước khi công khai website.
Với Zalo, dùng liên kết Zalo cá nhân hợp lệ của bạn.
Với Discord, có thể dùng link hồ sơ hoặc link mời server.

3. ĐĂNG LÊN GITHUB PAGES BẰNG IPHONE
- Mở Safari và đăng nhập github.com.
- Tạo repository mới, ví dụ: portfolio.
- Chọn Public.
- Tạo repository.
- Chọn Add file > Upload files.
- Tải lên index.html, style.css, app.js, README.txt và thư mục assets
  (nếu giao diện không cho tải thư mục, hãy tải từng file trong assets).
- Commit changes.
- Vào Settings > Pages.
- Trong Build and deployment, chọn Deploy from a branch.
- Branch: main; Folder: / (root); nhấn Save.
- Chờ GitHub Pages triển khai, sau đó mở địa chỉ:
  https://tbinhdeptrais1tg.github.io/portfolio/

4. CẬP NHẬT WEBSITE
Mỗi lần chỉnh sửa:
- Mở repository trên GitHub bằng Safari.
- Chọn file cần sửa > biểu tượng bút Edit.
- Chỉnh nội dung > Commit changes.
- Đợi GitHub Pages cập nhật rồi tải lại website.

LƯU Ý
- Repository portfolio là dự án riêng, không ghi đè repository so-chi-tieu hiện tại.
- Website tĩnh này không cần máy chủ riêng và không thu thập thông tin người truy cập.
- Không đưa mật khẩu, mã xác thực hoặc thông tin riêng tư lên website công khai.
