/* 24 Dec 2026, mobile brief, Priority 1. Phone only (isPhone()): the computer keeps its own behaviour.
   1. Where is your Tally? (a phone is never "this computer")
   2. The result card opens a bottom sheet with the full result
   3. The setup link: WhatsApp, Email or Copy link, then "Waiting for you to open it on your computer"
   4. Cloud: how and when our team gets in touch, a time to pick, a contact option
   Placeholders in [BRACKETS] are facts still to be given. */

if(!ICONS['clock'])ICONS['clock']='<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>';
const PQ='Where is your Tally?';
const PWHERE=[['other','Office or home computer','monitor'],['cloud','On the cloud','cloud'],['ca','My accountant has it','user-plus']];
const PLINK='aiaccountant.com/connect/7KQ-2MD';           // prototype link, like the code shown on a computer
const PRES={bills:'See the full entry',bank:'See every match',sales:'See the invoice',gst:'See each match'};
const PSLOT=[['morning','Morning'],['afternoon','Afternoon'],['evening','Evening']];

/* ---------- 1 + 2: the Tally question and the result card, inside the chat turns ---------- */
const demoTurnsP1=demoTurns;
demoTurns=()=>{const L=demoTurnsP1();if(!isPhone()||!dm()||!dm().goal)return L;
  const m=dm(),r=resCard();
  return L.map(([k,h,c])=>{
    if(h.includes(r))h=h.replace(r,pResCard());
    if(k==='dm-q')h=m.phase==='tally'
      ?`${FACE()}<p class="obt oblead">${TRANSITION}</p><h2 class="obh">${PQ}</h2><div class="obo">${PWHERE.map(g=>`<button data-a="dmWhere" data-v="${g[0]}">${ic(g[2],18)}<b>${g[1]}</b></button>`).join('')}</div>`
      :`<p class="obt">${TRANSITION} ${PQ}</p><div class="obsaid"><button class="link" data-a="dmWhere" data-v="" aria-label="Change answer">Change</button><div class="say me">${label(PWHERE,m.where)}</div></div>`;
    return [k,h,c];});};

/* the whole card is one button: big enough to tap, and it says what it opens */
function pResCard(){const d=DMX(),g=dm().goal;
  return `<button type="button" class="dmres pres" data-a="pResOpen" aria-haspopup="dialog">${ck('done',18)}<div><b>${d.res[0]}</b><small>${esc(d.res[1].split(' · ').slice(0,2).join(' · '))}</small><span class="presgo">${PRES[g]||'See the result'}${ic('chevron-right',16)}</span></div></button>`;}

/* the sheet: the same work the computer shows beside the chat, all of it, with "Example only" */
function pResBody(){const m=dm(),d=DMX(),B=blocks(m.goal,d.steps.length,-1);
  return `<p class="hlp"><span class="dmsample">Example only</span> Nothing went into Tally.</p><div class="dmprev pressheet">${B.map(([s,h])=>`<section data-s="${s}">${h}</section>`).join('')}</div>`;}

/* ---------- 3 + 4: what comes after the answer ---------- */
const phoneEndP1=phoneEnd;
phoneEnd=()=>{const m=dm(),w=m.where;
  if(w==='other'||w==='here')return pLinkHTML();
  if(w==='cloud')return pCloudHTML();
  return phoneEndP1();};

