/*
  CHỈNH SỬA THÔNG TIN TẠI ĐÂY:
  - Thay các giá trị href bằng đường dẫn tài khoản thật.
  - Nếu chưa muốn hiển thị một nền tảng, đặt enabled: false.
  Ví dụ Facebook: https://www.facebook.com/ten-tai-khoan
*/
const socialLinks = [
  { name: "Telegram", label: "@yourusername", href: "https://t.me/yourusername", icon: "TG", enabled: true },
  { name: "Facebook", label: "https://facebook.com/tbinhhh.06", href: "https://www.facebook.com/yourprofile", icon: "f", enabled: true },
  { name: "Zalo", label: "https://zalo.me/0867891695", href: "https://zalo.me/your-phone-number", icon: "Z", enabled: true },
  { name: "Instagram", label: "@yourusername", href: "https://www.instagram.com/yourusername/", icon: "IG", enabled: true },
  { name: "TikTok", label: "@yourusername", href: "https://www.tiktok.com/@yourusername", icon: "♪", enabled: true },
  { name: "Discord", label: "username hoặc server", href: "https://discord.com/users/your-id", icon: "DS", enabled: true }
];

const grid = document.getElementById("social-grid");
socialLinks.filter(item => item.enabled).forEach(item => {
  const link = document.createElement("a");
  link.className = "social-card";
  link.href = item.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `Mở ${item.name}`);
  link.innerHTML = `
    <span class="social-icon" aria-hidden="true">${item.icon}</span>
    <span class="social-info">
      <strong>${item.name}</strong>
      <small>${item.label}</small>
    </span>
    <span class="social-arrow" aria-hidden="true">↗</span>
  `;
  grid.appendChild(link);
});

document.getElementById("year").textContent = new Date().getFullYear();
