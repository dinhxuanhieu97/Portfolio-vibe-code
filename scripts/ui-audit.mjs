// Usage: npm i -D playwright && npx vite build && npx vite preview --port 4173 && node scripts/ui-audit.mjs
import { chromium } from 'playwright';
const URL = process.env.UI_URL || 'http://localhost:4173/';
const results = [];
const rec = (id, name, ok, detail) => results.push({ id, name, ok, detail });

const browser = await chromium.launch();
async function page(w) {
  const p = await browser.newPage({ viewport: { width: w, height: 900 } });
  await p.goto(URL, { waitUntil: 'networkidle' });
  await p.evaluate(async () => { // trigger whileInView animations
    for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
  });
  await p.waitForTimeout(800);
  return p;
}

// 1 horizontal overflow at 3 widths
for (const w of [375, 768, 1440]) {
  const p = await page(w);
  const r = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  rec(1, `Không trượt ngang @${w}px`, r.sw <= r.iw, `scrollWidth=${r.sw}, viewport=${r.iw}`);
  if (w === 375) {
    const about = await p.evaluate(() => getComputedStyle(document.querySelector('#about')).overflowX);
    rec(1, 'About có overflow-x hidden', about === 'hidden', `overflowX=${about}`);
  }
  await p.close();
}

// 2 footer link tap height >= 32
{
  const p = await page(375);
  const h = await p.evaluate(() => [...document.querySelectorAll('footer a')].filter(a => a.parentElement.className.includes('gap-8')).map(a => a.getBoundingClientRect().height));
  rec(2, 'Link footer cao >= 32px @375', h.length > 0 && Math.min(...h) >= 32, `heights=${h.map(x=>Math.round(x)).join(',')}`);
  await p.close();
}

// 3 + 5 + 4 at 375
{
  const p = await page(375);
  const cta = await p.evaluate(() => {
    const a = [...document.querySelectorAll('a')].find(x => x.textContent.includes('View All Projects on GitHub'));
    if (!a) return null;
    const span = a.querySelector('span'); return { h: a.offsetHeight, ws: getComputedStyle(a).whiteSpace, lines: span.getClientRects().length, sw: a.scrollWidth, cw: a.clientWidth };
  });
  rec(3, 'Nút GitHub 1 dòng @375', !!cta && cta.ws === 'nowrap' && cta.lines === 1, JSON.stringify(cta));
  const tn = await p.evaluate(() => {
    const s = [...document.querySelectorAll('#projects span')].find(x => x.textContent.trim() === 'Thangmay HPM');
    if (!s) return null;
    return { ellipsis: getComputedStyle(s).textOverflow, clipped: s.scrollWidth > s.clientWidth + 1, cls: s.className };
  });
  rec(5, 'Tên Thangmay HPM không bị cắt', !!tn && tn.ellipsis !== 'ellipsis' && !tn.clipped, JSON.stringify(tn));
  const icon = await p.evaluate(() => {
    const b = document.querySelector('#services .w-12.h-12');
    return b ? b.offsetWidth : null; // offsetWidth ignores the card's scale transform
  });
  rec(4, 'Ô icon Services giữ 48px @375', icon === 48, `width=${icon}`);
  await p.close();
}

// 7 heading font and size at 1440
{
  const p = await page(1440);
  const h2 = await p.evaluate(() => ['about','process','services','tech-stack','projects','contact','why-work-with-me'].map(id => {
    const sec = document.getElementById(id) || document.querySelector(`section:nth-of-type(1)`);
    const h = sec && sec.querySelector('h2');
    if (!h) return { id, missing: true };
    const cs = getComputedStyle(h);
    return { id, fs: cs.fontSize, ff: cs.fontFamily.split(',')[0], tr: cs.letterSpacing };
  }));
  const found = h2.filter(x => !x.missing);
  const sizes = new Set(found.map(x => x.fs));
  const fams = new Set(found.map(x => x.ff));
  rec(7, 'Tiêu đề h2 cùng cỡ @1440', found.length >= 6 && sizes.size === 1 && [...sizes][0] === '48px', JSON.stringify(found));
  rec(7, 'Tiêu đề h2 cùng font', fams.size === 1, [...fams].join(' | '));
  await p.close();
}

// 8 h3 card titles size
{
  const p = await page(1440);
  const h3 = await p.evaluate(() => ['#services','#tech-stack','#process','#why-work-with-me','#why-work'].flatMap(sel => {
    const s = document.querySelector(sel); return s ? [...s.querySelectorAll('h3')].map(h => ({ sel, fs: getComputedStyle(h).fontSize, ff: getComputedStyle(h).fontFamily.split(',')[0] })) : [];
  }));
  const sizes = new Set(h3.map(x => x.fs));
  rec(8, 'h3 thẻ cùng cỡ 20px @1440', h3.length > 0 && sizes.size === 1 && [...sizes][0] === '20px', JSON.stringify([...new Map(h3.map(x=>[x.sel+x.fs,x])).values()]));
  rec(8, 'h3 thẻ cùng font', new Set(h3.map(x=>x.ff)).size === 1, h3.length ? [...new Set(h3.map(x=>x.ff))].join(' | ') : 'no h3');
  await p.close();
}