function pLinkHTML(){const m=dm(),l=m.ln||(m.ln={via:'',sent:false,err:''}),mail=S.ob.phMail??S.ob.email??'';
  const note=`<p class="mut sm">Prototype: nothing is really sent.</p>`;
  if(!l.sent){
    const pick=`<div class="obo">${[['wa','Send on WhatsApp','message-circle'],['mail','Send by email','mail'],['copy','Copy link','copy']].map(([v,t,i])=>`<button data-a="pLink" data-v="${v}" ${l.via===v?'aria-pressed="true"':''}>${ic(i,18)}<b>${t}</b></button>`).join('')}</div>`;
    const form=l.via==='mail'?`<form class="obf plf" data-f="pMail" novalidate><label class="sm" for="pMail">Send it to</label><input id="pMail" type="email" data-o="phMail" value="${esc(mail)}" placeholder="name@company.com" autocomplete="email" aria-invalid="${!!l.err}" aria-describedby="pMailE"><p class="obe" id="pMailE" role="alert">${l.err||''}</p><div class="obq"><button class="btn">Send the link</button></div></form>`:'';
    return `${FACE()}<h2 class="obh">Send the setup link to your computer</h2><p class="obt">Open it on the computer that has Tally. It needs Windows 10 or newer.</p>${pick}${form}${note}`;}
  const said={wa:['Link ready on WhatsApp','Send it to yourself, then open it on the computer that has Tally.'],
    mail:['Link sent to '+esc(l.to||mail),'Open the email on the computer that has Tally.'],
    copy:['Link copied','Paste it into a message to yourself, then open it on the computer that has Tally.']}[l.via];
  return `${FACE()}<h2 class="obh">${said[0]}</h2><p class="obt">${said[1]}</p>
    <div class="pwait" role="status">${ck('doing',18,true)}<div><b>Waiting for you to open it on your computer</b><small>${esc(PLINK)}</small></div></div>
    ${btns(`<button class="btn o" data-a="pResend">${l.via==='copy'?'Copy again':'Resend'}</button>`,'<button class="btn o" data-a="pLinkAgain">Send another way</button>')}${note}`;}

function pCloudHTML(){const m=dm(),c=m.cl||(m.cl={slot:''});
  const contact=`<button class="btn o" data-a="pContact">${ic('message-circle',18)}Message us [PHONE / WHATSAPP]</button>`;
  if(!c.slot)return `${FACE()}<h2 class="obh">Our team will help you set up cloud Tally</h2>
    <p class="obt">Someone from our team will call or message you on WhatsApp within [RESPONSE TIME]. They already know what you’ve told me.</p>
    <p class="obt pq"><b>When is a good time for you?</b></p><div class="obo">${PSLOT.map(([v,t])=>`<button data-a="pSlot" data-v="${v}">${ic('clock',18)}<b>${t}</b></button>`).join('')}</div>
    ${btns(contact)}<p class="mut sm">Prototype: nothing is really sent.</p>`;
  return `${FACE()}<h2 class="obh">Got it. We’ll contact you in the ${label(PSLOT,c.slot).toLowerCase()}</h2><p class="obt">Within [RESPONSE TIME]. You don’t need to do anything until then.</p>
    <div class="pwait" role="status">${ck('doing',18,true)}<div><b>Waiting for our team</b><small>${label(PSLOT,c.slot)}, by call or WhatsApp</small></div></div>
    ${btns('<button class="btn o" data-a="pSlot" data-v="">Change the time</button>',contact)}<p class="mut sm">Prototype: nothing is really sent.</p>`;}

/* ---------- the result sheet: closes with ✕, a swipe down, a tap outside or the Back button ---------- */
HELP.res={icon:'circle-check',q:'Result',t:'Result',body:pResBody};
let pY=0,pBack=false;
function pResOpen(){const d=DMX();HELP.res.t=d.res[0];const t=$('#thread'),y=t?t.scrollTop:0;pY=y;
  A.helpOpen('res');track('Opened the sample result');
  if(!pBack){history.pushState({pres:1},'');pBack=true;}}
