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
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:3,mobile:true,screenWidth:390,screenHeight:844,positionX:0,positionY:0},sessionId);
  await send('Emulation.setTouchEmulationEnabled',{enabled:true},sessionId);
  await send('Page.navigate',{url:'https://eva-sigma-sable.vercel.app/'},sessionId);
  await new Promise(r=>setTimeout(r,4500));
  const expr = `(() => {
    const vw=window.innerWidth, sw=document.documentElement.scrollWidth, bw=document.body.scrollWidth;
    return {vw,sw,bw,client:document.documentElement.clientWidth,screenW:screen.width, dpr:devicePixelRatio, dir:document.documentElement.dir,lang:document.documentElement.lang,
      bodyRect: (()=>{const r=document.body.getBoundingClientRect(); return {l:r.left,r:r.right,w:r.width};})(),
      htmlRect: (()=>{const r=document.documentElement.getBoundingClientRect(); return {l:r.left,r:r.right,w:r.width};})(),
      headerRect: (()=>{const el=document.querySelector('.site-header'); if(!el) return null; const r=el.getBoundingClientRect(); return {l:r.left,r:r.right,w:r.width};})(),
      heroRect: (()=>{const el=document.querySelector('.hero'); if(!el) return null; const r=el.getBoundingClientRect(); return {l:r.left,r:r.right,w:r.width};})()
    };
  })()`;
  const r = await send('Runtime.evaluate',{expression:expr, returnByValue:true},sessionId);
  console.log(JSON.stringify(r.result.result.value));
  const shot = await send('Page.captureScreenshot',{format:'png',clip:{x:0,y:0,width:390,height:844,scale:1}},sessionId);
  require('fs').writeFileSync('D:/eva narjess/_mobile_fr_v2.png', Buffer.from(shot.result.data,'base64'));
  ws.close(); process.exit(0);
})().catch(e=>{console.error(e.message); process.exit(1);});
