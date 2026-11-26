> **👉 Hãy cài [Trợ lý đăng bài Maitian từ Chrome Web Store](https://chromewebstore.google.com/detail/eaaipbilkhibicihiollecmbpneikpnj)** — tự động cập nhật, không cần tải code, không cần bật chế độ nhà phát triển; khi dùng cùng [Maitian](https://github.com/CzzzzzzJ/mdldm-maitian), trình hướng dẫn cài đặt sẽ dẫn bạn cài đặt. Repo này là mã nguồn, để tham khảo khi phát triển.
>
> **Ghi chú bản Việt Nam (Maitian VN):** Đây là bản thích ứng cho creator Việt Nam, dựa trên repo gốc của CzzzzzzJ/mdldm.
> Nền tảng chính là YouTube / Instagram / Threads / X / TikTok / Facebook; các nền tảng Trung Quốc (Bilibili / Douyin / Xiaohongshu / Channels) đã tắt trong config mặc định.
> Thông báo dùng Telegram thay cho Feishu, TikTok / Facebook chỉ điền form và bạn tự bấm đăng, múi giờ +07:00; bản này bổ sung thêm adapter TikTok và Facebook.
> Repo gốc: https://github.com/CzzzzzzJ/mdldm-maitian-publisher · Repo VN hiện tại: https://github.com/voduykhanh2201-lab/dai-dien-publisher · Hub VN: https://github.com/voduykhanh2201-lab/dai-dien
>
> Repo này dừng ở 0.5.1 (MIT, vẫn dùng được). Bản trên cửa hàng miễn phí, cập nhật liên tục; mã nguồn của các phiên bản mới sau này được cập nhật trong repo dành cho thành viên.

<div align="center">

<img src="docs/readme/banner.png" alt="Trợ lý đăng bài Maitian · Một video, một lần bấm điền xong sáu nền tảng, chỉ điền không đăng" />

# Trợ lý đăng bài Maitian

**Công cụ đăng bài của Maitian Workbench: một video, một lần bấm điền xong Bilibili, Xiaohongshu, Douyin, Video Channels, YouTube, X, Instagram — bảy nền tảng (Bilibili, Douyin, Xiaohongshu và Video Channels đã tắt trong config mặc định của bản VN); ghi chú Obsidian, một lần bấm viết vào bài dài trên X.**

Chỉ phụ trách điền, nút “Đăng” cuối cùng do bạn tự bấm. Có thể dùng riêng, hoặc giao cho [Maitian](https://github.com/CzzzzzzJ/mdldm-maitian) chạy theo lịch, đăng xong tự lấy link, mỗi ngày thu thập dữ liệu.

[![Chrome Extension](https://img.shields.io/badge/Chrome-Manifest%20V3-2f6bff.svg)](manifest.json)
[![Version](https://img.shields.io/badge/version-0.3.1-ffd43b.svg)](manifest.json)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Stars](https://img.shields.io/github/stars/CzzzzzzJ/mdldm-maitian-publisher?style=social)](https://github.com/CzzzzzzJ/mdldm-maitian-publisher/stargazers)

[Cài đặt](#cài-đặt) · [Dùng cùng Maitian](#dùng-cùng-maitian) · [Phân phối video đa nền tảng](#phân-phối-video-đa-nền-tảng) · [Bài dài trên X](#sử-dụng-bài-dài-trên-x) · [Nguyên lý](#nguyên-lý-và-các-lỗi-đã-gặp)

[Maitian Workbench](https://github.com/CzzzzzzJ/mdldm-maitian) · [X / Twitter](https://x.com/czzzzzzJ_) · [Liên hệ tác giả](#liên-hệ-tác-giả)

</div>

> [!TIP]
> **Muốn học một cách hệ thống cách dùng AI để làm những công cụ nhỏ như thế này?** Plugin này tôi làm bằng Claude Code. Từ con số 0 đến tự dùng AI làm ra sản phẩm của riêng mình, khóa học đầy đủ và buổi livestream hàng tuần đều có tại 👉 **[Trang kiến thức của 麦当 mdldm.club](https://www.mdldm.club/ai-course-promotion?utm_source=github&utm_medium=readme&utm_campaign=publisher)**

<p align="center"><img src="https://github.com/CzzzzzzJ/mdldm-maitian/releases/download/media/maitian-publish.gif" alt="Quy trình đăng bài đầy đủ cho một video: Agent viết văn bản → Maitian xếp lịch → Plugin điền lần lượt cho từng nền tảng → Nền tảng trong nước do bạn tự bấm đăng" /></p>
<p align="center"><sub>Quy trình đầy đủ khi dùng cùng Maitian (trang của từng nền tảng chỉ mang tính minh họa, <a href="https://github.com/CzzzzzzJ/mdldm-maitian/releases/download/media/maitian-publish.mp4">MP4 chất lượng cao</a>)</sub></p>

<details>
<summary>Chỉ xem demo thao tác trên bảng điều khiển của plugin</summary>

<p align="center"><img src="https://github.com/CzzzzzzJ/mdldm-maitian-publisher/releases/download/media/publish-demo.gif" alt="Demo quy trình phân phối video: mở plugin, chọn thư mục đăng trên NAS, kiểm tra, một lần bấm điền sáu nền tảng" /></p>
<p align="center"><sub>Demo quy trình phân phối video (giao diện minh họa, <a href="https://github.com/CzzzzzzJ/mdldm-maitian-publisher/releases/download/media/publish-demo.mp4">MP4 chất lượng cao</a>)</sub></p>

</details>

## Nó làm được gì

### Phân phối video đa nền tảng (mới trong v0.2)

| Khả năng | Mô tả |
| --- | --- |
| Một thư mục cho mỗi video | Mỗi video một thư mục: video thành phẩm, ảnh bìa, `publish.json` (tiêu đề, nội dung, thẻ tag và ảnh bìa dùng cho từng nền tảng) |
| Điền một lần cho bảy nền tảng | Tự động mở trang đăng tải của Bilibili, Xiaohongshu, Douyin, Video Channels, YouTube, X, Instagram, tải video, tải ảnh bìa, điền tiêu đề và nội dung, chọn chủ đề (Bilibili, Douyin, Xiaohongshu, Video Channels đã tắt trong config mặc định của bản VN) |
| Tải trực tiếp file lớn | Video được đưa qua giao diện gỡ lỗi của Chrome bằng đường dẫn local, video thành phẩm 1,5 GB cũng không bị kẹt |
| Kiểm tra trước khi đăng | Giới hạn số ký tự, thẻ tag bắt buộc, Xiaohongshu / Douyin / Video Channels không được để link và tài khoản WeChat — có vấn đề sẽ chặn lại trước (Bilibili, Douyin, Xiaohongshu, Video Channels đã tắt trong config mặc định của bản VN) |
| Đợi tải xong mới bổ sung ảnh bìa | Xiaohongshu, Video Channels phải đợi video tải xong mới đổi được ảnh bìa, plugin sẽ đợi ở chế độ nền, tải xong tự bổ sung |
| Đăng theo lịch | Ghi thời gian vào `publish.json`, lịch đăng của bảy nền tảng sẽ được đặt sẵn (Bilibili, Xiaohongshu, Douyin, Video Channels, YouTube, X, Instagram) |
| Không làm phiền | Trang đăng mở ở chế độ nền, khi điền không chiếm trang bạn đang xem; đóng bảng điều khiển vẫn tiếp tục chạy, biểu tượng trên thanh công cụ hiển thị tiến độ, xong sẽ hiện thông báo |
| An toàn | Chỉ điền, **không bấm đăng**; mỗi nền tảng có một thẻ trạng thái, đã bỏ qua gì, chỗ nào bất thường đều ghi rõ |

### Bài dài trên X

| Khả năng | Mô tả |
| --- | --- |
| Kết nối trực tiếp với Obsidian trên máy | Chọn thư mục thư viện một lần, sau đó đọc trực tiếp ghi chú và hình ảnh, không cần cài plugin Obsidian |
| Chèn theo đúng thứ tự | Tiêu đề, ảnh bìa, đoạn văn, tiêu đề nhỏ, trích dẫn, danh sách, link, hình ảnh — đúng thứ tự như trong ghi chú |
| Tự xử lý hình ảnh | Hỗ trợ `![[hình ảnh]]` và `![](hình ảnh)`, ảnh lớn tự nén, mỗi ảnh đợi tải lên ổn định rồi mới tiếp tục |
| Đối chiếu từng đoạn | Chèn xong tự đối chiếu với bản gốc, đoạn nào thiếu sẽ chèn lại đúng vị trí |
| An toàn | Chỉ viết bản nháp, **không bấm đăng**; đang chèn mà chuyển tab cũng không ảnh hưởng |

<p align="center"><img src="docs/assets/panel.png" width="380" alt="Thanh bên của plugin Obsidian → bài dài trên X: chọn ghi chú, xem trước cấu trúc, một lần bấm chèn" /></p>

## Cài đặt

1. Tải repo này: `git clone https://github.com/CzzzzzzJ/mdldm-maitian-publisher.git`, hoặc bấm **Code → Download ZIP** ở góc phải trên rồi giải nén
2. Mở `chrome://extensions` trên Chrome, bật “Chế độ nhà phát triển” ở góc phải trên
3. Bấm “Tải tiện ích đã giải nén”, chọn thư mục repo
4. Bấm biểu tượng mảnh ghép trên thanh công cụ, ghim “麦田发布助手” ra ngoài

## Dùng cùng Maitian

[Maitian](https://github.com/CzzzzzzJ/mdldm-maitian) là bộ công cụ làm việc mã nguồn mở cho creator đa nền tảng: phân phối và hẹn giờ, lưu trữ dữ liệu các nền tảng và dashboard, kết nối website của riêng bạn để xem chuyển đổi. Ba phần phân công như sau:

| Phần | Làm gì |
| --- | --- |
| Skill đăng bài (trong repo Maitian, thư mục `skills/`) | Để trợ lý AI xem video, viết văn bản cho từng nền tảng, tạo `publish.json` và kiểm tra |
| **Trợ lý đăng bài Maitian (repo này)** | Adapter cho từng nền tảng: mở trang đăng, tải video và ảnh bìa, điền văn bản, đặt lịch |
| Maitian | Chạy khi nào, chạy tới đâu, chống trùng, tới giờ lấy link, mỗi ngày thu thập dữ liệu, thông báo qua Feishu (bản VN dùng Telegram) |

Maitian tải trực tiếp thư mục `lib/` của repo này (điền đường dẫn repo này vào `pluginDir` trong `config.json`), nên khi nền tảng thay đổi giao diện chỉ cần cập nhật repo này. Dùng riêng plugin thì thao tác trong thanh bên theo mục “Phân phối video đa nền tảng” bên dưới.

## Phân phối video đa nền tảng

1. Mỗi video chuẩn bị một thư mục dự án (nên đặt trên NAS hoặc thư mục “Video xuất” cố định):

   ```
   视频导出/系列名/第几期/
     成片.mp4
     封面/cover-3x4.png   竖：小红书、抖音竖封面、视频号个人主页卡片
     封面/cover-4x3.png   横：B 站、抖音横封面、视频号分享卡片
     封面/cover-16x9.jpg  YouTube 缩略图、Instagram 封面
     publish.json
   ```

   Định dạng của `publish.json` xem tại [docs/multi-platform-design.md](docs/multi-platform-design.md). Cũng có thể tạo trực tiếp từ file md chứa nội dung đăng bài: `node tools/make-publish.mjs <发布素材.md> <工程目录>` (sẽ kiểm tra kèm theo)
2. Đăng nhập trước vào trang quản trị creator của từng nền tảng trên Chrome
3. Mở bảng plugin, chuyển sang tab “Phân phối video”, bấm “Chọn” để chọn thư mục “Video xuất”, và điền đường dẫn tuyệt đối của nó trên máy này
4. Bấm vào một dự án, xem kết quả kiểm tra, tick chọn nền tảng muốn đăng, bấm “Điền một lần cho các nền tảng đã chọn”
5. Plugin lần lượt mở trang đăng của từng nền tảng ở chế độ nền và điền, bạn có thể đóng bảng đi làm việc khác. Biểu tượng trên thanh công cụ hiển thị tiến độ, xong sẽ hiện thông báo
6. Khi tất cả chuyển thành “Chờ bạn đăng”, lần lượt kiểm tra từng tab, bổ sung các mục khai báo bắt buộc, rồi tự bấm đăng (đã đặt lịch thì bấm “Đăng theo lịch”)

<p align="center"><img src="docs/readme/panel-video.png" width="380" alt="Bảng phân phối video: chọn dự án đăng, kiểm tra, tick chọn nền tảng, một lần bấm điền" /></p>

> Ở đầu trình duyệt sẽ hiện thanh nhắc “Đang gỡ lỗi trình duyệt này” — đó là plugin dùng giao diện gỡ lỗi của Chrome để tải video local, điền xong sẽ tự ngắt kết nối.
> Cấu trúc trang đăng của từng nền tảng và chi tiết đã kiểm chứng thực tế xem tại [docs/platform-notes.md](docs/platform-notes.md).

## Sử dụng bài dài trên X

<p align="center"><img src="https://github.com/CzzzzzzJ/mdldm-maitian-publisher/releases/download/media/demo.gif" width="720" alt="Demo quy trình bài dài trên X: bấm biểu tượng plugin, chọn ghi chú Obsidian, một lần bấm chèn vào bản nháp bài dài trên X" /></p>

1. Tạo một bài dài mới trên X, dừng ở trang chỉnh sửa (`x.com/compose/articles/edit/...`)
2. Bấm biểu tượng plugin trên thanh công cụ, bảng mở ra ở bên phải, chuyển sang tab “Bài dài trên X”
3. Lần đầu dùng: bấm “Chọn”, chọn thư mục thư viện Obsidian của bạn. Sau đó mỗi lần mở bảng, tối đa chỉ cần bấm “Ủy quyền” một lần
4. Bấm chọn ghi chú trong danh sách (sắp xếp theo thời gian sửa gần nhất, có thể tìm kiếm), kiểm tra cấu trúc và hình ảnh trong bản xem trước
5. Bấm “Chèn vào bản nháp bài dài hiện tại”, đợi tiến độ chạy xong, kiểm tra lại rồi tự đăng

> Bài dài trên X (Articles) cần đăng ký gói trả phí của X mới dùng được.

## Cách viết ghi chú

Viết như cách viết Obsidian bình thường:

| Trong Obsidian | Trong bài dài trên X |
| --- | --- |
| frontmatter `title:`, hoặc `# H1` đầu tiên | Tiêu đề |
| frontmatter `cover:`, hoặc hình đầu tiên sau H1, trước nội dung chính | Ảnh bìa (nên dùng tỉ lệ 5:2) |
| Nội dung trước H1 | Bỏ qua, phù hợp để viết ghi chú, checklist đăng bài |
| `##` / `###` | Tiêu đề nhỏ |
| Mỗi dòng chữ | Một đoạn văn |
| `**in đậm**` `==tô sáng==` `*in nghiêng*` `~~gạch ngang~~` `[chữ](link)` | Định dạng tương ứng (tô sáng chuyển thành in đậm) |
| `> trích dẫn`, `> [!tip] callout` | Khối trích dẫn |
| `- danh sách`, `1. danh sách` | Danh sách không thứ tự / có thứ tự |
| `![[ảnh.png]]`, `![](ảnh.png)` | Ảnh, chèn theo thứ tự xuất hiện |
| `![[video.mp4]]` | Một dòng chữ in đậm giữ chỗ, video cần tải lên thủ công trong trình chỉnh sửa |
| `---` đường phân cách, `%%ghi chú%%` | Bỏ qua |

Ảnh được tìm theo thứ tự “thư mục chứa ghi chú → thư mục gốc của thư viện → file cùng tên trong toàn bộ thư viện”. Ảnh trên 4 MB hoặc không phải PNG/JPEG/WebP sẽ tự nén thành JPEG.

<details>
<summary>Ghi chú ví dụ</summary>

```markdown
---
tags: [X长文]
---
> 发布前：补充回放链接（这行在 H1 之前，不会被插入）

# 一个人做 AI 知识站 10 个月复盘
![[01-封面.png]]

前几天，我受邀参加了一场 Space。

## 先交代基本盘
![[02-基本盘数据.png]]
- 知识站上线 **10 个月**
- 唯一 SKU：**500 元/年**

> 用户订阅的是你这个人，而不是某一节课。
```

</details>

## Nguyên lý và các lỗi đã gặp

Trình chỉnh sửa bài dài trên X dựa trên Draft.js. Plugin dùng `chrome.scripting.executeScript({ world: 'MAIN' })` để chạy [`lib/engine.js`](lib/engine.js) trong trang, lấy `editorState` qua React fiber, rồi ghi nội dung bằng cách mô phỏng thao tác dán.

- **Con trỏ**: DOM selection không đáng tin với Draft, trước mỗi lần ghi đều dùng `forceSelection` để đưa con trỏ về cuối văn bản
- **Mất định dạng**: khối đầu tiên của đoạn dán sẽ nhập vào khối đang đặt con trỏ và kế thừa định dạng của nó (tiêu đề nhỏ sẽ thành đoạn thường). Vì vậy trước mỗi đoạn chèn thêm một đoạn giữ chỗ có độ rộng bằng không, viết xong rồi dọn sạch cùng lúc
- **Ảnh bị xóa mất**: vừa tải ảnh xong mà viết chữ ngay, ảnh sẽ biến mất. Vì vậy sau mỗi ảnh đợi vài giây (chỉnh được trong bảng, mặc định 12 giây)
- **Ảnh bìa**: `input[data-testid=fileInput]` trên trang là cổng tải ảnh bìa, không phải ảnh chèn trong nội dung
- **Thiếu đoạn**: chèn xong đối chiếu từng đoạn theo thứ tự với bản gốc, đoạn nào thiếu thì chèn lại đúng vị trí (đoạn chèn lại không giữ in đậm và link)

> Đây là công cụ không chính thức, phụ thuộc vào cấu trúc trang của trình chỉnh sửa X. Sau khi X đổi giao diện có thể không dùng được, mời bạn gửi Issue.

### Cách làm của phần phân phối video

Các trang đăng của từng nền tảng đều thao tác bằng `chrome.debugger` (Chrome DevTools Protocol): [`lib/cdp.js`](lib/cdp.js) dùng `DOM.setFileInputFiles` để đưa đường dẫn tuyệt đối trên máy vào ô tải lên (xuyên được Shadow DOM, video lớn không đi qua bộ nhớ JS), dùng `Input.insertText` và phím bấm thật để nhập chữ, nút chỉ hiện khi di chuột qua thì dùng sự kiện chuột thật. Mỗi nền tảng một adapter, đặt trong [`lib/platforms/`](lib/platforms/), nền tảng đổi giao diện chỉ cần sửa file tương ứng.

### Tệp

- `sidepanel.*`: giao diện bảng; `video.js`: tab phân phối video
- `lib/publish.js`: quét dự án, điều phối theo nền tảng, đợi tải lên hoàn tất
- `lib/bundle.js`: quy tắc kiểm tra `publish.json` (`tools/validate.mjs` là bản dòng lệnh)
- `lib/platforms/*.js`: adapter của Bilibili, Xiaohongshu, Douyin, Video Channels, YouTube, X, Instagram — **bản VN bổ sung thêm adapter mới: TikTok (`lib/platforms/tiktok.js`) và Facebook (`lib/platforms/facebook.js`)**
- `lib/cdp.js`: điều khiển giao diện gỡ lỗi của Chrome
- `lib/devbridge.js`, `tools/`: cầu nối local dùng khi phát triển, chỉ bật khi “Tải tiện ích đã giải nén”
- `tools/try-adapter.mjs`: chạy thử một adapter điền form trên trang đăng thật từ dòng lệnh (`node --import ./tools/adapter-loader.mjs tools/try-adapter.mjs <平台> <工程目录>`; đặt `CDP_PORT` để kết nối trực tiếp tới Chrome đang mở cổng gỡ lỗi)
- `lib/md.js`: Obsidian Markdown → đoạn nội dung (kiểm tra: `node tests/md.test.mjs <笔记路径>`)
- `lib/engine.js`: engine chèn chạy trong trang chỉnh sửa
- `lib/vault.js`: đọc thư viện local (File System Access API, handle ủy quyền lưu trong IndexedDB)

## Liên hệ tác giả

<p align="center"><a href="https://www.mdldm.club/ai-course-promotion?utm_source=github&utm_medium=readme&utm_campaign=publisher"><img src="docs/readme/author.png" alt="麦当 mdldm · Blogger dạy AI Agent từ con số 0 · Trang kiến thức mdldm.club" /></a></p>

Dự án này do **麦当mdldm** phát triển, là một phần trong quy trình làm nội dung “công ty một người” của tôi.

- **Muốn học cách dùng AI làm ra công cụ và sản phẩm của riêng mình**: truy cập 👉 [**Trang kiến thức của 麦当 mdldm.club**](https://www.mdldm.club/ai-course-promotion?utm_source=github&utm_medium=readme&utm_campaign=publisher). Khóa học AI Agent / Vibe Coding từ con số 0, livestream hàng tuần cho thành viên, nhóm hỏi đáp đều ở đây
- **Muốn tự dựng một trang bán kiến thức trả phí của riêng mình**: xem [mdldm Knowledge Kit](https://github.com/CzzzzzzJ/mdldm-knowledge-kit) mã nguồn mở của tôi
- **Lỗi và đề xuất tính năng**: gửi [GitHub Issue](https://github.com/CzzzzzzJ/mdldm-maitian-publisher/issues)
- **Hợp tác khóa học, hợp tác thương hiệu, đào tạo AI cho doanh nghiệp**: liên hệ qua [X / Twitter](https://x.com/czzzzzzJ_) hoặc [trang liên hệ cá nhân](https://www.mdldm.club/about), hoặc tìm **麦当mdldm** trên Bilibili, Xiaohongshu, Douyin

| WeChat cá nhân |
| --- |
| <img src="docs/assets/wechat-personal.jpg" width="280" alt="Mã QR WeChat cá nhân của 麦当mdldm" /> |
| Quét mã để kết bạn, ghi chú `X长文插件` |

Nếu plugin này giúp bạn tiết kiệm thời gian, hãy bấm ⭐ Star, và cho tôi biết bạn đã dùng nó đăng gì bằng cách nhắn [@czzzzzzJ_](https://x.com/czzzzzzJ_) trên X.

## License

[Apache License 2.0](LICENSE). Apache-2.0 không cấp quyền thương hiệu đối với tên `mdldm`, tên 麦当 hay Logo.