function pResClosed(){const t=$('#thread');if(t)t.scrollTop=pY;}
addEventListener('popstate',()=>{if(!pBack)return;pBack=false;const d=$('#helpd');if(d&&!d.hidden)A.helpClose();pResClosed();});
const helpCloseP1=A.helpClose;
A.helpClose=()=>{const wasRes=helpCur==='res';helpCloseP1();if(wasRes){pResClosed();if(pBack){pBack=false;history.back();}}};
/* swipe the sheet down to close it (only from the top, or when its content is scrolled to the top) */
(()=>{let y0=null,sec=null;
  addEventListener('touchstart',e=>{const d=$('#helpd');if(!d||d.hidden||!d.classList.contains('sheet'))return;sec=e.target.closest&&e.target.closest('#helpd section');
    const sc=sec&&sec.querySelector('.fqb');if(!sec||(sc&&sc.scrollTop>0&&!e.target.closest('header')))return(y0=null);y0=e.touches[0].clientY;},{passive:true});
  addEventListener('touchmove',e=>{if(y0==null||!sec)return;const dy=e.touches[0].clientY-y0;if(dy>0){sec.style.transform=`translateY(${dy}px)`;sec.style.transition='none';}},{passive:true});
  addEventListener('touchend',e=>{if(y0==null||!sec)return;const dy=(e.changedTouches[0].clientY-y0);sec.style.transition='';sec.style.transform='';y0=null;if(dy>90)A.helpClose();},{passive:true});})();

const dmWhereP1=A.dmWhere;A.dmWhere=v=>{const m=dm();if(isPhone()&&m){delete m.ln;delete m.cl;}return dmWhereP1(v);};   // a new answer starts its own step fresh
Object.assign(A,{
  pResOpen:()=>pResOpen(),
  pLink:v=>{const l=dm().ln;l.via=v;l.err='';track('Setup link: chose '+v);
    if(v==='wa'){l.sent=true;track('Shared the setup link on WhatsApp');}
    if(v==='copy'){try{navigator.clipboard&&navigator.clipboard.writeText('https://'+PLINK);}catch(e){}l.sent=true;track('Copied the setup link');}
    if(v==='mail')setTimeout(()=>$('#pMail')?.focus(),0);toEnd();},
  pMail:()=>{const l=dm().ln,v=(S.ob.phMail??S.ob.email??'').trim();
    if(!isMail(v)){l.err=v?'Enter a full email, like name@company.com.':'Enter your email.';setTimeout(()=>$('#pMail')?.focus(),0);return;}
    l.to=v;l.sent=true;l.err='';track('Sent the setup link by email');toEnd();},
  pResend:()=>{const l=dm().ln;if(l.via==='copy'){try{navigator.clipboard&&navigator.clipboard.writeText('https://'+PLINK);}catch(e){}}
    track('Resent the setup link');toast(l.via==='copy'?'Link copied again':l.via==='wa'?'In the real product, WhatsApp opens again':'Sent again to '+(l.to||''));},
  pLinkAgain:()=>{const l=dm().ln;Object.assign(l,{via:'',sent:false,err:''});toEnd();},
  pSlot:v=>{dm().cl.slot=v;if(v)track('Cloud: picked '+v);toEnd();},
  pContact:()=>{track('Cloud: tapped contact');toast('In the real product, this opens [PHONE / WHATSAPP]');},
});

/* =====================================================================================
   Priorities 2 to 5 (24 Dec 2026). Phone only.
   ===================================================================================== */

/* ---------- 26. tracking: one named event list, also written to the session log ---------- */
window.aiaEvents=window.aiaEvents||[];
function pev(name,props){if(!isPhone())return;props={...(props||{}),version:new URLSearchParams(location.search).get('v')==='1'?'V1':'V2'};window.aiaEvents.push({event:name,...props,at:new Date().toISOString()});track('[event] '+name+(props?' '+JSON.stringify(props):''));}