// 9 section rhythm @1440 and @375
for (const w of [375, 1440]) {
  const p = await page(w);
  const pad = await p.evaluate(() => ['about','process','services','tech-stack','projects','contact'].map(id => {
    const s = document.getElementById(id); return { id, pt: getComputedStyle(s).paddingTop };
  }));
  const uniq = new Set(pad.map(x => x.pt));
  rec(9, `Padding section đồng nhất @${w}px`, uniq.size === 1, JSON.stringify(pad));
  if (w === 1440) {
    const mw = await p.evaluate(() => getComputedStyle(document.querySelector('#contact .max-w-7xl, #contact .relative.z-10')).maxWidth);
    rec(9, 'Max-width Contact là 1280px', mw === '1280px', `maxWidth=${mw}`);
  }
  await p.close();
}

// 10 intro paragraph size @1440
{
  const p = await page(1440);
  const r = await p.evaluate(() => ({
    contact: getComputedStyle(document.querySelector('#contact p.text-pretty, #contact p')).fontSize,
    projects: getComputedStyle(document.querySelector('#projects p.text-pretty')).fontSize,
  }));
  rec(10, 'Đoạn intro Contact và Projects cùng 18px @1440', r.contact === r.projects && r.projects === '18px', JSON.stringify(r));
  await p.close();
}

// 11 card radius and padding
{
  const p = await page(1440);
  const r = await p.evaluate(() => {
    const tech = document.querySelector('#tech-stack .glass-panel');
    const why = document.querySelector('.glass-panel.p-8, #why-work-with-me .glass-panel') || [...document.querySelectorAll('section .glass-panel')].find(e => e.className.includes('items-start'));
    return {
      techRadius: tech && getComputedStyle(tech).borderRadius,
      techBorder: tech && getComputedStyle(tech).borderTopColor,
      whyPad: why && getComputedStyle(why).paddingTop,
    };
  });
  rec(11, 'Bo góc thẻ TechStack = 24px', r.techRadius === '24px', `radius=${r.techRadius}`);
  rec(11, 'Đệm thẻ WhyWork = 32px', r.whyPad === '32px', `padding=${r.whyPad}`);
  await p.close();
}

// 12 VIEW prefix visible only from lg; button one line at 1000px
for (const w of [1000, 1280]) {
  const p = await page(w);
  const r = await p.evaluate(() => {
    const spans = [...document.querySelectorAll('#projects span.hidden')].filter(s => s.textContent.trim() === 'VIEW');
    const vis = spans.length ? getComputedStyle(spans[0]).display : null;
    const btn = [...document.querySelectorAll('#projects a')].find(a => a.textContent.includes('GITHUB') && a.className.includes('inline-flex'));
    return { vis, h: btn ? btn.getBoundingClientRect().height : null };
  });
  if (w === 1000) rec(12, 'Ẩn chữ VIEW dưới lg @1000px', r.vis === 'none', `display=${r.vis}, btnH=${r.h}`);
  if (w === 1280) rec(12, 'Hiện chữ VIEW từ lg @1280px', r.vis !== 'none', `display=${r.vis}`);
  await p.close();
}

// 13 no text under 12px in projects and contact
{
  const p = await page(1440);
  const small = await p.evaluate(() => {
    const out = [];
    for (const root of [document.querySelector('#projects'), document.querySelector('#contact')]) {
      root.querySelectorAll('*').forEach(el => {
        if (!el.childNodes.length || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return;
        const fs = parseFloat(getComputedStyle(el).fontSize);
        if (fs < 12) out.push(`${el.tagName}:${fs}`);
      });
    }
    return out;
  });
  rec(13, 'Không còn chữ < 12px trong Projects/Contact', small.length === 0, small.slice(0,5).join(', ') || 'none');
  await p.close();
}

// 14 hover feedback on contact rows (dark mode)
{
  const p = await page(1440);
  const r = await p.evaluate(() => {
    const row = document.querySelector('#contact a.group.flex.items-center.gap-4');
    return row ? { before: getComputedStyle(row).backgroundColor } : null;
  });
  if (r) {
    const row = p.locator('#contact a.group.flex.items-center.gap-4').first();
    await row.scrollIntoViewIfNeeded();
    await row.hover();
    await p.waitForTimeout(400);
    const after = await row.evaluate(el => getComputedStyle(el).backgroundColor);
    rec(14, 'Hàng liên hệ đổi nền khi rê chuột', after !== r.before, `${r.before} -> ${after}`);
  } else rec(14, 'Hàng liên hệ đổi nền khi rê chuột', false, 'row not found');
  await p.close();
}

// 15 text-wrap pretty on body paragraph
{
  const p = await page(1440);
  const tw = await p.evaluate(() => getComputedStyle(document.querySelector('#about .space-y-4 p')).textWrap || getComputedStyle(document.querySelector('#about .space-y-4 p')).textWrapStyle);
  rec(15, 'Đoạn About có text-wrap: pretty', tw === 'pretty', `textWrap=${tw}`);
  await p.close();
}

await browser.close();
for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'} | #${r.id} | ${r.name} | ${r.detail}`);
const fails = results.filter(r => !r.ok).length;
console.log(`\nTotal ${results.length}, fail ${fails}`);
