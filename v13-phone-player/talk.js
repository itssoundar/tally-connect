/* 28 Dec 2026, phone only. After the example:
   1. Every example ends on the same screen: send the setup link to your computer (WhatsApp, email, copy).
      Inviting the accountant is a quiet link under it. Talk is in the bar at the bottom.
   2. "Talk to Zane": a scripted, recorded conversation of about 30 seconds that ends with the link on WhatsApp.
      The microphone is never used. Zane only says what is already confirmed; he has no price, so he says so.
   3. From the talk, a person is one tap away: pick a time for a demo call.
   The clips are voice/talk/1.m4a to 9.m4a (Kokoro on this computer: Zane = am_fenrir, the customer = hf_alpha). Change a line here = record it again. */
Object.entries({'phone-off':'<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><path d="M22 2 2 22"/>',
  'user':'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/>'}).forEach(([k,v])=>{if(!ICONS[k])ICONS[k]=v;});

/* ---------- 1. the options ---------- */
const PSAID={wa:'Send the link on WhatsApp',mail:'Email me the link',copy:'Copy the link',ca:'My accountant handles Tally',demo:'Book a demo call'};
const optsHTML=()=>`${FACE()}<h2 class="obh">Send the setup link to your computer</h2><p class="obt">Open it on the computer that has Tally. It needs Windows 10 or newer.</p>${pInstallArt()}
  <div class="obo">${[['wa','Send on WhatsApp','message-circle'],['mail','Send by email','mail'],['copy','Copy link','copy']].map(([v,t,i])=>`<button type="button" data-a="pPick" data-v="${v}">${ic(i,18)}<b>${t}</b></button>`).join('')}</div>
  <div class="pmore"><button type="button" class="link" data-a="pPick" data-v="ca">${ic('user-plus',16)}Invite my accountant</button></div>`;
const demoTurnsTalk=demoTurns;
demoTurns=()=>{const L=demoTurnsTalk(),m=dm();if(!isPhone()||!m||!m.goal)return L;
  return L.map(([k,h,c])=>{if(k!=='dm-q')return [k,h,c];
    if(m.phase==='tally')return [k,optsHTML(),c];
    const said=PSAID[m.where==='other'?(m.ln&&m.ln.via)||m.pick:m.where];
    return [k,said?`<div class="obsaid"><button class="link" data-a="dmWhere" data-v="" aria-label="Change what to do">Change</button><div class="say me">${said}</div></div>`:h,c];});};

/* chosen by email: only the address, not the three ways again */
const pLinkTalk=pLinkHTML;
pLinkHTML=()=>{const h=pLinkTalk(),l=dm().ln;return l&&l.only&&l.via==='mail'&&!l.sent?h.replace(/<div class="obo">[\s\S]*?<\/div>/,'').replace('Send the setup link to your computer','Where should I email the link?'):h;};

/* a demo call: the same time picker the cloud answer has */
const phoneEndTalk=phoneEnd;
phoneEnd=()=>{const m=dm();if(m.where!=='demo')return phoneEndTalk();const c=m.cl||(m.cl={slot:''});
  if(!c.slot)return `${FACE()}<h2 class="obh">When should our team call you?</h2><p class="obt">They’ll show you AI Accountant and answer your questions.</p><div class="obo">${PSLOT.map(([v,t])=>`<button data-a="pSlot" data-v="${v}">${ic('clock',18)}<b>${t}</b></button>`).join('')}</div><p class="mut sm">Prototype: nothing is really booked.</p>`;
  return `${FACE()}<h2 class="obh">Done. We’ll call you in the ${label(PSLOT,c.slot).toLowerCase()}</h2><p class="obt">Within [RESPONSE TIME]. You can also start the setup now, before the call.</p>
    ${btns('<button class="btn" data-a="pPick" data-v="wa">Send me the setup link</button>','<button class="btn o" data-a="pSlot" data-v="">Change the time</button>')}<p class="mut sm">Prototype: nothing is really booked.</p>`;};

/* ---------- 2. the talk ---------- */
const TALK=[['z','Hi, I’m Zane. What would you like to know before we connect your Tally?'],['u','Will this change anything in my Tally?'],['z','No. Setup only reads your Tally. Nothing goes in without your OK.'],
  ['u','And what does it cost?'],['z','I don’t have the price yet, so I won’t guess. You don’t need a card to set up.'],['u','Okay. My Tally is on the office computer.'],
  ['z','Shall I send the setup link to your WhatsApp? You can open it on that computer.'],['u','Yes, send it.'],['z','Done. The link is ready on WhatsApp. Open it on the computer that has Tally.']];