/* ---------- 5 + 6 + 12: the example on a phone: tap ahead, no jump to the question, the current step stays put ---------- */
let pGo=null;                                              // resolves the current pause early when "Next step" is tapped
const pWait=ms=>new Promise(r=>{const t=setTimeout(()=>{pGo=null;r();},ms);pGo=()=>{clearTimeout(t);pGo=null;r();};});
function pRunTop(){const t=$('#thread'),c=t&&t.querySelector('.dmacc .acc.run');return c?c.getBoundingClientRect().top:null;}
let pKeepId=0;
function pKeep(before){                                   // the step that is running keeps its place on screen, also while the one above folds
  const t=$('#thread');if(!t)return;if(svHold){svJump();return;}
  const hd=AI.querySelector('header').offsetHeight,tr=t.getBoundingClientRect(),top0=tr.top+hd+12;
  const want=before==null||before<top0-2||before>tr.bottom-160?top0:before,id=++pKeepId,end=performance.now()+(calm()?0:450);
  const fix=()=>{if(id!==pKeepId||svHold)return;const c=t.querySelector('.dmacc .acc.run');if(c){const d=c.getBoundingClientRect().top-want;if(Math.abs(d)>1)t.scrollTo({top:t.scrollTop+d,behavior:'instant'});}
    if(performance.now()<end)requestAnimationFrame(fix);};
  fix();}
const dmRunP1=dmRun;
dmRun=async goal=>{if(!isPhone())return dmRunP1(goal);
  const m=dm(),id=S.run,o=S.ob,tok=++m.tok,ok=()=>id===S.run&&S.ob===o&&dm()===m&&m.tok===tok,d=DEMOS[goal];
  Object.assign(m,{goal,at:0,end:false,phase:'run',open:{},seen:{},view:false,skipped:false,pok:false,back:false,rem:'',cas:''});delete m.ln;delete m.cl;
  track('Chose: '+d.label);pev('example_chosen',{example:goal});render();toEnd();
  await pWait(900);
  for(let i=0;i<d.steps.length;i++){if(!ok())return;const b=pRunTop();m.at=i;render();pKeep(b);await pWait(i===0?1100:i===d.steps.length-1?900:1250);}
  if(!ok())return;m.at=d.steps.length;m.end=true;Pal.react('happy',1800);track('Watched the demo');pev('example_finished',{example:goal});render();
  await wait(600);if(!ok())return;m.phase='value';render();toEnd();
  await pWait(2200);if(!ok()||m.phase!=='value')return;m.phase='tally';track('Asked where Tally is');render();toEnd();   // 24 Dec (later): the question follows by itself again
};

/* ---------- 9. Skip: a short message, then the question ---------- */
const dmSkipP1=A.dmSkip;
A.dmSkip=()=>{if(!isPhone())return dmSkipP1();const m=dm();pev('example_skipped',{example:m.goal,at:m.at});m.skipped=true;if(pGo)pGo();dmSkipP1();};

/* ---------- 7 + 16. the practice OK ---------- */
const PPRAC={bills:['Practice: record this entry?','Purchase entry for Model Traders, ₹18,880'],bank:['Practice: accept these matches?','4 matched, 2 to confirm'],sales:['Practice: save this invoice?','SI/2026/0042 for Sample Retail, ₹1,41,600']};
function pPractice(){const m=dm(),p=PPRAC[m.goal];if(!p)return'';
  if(m.pok)return `<div class="pprac done" role="status">${ck('done',18)}<div><b>OK given (practice)</b><small>Nothing went into Tally. With your own books, this is the moment it goes in, and only after your OK.</small></div></div>`;
  return `<div class="pprac"><span class="dmsample">Example only</span><b>${p[0]}</b><small>${p[1]}</small><button type="button" class="btn" data-a="pOk">${ic('check',18)}Looks right, OK</button></div>`;}

