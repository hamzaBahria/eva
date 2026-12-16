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
  await send('Page.navigate',{url:'http://localhost:4173/'},sessionId);
  await new Promise(r=>setTimeout(r,4000));
  await send('Runtime.evaluate',{expression:"localStorage.setItem('eva-lang','ar'); location.reload();"},sessionId);
  await new Promise(r=>setTimeout(r,4000));
  const expr = `(() => {
    const all=[...document.querySelectorAll('body *')];
    const over = [];
    for(const el of all){
      const r=el.getBoundingClientRect();
      if(el.scrollWidth > el.clientWidth + 2 && r.width>0 && r.height>0){
        const cs=getComputedStyle(el);
        over.push({tag:el.tagName.toLowerCase(), cls:(el.className&&el.className.toString().slice(0,50))||'', l:+r.left.toFixed(1), r:+r.right.toFixed(1), w:+r.width.toFixed(1), sw:el.scrollWidth, cw:el.clientWidth, ox:cs.overflowX, d:cs.display, pos:cs.position});
      }
    }
    // also find elements positioned far left/right
    const far=[];
    for(const el of all){
      const r=el.getBoundingClientRect(); if(r.width===0||r.height===0) continue;
      if(r.left < -100 || r.right > (window.innerWidth+100)) {
        far.push({tag:el.tagName.toLowerCase(), cls:(el.className&&el.className.toString().slice(0,50))||'', l:+r.left.toFixed(1), r:+r.right.toFixed(1), w:+r.width.toFixed(1), pos:getComputedStyle(el).position, ox:getComputedStyle(el).overflowX});
      }
    }
    return {sw:document.documentElement.scrollWidth, vw:innerWidth, client:document.documentElement.clientWidth, over:over.slice(0,30), far:far.slice(0,30)};
  })()`;
  const r = await send('Runtime.evaluate',{expression:expr, returnByValue:true},sessionId);
  console.log(JSON.stringify(r.result.result.value).slice(0,8000));
  ws.close(); process.exit(0);
})().catch(e=>{console.error(e.message); process.exit(1);});
