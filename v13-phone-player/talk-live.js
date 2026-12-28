/* 28 Dec 2026: a real call with Zane (Gemini Live, free plan). On this computer it needs talk-config.js; on the public page talk-public.js turns it on, with limits.
   Without them, or if anything fails, the recorded call in talk.js is used.
   The Gemini key is never here: ../zane-live/Code.gs keeps it, gives a pass for one call, and saves the questions to the Google Sheet. */
if(['127.0.0.1','localhost'].includes(location.hostname))document.write('<script src="talk-config.js"><\/script>');
const LiveTalk=(()=>{
  const WS='wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=';
  const cfg=()=>{const c=window.ZLIVE;return c&&c.url&&(c.code||c.pub&&c.voice)?c:null;};
  const post=b=>fetch(ZLIVE.url,{method:'POST',body:JSON.stringify(b),keepalive:true}).then(r=>r.json());   // plain text, so the browser sends it without a pre-check Google Scripts can't answer
  let el=null,c=null,last=null,pushed=false;   // c: this call · last: the finished call, to add what they did next
  const q=s=>el.querySelector(s),state=(t,k)=>{if(!el)return;if(q('.tkst').textContent!==t)q('.tkst').textContent=t;el.dataset.st=k;};
  const WHY={mic:['I can’t hear you','Allow the microphone for this page, then try again.'],limit:['That’s all the live calls for today','You can still play the recorded example.'],code:['The team code doesn’t match','Check it in talk-config.js.'],
    drop:['The call dropped','Check your internet, then try again.'],other:['I can’t start the call right now','You can still play the recorded example.']};

  function shell(){
    for(const e of document.body.children)if(!e.inert){e.inert=true;e._lk=1;}
    el=document.createElement('div');el.id='ztalk';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Talk to Zane');document.body.append(el);
    history.pushState({talk:1},'');pushed=true;}
  const face=`<div class="tkf"><i></i><i></i><span class="obface">${palSVG()}</span></div>`;
  function ask(why){const w=WHY[why],pub=ZLIVE.pub,again=!(pub&&why==='limit');el.dataset.st='';
    el.innerHTML=`<header><span class="dmsample">${pub?'Beta':'Team test'}</span><p>Your mic is off.</p></header><div class="tkask">${face}<h2 class="tkst" tabindex="-1">${w?w[0]:'Talk to Zane'}</h2><p>${w?w[1]:'Ask about setup, safety or how it works.'}</p>
      <p class="tkok">This call is with an AI. We save your questions to improve our answers. ${pub?'It runs on Google Gemini, and Google may review what you say to improve its products. Please don’t share names, numbers or anything private.':'Please don’t share real customer details.'}</p></div>
      <footer class="tkgo">${again?`<button type="button" class="btn" data-a="lvStart">${ic('mic',18)}${w?'Try again':'Start the call'}</button>`:''}<button type="button" class="btn o" data-a="lvDemo">Play a recorded example</button><button type="button" class="link" data-a="lvClose">Not now</button></footer>`;
    q('h2').focus({preventScroll:true});}
  function screen(){
    el.innerHTML=`<header><span class="dmsample">AI call</span><p class="tkmic">Your mic is on.</p></header>${face}<p class="tkst" role="status"></p><div class="tkl"></div>
      <footer><div class="tkc"><button type="button" data-a="lvMute" aria-pressed="false">${ic('mic',22)}<span>Mic on</span></button><button type="button" class="end" data-a="lvEnd">${ic('phone-off',22)}<span>End</span></button><button type="button" data-a="lvRead">${ic('circle-help',22)}<span>Read answers</span></button></div>
      <button type="button" class="link" data-a="lvPerson">Talk to a person instead</button></footer>`;q('.end').focus({preventScroll:true});}

  /* microphone: 16 kHz, 16-bit, about 25 pieces a second */
  const REC=`registerProcessor('zrec',class extends AudioWorkletProcessor{constructor(){super();this.b=[];this.at=0;this.s=0;this.n=0}
    process(i){const d=i[0][0];if(!d)return true;const k=sampleRate/16000;for(const v of d){this.s+=v;this.n++;this.at++;if(this.at>=k){this.at-=k;const m=Math.max(-1,Math.min(1,this.s/this.n));this.b.push(m<0?m*32768:m*32767);this.s=0;this.n=0;
      if(this.b.length===640){const a=Int16Array.from(this.b);this.port.postMessage(a.buffer,[a.buffer]);this.b=[]}}}return true}})`;
  const b64=buf=>{let s='';for(const x of new Uint8Array(buf))s+=String.fromCharCode(x);return btoa(s);};
  const send=(k,o)=>{if(k.ws&&k.ws.readyState===1)k.ws.send(JSON.stringify(o));};

  async function start(){
    Human.stop();const k=c={turns:[],play:new Set(),at:0,mute:false,t0:0,done:false};
    const AC=window.AudioContext||window.webkitAudioContext;k.ac=new AC();k.ac.resume();   // must happen inside the tap
    screen();state('Connecting','');q('.tkmic').textContent='';
    try{
      try{k.mic=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});}catch(e){throw Error('mic');}
      if(k.done)return drop(k);
      const r=await post(cfg().pub?{action:'start',visitId:Visits.id}:{action:'start',code:cfg().code});if(!r.ok){if(cfg().pub&&r.error==='limit')ZLIVE.voice=false;throw Error(WHY[r.error]?r.error:'other');}
      if(k.done)return drop(k);
      k.id=r.callId;const u=URL.createObjectURL(new Blob([REC],{type:'text/javascript'}));await k.ac.audioWorklet.addModule(u);URL.revokeObjectURL(u);if(k.done)return drop(k);
      await new Promise((ok,no)=>{const w=k.ws=new WebSocket(WS+encodeURIComponent(r.token));w.binaryType='arraybuffer';const late=setTimeout(()=>no(Error('drop')),12000);
        w.onopen=()=>w.send(JSON.stringify({setup:{model:r.model}}));   // Google uses the setup fixed inside the pass, not this one
        w.onmessage=e=>{const m=JSON.parse(typeof e.data==='string'?e.data:new TextDecoder().decode(e.data));if(m.setupComplete){clearTimeout(late);ok();}else if(!k.done)hear(k,m);};
        w.onclose=()=>{clearTimeout(late);no(Error('drop'));if(k.t0&&!k.done)fail(k,'drop');};});
      if(k.done)return;
      k.t0=Date.now();k.cap=setTimeout(()=>finish(k,null),r.minutes*60000);q('.tkmic').textContent='Your mic is on.';state('Zane is listening','u');track('Live call with Zane started');pev('live_started',{call:k.id});
      const src=k.ac.createMediaStreamSource(k.mic),rec=new AudioWorkletNode(k.ac,'zrec'),off=k.ac.createGain();off.gain.value=0;src.connect(rec);rec.connect(off);off.connect(k.ac.destination);
      rec.port.onmessage=e=>{if(!k.done)send(k,{realtimeInput:{audio:{data:b64(k.mute?new ArrayBuffer(1280):e.data),mimeType:'audio/pcm;rate=16000'}}});};   // muted: silence, so the call stays open
      send(k,{realtimeInput:{text:'The person has just joined the call. Greet them in one short sentence and ask what they would like to know.'}});
    }catch(e){if(!k.done)fail(k,WHY[e.message]?e.message:'other');}}

  function line(k,who,t){let l=k.turns.at(-1);
    if(!l||l.who!==who){l={who,text:''};k.turns.push(l);l.p=document.createElement('p');l.p.className='tkb '+who;l.p.innerHTML=`<b>${who==='z'?'Zane':'You'}</b><span></span>`;q('.tkl').append(l.p);}
    l.text+=t;l.p.lastChild.textContent=l.text.trim();const b=q('.tkl');b.scrollTop=b.scrollHeight;}
  function hear(k,m){const s=m.serverContent;
    if(s){
      if(s.interrupted){k.play.forEach(n=>{n.onended=null;n.stop();});k.play.clear();k.at=0;state('Zane is listening','u');}
      if(s.inputTranscription&&s.inputTranscription.text)line(k,'u',s.inputTranscription.text);
      if(s.outputTranscription&&s.outputTranscription.text)line(k,'z',s.outputTranscription.text);
      for(const p of s.modelTurn&&s.modelTurn.parts||[])if(p.inlineData)sound(k,p.inlineData.data);}
    if(m.toolCall)for(const f of m.toolCall.functionCalls||[]){send(k,{toolResponse:{functionResponses:[{id:f.id,name:f.name,response:{result:'ok'}}]}});
      const v={send_setup_link:'wa',talk_to_person:'demo'}[f.name];if(v&&!k.go){k.go=v;leave(k);}}}
  function sound(k,d){const s=atob(d),n=s.length>>1,b=k.ac.createBuffer(1,n,24000),f=b.getChannelData(0);for(let i=0;i<n;i++){const v=s.charCodeAt(2*i)|s.charCodeAt(2*i+1)<<8;f[i]=(v>32767?v-65536:v)/32768;}
    const a=k.ac.createBufferSource();a.buffer=b;a.connect(k.ac.destination);k.at=Math.max(k.at,k.ac.currentTime+.06);a.start(k.at);k.at+=b.duration;k.play.add(a);state('Zane is talking','z');
    a.onended=()=>{k.play.delete(a);if(!k.play.size&&!k.done)state('Zane is listening','u');};}
  /* let Zane finish the sentence, then move on (8 seconds at most) */
  function leave(k){const t=Date.now();let quiet=0;const i=setInterval(()=>{if(k.done)return clearInterval(i);quiet=k.play.size?0:quiet+1;if(quiet>=6||Date.now()-t>8000){clearInterval(i);finish(k,k.go);}},200);}

  function drop(k){k.done=true;clearTimeout(k.cap);if(k.mic)k.mic.getTracks().forEach(t=>t.stop());if(k.ws){k.ws.onclose=null;k.ws.close(1000);}k.play.forEach(n=>{n.onended=null;try{n.stop();}catch(e){}});if(k.ac&&k.ac.state!=='closed')k.ac.close();}
  function save(k,next){if(!k.id||!k.t0||k.saved)return;k.saved=true;const m=dm();
    const p=post({action:'save',callId:k.id,started:k.t0,seconds:Math.round((Date.now()-k.t0)/1000),example:m&&m.goal&&DEMOS[m.goal]?DEMOS[m.goal].label:'',next:next?PSAID[next]:'',callback:next==='demo',turns:k.turns.map(t=>({who:t.who,text:t.text.trim()}))})
      .then(r=>{track(r.ok?'Call saved to the sheet':'Call not saved: '+r.error);return r;}).catch(()=>track('Call not saved'));
    last={id:k.id,p,next};}
  function finish(k,next){if(k.done)return;save(k,next);drop(k);c=null;close();pev('live_ended',{next:next||'none'});if(next){A.pPick(next);render();}}
  function fail(k,why){save(k,'');drop(k);c=null;track('Live call stopped: '+why);if(el)ask(why);}
  function close(){if(!el)return;if(c){save(c,'');drop(c);c=null;}el.remove();el=null;for(const e of document.body.children)if(e._lk){e.inert=false;delete e._lk;}
    if(pushed){pushed=false;history.back();}const b=$('#ai [data-a=pTalk]');if(b)b.focus({preventScroll:true});}
  addEventListener('popstate',()=>{if(el&&pushed){pushed=false;close();}});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&el)close();});
  addEventListener('pagehide',()=>{if(c){save(c,'');drop(c);c=null;}});
  return {get ready(){return !!cfg()&&!!window.WebSocket&&!!(navigator.mediaDevices&&window.AudioWorkletNode);},get on(){return !!el;},open(){if(el)return;shell();ask();track('Opened the live call');},start,close,end:n=>{if(c&&c.t0)finish(c,n);else{close();if(n){A.pPick(n);render();}}},
    chose(v){const l=last;if(!l||l.next===v)return;l.next=v;l.p.then(()=>post({action:'next',callId:l.id,next:PSAID[v],callback:v==='demo'})).catch(()=>{});},
    mute(){if(!c)return;c.mute=!c.mute;const b=q('[data-a=lvMute]');b.setAttribute('aria-pressed',c.mute);b.lastChild.textContent=c.mute?'Mic off':'Mic on';q('.tkmic').textContent=c.mute?'Your mic is off.':'Your mic is on.';}};})();

/* closing a call goes one step back in the browser's history, and that finishes a moment later: only then open the next thing, or it would be closed too */
const afterBack=f=>{let did=false;const go=()=>{if(did)return;did=true;removeEventListener('popstate',go);setTimeout(f,30);};addEventListener('popstate',go);setTimeout(go,900);};
const pTalkRec=A.pTalk,pPickRec=A.pPick;
Object.assign(A,{pTalk:()=>LiveTalk.ready?LiveTalk.open():pTalkRec(),pPick:v=>{pPickRec(v);LiveTalk.chose(v);},
  lvStart:()=>{LiveTalk.start();},lvClose:()=>LiveTalk.close(),lvMute:()=>LiveTalk.mute(),lvEnd:()=>LiveTalk.end(null),lvPerson:()=>LiveTalk.end('demo'),
  lvDemo:()=>{afterBack(pTalkRec);LiveTalk.close();},lvRead:()=>{afterBack(()=>A.helpOpen('menu'));LiveTalk.end(null);}});