/* ---------- the chat turns on a phone (adds to Priority 1) ---------- */
const PTRANS='Now let’s connect your Tally.';                // 18
const PBEN='Stop typing entries into Tally by hand.';         // 17
const demoTurnsP2=demoTurns;
demoTurns=()=>{const L=demoTurnsP2();if(!isPhone()||!dm())return L;const m=dm();
  let out=L.map(([k,h,c])=>{
    if(k==='dm0'&&m.phase==='pick')h=h.replace('</h1>',`</h1><p class="pben">${PBEN}</p>`);
    if(k==='dm-ack')h=h.replace(/Just watch, you don’t need to do anything\./,'It plays by itself. Tap the open step to go faster.');
    if(k==='dm-val')h=h.replace(pResCard(),'').replace(resCard(),'');   // 24 Dec (later): no result card, the steps above already show the work
    if(k==='dm-q')h=h.replace(TRANSITION,m.skipped?'No problem. Let’s connect your Tally.':PTRANS);
    return [k,h,c];});
  if(m.skipped)out=out.filter(([k])=>k!=='dm-val');                                            // 9: no "here's what you saw" after a skip
  if(m.back&&out.length){const i=out.findIndex(x=>/\bnow\b/.test(x[2]));const j=i<0?out.length-1:i;
    out.splice(j,0,['p-back',`<p class="pback">${ic('circle-check',16)}<span>Welcome back. You’re where you stopped.</span><button class="link" data-a="pRestart">Start over</button></p>`,'turn']);}
  return out;};

/* ---------- 8. scrolled up: never pulled down; a "See result ↓" pill instead ---------- */
const svJumpP1=svJump;
svJump=()=>{if(!isPhone())return svJumpP1();const t=$('#thread');let b=$('#pjump');
  if(!b){b=document.createElement('button');b.id='pjump';b.type='button';b.onclick=()=>{svHold=false;t.scrollTo({top:t.scrollHeight,behavior:calm()?'auto':'smooth'});b.hidden=true;};$('#ask').prepend(b);}
  const m=dm(),near=t&&t.scrollHeight-t.scrollTop-t.clientHeight<80;
  b.innerHTML=(m&&m.phase!=='run'&&m.phase!=='pick'?'See result':'See the example')+' '+ic('arrow-down',16);b.hidden=!svHold||near;};
addEventListener('scroll',e=>{if(e.target&&e.target.id==='thread'&&isPhone())svJump();},true);

/* ---------- 20 + 21. safety and pricing: the facts still to give, as clear placeholders ---------- */
const safeBodyP1=HELP.safe.body,priceBodyP1=HELP.price.body;
HELP.safe.body=()=>isPhone()?safeBodyP1().replace('</ul>',`${li('map-pin','Where your data is stored','[LOCATION]')}${li('users','Who can see it','[ACCESS]')}${li('trash-2','How to delete it','[PROCESS]')}</ul>`):safeBodyP1();
HELP.price.body=()=>isPhone()?`<ul class="fql">${li('circle-check','No card during setup','You can set up and connect Tally without a card.')}</ul><div class="hgap"><b>Price and trial</b><small>[PRICE AND TRIAL TERMS]</small></div>`:priceBodyP1();
Object.entries({'map-pin':'<path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  'users':'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  'trash-2':'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  'bell':'<path d="M10.27 21a2 2 0 0 0 3.46 0"/><path d="M3.26 15.33A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.67C19.41 13.96 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.41 5.96-2.74 7.33"/>',
  'arrow-down':'<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>'}).forEach(([k,v])=>{if(!ICONS[k])ICONS[k]=v;});

/* ---------- 24 + 25. after the link or the invite: what can go wrong, one next step each; a reminder only if asked ---------- */
const PST={notopen:['circle-alert','You haven’t opened the link yet','It’s waiting in your {via}. Open it on the computer that has Tally.','Send it again','pResend'],
  expired:['circle-alert','This link has expired','Links stop working after [LINK EXPIRY].','Send a new link','pNewLink'],
  failed:['circle-alert','We couldn’t send it','{fail}','{fix}','pFix'],
  opened:['circle-check','Opened on your computer','Carry on there. I’ll show your progress here too.','','']};