const Talk=(()=>{let el=null,au=null,tok=0,mute=false,from=null,timer=0,next=null,pushed=false;
  const q=s=>el.querySelector(s),state=(t,c)=>{q('.tkst').textContent=t;el.dataset.st=c;};
  const nap=ms=>new Promise(r=>{next=r;timer=setTimeout(r,ms);});
  /* one clip: ends when the sound ends. If the sound can't play, the words stay up long enough to read. */
  const say=(i,t,id)=>new Promise(res=>{const read=1000+t.length*55;let done=false;const end=()=>{if(done)return;done=true;clearTimeout(timer);au.onended=au.onerror=null;res();};next=end;
    const slow=()=>{if(done||id!==tok)return;clearTimeout(timer);timer=setTimeout(end,read);};
    au.onended=end;au.onerror=slow;au.src=`voice/talk/${i+1}.m4a`;au.muted=mute;au.play().then(()=>{if(!done)timer=setTimeout(end,15000);},slow);});
  async function run(){const id=++tok;
    for(let i=0;i<TALK.length;i++){const[w,t]=TALK[i];if(id!==tok)return;
      state(w==='z'?'Zane is talking':'Zane is listening',w);
      const p=document.createElement('p');p.className='tkb '+w;p.innerHTML=`<b>${w==='z'?'Zane':'You'}</b><span>${esc(t)}</span>`;q('.tkl').append(p);q('.tkl').scrollTo({top:q('.tkl').scrollHeight,behavior:calm()?'auto':'smooth'});
      await say(i,t,id);if(id!==tok)return;await nap(350);}
    if(id!==tok)return;state('Link ready','ok');track('Talked to Zane to the end');pev('talk_finished');await nap(700);if(id!==tok)return;close();A.pPick('wa');render();}
  function close(){if(!el)return;tok++;clearTimeout(timer);au.onended=au.onerror=null;au.pause();el.remove();el=null;for(const e of document.body.children)if(e._tk){e.inert=false;delete e._tk;}
    if(pushed){pushed=false;history.back();}
    const b=$('#ai [data-a=pTalk]');if(b)b.focus({preventScroll:true});}
  function open(){if(el)return;Human.stop();au=au||new Audio();mute=false;
    for(const e of document.body.children)if(!e.inert){e.inert=true;e._tk=1;}
    el=document.createElement('div');el.id='ztalk';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Talk to Zane');
    el.innerHTML=`<header><span class="dmsample">Example only</span><p>Recorded. Your mic is off.</p></header><div class="tkf"><i></i><i></i><span class="obface">${palSVG()}</span></div><p class="tkst" role="status"></p><div class="tkl" aria-live="polite"></div>
      <footer><div class="tkc"><button type="button" data-a="tkMute" aria-pressed="false">${ic('volume-2',22)}<span>Sound on</span></button><button type="button" class="end" data-a="tkEnd">${ic('phone-off',22)}<span>End</span></button><button type="button" data-a="tkType">${ic('circle-help',22)}<span>Read answers</span></button></div>
      <button type="button" class="link" data-a="tkDemo">Talk to a person instead</button></footer>`;
    document.body.append(el);history.pushState({talk:1},'');pushed=true;q('.end').focus({preventScroll:true});track('Opened Talk to Zane');pev('talk_opened');run();}
  addEventListener('popstate',()=>{if(el&&pushed){pushed=false;close();}});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&el)close();});
  document.addEventListener('visibilitychange',()=>{if(!el)return;if(document.hidden)au.pause();else if(au.src&&!au.ended)au.play().catch(()=>{});});
  return {open,close,get on(){return !!el;},skip:()=>{if(next){clearTimeout(timer);next();}},
    mute(){mute=!mute;au.muted=mute;const b=q('[data-a=tkMute]');b.setAttribute('aria-pressed',mute);b.innerHTML=`${ic(mute?'volume-x':'volume-2',22)}<span>${mute?'Sound off':'Sound on'}</span>`;}};})();

Object.assign(A,{
  pPick:v=>{const m=dm();pev('next_step',{choice:v});m.pick=v;
    if(v==='ca'||v==='demo')return A.dmWhere(v);
    A.dmWhere('other');m.ln={via:'',sent:false,err:'',only:true};A.pLink(v);},
  pTalk:()=>Talk.open(),tkMute:()=>Talk.mute(),
  tkEnd:()=>{pev('talk_ended');Talk.close();},
  tkType:()=>{pev('talk_read');afterBack(()=>A.helpOpen('menu'));Talk.close();},
  tkDemo:()=>{pev('talk_person');Talk.close();A.pPick('demo');},
});
const pTitleTalk=pTitle;pTitle=()=>{pTitleTalk();const m=dm();if(isPhone()&&m&&m.phase==='end'&&m.where==='demo')document.title='Book a demo call · AI Accountant';};

/* 28 Dec: no reminder card, no "preview what can happen next" and no "nothing is really sent" after a link or an invite (Soundar asked).
   A booked call keeps its note, because no one will really call. */
const phoneEndClean=phoneEnd;
phoneEnd=()=>phoneEndClean().replace(/<div class="prem[\s\S]*?(?=<details class="pprev")/,'').replace(/<details class="pprev"[\s\S]*?<\/details>/,'').replace(/<p class="mut sm">Prototype: nothing is really sent\.<\/p>/,'');

/* 28 Dec: Talk is in the bar at the bottom, with Zane's face, so it doesn't look like the other two. Hidden while an example plays. */
const helpRowTalk=helpRow;
helpRow=()=>{helpRowTalk();const r=$('#helprow');if(!r||!isPhone())return;
  if(!r.querySelector('.htalk')){r.querySelector('.hx span').textContent='Examples';r.insertAdjacentHTML('beforeend',`<button type="button" class="htalk ptalk" data-a="pTalk"><span class="obface" aria-hidden="true">${palSVG()}</span><span>Talk<i> to Zane</i></span></button>`);r.classList.add('h3');}
  const m=dm(),b=r.querySelector('.htalk'),off=!!m&&m.phase==='run';b.hidden=off;r.classList.toggle('h3',!off);};
