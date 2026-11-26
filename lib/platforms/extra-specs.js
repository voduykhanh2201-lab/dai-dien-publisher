// Điểm mở rộng: quy tắc kiểm tra cho nền tảng Việt Nam, định dạng như PLATFORMS trong lib/bundle.js.
// File này không được dùng chrome.*, vì bước kiểm tra bằng dòng lệnh cũng import nó.
export const specs = {
  // Threads: bài đăng ≤500 ký tự, được để link (hub tự gửi qua checks.mjs, không qua adapter plugin).
  // Trước đây bundle không có spec cho Threads nên validate chỉ cảnh báo "nền tảng không rõ" — thêm vào cho đủ 3 chỗ.
  threads: { name: 'Threads', fields: { text: [1, 500] }, links: true },
  // TikTok: caption ≤2200 ký tự (kể cả hashtag), video tối đa 60 phút, được để link ở bio (không tính link trong caption).
  tiktok: { name: 'TikTok', fields: { caption: [1, 2200] }, links: true, maxSec: 3600 },
  // Facebook: caption dài (tối đa 63.206 ký tự), được để link trong caption, Reels tối đa 90 phút.
  facebook: { name: 'Facebook', fields: { caption: [1, 63206] }, links: true, maxSec: 5400 },
};