const VIA={wa:'WhatsApp',mail:'email',copy:'messages'};
function pState(l){const s=PST[l.st];if(!s)return'';
  const fail=l.via==='mail'?'The email to '+esc(l.to||'')+' didn’t go through. Check the address and try again.':l.via==='wa'?'WhatsApp didn’t open on this phone.':'The link didn’t copy.';
  const fix=l.via==='mail'?'Fix the email':'Copy link instead';
  return `<div class="pstate ${l.st}" role="status">${ic(s[0],18)}<div><b>${s[1]}</b><small>${s[2].replace('{via}',VIA[l.via]||'messages').replace('{fail}',fail)}</small>${s[3]?`<button type="button" class="btn" data-a="${s[4]}">${s[3].replace('{fix}',fix)}</button>`:''}</div></div>`;}
function pRemind(){const m=dm(),r=m.rem;
  if(r==='yes')return `<p class="prem on">${ic('bell',16)}<span>I’ll remind you on WhatsApp after [REMINDER TIMING] if setup isn’t finished.</span><button class="link" data-a="pRem" data-v="no">Stop</button></p>`;
  if(r==='no')return '';
  return `<div class="prem"><p>${ic('bell',16)}<span>Want a reminder if setup isn’t finished?</span></p>${btns('<button type="button" class="btn o" data-a="pRem" data-v="yes">Yes, on WhatsApp</button>','<button type="button" class="btn o" data-a="pRem" data-v="no">No thanks</button>')}</div>`;}
const pPreview=(opts)=>`<details class="pprev"><summary>Prototype: preview what can happen next</summary><div>${opts.map(([v,t])=>`<button type="button" class="link" data-a="pPrev" data-v="${v}">${t}</button>`).join('')}</div></details>`;
const pLinkP1=pLinkHTML;
pLinkHTML=()=>{const h=pLinkP1(),l=dm().ln;if(!l||!l.sent)return h;
  if(l.st==='opened')return `${FACE()}<h2 class="obh">Opened on your computer</h2><p class="obt">Carry on there. When your books are in, you’ll see them here too.</p>${pState(l)}`;
  return h.replace(/<div class="pwait"[\s\S]*?<\/div><\/div>/,m0=>l.st?pState(l):m0).replace(/<div class="obq"><button class="btn o" data-a="pResend">[\s\S]*?<\/div>/,m0=>l.st?'':m0)   // a problem shows one next step only
    .replace('<p class="mut sm">Prototype',pRemind()+pPreview([['notopen','Not opened yet'],['expired','Link expired'],['failed','Sending failed'],['opened','Opened on the computer'],['','Back to waiting']])+'<p class="mut sm">Prototype');};
const phoneEndP2=phoneEnd;
phoneEnd=()=>{const h=phoneEndP2(),m=dm();if(m.where!=='ca')return h;
  const st=m.cas==='late'?`<div class="pstate notopen" role="status">${ic('circle-alert',18)}<div><b>Your accountant hasn’t accepted yet</b><small>The invite is still waiting for them.</small><button type="button" class="btn" data-a="pRemindCa">Remind them on WhatsApp</button></div></div>`
    :`<div class="pwait" role="status">${ck('doing',18,true)}<div><b>Waiting for your accountant to accept</b><small>I’ll tell you here when they connect Tally.</small></div></div>`;
  return h.replace('<p class="mut sm">Prototype',st+pRemind()+pPreview([['late','Not accepted yet'],['','Back to waiting']])+'<p class="mut sm">Prototype');};

/* ---------- 22. the tab title says where the person is ---------- */
function pTitle(){if(!isPhone()||!S.chatSetup)return;const m=dm();if(!m||S.page==='signup'||S.page==='login')return;
  const t=m.phase==='pick'?'What would you like help with':m.phase==='run'?'Example: '+(DEMOS[m.goal]||{}).label:m.phase==='value'?'Your example result':m.phase==='tally'?'Connect your Tally'
    :m.where==='cloud'?'Cloud Tally help':m.where==='ca'?'Invite your accountant':'Send the setup link';
  const want=t+' · AI Accountant';if(document.title!==want)document.title=want;}

