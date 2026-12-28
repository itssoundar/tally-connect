/* 28 Dec 2026: what each visitor did, one row per step in the Visits tab of the Google Sheet.
   On this computer with the team code (talk-config.js), on the public page without one (talk-public.js). Never sends what someone typed: only the step and the choice. */
const Visits=(()=>{
  const id='V'+[...crypto.getRandomValues(new Uint8Array(6))].map(x=>x.toString(16).padStart(2,'0')).join(''),t0=Date.now();let q=[],timer=0,prev='',prevT=0;
  const on=()=>window.ZLIVE&&ZLIVE.url&&(ZLIVE.code||ZLIVE.pub)&&isPhone();
  const send=()=>{clearTimeout(timer);timer=0;if(!q.length||!on())return;const steps=q.splice(0,30);
    fetch(ZLIVE.url,{method:'POST',keepalive:true,body:JSON.stringify({action:'visit',code:ZLIVE.code||undefined,visitId:id,screen:innerWidth+' x '+innerHeight,steps})}).then(r=>r.json()).then(r=>{if(!r.ok)track('Visit not saved: '+r.error);}).catch(()=>track('Visit not saved'));
    if(q.length)timer=setTimeout(send,2000);};
  const add=(step,detail='')=>{if(!on())return;const k=step+'|'+detail,n=Date.now();if(k===prev&&n-prevT<1500)return;prev=k;prevT=n;   // the same step reported twice is one step
    const m=dm();q.push({step,detail,example:m&&m.goal&&DEMOS[m.goal]?DEMOS[m.goal].label:'',sec:Math.round((n-t0)/1000)});if(!timer)timer=setTimeout(send,2000);};
  return {id,add,send};})();
const VSTEP={example_chosen:()=>['Picked an example'],example_finished:()=>['Finished the example'],example_skipped:()=>['Skipped the example'],example_replayed:()=>['Watched the example again'],result_opened:()=>['Opened the result'],connect_tapped:()=>['Tapped connect'],
  next_step:p=>['Chose what to do next',PSAID[p.choice]||''],link_shared:p=>p.again?['Sent the link again']:p.via==='mail'?['Entered an email for the link']:null,cloud_time_picked:p=>p.slot?['Picked a call time',label(PSLOT,p.slot)]:null,accountant_reminded:()=>['Reminded the accountant'],
  talk_opened:()=>['Played the recorded talk'],talk_finished:()=>['Heard the recorded talk to the end'],talk_ended:()=>['Ended the recorded talk early'],talk_person:()=>['Asked for a person'],
  live_started:p=>['Started a live call',p.call||''],live_ended:()=>['Ended the live call']};
const pevVisit=pev;pev=(n,p)=>{pevVisit(n,p);const f=VSTEP[n],s=f&&f(p||{});if(s)Visits.add(...s);};
const helpVisit=A.helpOpen;A.helpOpen=k=>{helpVisit(k);if(HELP[k])Visits.add('Opened a question',HELP[k].t);};
addEventListener('load',()=>Visits.add('Opened the page'));   // not earlier: the prototype's state isn't there yet
addEventListener('pagehide',()=>{Visits.add('Left the page');Visits.send();});
