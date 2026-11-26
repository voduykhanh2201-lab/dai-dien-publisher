// Điểm mở rộng: đăng ký adapter nền tảng Việt Nam (TikTok, Facebook).
// publish.js đã spread extraAdapters vào ADAPTERS + ORDER, bundle.js đã spread extraSpecs,
// nên chỉ cần khai ở đây là cả hai nơi đều nhận. Không sửa core publish.js/bundle.js.
import tiktok from './tiktok.js';
import facebook from './facebook.js';

export const adapters = { tiktok, facebook };