/* ---------- 23. keep the place, so a returning person carries on ---------- */
const PKEY='aia.phone.v13',PSTAY=false;   // 28 Dec: off, so every refresh starts at the first screen and "Welcome back" never shows. true = remember the place again
let pNoSave=false;
function pSave(){if(pNoSave||!isPhone()||FAST||Q.has('test'))return;const m=dm();if(!m||!m.goal){return;}
  if(PSTAY)try{localStorage.setItem(PKEY,JSON.stringify({goal:m.goal,phase:m.phase,where:m.where,ln:m.ln,cl:m.cl,pok:m.pok,skipped:m.skipped,rem:m.rem,cas:m.cas,ts:Date.now()}));}catch(e){}}
let pRestored=false;
function pRestore(){if(pRestored||!isPhone()||FAST||Q.has('test'))return;const m=dm();if(!m||m.phase!=='pick'||!S.chatSetup)return;pRestored=true;
  if(!PSTAY){try{localStorage.removeItem(PKEY);}catch(e){}return;}
  let s;try{s=JSON.parse(localStorage.getItem(PKEY)||'null');}catch(e){}if(!s||!DEMOS[s.goal])return;
  const d=DEMOS[s.goal],ph=s.phase==='run'?'value':s.phase;     // an example cut off halfway comes back finished
  Object.assign(m,{goal:s.goal,phase:['value','tally','end'].includes(ph)?ph:'value',where:s.where||'',at:d.steps.length,end:true,open:{},seen:{},view:false,ln:s.ln,cl:s.cl,pok:!!s.pok,skipped:!!s.skipped,rem:s.rem,cas:s.cas,back:true,wat:typeof WFX!=='undefined'&&WFX.W[s.goal]?WFX.W[s.goal].s.length:null,wj:null,wv:null});
  pev('returned',{example:s.goal,phase:m.phase});setTimeout(()=>{render();toEnd();},0);}

/* ---------- 14 + 19 + the rest, on every draw ---------- */
const drawAIP2=drawAI;
drawAI=()=>{drawAIP2();if(!isPhone())return;const m=dm();
  document.body.classList.toggle('pread',!!m&&!['pick','run'].includes(m.phase));   // 14: the mascot keeps still while a result is read
  const more=$('#more');if(more&&more.getAttribute('aria-label')!=='Menu')more.setAttribute('aria-label','Menu');
  pTitle();pSave();pRestore();};

Object.assign(A,{
  pAhead:()=>{if(pGo){pGo();track('Tapped Next step');}},
  pOk:()=>{const m=dm();m.pok=true;pev('practice_ok',{example:m.goal});try{navigator.vibrate&&navigator.vibrate(20);}catch(e){}Pal.react('happy',1400);},
  pConnect:()=>{const m=dm();pev('connect_tapped',{example:m.goal,practice_ok:!!m.pok});A.dmNext();},
  pRestart:()=>{pNoSave=true;try{localStorage.removeItem(PKEY);}catch(e){}pev('started_over');location.reload();},
  pRem:v=>{dm().rem=v;pev(v==='yes'?'reminder_opt_in':'reminder_declined');},
  pPrev:v=>{const m=dm();if(m.where==='ca'){m.cas=v;return;}m.ln.st=v;if(v==='opened')pev('link_opened_on_computer',{via:m.ln.via,prototype:true});},
  pNewLink:()=>{const l=dm().ln;l.st='';pev('link_shared',{via:l.via,again:true});toast('A new link is ready');},
  pFix:()=>{const l=dm().ln,was=l.via;Object.assign(l,{st:'',sent:false,err:''});if(was==='mail'){l.via='mail';l.err='That email didn’t work. Check it and send again.';setTimeout(()=>$('#pMail')?.focus(),0);}else{l.via='copy';A.pLink('copy');}},
  pRemindCa:()=>{pev('accountant_reminded');toast('In the real product, WhatsApp opens with a reminder');},
});
/* 26: the events the Priority 1 steps already log, under the same names */
const dmWhereP2=A.dmWhere;A.dmWhere=v=>{if(v&&isPhone())pev('tally_answer',{answer:v});return dmWhereP2(v);};
const pLinkP2=A.pLink;A.pLink=v=>{pLinkP2(v);const l=dm().ln;if(l.sent)pev('link_shared',{via:v});};
const pMailP2=A.pMail;A.pMail=()=>{pMailP2();const l=dm().ln;if(l.sent)pev('link_shared',{via:'mail'});};
const pResOpenP2=pResOpen;pResOpen=()=>{pResOpenP2();pev('result_opened',{example:dm().goal});};
const pSlotP2=A.pSlot;A.pSlot=v=>{pSlotP2(v);if(v)pev('cloud_time_picked',{slot:v});};

