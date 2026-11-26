import { evaluate, setFiles, sleep, waitFor, typeLines, focusEnd } from '../cdp.js';

// Facebook Reels: mở trang tạo Reels → tải video → điền caption (được để link) → (ảnh bìa / hẹn giờ nếu có)
// CHỈ ĐIỀN FORM, KHÔNG BẤM ĐĂNG / CHIA SẺ. Nút đăng cuối cùng do bạn bấm trên Facebook.
// Giao diện Facebook hay đổi theo tài khoản/ngôn ngữ nên các bước hẹn giờ/ảnh bìa
// chỉ thử theo dấu hiệu đã biết; không làm được thì báo rõ, không đoán.
const FILE_INPUT = `document.querySelector('input[type=file][accept*=video]')`;
const CAPTION = `[...document.querySelectorAll('[contenteditable="true"]')].find(e=>e.getClientRects().length)`;

// Hẹn giờ: mục "Tùy chọn lên lịch" (Scheduling options) → chọn "Lên lịch" → nhập ngày/giờ.
async function schedule(ctx) {
  const T = ctx.tabId, s = ctx.schedule;
  const opened = await evaluate(T, `(()=>{const els=[...document.querySelectorAll('div[role=button],button,span')].filter(e=>e.getClientRects().length);
    const hit=els.find(e=>/Scheduling options|Tùy chọn lên lịch|Lên lịch đăng/i.test(e.innerText||'')&&e.innerText.length<60); if(!hit) return false; hit.click(); return true})()`).catch(() => false);
  if (!opened) { ctx.fail('Không tìm thấy mục hẹn giờ (Scheduling options) trên trang tạo Reels — hãy set lịch tay trước khi bấm Đăng'); return; }
  await sleep(1200);
  const radio = await evaluate(T, `(()=>{const els=[...document.querySelectorAll('input[type=radio],div[role=radio]')].filter(e=>e.getClientRects().length);
    const hit=els.find(e=>/Schedule|Lên lịch/i.test((e.closest('label')||e).innerText||'')); if(!hit) return false; hit.click(); return true})()`).catch(() => false);
  if (!radio) { ctx.fail('Đã mở mục hẹn giờ nhưng không chọn được "Lên lịch" — hãy set lịch tay trước khi bấm Đăng'); return; }
  await sleep(800);
  const dateInput = `[...document.querySelectorAll('input')].find(i=>i.getClientRects().length&&/date/i.test(i.type+(i.placeholder||'')+(i.getAttribute('aria-label')||'')))`;
  const timeInput = `[...document.querySelectorAll('input')].find(i=>i.getClientRects().length&&/time/i.test(i.type+(i.placeholder||'')+(i.getAttribute('aria-label')||'')))`;
  const hasInputs = await waitFor(T, `!!(${dateInput}) && !!(${timeInput})`, 8000).catch(() => null);
  if (!hasInputs) { ctx.fail('Đã chọn Lên lịch nhưng không thấy ô ngày/giờ để điền — hãy set lịch tay trước khi bấm Đăng'); return; }
  const p2 = (n) => String(n).padStart(2, '0');
  await evaluate(T, `(()=>{const d=${dateInput},t=${timeInput};
    const set=(el,v)=>{const s=Object.getOwnPropertyDescriptor(el.constructor.prototype,'value').set; s.call(el,v); el.dispatchEvent(new Event('input',{bubbles:true})); el.dispatchEvent(new Event('change',{bubbles:true}));};
    set(d,'${s.y}-${p2(s.m)}-${p2(s.d)}'); set(t,'${s.hm}'); return 1})()`);
  await sleep(800);
  const got = await evaluate(T, `(()=>{const d=${dateInput},t=${timeInput}; return (d?d.value:'')+' '+(t?t.value:'')})()`).catch(() => '');
  if (got.includes(`${s.y}-${p2(s.m)}-${p2(s.d)}`) && got.includes(s.hm)) ctx.log(`Hẹn giờ đăng: ${s.text} (giờ Việt Nam)`);
  else ctx.fail(`Hẹn giờ chưa set đúng: trang đang là "${got}", cần ${s.y}-${p2(s.m)}-${p2(s.d)} ${s.hm} — hãy set lịch tay trước khi bấm Đăng`);
}

