const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({headless:true});
  const context = await browser.newContext({viewport:{width:390,height:844}});
  const page = await context.newPage();
  await page.goto('https://eva-sigma-sable.vercel.app/', {waitUntil:'networkidle', timeout:30000});
  await page.waitForTimeout(1000);
  const data = await page.evaluate(() => {
    const vw = window.innerWidth;
    const sw = document.documentElement.scrollWidth;
    const bw = document.body.scrollWidth;
    const els = [...document.querySelectorAll('body, #root, main, header, section, footer, .container, .hero-inner, .about-grid, .services-grid, .training-layout, .contact-grid, .gallery-grid, .footer-grid')];
    return {
      vw, sw, bw, client: document.documentElement.clientWidth,
      dir: document.documentElement.dir, lang: document.documentElement.lang,
      bodyW: document.body.getBoundingClientRect().width,
      offenders: els.map(el => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return {tag: el.tagName.toLowerCase(), cls: (el.className && el.className.toString().slice(0,40))||'', left:r.left, right:r.right, width:r.width, overflowX: cs.overflowX, display:cs.display, minW:cs.minWidth, maxW:cs.maxWidth, pos:cs.position};
      }).filter(x => x.right > 391 || x.left < -1 || x.width > 392)
    };
  });
  console.log(JSON.stringify(data));
  await page.screenshot({path:'D:/eva narjess/_pw_mobile.png', fullPage:false});
  // switch to AR
  await page.click('button:has-text("AR")').catch(()=>{});
  await page.waitForTimeout(800);
  const dataAr = await page.evaluate(() => {
    const vw = window.innerWidth;
    const sw = document.documentElement.scrollWidth;
    const els = [...document.querySelectorAll('body, #root, main, header, section, footer, .container, .hero-inner, .about-grid, .services-grid, .training-layout, .contact-grid, .gallery-grid, .footer-grid')];
    return {vw, sw, bw: document.body.scrollWidth, dir: document.documentElement.dir, lang: document.documentElement.lang,
      offenders: els.map(el=>{const r=el.getBoundingClientRect(); const cs=getComputedStyle(el); return {tag:el.tagName.toLowerCase(), cls:(el.className&&el.className.toString().slice(0,40))||'', left:r.left,right:r.right,width:r.width,overflowX:cs.overflowX,minW:cs.minWidth,display:cs.display};}).filter(x=>x.right>391||x.left<-1||x.width>392)
    };
  });
  console.log('AR:'+JSON.stringify(dataAr));
  await page.screenshot({path:'D:/eva narjess/_pw_mobile_ar.png', fullPage:false});
  await browser.close();
})().catch(e=>{console.error(e.message); process.exit(1);});