/* 24 Dec (later): no strip under the example on a phone. A tap on the open step moves ahead; the bottom bar offers another example */
const dmOpenP3=A.dmOpen;
A.dmOpen=v=>{if(isPhone()&&dm()&&dm().phase==='run'&&accState(+v)==='run')return A.pAhead();return dmOpenP3(v);};
document.addEventListener('click',e=>{if(!isPhone()||!dm()||dm().phase!=='run')return;const b=e.target.closest&&e.target.closest('.dmacc .acc.run .accb');if(b){A.pAhead();render();}});

/* 24 Dec (later): a small animation on "Send the setup link to your computer":
   the link goes from this phone to the computer with Tally, and the Tally helper app installs there, not on the phone.
   Plays twice, then rests on the last frame. Reduced motion: the last frame only. */
function pInstallArt(){
  return `<figure class="pinst" role="img" aria-label="The link goes from this phone to the computer that has Tally. The Tally helper app installs on that computer, not on the phone.">
  <svg viewBox="0 0 320 118" aria-hidden="true">
    <rect class="pa-dev" x="22" y="10" width="54" height="96" rx="10"/><rect class="pa-scr" x="28" y="20" width="42" height="72" rx="4"/>
    <g class="pa-link0"><rect x="32" y="48" width="34" height="16" rx="8"/><path d="M41 56h16" /></g>
    <g class="pa-no"><circle cx="72" cy="16" r="10"/><path d="M65 23l14-14"/></g>
    <path class="pa-line" d="M84 56 H186"/>
    <g class="pa-fly"><rect x="84" y="48" width="34" height="16" rx="8"/><path d="M93 56h16"/></g>
    <rect class="pa-dev" x="188" y="10" width="116" height="76" rx="8"/><rect class="pa-scr" x="196" y="18" width="100" height="60" rx="3"/>
    <path class="pa-stand" d="M236 86v12M222 102h44"/>
    <text class="pa-tally" x="203" y="32">TallyPrime</text>
    <g class="pa-dl"><path d="M246 40v16M239 50l7 7 7-7"/></g>
    <rect class="pa-track" x="214" y="64" width="64" height="5" rx="2.5"/><rect class="pa-bar" x="214" y="64" width="64" height="5" rx="2.5"/>
    <g class="pa-ok"><circle cx="246" cy="47" r="11"/><path d="M240 47l4 4 8-8"/></g>
  </svg>
  <figcaption><span><b>This phone</b>Sends the link</span><span><b>Computer with Tally</b>Install here</span></figcaption></figure>`;}
const pLinkP3=pLinkHTML;
pLinkHTML=()=>{const h=pLinkP3(),l=dm().ln;if(l&&l.sent)return h;
  return h.replace('<div class="obo">',pInstallArt()+'<div class="obo">');};
