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
  await send('Page.addScriptToEvaluateOnNewDocument',{source:"try{localStorage.setItem('eva-lang','ar');}catch(e){}"},sessionId);
  await send('Page.navigate',{url:'https://eva-sigma-sable.vercel.app/'},sessionId);
  await new Promise(r=>setTimeout(r,4500));
  const expr = `(() => {
    const els=[...document.querySelectorAll('img,video,iframe,svg,canvas,table,pre,code,.hero-frame,.hero-frame img,.gallery-item,.gallery-item img')];
    const out=[];
    for(const el of els){
      const r=el.getBoundingClientRect(); const cs=getComputedStyle(el);
      const s = {tag:el.tagName.toLowerCase(), cls:(el.className&&el.className.toString().slice(0,40))||'', l:+r.left.toFixed(1), r:+r.right.toFixed(1), w:+r.width.toFixed(1), h:+r.height.toFixed(1), d:cs.display, mw:cs.minWidth, maxW:cs.maxWidth, ow:cs.overflowX, pos:cs.position, sw:el.scrollWidth||0, cw:el.clientWidth||0};
      if(r.right>392 || r.left<-2 || (el.scrollWidth && el.scrollWidth > el.clientWidth+2)) out.push(s);
    }
    // also check all elements for scrollWidth overflow
    const all=[...document.querySelectorAll('body *')];
    const over = [];
    for(const el of all){
      const r=el.getBoundingClientRect();
      if(el.scrollWidth > el.clientWidth + 2 && r.width>0 && r.height>0){
        const cs=getComputedStyle(el);
        over.push({tag:el.tagName.toLowerCase(), cls:(el.className&&el.className.toString().slice(0,40))||'', l:+r.left.toFixed(1), r:+r.right.toFixed(1), w:+r.width.toFixed(1), sw:el.scrollWidth, cw:el.clientWidth, ox:cs.overflowX, d:cs.display});
      }
    }
    return {out, over: over.slice(0,25), vw:innerWidth, sw:document.documentElement.scrollWidth};
  })()`;
  const r = await send('Runtime.evaluate',{expression:expr, returnByValue:true},sessionId);
  console.log(JSON.stringify(r.result.result.value).slice(0,6000));
  ws.close(); process.exit(0);
})().catch(e=>{console.error(e.message); process.exit(1);});
