const http = require('http');
const fs = require('fs');
(async () => {
  const version = await new Promise((res,rej)=>http.get('http://127.0.0.1:9222/json/version', r=>{let d='';r.on('data',c=>d+=c);r.on('end',()=>res(JSON.parse(d)));}).on('error',rej));
  const wsUrl = version.webSocketDebuggerUrl;
  const ws = new WebSocket(wsUrl);
  let id=0; const pending=new Map();
  function send(method, params={}, sessionId){
    return new Promise((resolve,reject)=>{
      const msg={id:++id, method, params};
      if(sessionId) msg.sessionId=sessionId;
      pending.set(id,{resolve,reject});
      ws.send(JSON.stringify(msg));
    });
  }
  ws.onmessage = (e)=>{ const m=JSON.parse(e.data); if(m.id && pending.has(m.id)){ pending.get(m.id).resolve(m); pending.delete(m.id);} };
  ws.onerror = (e)=>{ console.error('ws err', e.message); process.exit(1); };
  await new Promise(r=>ws.onopen=r);
  const {result:{targetId}} = await send('Target.createTarget',{url:'about:blank'});
  const {result:{sessionId}} = await send('Target.attachToTarget',{targetId, flatten:true});
  await send('Runtime.enable',{},sessionId);
  await send('Page.enable',{},sessionId);
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:3,mobile:true},sessionId);
  await send('Page.navigate',{url:'https://eva-sigma-sable.vercel.app/'},sessionId);
  await new Promise(r=>setTimeout(r,4000));
  const expr = `(() => {
    const vw = window.innerWidth; const sw=document.documentElement.scrollWidth; const bw=document.body.scrollWidth;
    const els=[...document.querySelectorAll('body,#root,main,header,section,footer,.container,.hero-inner,.about-grid,.services-grid,.training-layout,.contact-grid,.gallery-grid,.footer-grid,.services-header,.service-card,.gallery-item,.hero-content,.hero-visual,.about-media,.about-content,.training-intro,.training-programs,.why-grid')];
    const offenders = els.map(el=>{const r=el.getBoundingClientRect(); const cs=getComputedStyle(el); return {tag:el.tagName.toLowerCase(), cls:(el.className&&el.className.toString().slice(0,50))||'', l:+r.left.toFixed(1), r:+r.right.toFixed(1), w:+r.width.toFixed(1), ox:cs.overflowX, d:cs.display, pos:cs.position, mw:cs.minWidth};}).filter(x=>x.r>392 || x.l<-2 || x.w>395);
    return {vw,sw,bw,client:document.documentElement.clientWidth, dir:document.documentElement.dir, lang:document.documentElement.lang, bodyW:+document.body.getBoundingClientRect().width.toFixed(1), offenders};
  })()`;
  const r = await send('Runtime.evaluate',{expression:expr, returnByValue:true, awaitPromise:true},sessionId);
  console.log(JSON.stringify(r.result.result.value));
  ws.close();
  process.exit(0);
})().catch(e=>{console.error(e); process.exit(1);});
