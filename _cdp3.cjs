const http = require('http');
(async () => {
  const version = await new Promise((res,rej)=>http.get('http://127.0.0.1:9222/json/version', r=>{let d='';r.on('data',c=>d+=c);r.on('end',()=>res(JSON.parse(d)));}).on('error',rej));
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  let id=0; const pending=new Map();
  function send(method, params={}, sessionId){
    return new Promise((resolve,reject)=>{ const msg={id:++id, method, params}; if(sessionId) msg.sessionId=sessionId; pending.set(id,{resolve,reject}); ws.send(JSON.stringify(msg)); });
  }
  ws.onmessage = (e)=>{ const m=JSON.parse(e.data); if(m.id && pending.has(m.id)){ pending.get(m.id).resolve(m); pending.delete(m.id);} };
  await new Promise(r=>ws.onopen=r);
  const {result:{targetId}} = await send('Target.createTarget',{url:'about:blank'});
  const {result:{sessionId}} = await send('Target.attachToTarget',{targetId, flatten:true});
  await send('Page.enable',{},sessionId);
  await send('Runtime.enable',{},sessionId);
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:3,mobile:true},sessionId);
  await send('Emulation.setUserAgentOverride',{userAgent:'Mozilla/5.0 (Linux; Android 13; Pixel 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'},sessionId);
  // set lang before load
  await send('Page.addScriptToEvaluateOnNewDocument',{source:"try{localStorage.setItem('eva-lang','ar');}catch(e){}"},sessionId);
  await send('Page.navigate',{url:'https://eva-sigma-sable.vercel.app/'},sessionId);
  await new Promise(r=>setTimeout(r,4500));
  const expr = `(() => {
    const vw=window.innerWidth, sw=document.documentElement.scrollWidth, bw=document.body.scrollWidth;
    const els=[...document.querySelectorAll('body,#root,main,header,section,footer,.container,.hero-inner,.hero-content,.hero-visual,.about-grid,.services-header,.service-card,.training-layout,.gallery-grid,.contact-grid,.contact-panel,.footer-grid')];
    return {vw,sw,bw,client:document.documentElement.clientWidth,dir:document.documentElement.dir,lang:document.documentElement.lang, bodyW:+document.body.getBoundingClientRect().width.toFixed(1),
      offenders:els.map(el=>{const r=el.getBoundingClientRect(); const cs=getComputedStyle(el); return {cls:(el.className&&el.className.toString().slice(0,45))||el.tagName.toLowerCase(), l:+r.left.toFixed(1), r:+r.right.toFixed(1), w:+r.width.toFixed(1), ox:cs.overflowX, d:cs.display, mw:cs.minWidth, pos:cs.position};}).filter(x=>x.r>392||x.l<-2||x.w>395),
      firstSection: (()=>{const s=document.querySelector('.hero'); if(!s) return null; const r=s.getBoundingClientRect(); return {l:r.left,r:r.right,w:r.width};})()
    };
  })()`;
  const r = await send('Runtime.evaluate',{expression:expr, returnByValue:true},sessionId);
  console.log(JSON.stringify(r.result.result.value));
  const shot = await send('Page.captureScreenshot',{format:'png'},sessionId);
  require('fs').writeFileSync('D:/eva narjess/_ar_mobile2.png', Buffer.from(shot.result.data,'base64'));
  ws.close(); process.exit(0);
})().catch(e=>{console.error(e.message); process.exit(1);});
