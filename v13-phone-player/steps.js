/* 24 Dec 2026, from Soundar's brief, after the step cards were taken out again the same day:
   - no chat box for now, and no sign-up: the prototype opens as if the user just signed up with Google (?signup brings it back)
   - the chat no longer pulls you down while something loads if you scrolled up to read
   - a Desktop / Mobile switch at the bottom left; Mobile shows the same page in a phone frame */
Object.entries({
  'smartphone':'<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  'book-open':'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  'arrow-down':'<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  'eye':'<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',
  'circle-check':'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>','key-round':'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
}).forEach(([k,v])=>{if(!ICONS[k])ICONS[k]=v;});

/* ---------- 1. start after sign-up ---------- */
const SIGNUP=Q.has('signup')||FAST;
const startAs0=startAs;
startAs=function(){if(SIGNUP)return startAs0();                // the sample account, as after "Continue with Google"
  const u={first:'Asha',last:'Rao',email:'asha@inter-test.in'};
  return {page:'welcome',ob:{...newOb(),...u,sso:'Google',name:'Asha Rao',biz:guessBiz(u.email),dm:{...newDm(),auth:true}}};};

/* ---------- 2. no forced scroll while the user reads above ---------- */
let svHold=false;
const svThread=()=>$('#thread');
const svNear=t=>t.scrollHeight-t.scrollTop-t.clientHeight<60;
let svDown=false;
function svUp(){svHold=true;svDown=false;svJump();}
function svDn(){svDown=true;}
addEventListener('wheel',e=>{if(!(e.target.closest&&e.target.closest('#thread')))return;if(e.deltaY<0)svUp();else if(e.deltaY>0)svDn();},{passive:true});
let svY=0;addEventListener('touchstart',e=>{svY=e.touches[0].clientY;},{passive:true});
addEventListener('touchmove',e=>{if(!(e.target.closest&&e.target.closest('#thread')))return;const y=e.touches[0].clientY;if(y>svY+6)svUp();else if(y<svY-6)svDn();},{passive:true});
addEventListener('keydown',e=>{if(['PageUp','ArrowUp','Home'].includes(e.key))svUp();else if(['PageDown','ArrowDown','End'].includes(e.key))svDn();});
addEventListener('scroll',e=>{const t=e.target;if(t&&t.id==='thread'&&svHold&&svDown&&svNear(t)){svHold=false;svJump();}},true);   // let go only when the reader scrolls back down to the end
addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-a]')&&!e.target.closest('[data-a=svOpen],[data-a=dmSec],[data-a=dmOpen]'))svHold=false;},true);   // a choice moves on, as before
function svJump(){}   // 24 Dec: no "Latest" button; the page still never pulls the reader down
const toEnd1=toEnd;toEnd=j=>{if(svHold){svJump();return;}toEnd1(j);};
const toEndSoft1=toEndSoft;toEndSoft=()=>{if(svHold){svJump();return;}toEndSoft1();};
const secInView1=secInView;secInView=()=>{svHold=true;secInView1();};   // the user opened it to read: stay there

/* ---------- 3. V1 / V2 switch: both are the phone, in a phone frame ----------
   V1: the example as an accordion (one row per stage, the open row shows its screen). V2: the example as one small screen with a row of boxes.
   28 Dec: off. The link opens the prototype itself: the phone version on a phone, the computer version on a computer.
   ?view=phone still shows the frame on a computer, for a presentation. */
(()=>{if(PHONE||FAST||Q.get('view')!=='phone')return;const K='zane.view.13';
  const tg=document.createElement('div');tg.id='vtog';tg.setAttribute('role','group');tg.setAttribute('aria-label','Show the design');
  tg.innerHTML=`<button type="button" data-view="v1" aria-pressed="false">${ic('smartphone',14)}V1</button><button type="button" data-view="v2" aria-pressed="false">${ic('smartphone',14)}V2</button>`;   // v13: V2 only, so the switch is not shown
  const NOTE={v1:['V1 · Steps as a list','Each step of the example is one row. The open row shows that step on a small screen. Done rows fold to one line.','Tap the open row to go faster. Tap a done row to see it again.'],
              v2:['Version 13 · Zane on a phone','The example plays on one small screen, with a row of boxes for the steps.','Tap the screen to go faster. Tap a box to jump to that step, or to see it again after the end.']};
  const src=v=>'index.html?phone'+(v==='v1'?'&v=1':'')+(SIGNUP&&!FAST?'&signup':'');
  let cur='v1';
  const set=v=>{cur=v;tg.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===v));let p=$('#pview');
    if(!p){p=document.createElement('div');p.id='pview';
      p.innerHTML=`<div class="devw"><div class="dev"><i class="db b1"></i><i class="db b2"></i><i class="db b3"></i><i class="db b4"></i><div class="dscr"><div class="dsb"><span class="dt">9:41</span><span class="isl"></span><span class="dic"><svg viewBox="0 0 18 12" width="18" height="12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><span class="bat"><i></i></span></span></div><iframe title="AI Accountant on a phone"></iframe><span class="dhome"></span></div></div></div>
      <div class="pside"><h2></h2><p class="pn1"></p><p class="pn2"></p><p>Then Zane asks where your Tally is, and sends the setup link to that computer.</p><button type="button" class="btn o">Start the phone again</button></div>`;
      document.body.append(p);const fit=()=>{const k=Math.min(1,(innerHeight-48)/872,(innerWidth-48)/430);p.style.setProperty('--k',k.toFixed(3));};fit();addEventListener('resize',fit);
      p.querySelector('.pside .btn').onclick=()=>{p.querySelector('iframe').src=src(cur);};}
    const n=NOTE[v];p.querySelector('.pside h2').textContent=n[0];p.querySelector('.pn1').textContent=n[1];p.querySelector('.pn2').textContent=n[2];
    p.querySelector('iframe').src=src(v);p.hidden=false;
    try{sessionStorage.setItem(K,v);}catch(e){}};
  tg.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b&&b.dataset.view!==cur||b&&!$('#pview'))set(b.dataset.view);});
  let v=Q.get('view');if(v!=='v1'&&v!=='v2')try{v=sessionStorage.getItem(K);}catch(e){}set('v2');})();
if(PHONE)document.documentElement.classList.add('inphone');
/* 28 Dec: on a computer the prototype keeps the phone's width: the same page in a plain column, no drawn phone. ?view=desk opens the computer version. */
(()=>{if(PHONE||FAST||Q.has('view')||Q.has('controls'))return;
  const p=document.createElement('div');p.id='pcol';p.innerHTML='<iframe title="AI Accountant" src="index.html?phone"></iframe>';for(const e of document.body.children)e.inert=true;document.body.append(p);   // the page behind is never reached by Tab or a screen reader
  const f=p.firstChild;p.addEventListener('wheel',e=>{const t=f.contentDocument&&f.contentDocument.getElementById('thread');if(t){t.dispatchEvent(new f.contentWindow.WheelEvent('wheel',{deltaY:e.deltaY,bubbles:true}));t.scrollBy(0,e.deltaY);}},{passive:true});   // the wheel works beside the column too
  f.addEventListener('load',()=>f.focus());})();
