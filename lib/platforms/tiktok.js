import { evaluate, setFiles, sleep, waitFor, typeLines, focusEnd } from '../cdp.js';

// TikTok Studio (bản quốc tế): mở trang đăng → tải video → điền caption → (ảnh bìa / hẹn giờ nếu có)
// CHỈ ĐIỀN FORM, KHÔNG BẤM POST / ĐĂNG. Nút đăng cuối cùng do bạn bấm trên TikTok Studio.
// Trang đăng dùng React + contenteditable, chống bot khá mạnh nên thao tác giống người
// (đợi form hiện, gõ từng dòng, đọc lại để đối chiếu); chỗ nào không chắc thì báo rõ, không đoán.
const FILE_INPUT = `document.querySelector('input[type=file][accept*=video]')`;
const CAPTION = `[...document.querySelectorAll('[contenteditable="true"]')].find(e=>e.getClientRects().length)`;
// Ô hẹn giờ của TikTok Studio: bật "Schedule" rồi chọn ngày/giờ. Giao diện hay đổi,
// nên hàm này chỉ thử theo các dấu hiệu đã biết; không set được thì báo rõ để bạn set tay.
async function schedule(ctx) {
  const T = ctx.tabId, s = ctx.schedule;
  const toggle = await evaluate(T, `(()=>{const els=[...document.querySelectorAll('button,[role=switch],[role=radio],label')].filter(e=>e.getClientRects().length);
    const hit=els.find(e=>/^(Schedule|Lên lịch|Đặt lịch)$/i.test(e.innerText.trim())); if(!hit) return null; hit.click(); return hit.innerText.trim()})()`).catch(() => null);
  if (!toggle) { ctx.fail('Không tìm thấy nút hẹn giờ "Schedule" trên TikTok Studio — hãy set lịch tay trước khi bấm Post'); return; }
  await sleep(1200);
  const dateInput = `[...document.querySelectorAll('input')].find(i=>i.getClientRects().length&&/date/i.test(i.type+(i.placeholder||'')+(i.getAttribute('aria-label')||'')))`;
  const timeInput = `[...document.querySelectorAll('input')].find(i=>i.getClientRects().length&&/time/i.test(i.type+(i.placeholder||'')+(i.getAttribute('aria-label')||'')))`;
  const hasInputs = await waitFor(T, `!!(${dateInput}) && !!(${timeInput})`, 8000).catch(() => null);
  if (!hasInputs) { ctx.fail('Đã bật Schedule nhưng không thấy ô ngày/giờ để điền — hãy set lịch tay trước khi bấm Post'); return; }
  const p2 = (n) => String(n).padStart(2, '0');
  await evaluate(T, `(()=>{const d=${dateInput},t=${timeInput};
    const set=(el,v)=>{const s=Object.getOwnPropertyDescriptor(el.constructor.prototype,'value').set; s.call(el,v); el.dispatchEvent(new Event('input',{bubbles:true})); el.dispatchEvent(new Event('change',{bubbles:true}));};
    set(d,'${s.y}-${p2(s.m)}-${p2(s.d)}'); set(t,'${s.hm}'); return 1})()`);
  await sleep(800);
  const got = await evaluate(T, `(()=>{const d=${dateInput},t=${timeInput}; return (d?d.value:'')+' '+(t?t.value:'')})()`).catch(() => '');
  if (got.includes(`${s.y}-${p2(s.m)}-${p2(s.d)}`) && got.includes(s.hm)) ctx.log(`Hẹn giờ đăng: ${s.text} (giờ Việt Nam)`);
  else ctx.fail(`Hẹn giờ chưa set đúng: trang đang là "${got}", cần ${s.y}-${p2(s.m)}-${p2(s.d)} ${s.hm} — hãy set lịch tay trước khi bấm Post`);
}

export default {
  id: 'tiktok',
  name: 'TikTok',
  url: 'https://www.tiktok.com/tiktokstudio/upload',
  ready: `!!${FILE_INPUT}`,

  async fill(ctx) {
    const { tabId: T, p } = ctx;
    await setFiles(T, FILE_INPUT, [ctx.video]);
    ctx.log('Video bắt đầu tải lên TikTok Studio');
    if (!await waitFor(T, `!!${CAPTION}`, 120000, 1000)) throw new Error('Tải video lên rồi mà không thấy ô caption (có thể video chưa xử lý xong hoặc TikTok đổi giao diện)');
    await sleep(2000);

    // Caption: gõ từng dòng rồi đọc lại đối chiếu (hashtag ở cuối hay bật gợi ý, bấm ra ngoài để thu lại)
    await focusEnd(T, CAPTION);
    await typeLines(T, p.caption);
    await sleep(800);
    const got = await evaluate(T, `${CAPTION}.innerText`).catch(() => '');
    const want = (p.caption || '').replace(/\n+/g, '\n').trim();
    const have = (got || '').replace(/\n+/g, '\n').trim();
    if (have !== want) ctx.fail(`Caption chưa khớp (trang ${[...have].length} ký tự, cần ${[...want].length} ký tự) — hãy kiểm tra lại trước khi bấm Post`);
    else ctx.log(`Caption: ${[...want].length} ký tự`);

    // Ảnh bìa: TikTok Studio cho đổi khung bìa sau khi video xử lý xong.
    // Có ô tải ảnh thì dùng, không có thì để khung mặc định, không fail cả form.
    const cover = ctx.cover('16x9') || ctx.cover('4x3');
    if (cover) {
      const done = await evaluate(T, `(()=>{const i=[...document.querySelectorAll('input[type=file][accept*=image]')].find(e=>e.getClientRects().length); return !!i})()`).catch(() => false);
      if (done) {
        await setFiles(T, `[...document.querySelectorAll('input[type=file][accept*=image]')].find(e=>e.getClientRects().length)`, [cover]);
        await sleep(3000);
        ctx.log(`Ảnh bìa: ${cover.split('/').pop()}`);
      } else ctx.note('Không thấy ô đổi ảnh bìa trên trang này, sẽ dùng khung hình mặc định của video');
    }

    if (ctx.schedule) await schedule(ctx);
    ctx.note('Đã điền xong — bạn tự kiểm tra caption/giờ hẹn rồi bấm Post trên TikTok Studio. Maitian không tự bấm đăng.');
  },

  // Video xử lý xong khi ô caption đã hiện và không còn phần trăm đang tải lên.
  uploadDone: `(()=>{const t=document.body.innerText||''; return !!document.querySelector('[contenteditable="true"]') && !/Uploading\\s*\\(?\\d+%|Đang tải lên\\s*\\(?\\d+%/.test(t)})()`,

  // Sau khi đăng: trang quản lý nội dung của TikTok Studio, tìm video theo dòng đầu caption.
  links: {
    url: 'https://www.tiktok.com/tiktokstudio/content',
    ready: `document.readyState === 'complete'`,
    async collect(T, p) {
      const head = [...p.caption.split('\n')[0].trim()].slice(0, 30).join('');
      if (!await waitFor(T, `document.querySelectorAll('a[href*="/video/"]').length > 0`, 30000)) return null;
      const hit = await evaluate(T, `(()=>{const as=[...document.querySelectorAll('a[href*="/video/"]')];
        const a=as.find(x=>{const card=x.closest('div'); return card && card.innerText.includes(${JSON.stringify(head)})});
        return a ? a.getAttribute('href') : null})()`).catch(() => null);
      if (!hit) return null;
      const url = hit.startsWith('http') ? hit : `https://www.tiktok.com${hit}`;
      return { status: 'Đã đăng', url };
    },
  },
};
