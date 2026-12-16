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
  // NO Emulation.setDeviceMetricsOverride - use window-size only? actually headless was started with 390,844
  await send('Page.navigate',{url:'http://localhost:4173/'},sessionId);
  await new Promise(r=>setTimeout(r,4000));
  const expr = `(() => {
    const vw=window.innerWidth, sw=document.documentElement.scrollWidth;
    const els=[...document.querySelectorAll('body,#root,main,header,.header-inner,.container,section')];
    return {vw,sw,dir:document.documentElement.dir,lang:document.documentElement.lang, bodyW:document.body.getBoundingClientRect().width,
      offenders:els.map(el=>{const r=el.getBoundingClientRect(); const cs=getComputedStyle(el); return {cls:(el.className&&el.className.toString().slice(0,40))||el.tagName.toLowerCase(), l:+r.left.toFixed(1), r:+r.right.toFixed(1), w:+r.width.toFixed(1), ox:cs.overflowX, mw:cs.minWidth};}).filter(x=>x.r>vw+2||x.l<-2||x.w>vw+5)
    };
  })()`;
  const r = await send('Runtime.evaluate',{expression:expr, returnByValue:true},sessionId);
  console.log(JSON.stringify(r.result.result.value));
  const shot = await send('Page.captureScreenshot',{format:'png'},sessionId);
  require('fs').writeFileSync('D:/eva narjess/_local_fr.png', Buffer.from(shot.result.data,'base64'));
  // now AR
  await send('Runtime.evaluate',{expression:"localStorage.setItem('eva-lang','ar'); location.reload();"},sessionId);
  await new Promise(r=>setTimeout(r,4000));
  const r2 = await send('Runtime.evaluate',{expression:expr, returnByValue:true},sessionId);
  console.log('AR:'+JSON.stringify(r2.result.result.value));
  const shot2 = await send('Page.captureScreenshot',{format:'png'},sessionId);
  require('fs').writeFileSync('D:/eva narjess/_local_ar.png', Buffer.from(shot2.result.data,'base64'));
  ws.close(); process.exit(0);
})().catch(e=>{console.error(e.message); process.exit(1);});