export default {
  id: 'facebook',
  name: 'Facebook',
  url: 'https://www.facebook.com/reels/create/',
  ready: `!!${FILE_INPUT}`,

  async fill(ctx) {
    const { tabId: T, p } = ctx;
    await setFiles(T, FILE_INPUT, [ctx.video]);
    ctx.log('Video bắt đầu tải lên Facebook Reels');
    if (!await waitFor(T, `!!${CAPTION}`, 120000, 1000)) throw new Error('Tải video lên rồi mà không thấy ô caption (có thể video chưa xử lý xong hoặc Facebook đổi giao diện)');
    await sleep(2000);

    // Caption Facebook viết dài được, được để link trong caption.
    await focusEnd(T, CAPTION);
    await typeLines(T, p.caption);
    await sleep(800);
    const got = await evaluate(T, `${CAPTION}.innerText`).catch(() => '');
    const want = (p.caption || '').replace(/\n+/g, '\n').trim();
    const have = (got || '').replace(/\n+/g, '\n').trim();
    if (have !== want) ctx.fail(`Caption chưa khớp (trang ${[...have].length} ký tự, cần ${[...want].length} ký tự) — hãy kiểm tra lại trước khi bấm Đăng`);
    else ctx.log(`Caption: ${[...want].length} ký tự`);

    // Ảnh bìa: Reels cho chọn ảnh thu nhỏ sau khi video xử lý xong.
    // Có ô tải ảnh thì dùng, không có thì để khung mặc định, không fail cả form.
    const cover = ctx.cover('16x9') || ctx.cover('4x3');
    if (cover) {
      const hasCoverInput = await evaluate(T, `(()=>{const i=[...document.querySelectorAll('input[type=file][accept*=image]')].find(e=>e.getClientRects().length); return !!i})()`).catch(() => false);
      if (hasCoverInput) {
        await setFiles(T, `[...document.querySelectorAll('input[type=file][accept*=image]')].find(e=>e.getClientRects().length)`, [cover]);
        await sleep(3000);
        ctx.log(`Ảnh bìa: ${cover.split('/').pop()}`);
      } else ctx.note('Không thấy ô đổi ảnh bìa trên trang này, sẽ dùng khung hình mặc định của video');
    }

    if (ctx.schedule) await schedule(ctx);
    ctx.note('Đã điền xong — bạn tự kiểm tra caption/giờ hẹn rồi bấm Đăng trên Facebook. Maitian không tự bấm đăng.');
  },

  // Video xử lý xong khi ô caption đã hiện và không còn phần trăm đang tải lên.
  uploadDone: `(()=>{const t=document.body.innerText||''; return !!document.querySelector('[contenteditable="true"]') && !/Uploading\\s*\\(?\\d+%|Đang tải lên\\s*\\(?\\d+%/.test(t)})()`,

  // Sau khi đăng: trang Reels của tài khoản, tìm video theo dòng đầu caption.
  // Lưu ý: Facebook đôi khi cần mở đúng trang cá nhân/Page; không tìm thấy thì trả null để hub báo.
  links: {
    url: 'https://www.facebook.com/reels/',
    ready: `document.readyState === 'complete'`,
    async collect(T, p) {
      const head = [...p.caption.split('\n')[0].trim()].slice(0, 30).join('');
      if (!await waitFor(T, `document.querySelectorAll('a[href*="/reel/"]').length > 0`, 30000)) return null;
      const hit = await evaluate(T, `(()=>{const as=[...document.querySelectorAll('a[href*="/reel/"]')];
        const a=as.find(x=>{const card=x.closest('div'); return card && card.innerText.includes(${JSON.stringify(head)})});
        return a ? a.getAttribute('href') : null})()`).catch(() => null);
      if (!hit) return null;
      const url = hit.startsWith('http') ? hit : `https://www.facebook.com${hit}`;
      return { status: 'Đã đăng', url };
    },
  },
};
