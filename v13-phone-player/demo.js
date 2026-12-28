/* Version 11, redone 22 Dec 2026 from Soundar's brief "Autonomous AI Onboarding". The old supplier check is in ../_backup/v11-value-first-before-22dec.
   The user makes one choice (purchase bill, bank statement, sales invoice or GST recon). Zane then runs the whole demo by itself on SAMPLE data,
   says what it is doing, shows the work and the value, and asks the next real question: where TallyPrime is installed.
   Computer: chat on the left, the work in a panel on the right. Phone: the same work as cards in the chat that open and close.
   Nothing in the demo is the user's data, and nothing is posted, sent or matched for real. */
Object.entries({
  'file-text':'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  'landmark':'<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="m12 2 8 5H4z"/>',
  'shopping-cart':'<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  'chevron-down':'<path d="m6 9 6 6 6-6"/>','monitor':'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>','check':'<path d="M20 6 9 17l-5-5"/>','x':'<path d="M18 6 6 18M6 6l12 12"/>',
  'mail-open':'<path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z"/><path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"/>',
}).forEach(([k,v])=>{if(!ICONS[k])ICONS[k]=v;});

const n2=v=>v.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2}),r0=v=>'₹'+v.toLocaleString('en-IN');
const TRANSITION='Now that you’ve seen what I can do, let’s connect your accounting system so we can start working with your actual business data.';
const TQ='Is TallyPrime installed on this computer?';

/* ---------- the three demos, all sample data ---------- */
const BILL={v:'Model Traders',a:'18 Industrial Road, Bengaluru, Karnataka',g:'29AAAAA0000A1ZY',no:'MT/2026/1187',d:'12 Oct 2026',
  items:[['Corrugated cartons, 5 ply','4819',200,62],['Packing tape, 48 mm','3919',60,60]]};
const STMT=[['03 Nov','NEFT CR CITY ELECTRICALS INV-1041',48200,'City Electricals, receipt, 3 Nov','y'],['04 Nov','UPI DR MODEL TRADERS',-18880,'Model Traders, payment, 4 Nov','y'],
  ['06 Nov','NEFT DR METRO COURIERS',-4130,'Metro Couriers, payment, 6 Nov','y'],['07 Nov','CHQ 004512 OFFICE HUB',-9440,'Office Hub, cheque 4512, 5 Nov','p','Same amount and cheque number. The bank cleared it 2 days after the entry.'],
  ['09 Nov','NEFT CR SAMPLE RETAIL INV-1043',141600,'Sample Retail, receipt, 9 Nov','y'],['11 Nov','IMPS DR SPECIMEN TOOLS',-26300,'Specimen Tools, payment, 13 Nov','p','Same amount and supplier. The entry is dated 2 days after the bank.'],
  ['12 Nov','BANK CHARGES INCL GST',-590,'','n','Bank charges are not in the books. Record them under Bank Charges.'],['14 Nov','NEFT CR NORTH STAR',12000,'','n','No invoice or entry for North Star. It may be an advance. Ask before you record it.']];
const SALE={c:'Sample Retail Pvt Ltd',g:'33AAACS0000S1ZM',at:'Chennai, Tamil Nadu',item:'Steel storage rack',hsn:'9403',q:50,r:2400,no:'SI/2026/0042'};

const DEMOS={
 bills:{label:'Purchase bill',icon:'file-text',out:'A PDF bill becomes a Tally entry, with the GST checked',me:'Record purchase bills',
  ack:'Here’s how I record a purchase bill. This one is a made-up example. Just watch, you don’t need to do anything.',
  stages:['The bill','Details','Checks','Tally entry'],
  steps:[['Getting the bill','It came as a PDF in an email',0],['Reading the bill','Model Traders, 1 page',0],
   ['Finding the supplier','Model Traders, with their GST number',1],['Finding the bill number and date','MT/2026/1187, 12 Oct 2026',1],['Finding what was bought','2 items, ₹16,000 before GST',1],
   ['Checking the GST','Same state, so CGST 9% + SGST 9%',2],['Checking the total and GST number','Everything adds up to ₹18,880',2],
   ['Writing the Tally entry','A purchase entry',3],['Choosing the accounts','Packing Materials, GST, and Model Traders',3],['Checking both sides match','₹18,880 on each side',3],['Entry ready','Waiting for your OK',3]],
  res:['Tally entry for Model Traders','₹18,880 · example · see the full entry'],
  value:['This example bill is now a Tally entry',['I read the supplier, bill number, items and GST from the PDF','I checked the total and the supplier’s GST number','I wrote the purchase entry, ready for Tally'],'With your own bills, you only check my work and say OK. Nothing goes into Tally without your OK.']},
 bank:{label:'Bank statement',icon:'landmark',out:'Every bank line matched with your books',me:'Match my bank statement',
  ack:'Here’s how I match a bank statement with your books. This one is a made-up example. Just watch, you don’t need to do anything.',
  stages:['Statement','Transactions','Matching','Needs a look','Summary'],
  steps:[['Reading the statement','Sample Bank, 1 to 15 Nov 2026',0],['Listing each transaction','8 transactions',1],['Comparing with the books','8 bank lines, 30 entries in the books',2],
   ['Finding sure matches','4 match on amount, date and name',2],['Finding likely matches','2 match on amount, but the dates differ',2],['Finding what’s missing','2 aren’t in the books',3],
   ['Saying why','A short reason for each one',4],['Summing up','4 matched, 2 to confirm, 2 to look at',4]],
  res:['Bank match for 1 to 15 Nov','8 lines · example · see each match'],
  value:['This example statement is matched with the books',['4 transactions matched by themselves','2 likely matches for you to confirm','2 missing from the books, with what to do'],'With your own statements, you only look at the few I set aside. I record only what you say OK to.']},
 sales:{label:'Sales invoice',icon:'shopping-cart',out:'One sentence becomes a GST invoice',me:'Create sales invoices',
  ack:'Here’s how I make a sales invoice from one plain sentence. The customer is made up. Just watch, you don’t need to do anything.',
  stages:['The request','Customer and items','GST','Invoice','Ready to check'],
  steps:[['Reading the request','Customer, item, quantity, price and place',0],['Finding the customer','Sample Retail Pvt Ltd, Chennai',1],['Adding the items','50 steel storage racks at ₹2,400',1],
   ['Working out the GST','Different states, so IGST 18%',2],['Making the invoice','SI/2026/0042, ₹1,41,600',3],['Saving it, not sending it','Ready for you to check',4]],
  res:['Invoice SI/2026/0042 for Sample Retail','₹1,41,600 with GST · example · see the invoice'],
  value:['This example sentence is now a GST invoice',['I found the customer and the item','I worked out the GST: IGST, because it goes to another state','I made the invoice and saved it, without sending it'],'With your own books, I use your real customers, items and prices. Nothing is sent until you say so.']},
 gst:{label:'GST recon',icon:'file-check',out:'The GST in your books matched with GSTR-2B',me:'Match my GST with GSTR-2B',
  ack:'Here’s how I match the GST in your books with GSTR-2B. This one is a made-up example. Just watch, you don’t need to do anything.',
  stages:['GSTR-2B','Books','Matching','Mismatches','Summary'],
  steps:[['Getting GSTR-2B','GST credit for Oct 2026',0],['Opening your books','6 purchase bills',1],['Matching each bill','Supplier, bill number and tax',2],
   ['Finding what doesn’t match','3 don’t match',3],['Summing up','3 need your look',4]],
  res:['GST match for Oct 2026','6 bills · example · see each match'],
  value:['This example GSTR-2B is matched with the books',['3 bills matched by themselves, ₹6,210 of GST credit','1 supplier hasn’t filed yet, so ₹2,880 is waiting','2 to fix: one is ₹90 apart, one bill isn’t in the books'],'With your own books, you only look at the few I set aside. I change only what you say OK to.']}};
const DGOALS=['bills','bank','sales','gst'];

/* ---------- state ---------- */
const newDm=()=>({goal:'',at:0,end:false,phase:'pick',where:'',open:{},seen:{},auth:false,wa:'',err:'',tok:0,view:false,sec:false});
/* the work shows as cards in the chat on a phone and in a narrow window; beside the chat only when there is room */
const cardMode=()=>isPhone()||AI.offsetWidth<1000;
const dm=()=>S.ob&&S.ob.dm,dmPre=()=>!!dm()&&S.ob.step===0;
const DMX=()=>DEMOS[dm().goal];
const stageAt=()=>{const d=DMX();if(!d)return 0;const m=dm();return m.end?d.stages.length-1:d.steps[Math.min(m.at,d.steps.length-1)][2];};

/* ---------- the work, as blocks: the panel shows them all, a phone card shows the ones of its stage ---------- */
const nw=(k,n)=>k===n?' nw':'';                          // fades in only what the last step revealed
const lit=(on)=>on?' lit':'';
function blocks(goal,n,run){                             // n: steps finished; run: the step in progress. One idea per card, the numbers large.
  const B=[],wk=t=>`<p class="dmwork">${ck('doing',16,true)}${t}…</p>`,ph='<i class="dmph"></i>';
  const fact=(k,v,sm,on,at)=>`<div class="${on?'':'off'}${on?nw(n,at):''}"><dt>${k}</dt><dd>${on?v:ph}</dd>${on&&sm?`<small>${sm}</small>`:''}</div>`;
  const tick=(t,at)=>`<li class="y${nw(n,at)}">${ic('check',16)}<span>${t}</span></li>`;
  if(goal==='bills'){
    const sub=BILL.items.reduce((t,[,,q,r])=>t+q*r,0),tax=sub*.09;
    B.push([0,`<div class="dmmail${nw(n,1)}">${ic('mail-open',16)}<span><b>New bill from Model Traders</b><small>Bill MT-2026-1187.pdf · Sample</small></span></div>
     <div class="dmdoc${run===1?' scan':''}"><i class="sl"></i><div class="dh"><div><b class="${lit(n>2)}">${BILL.v}</b><small>${BILL.a}</small><small class="${lit(n>2)}">GSTIN ${BILL.g}</small></div><div class="r"><b>TAX INVOICE</b><small class="${lit(n>3)}">No. ${BILL.no}</small><small class="${lit(n>3)}">${BILL.d}</small></div></div>
     <table class="${lit(n>4)}"><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>${BILL.items.map(([d,,q,r])=>`<tr><td>${d}</td><td>${q}</td><td>${n2(r)}</td><td>${n2(q*r)}</td></tr>`).join('')}</table>
     <dl class="dsum"><div><dt>Taxable value</dt><dd>${n2(sub)}</dd></div><div class="${lit(n>5)}"><dt>CGST 9% + SGST 9%</dt><dd>${n2(2*tax)}</dd></div><div class="${lit(n>6)}"><dt><b>Total</b></dt><dd><b>${n2(sub+2*tax)}</b></dd></div></dl></div>`]);
    if(n>2||run===2)B.push([1,`<div class="dmcard"><h4>What I found</h4><dl class="dmfacts">${fact('Supplier',BILL.v,'GST number found',n>2,3)}${fact('Bill number',BILL.no,BILL.d,n>3,4)}${fact('Items','2 items','₹16,000 before GST',n>4,5)}${fact('Total','₹18,880','with GST',n>4,5)}</dl></div>`]);
    if(n>5||run===5)B.push([2,`<div class="dmcard"><h4>Checks</h4><ul class="dmchk">${n>5?tick('Right GST: supplier and buyer are both in Karnataka',6):''}${n>6?tick('Total adds up to ₹18,880',7)+tick('Supplier’s GST number is real',7)+tick('Not entered before',7):''}</ul>${run===5||run===6?wk('Checking'):''}</div>`]);
    if(n>7||run===7){const L=[['Packing Materials',sub,0],['Input CGST 9%',tax,0],['Input SGST 9%',tax,0],[BILL.v,0,sub+2*tax]];
      B.push([3,`<div class="dmcard"><h4>Tally entry ${n>9?`<span class="dmtag ok${nw(n,10)}">${ic('check',12)}Both sides match</span>`:''}</h4>
      <table class="dmt dmv"><tr><th>Account</th><th>Debit</th><th>Credit</th></tr>${L.map(([l,dr,cr])=>`<tr><td>${n>8?`<span class="${nw(n,9)}">${l}</span>`:ph}</td><td>${dr?n2(dr):''}</td><td>${cr?n2(cr):''}</td></tr>`).join('')}${n>9?`<tr class="tot${nw(n,10)}"><td>Total</td><td>${n2(sub+2*tax)}</td><td>${n2(sub+2*tax)}</td></tr>`:''}</table>
      ${n>10?`<p class="dmnote${nw(n,11)}">Not in Tally. With your books, it waits for your OK.</p>`:run>=7?wk(['Writing the entry','Choosing the accounts','Adding up both sides','Finishing'][run-7]):''}</div>`]);}
  }
  if(goal==='bank'){
    const who=['City Electricals','Model Traders','Metro Couriers','Office Hub','Sample Retail','Specimen Tools','Bank charges','North Star'];
    const pill=r=>{const s=r[4];if(n<=2)return'';const show=s==='y'?n>3:s==='p'?n>4:n>5;return show?`<span class="dmpill ${s}${nw(n,s==='y'?4:s==='p'?5:6)}">${s==='y'?'Matched':s==='p'?'Check':'Missing'}</span>`:'<i class="dmph sm"></i>';};
    B.push([0,`<div class="dmdoc stmt${run===0?' scan':''}"><i class="sl"></i><div class="dh"><div><b>Sample Bank</b><small>Current account ··4821</small></div><div class="r"><b>STATEMENT</b><small>1 to 15 Nov 2026</small></div></div></div>`]);
    if(n>1||run===1)B.push([1,`<div class="dmcard"><h4>8 transactions found</h4><table class="dmt dmbank"><tr><th>Date</th><th>Who</th><th>Amount</th>${n>2?'<th></th>':''}</tr>
      ${STMT.map((r,i)=>`<tr class="${nw(n,2)}"><td>${r[0]}</td><td>${who[i]}</td><td class="${r[2]<0?'dr':'cr'}">${r[2]<0?'−':'+'}${r0(Math.abs(r[2]))}</td>${n>2?`<td class="dms">${pill(r)}</td>`:''}</tr>`).join('')}</table>${run===1?wk('Reading each line'):run===2?wk('Comparing with the books'):''}</div>`]);
    if(n>3||run===3)B.push([2,`<div class="dmcard"><h4>Matched with the books</h4><div class="dmnum"><div class="y"><b>${n>3?4:'…'}</b><small>Sure</small></div><div class="p"><b>${n>4?2:'…'}</b><small>Likely</small></div></div>
      ${n>4?`<ul class="dmlist${nw(n,5)}"><li><b>Office Hub, ₹9,440</b><span>The bank cleared the cheque 2 days later</span></li><li><b>Specimen Tools, ₹26,300</b><span>The entry is dated 2 days later</span></li></ul>`:''}</div>`]);
    if(n>5||run===5)B.push([3,`<div class="dmcard"><h4>Not in the books</h4>${n>5?`<ul class="dmlist${nw(n,6)}"><li class="n"><b>Bank charges, ₹590</b><span>${n>6?'Add it as Bank Charges':''}</span></li><li class="n"><b>North Star, +₹12,000</b><span>${n>6?'Ask what it is. It may be an advance.':''}</span></li></ul>`:wk('Looking for what’s left')}</div>`]);
    if(n>7||run===7)B.push([4,`<div class="dmcard"><h4>In short</h4>${n>7?`<div class="dmnum four${nw(n,8)}"><div class="y"><b>4</b><small>Matched</small></div><div class="p"><b>2</b><small>To confirm</small></div><div class="n"><b>2</b><small>Look at</small></div><div><b>8</b><small>In all</small></div></div><p class="dmnote">Sort out these 4, and the books match the bank.</p>`:wk('Adding it up')}</div>`]);
  }
  if(goal==='sales'){
    const amt=SALE.q*SALE.r,tax=amt*.18;
    B.push([0,`<div class="dmreq">“Invoice Sample Retail for 50 steel storage racks at ₹2,400 each, delivered to Chennai.”<small>Example request</small></div>${n>0?`<div class="dmchips${nw(n,1)}">${[['Customer','Sample Retail'],['Item','Steel rack'],['Qty','50'],['Rate','₹2,400'],['To','Chennai']].map(([a,b])=>`<span><small>${a}</small>${b}</span>`).join('')}</div>`:''}${run===0?wk('Reading the request'):''}`]);
    if(n>1||run===1)B.push([1,`<div class="dmcard"><h4>Customer and items</h4><dl class="dmfacts">${fact('Customer','Sample Retail Pvt Ltd','Chennai, Tamil Nadu',n>1,2)}${fact('Items','50 steel racks','₹2,400 each, ₹1,20,000',n>2,3)}</dl></div>`]);
    if(n>3||run===3)B.push([2,`<div class="dmcard"><h4>GST</h4>${n>3?`<p class="dmsay${nw(n,4)}">This example business is in Karnataka and the customer is in Tamil Nadu.
 Between states, GST is <b>IGST 18%</b>.</p><div class="dmnum three${nw(n,4)}"><div><b>₹1,20,000</b><small>Before GST</small></div><div><b>₹21,600</b><small>IGST</small></div><div class="t"><b>₹1,41,600</b><small>Total</small></div></div>`:wk('Working out the tax')}</div>`]);
    if(n>4||run===4)B.push([3,`<div class="dmdoc inv${run===4?' scan':''}${nw(n,5)}"><i class="sl"></i><div class="dh"><div><b>Inter Test</b><small>Bengaluru, Karnataka</small></div><div class="r"><b>TAX INVOICE</b><small>No. ${SALE.no}</small><small>22 Dec 2026</small></div></div><p class="dto">Bill to: ${SALE.c}, ${SALE.at}</p>
      <table><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr><tr><td>${SALE.item}</td><td>${SALE.q}</td><td>${n2(SALE.r)}</td><td>${n2(amt)}</td></tr></table><dl class="dsum"><div><dt>Taxable value</dt><dd>${n2(amt)}</dd></div><div><dt>IGST 18%</dt><dd>${n2(tax)}</dd></div><div><dt><b>Total</b></dt><dd><b>${n2(amt+tax)}</b></dd></div></dl></div>`]);
    if(n>5||run===5)B.push([4,`<div class="dmcard"><h4>Saved, not sent ${n>5?`<span class="dmtag${nw(n,6)}">Example</span>`:''}</h4>${n>5?`<p class="dmsay${nw(n,6)}">Saved for you to check. Nothing is sent until you say so.</p>`:wk('Saving the draft')}</div>`]);
  }
  return B;
}
function panelHTML(over){                                     // computer: the work, beside the chat
  const m=dm(),d=DMX(),n=m.end?d.steps.length:m.at,run=m.end?-1:m.at,cur=stageAt(),B=blocks(m.goal,n,run);
  return `<div class="dmhead"><div><b>${d.label}</b><span class="dmsample">Example only</span>${over?`<button class="dmx" data-a="dmClose" aria-label="Close">${ic('x',18)}</button>`:''}</div><ol class="dmstages">${d.stages.map((s,i)=>`<li class="${i<cur||m.end?'done':i===cur?'now':''}">${i<cur||m.end?ic('check',12):''}${s}</li>`).join('<li class="ar" aria-hidden="true">→</li>')}</ol></div>
   <p class="dmnow" aria-live="polite">${m.end?ic('check',16)+'Done. This was an example. Nothing went into Tally.':ck('doing',16,true)+esc(d.steps[run][0])+'…'}</p><div class="dmbody">${B.map(([s,h])=>{const f=!m.seen['p'+s]&&(m.seen['p'+s]=1);return `<section data-s="${s}" class="${f?'nw':''}">${h}</section>`;}).join('')}</div>`;
}

/* ---------- the chat ---------- */
/* 24 Dec: the stages as a simple accordion, as in ../v12-show-a-bill/steps.html. One line each: a square box (tick when done,
   spinner while it runs), "1. The bill" and one short summary. Only the running stage is open, and it shows the work itself
   (the bill, the checks, the entry), not a list of sub-steps. When it is done it folds and the next one opens.
   On a computer the work shows in the panel beside the chat while it runs, so there the rows stay folded. Any done row opens again. */
const SUMS={bills:['PDF from an email, 1 page','Model Traders, MT/2026/1187, 2 items','Right GST, total adds up to ₹18,880','Purchase entry, ₹18,880 on each side'],
  bank:['Sample Bank, 1 to 15 Nov 2026','8 transactions','4 sure and 2 likely matches','2 not in the books','4 matched, 2 to confirm, 2 to look at'],
  sales:['Customer, item, quantity, price and place','Sample Retail, 50 steel racks','IGST 18%, ₹21,600','SI/2026/0042, ₹1,41,600','Saved, not sent'],
  gst:['GST credit, Oct 2026','6 bills in the books','3 bills match','3 don’t match','₹6,210 matched, ₹2,880 waiting, 2 to fix']};
const ACCMOOD={bank:{3:'warn'},gst:{3:'warn'}};                            // a stage that found something to look at gets an amber box
const accSide=()=>!cardMode()&&dmPre()&&['run','value'].includes(dm().phase);   // the panel beside the chat shows the work
function accState(si){const m=dm(),cur=stageAt();return m.end||si<cur?'done':si===cur?'run':'wait';}
function accOpen(si){const m=dm(),st=accState(si);if(st==='wait')return false;return m.open[si]??(st==='run'&&!accSide());}
function stageCards(){
  const m=dm(),d=DMX(),n=m.end?d.steps.length:m.at,run=m.end?-1:m.at,B=blocks(m.goal,n,run);
  return `<ol class="dmacc">${d.stages.map((s,si)=>{
    const st=accState(si),open=accOpen(si),mood=st==='done'&&(ACCMOOD[m.goal]||{})[si]||'',now=d.steps[Math.min(n,d.steps.length-1)];
    const sum=st==='done'?SUMS[m.goal][si]:st==='run'?now[0]+'…':'';
    const body=open?B.filter(b=>b[0]===si).map(b=>b[1]).join(''):'';
    return `<li class="acc ${st} ${mood} ${open?'open':''}"><button class="acch" ${st==='wait'?'disabled':`data-a="dmOpen" data-v="${si}"`} aria-expanded="${open}">
      <span class="accbox">${st==='done'?ic(mood==='warn'?'minus':'check',14):''}</span><span class="acct"><b>${esc(s)}<span class="sr">, ${st==='done'?(mood==='warn'?'done, needs a look':'done'):st==='run'?'in progress':'not started'}</span></b>${sum&&!(open&&st==='done')?`<small>${esc(sum)}</small>`:''}</span>${st!=='wait'?ic('chevron-down',16,'accchev'):''}</button>
      ${open?`<div class="accb dmprev">${body||`<p class="dmwork">${ck('doing',16,true)}${esc(now[0])}…</p>`}</div>`:''}</li>`;}).join('')}</ol>`;
}
function demoTurns(){
  const m=dm(),o=S.ob;if(!m||!S.chatSetup)return[];
  const L=[],add=(k,h,c='turn')=>L.push([k,h,c]),pre=o.step===0,d=DMX(),hi=o.name?' '+esc(o.name.split(' ')[0]):'';
  if(!pre&&m.goal){                                        // the Tally journey has started: the demo stays in the chat as it was, nothing folds away
    add('dm0',`<p class="obt">Hi${hi}, I’m ${NAME}. What should I do first?</p>`);
    add('dm-me',`<div class="say me">${d.me}</div>`);
    add('dm-ack',`${FACE()}<p class="obt">${d.ack}</p><div class="dmsteps">${stageCards()}</div>`);
    add('dm-val',`${valHTML(d)}`);
    return L;}
  if(m.phase==='pick')return add('dm0',`${FACE()}<h1 class="obh vh1">Hi${hi}, I’m ${NAME}. What should I do first?</h1><p class="obt">Pick one. I’ll show you how I do it on a made-up example, then we’ll connect your Tally.</p>
    <div class="obo">${DGOALS.map(g=>`<button data-a="dmGoal" data-v="${g}">${ic(DEMOS[g].icon,18)}<b>${DEMOS[g].label}</b></button>`).join('')}</div><p class="dmsafe">${ic('lock-keyhole',14)}<span>This is only an example. I won’t look at any of your business data until you connect Tally.</span></p>`,'turn now'),L;
  add('dm0',`<p class="obt">Hi${hi}, I’m ${NAME}. What should I do first?</p>`);
  add('dm-me',`<div class="say me">${d.me}</div>`);
  add('dm-ack',`${FACE()}<p class="obt">${d.ack}</p><div class="dmsteps">${stageCards()}</div>`,m.phase==='run'?'turn now':'turn');
  if(['value','tally','acct','busy','end'].includes(m.phase))add('dm-val',`${valHTML(d)}`,m.phase==='value'?'turn now':'turn');
  if(['tally','acct','busy','end'].includes(m.phase))add('dm-q',m.phase==='tally'?`${FACE()}<p class="obt oblead">${TRANSITION}</p><h2 class="obh">${TQ}</h2><div class="obo">${WHERE.map(g=>`<button data-a="dmWhere" data-v="${g[0]}">${ic(g[2],18)}<b>${g[1]}</b></button>`).join('')}</div>`
    :`<p class="obt">${TRANSITION} ${TQ}</p><div class="obsaid"><button class="link" data-a="dmWhere" data-v="" aria-label="Change answer">Change</button><div class="say me">${label(WHERE,m.where)}</div></div>`,m.phase==='tally'?'turn now':'turn');
  if(m.phase==='acct')add('dm-acct',acctHTML(),'turn now');
  if(m.phase==='busy')add('dm-busy',`${FACE()}<div class="say think">${m.wa?'Opening WhatsApp…':'Opening '+esc(o.sso||'')+'…'}</div>`,'turn now');
  if(m.phase==='end')add('dm-end',phoneEnd(),'turn now');
  return L;
}
/* fix 15 (23 Dec): on a phone the result waits for "Next", so it can be read at the reader's own pace */
const valNext=()=>false;   // 24 Dec: no Next button, the result stays above and the Tally question follows
const valHTML=d=>`${FACE()}<h2 class="obh">${d.value[0]}</h2><ul class="dmdone">${d.value[1].map(t=>`<li>${ic('check',16)}<span>${t}</span></li>`).join('')}</ul><p class="obt">${d.value[2]}</p>${resCard()}${valNext()?btns('<button class="btn" data-a="dmNext">Next</button>'):''}`;
/* the result stays in the chat as one small card; on a computer View opens the panel again, over the page */
const resCard=()=>{const d=DMX();return `<div class="dmres">${ck('done',18)}<div><b>${d.res[0]}</b><small>${d.res[1]}</small></div>${cardMode()?'':`<button class="btn o" data-a="dmView">View</button>`}</div>`;};
/* security, in plain words, where the worry comes up.
   fix 7 (23 Dec): only the points already treated as confirmed. The real app does write entries to Tally (after an OK),
   so "we never change anything" is gone. The password line names only Google and Microsoft, because email sign-up has a password.
   Not shown until Security confirms them: who sees the data, how it is stored and checked, leaving and deleting. */
const SEC=[['eye','Setup only reads your Tally','It brings your books into AI Accountant.'],['circle-check','You say OK to every entry','Nothing goes into Tally without your OK.'],
  ['key-round','Google and Microsoft sign-in','We never see your Google or Microsoft password.']];
function secHTML(){
  const m=dm();
  return `<div class="dmsec ${m.sec?'open':''}"><button class="dmsech" data-a="dmSec" aria-expanded="${m.sec}"><span class="dmshield">${ic('lock-keyhole',18)}</span><span class="dmst1"><b>Is my data safe?</b><small>Setup only reads your Tally · You say OK to every entry</small></span><span class="dmmore">${m.sec?'Hide':'How it works'}${ic('chevron-down',14)}</span></button>
  ${m.sec?`<div class="dmtiles">${SEC.map(([icon,k,v])=>`<div class="dmtile"><span class="dmti">${ic(icon,16)}</span><div><b>${k}</b><small>${v}</small></div></div>`).join('')}</div>`:''}</div>`;
}

/* 22 Dec: the account now exists before this chat starts, so WHY and acctHTML are no longer shown. Kept for the record. */
const WHY={here:['Next, I’ll connect Tally on this computer. It takes a small app called the Tally helper app, and I’ll guide you through it. First, create your free account so the connection is saved to you.'],
  other:['We’ll set it up on the computer that has Tally. Create your free account, and I’ll send you a link to open there.'],
  cloud:['Cloud Tally can take a little help to set up. Create your free account, and I’ll guide you or ask our team to help.'],
  ca:['Your accountant can connect Tally for you. Create your free account, and I’ll help you invite them. You choose what they can see.'],
  mac:['This computer is a Mac, and Tally only works on Windows. Create your free account, and I’ll send you a link to open on your Windows computer.']};
function acctHTML(){
  const m=dm();
  if(isPhone())return `${FACE()}<p class="obt">${{here:'You’re on a phone, and Tally works on a Windows computer. Continue with WhatsApp, and I’ll send you a link to open on that computer.',other:'Continue with WhatsApp, and I’ll send you a link to open on the computer that has Tally.',cloud:'Cloud Tally can take a little help to set up. Continue with WhatsApp, and our team will message you there.',ca:'Your accountant can connect Tally for you. Continue with WhatsApp, and I’ll give you an invite to forward to them. You choose what they can see.'}[m.where]}</p>${btns(`<button class="btn" data-a="dmWa">${ic('message-circle',18)}Continue with WhatsApp</button>`)}<p class="dmsafe">${ic('lock-keyhole',14)}<span>This signs you in. No password. No card.</span></p>`;
  return `${FACE()}<p class="obt">${WHY[m.mac&&m.where==='here'?'mac':m.where][0]}</p>${btns(SSO(),'<button class="btn o" data-a="dmEmail">Use email</button>')}<p class="dmsafe">${ic('lock-keyhole',14)}<span>Free to start. No card. We never see your Google or Microsoft password.</span></p>`;
}
function phoneEnd(){                                       // phone: the setup goes to the computer, by WhatsApp
  const w=dm().where;
  /* fix 6 (23 Dec): no email yet (WhatsApp), so ask for one before saying the link was sent */
  if(!S.ob.email&&(w==='here'||w==='other'))return `${FACE()}<h2 class="obh">Where should I send the setup link?</h2><p class="obt">Open the link on the computer that has Tally. It needs Windows 10 or newer.</p><form class="obf" data-f="dmMail" novalidate><input id="dmMail" type="email" data-o="me" value="${esc(S.ob.me||'')}" placeholder="name@company.com" autocomplete="email" aria-label="Your email" aria-invalid="${!!dm().err}" aria-describedby="dmMailE"><p class="obe" id="dmMailE" role="alert">${dm().err||''}</p><div class="obq"><button class="btn">Send the link</button><button type="button" class="btn o" data-a="dmWhere" data-v="">Choose again</button></div></form>`;
  const to=esc(S.ob.email||'your email'),go='Open it on the computer that has Tally. It needs Windows 10 or newer, with Tally open. We’ll carry on from there.';
  const T={here:['I’ve sent the setup link to '+to,'You’re on a phone, and Tally works on a Windows computer. '+go],
    other:['I’ve sent the setup link to '+to,go],
    cloud:['Our team will get in touch','They’ll help you set up cloud Tally. They already know what you’ve told me.'],
    ca:['Here’s the invite for your accountant','Forward it to them on WhatsApp. When they connect Tally, I’ll tell you here.']};
  return `${FACE()}<h2 class="obh">${T[w][0]}</h2><p class="obt">${T[w][1]}</p>${w==='ca'?`<div class="vmsg"><p class="sm">Hi, I’ve started using AI Accountant for our books. Can you connect our TallyPrime to it? Here’s the invite: aiaccountant.com/invite/7KQ2</p>${btns('<button class="btn" data-a="dmShare">Share on WhatsApp</button>')}</div>`:''}<p class="mut sm">Prototype: nothing is really sent.</p>`;
}

/* ---------- what it does ---------- */
async function dmRun(goal){
  const m=dm(),id=S.run,o=S.ob,tok=++m.tok,ok=()=>id===S.run&&S.ob===o&&dm()===m&&m.tok===tok,d=DEMOS[goal];
  Object.assign(m,{goal,at:0,end:false,phase:'run',open:{},seen:{},view:false});track('Chose: '+d.label);render();toEnd();
  await wait(900);
  for(let i=0;i<d.steps.length;i++){if(!ok())return;m.at=i;render();toEndSoft();await wait(i===0?1100:i===d.steps.length-1?900:1250);}
  if(!ok())return;m.at=d.steps.length;m.end=true;Pal.react('happy',1800);track('Watched the demo');render();
  await wait(1100);if(!ok())return;m.phase='value';render();toEnd();
  await wait(3600);if(!ok())return;m.phase='tally';track('Asked where Tally is');render();toEnd();
}
function toEndSoft(){requestAnimationFrame(()=>{                        // the line that is loading sits in the middle of the chat
  const t=$('#thread'),c=t&&(t.querySelector('.dmacc .acc.run')||t.querySelector('.dmacc .acc:last-child'));if(!c)return;
  const tr=t.getBoundingClientRect(),cr=c.getBoundingClientRect(),hd=AI.querySelector('header').offsetHeight,mid=tr.top+hd+(tr.height-hd-80)/2;
  const card=c,pr=card&&card.querySelector('.accb');                         // on a phone, the open preview should be seen too
  const want=pr?Math.min(cr.top-tr.top-hd-12,pr.getBoundingClientRect().bottom-(tr.bottom-90)):cr.top-mid;   // an open stage: its top stays below the header
  if(Math.abs(want)>8)t.scrollBy({top:Math.max(want,-t.scrollTop),behavior:calm()?'auto':'smooth'});});}
function carryOn(){                                        // an account exists: the chosen Tally journey starts in the normal chat
  const m=dm(),o=S.ob;o.goal=m.goal;o.where=m.where;o.sent=false;o.err={};o.rd='';o.mac=false;track('Tally is: '+m.where);
  if(m.where==='here'&&m.mac){o.where='other';o.mac=true;}
  if(o.where==='here')return nextQ(3);                    // the connector: check, download, install, connect, verify
  o.step=1;nextQ(2);                                       // another computer, the cloud or the accountant: their own steps
}
Object.assign(A,{
  dmGoal:g=>{if(dm().phase==='pick')dmRun(g);},
  dmOpen:v=>{const m=dm();m.open[v]=!accOpen(+v);},
  dmWhere:v=>{const m=dm();if(!v){Object.assign(m,{phase:'tally',where:''});return toEnd();}
    m.where=v;m.mac=v==='here'&&!isPhone()&&!!$('#sMac')?.checked;track('Tally is: '+v+(m.mac?' (not Windows)':''));if(isPhone()){m.phase='end';track('Sent the setup to the computer');return toEnd();}   // phone: Tally can't be set up here, so the link goes to the computer
    return carryOn();},                                    // the account already exists: the journey for that answer starts at once
  dmEmail:()=>A.obAuth('signup'),
  dmNext:()=>{const m=dm();if(m.phase!=='value')return;m.phase='tally';track('Tapped Next after the result');track('Asked where Tally is');toEnd();},
  dmSkip:()=>{const m=dm(),d=DMX();m.tok++;Object.assign(m,{at:d.steps.length,end:true,phase:'tally'});track('Skipped the demo');toEnd();},
  dmView:()=>{dm().view=true;track('Opened the sample result again');},
  dmClose:()=>{dm().view=false;},
  dmSec:()=>{const m=dm();m.sec=!m.sec;if(m.sec){track('Opened: how your data is kept safe');secInView();}},

  dmWa:()=>{const m=dm(),id=S.run;m.wa='1';m.phase='busy';track('Continue with WhatsApp');render();toEnd();
    wait(1600).then(()=>{if(id!==S.run||dm()!==m)return;m.phase='end';m.auth=true;track('Signed in with WhatsApp (simulated)');render();toEnd();});},
  dmShare:()=>toast('In the real product, WhatsApp opens with this invite'),
  dmMail:()=>{const m=dm(),v=(S.ob.me||'').trim();

    if(!isMail(v)){m.err=v?'Enter a full email, like name@company.com.':'Enter your email.';setTimeout(()=>$('#dmMail')?.focus(),0);return;}
    m.err='';S.ob.email=v;S.ob.biz=S.ob.biz||guessBiz(v);track('Gave an email for the setup link');track('Sent the setup to the computer');toEnd();},

});
/* sign-up finished: before, it went to the questions; now it goes on from the Tally answer */
const obEnter0=A.obEnter;
/* 22 Dec: a short loading screen after sign-up or log-in, then Zane's first screen with their name */
function bootScreen(o,back){if(FAST)return;const f=esc(o.first||''),L=back?[f?`Welcome back, ${f}`:'Welcome back']:['Creating your account',f?`Setting up your workspace, ${f}`:'Setting up your workspace',`Getting ${NAME} ready`];
  let el=document.getElementById('boot');if(el)el.remove();el=document.createElement('div');el.id='boot';el.setAttribute('role','status');
  el.innerHTML=`<div class="bt"><span class="btlogo"><img src="assets/favicon-light.svg" alt=""></span><span class="btface">${palSVG()}</span><p class="btl">${L[0]}</p><div class="btbar"><i></i></div><p class="btn2">AI Accountant</p></div>`;
  document.body.append(el);const bar=el.querySelector('.btbar i'),line=el.querySelector('.btl'),each=back?1100:850;
  requestAnimationFrame(()=>{bar.style.transitionDuration=(each*L.length)+'ms';bar.style.width='100%';});
  L.slice(1).forEach((t,i)=>setTimeout(()=>{line.classList.add('out');setTimeout(()=>{line.textContent=t;line.classList.remove('out');},180);},each*(i+1)));
  setTimeout(()=>{el.classList.add('done');setTimeout(()=>el.remove(),400);},each*L.length+200);}
A.obEnter=()=>{const o=S.ob,m=o.dm;if(!m)return obEnter0();const back=S.page==='login';
  /* fix 5 (23 Dec): only a name the user gave us. No guess from the email, no sample name after WhatsApp */
  if(!o.first&&o.email){let u=null;try{u=JSON.parse(localStorage.getItem('zane.last.11'));}catch(e){}if(u&&u.email===o.email.trim())Object.assign(o,{first:u.first,last:u.last});}
  try{const u=JSON.stringify({first:o.first,last:o.last,email:o.email.trim()});sessionStorage.setItem(USER,u);localStorage.setItem('zane.last.11',u);}catch(e){}bootScreen(o,back);
  o.name=[o.first,o.last].map(x=>x.trim()).filter(Boolean).join(' ');o.email=o.email.trim();o.pw='';o.biz=guessBiz(o.email);S.page='welcome';S.chatSetup=true;m.auth=true;o.vf=null;
  if(m.where){o.fresh=true;return carryOn();}             // signed up after the Tally answer
  if(m.phase==='busy')m.phase=m.goal?'tally':'pick';track('Logged in before the demo');};   // logged in first: the same three choices, with their name
/* the sso buttons show "Opening Google…" in the chat while the account is made */
const obSso0=A.obSso;A.obSso=p=>{const m=dm();if(m&&S.ob.step===0&&m.phase==='acct'){m.phase='busy';m.wa='';}obSso0(p);};
/* typed instead of clicked */
const obAsk0=A.obAsk;
A.obAsk=()=>{const o=S.ob,m=dm(),q=(o.text||'').trim();if(!m||o.step!==0||!q)return obAsk0();o.text='';
  if(m.phase==='pick'){const g=[['gst',/gst|gstr|2b|itc|input credit/i],['bills',/bill|purchase|vendor|supplier/i],['bank',/bank|statement|reconcil|match/i],['sales',/sale|invoice|customer/i]].find(x=>x[1].test(q));if(g)return A.dmGoal(g[0]);}
  if(m.phase==='tally'){const x=[...WHERE].reverse().find(x=>x[3].test(q));if(x)return A.dmWhere(x[0]);}
  if(/(safe|secur|privacy|private|data|trust|hack|leak)/i.test(q)){m.sec=true;if(m.phase==='pick'){toast('This is only an example. I won’t look at any of your business data until you connect Tally.');return;}return secInView();}

  const hit=OBQA.find(x=>x[0].test(q));toast(hit?hit[1]:m.phase==='run'?'I’m nearly done with the demo. Then I’ll ask you one question.':'Pick one of the options, or ask me a question.');};
/* the question about Tally, after sign-up, reads as it did before sign-up */
const ask2=OB[2].ask;OB[2].ask=o=>o.dm&&o.dm.goal?[TRANSITION,TQ]:ask2(o);
OB[2].said=o=>o.where?label(WHERE,o.where):'';

/* ---------- where things sit ---------- */
const thread0=thread;thread=st=>[...demoTurns(),...thread0(st)];
const drawAI0=drawAI;drawAI=()=>{drawAI0();demoDraw();};
function panelFocus(b){                                  // the newest piece of work sits in the middle of the panel
  const t=[...b.querySelectorAll('.nw,.dmwork,.scan')].pop()||b.lastElementChild;if(!t)return;
  const br=b.getBoundingClientRect(),r=t.getBoundingClientRect(),y=b.scrollTop+(r.top-br.top)-(b.clientHeight-Math.min(r.height,b.clientHeight*.7))/2;
  b.scrollTo({top:Math.max(0,y),behavior:calm()?'auto':'smooth'});
}
/* update a live element to match new markup, keeping the nodes that stay the same */
function morph(a,b){
  const A=[...a.childNodes],B=[...b.childNodes];
  B.forEach((n,i)=>{const o=A[i];
    if(!o){a.append(n);return;}
    if(o.nodeType!==n.nodeType||o.nodeName!==n.nodeName||(o.nodeType===1&&(o.dataset.s||'')!==(n.dataset.s||''))){a.replaceChild(n,o);return;}
    if(o.nodeType===3){if(o.nodeValue!==n.nodeValue)o.nodeValue=n.nodeValue;return;}
    if(o.nodeType!==1)return;
    [...o.attributes].forEach(x=>{if(!n.hasAttribute(x.name))o.removeAttribute(x.name);});
    [...n.attributes].forEach(x=>{if(o.getAttribute(x.name)!==x.value)o.setAttribute(x.name,x.value);});
    if(o.innerHTML!==n.innerHTML)morph(o,n);});
  for(let i=A.length-1;i>=B.length;i--)A[i].remove();
}
function demoDraw(){
  const m=dm(),pre=dmPre()&&inChat(),busy=pre&&!!m&&['run','value'].includes(m.phase);
  const mode=!m||!m.goal||!inChat()||cardMode()?'':busy?'side':m.view?'over':'';      // beside the chat while the demo runs; over the page when asked for again
  AI.classList.toggle('vpre',pre);AI.classList.toggle('signed',!!(S.ob.email&&S.ob.name)||!!(m&&m.auth));
AI.classList.toggle('dmside',!!mode);AI.classList.toggle('dmover',mode==='over');AI.classList.toggle('dmbusy',busy&&m.phase==='run');
  let p=$('#dpanel');if(!p){p=document.createElement('div');p.id='dpanel';p.hidden=true;p.setAttribute('aria-label','What Zane is doing');AI.append(p);}
  if(!mode){if(!p.hidden&&!p.classList.contains('leave')){p.classList.add('leave');setTimeout(()=>{if(p.classList.contains('leave')){p.hidden=true;p.classList.remove('leave');}},calm()?0:320);}}
  else{p.classList.remove('leave');p.hidden=false;const h=panelHTML(mode==='over');if(p._h!==h){const first=!p._h;p._h=h;const t=document.createElement('div');t.innerHTML=h;
    if(first||!p.firstChild)p.replaceChildren(...t.childNodes);else morph(p,t);      // change only what changed: the scroll stays, highlights fade instead of jumping
    const b=p.querySelector('.dmbody');if(b&&!m.end)panelFocus(b);}}
  let bar=$('#dmbar');if(!bar){bar=document.createElement('div');bar.id='dmbar';$('#ask').prepend(bar);}
  bar.hidden=!(busy&&m.phase==='run');if(!bar.hidden&&!bar.firstChild)bar.innerHTML=`<span>${ck('doing',16,true)}Zane is showing you an example</span><span class="dmbarb"><button class="link" data-a="helpOpen" data-v="ex">Change example</button><button class="link" data-a="dmSkip">Skip the example</button></span>`;
  if(pre&&m&&m.phase==='pick')$('#askIn').placeholder='Or type what you need help with';
  if(mode==='side'){const hint=$('#hint');if(hint)hint.textContent='';}
}

/* ---------- 22 Dec: the three answers that aren't "this computer" ---------- */
/* Same look as the connector steps: Zane's face, a heading, one way back (Change). Each ends with a status card and something to do while waiting. */
const WAITS={other:['monitor-check','Waiting for you to open the link on that computer'],cloud:['cloud','Our team will call you'],ca:['user-plus','Waiting for your accountant to accept']};
const jKind=o=>o.where==='cloud'&&o.rd==='rd'?'other':o.where;
function jBill(o){
  return o.wbill?`<div class="jcard">${ck('done',18)}<div><b>${esc(o.wbill)}</b><small>Got it. I’ll have it ready for when Tally is connected.</small></div></div>`
   :`<div class="jcard"><span class="jdot">${ic('file-text',18)}</span><div><b>While you wait</b><small>Send me one bill now. I’ll have it ready for Tally.</small></div><label class="btn o jup">Send a bill<input type="file" accept=".pdf,.jpg,.jpeg,.png" data-j="file" hidden></label></div>`;
}
function jStatus(o){
  const w=jKind(o),[icon,t]=WAITS[w];
  const sub=w==='other'?`Link sent to ${esc(o.email||'your email')} · today`:w==='cloud'?`On ${esc(o.ph||'your phone')}${o.ct?', in the '+esc(o.ct.toLowerCase()):''} · within 1 working day <i class="dmconf">To confirm</i>`:`Invite sent to ${esc(o.ca)} · today`;
  return `<div class="jstat"><span class="jdot">${ic(icon,18)}</span><div><b>${t}</b><small>${sub}</small></div><span class="jpulse" aria-label="Waiting"></span></div>
  ${btns(w==='other'?'<button class="btn" data-a="obWhere" data-v="here!">I’m on that computer now</button>':'',w!=='cloud'?'<button class="btn o" data-a="jAgain">Send again</button>':'','<button class="btn o" data-a="jEdit">Edit details</button>')}
  ${w==='ca'?'<p class="mut sm">If they haven’t accepted in 2 days, I’ll send them a reminder and let you know.</p>':''}${w==='other'?'<p class="mut sm">Once that computer is connected, this page will update by itself.</p>':''}
  ${jBill(o)}<p class="mut sm">Prototype: nothing is really sent.</p>`;
}
function journeyHTML(o){
  const w=o.where,mac=o.mac&&w==='other',first=esc((o.name||o.first||'').split(' ')[0]||'Your client');
  const H={other:mac?'Let’s set it up on your Windows computer':'Set it up on the computer that has Tally',cloud:'Tally on the cloud',ca:'Invite your accountant'}[w];
  let b;
  if(o.sent)b=jStatus(o);
  else if(w==='other'||(w==='cloud'&&o.rd==='rd'))b=`<p class="obt">${mac?'This computer is a Mac, and Tally only works on Windows. ':''}${w==='cloud'?'Good news: you can set it up yourself. Open your remote desktop and follow these steps there. ':''}Go to the computer that has Tally. It needs Windows 10 or newer, the internet, and Tally open.</p>
    <div class="jcode"><div><small>1. On that computer, open</small><b>aiaccountant.com/connect</b></div><div><small>2. Type this code</small><b class="jc">7KQ-2MD</b></div><i class="dmconf">To confirm with Engineering</i></div>
    <p class="obt">Or send the link to yourself:</p>${o.email?'':`<input id="obMe" type="email" data-o="me" value="${esc(o.me||'')}" placeholder="name@company.com" autocomplete="email" aria-label="Your email">${o.err.me?`<p class="obe" role="alert">${o.err.me}</p>`:''}`}${btns('<button class="btn" data-a="obSend">'+ic('mail',16)+'Email me the link</button>','<button class="btn o" data-a="dmShare">'+ic('message-circle',16)+'Share on WhatsApp</button>')}${o.email?`<p class="mut sm">We’ll send it to ${esc(o.email)}.</p>`:''}`;
  else if(w==='cloud'&&!o.rd)b=`<p class="obt">How do you open Tally? This tells me how to connect it.</p><div class="obo">${[['rd','I log in to a remote desktop','monitor'],['web','Through my provider’s website or app','cloud'],['ns','I’m not sure','message-circle']].map(([v,t,i])=>`<button data-a="jRd" data-v="${v}">${ic(i,18)}<b>${t}</b></button>`).join('')}</div>`;
  else if(w==='cloud')b=`<p class="obt">Our team will set this up with you on a short call. I’ll pass on what you’ve told me, so you won’t have to repeat it.</p>
    <form class="obf" data-f="obSend"><input id="obPh" type="tel" data-o="ph" value="${esc(o.ph||'')}" placeholder="Phone number" aria-label="Phone number">${o.err.ph?`<p class="obe" role="alert">${o.err.ph}</p>`:''}
    <input data-o="cp" value="${esc(o.cp||'')}" placeholder="Your cloud provider’s name (optional)" aria-label="Cloud provider">
    <div class="jtimes"><small>Best time to call you</small>${['Morning','Afternoon','Evening'].map(t=>`<button type="button" data-a="jTime" data-v="${t}" aria-pressed="${o.ct===t}">${t}</button>`).join('')}</div>
    ${btns('<button class="btn">Ask the team to call me</button>')}</form>`;
  else b=`<p class="obt">Your accountant connects Tally from their computer. You decide what they can see. <i class="dmconf">To confirm with Security</i></p>
    <form class="obf" data-f="obSend"><input id="obCa" type="email" data-o="ca" value="${esc(o.ca||'')}" placeholder="name@firm.com" aria-label="Accountant’s email">${o.err.ca?`<p class="obe" role="alert">${o.err.ca}</p>`:''}
    ${btns('<button class="btn">Send the invite</button>','<button type="button" class="btn o" data-a="dmShare">'+ic('message-circle',16)+'Share on WhatsApp</button>')}</form>
    <div class="jprev"><small>Your accountant will get this</small><b>${first} invited you to AI Accountant</b><p>Please connect ${first}’s Tally to AI Accountant, so bills get recorded with the GST checked. ${first} says OK to every entry.</p><span class="jbtn">Accept the invite</span></div>`;
  return `${FACE()}<h2 class="obh">${H}</h2>${b}`;
}
const thread1=thread;thread=st=>{
  const L=thread1(st),o=S.ob;
  if(!(o.dm&&S.chatSetup&&!o.done&&o.step===2&&o.where&&o.where!=='here'))return L;
  const i=L.findIndex(x=>x[0]==='q2now');if(i<0)return L;
  L.splice(i,1,['q2a',`<p class="obt">${TRANSITION} ${TQ}</p><div class="obsaid"><button class="link" data-a="obWhere" data-v="" aria-label="Change answer">Change</button><div class="say me">${esc(label(WHERE,o.mac?'here':o.where))}</div></div>`,'turn'],
    ['j'+o.where+(o.rd||'')+(o.sent?'s':''),journeyHTML(o),'turn now']);
  return L;
};
const obWhere0=A.obWhere,obSend0=A.obSend;
Object.assign(A,{
  obWhere:v=>{const o=S.ob;let mac=false;if(v==='here!')v='here';else if(v==='here'&&o.dm&&!isPhone()&&$('#sMac')?.checked){v='other';mac=true;}
    Object.assign(o,{rd:'',mac});obWhere0(v);},
  obSend:()=>{const o=S.ob;if(o.dm&&o.where==='cloud'&&o.rd!=='rd'&&!/^\+?[\d\s-]{10,15}$/.test((o.ph||'').trim())){o.err={ph:'Please enter a phone number'};setTimeout(()=>$('#obPh')?.focus(),0);return;}obSend0();},
  jRd:v=>{S.ob.rd=v;track('Cloud Tally opens by: '+v);toEnd();},
  jTime:v=>{S.ob.ct=v;},
  jAgain:()=>{toast('Sent again');track('Sent again: '+S.ob.where);},
  jEdit:()=>{S.ob.sent=false;keep();},
});
document.addEventListener('change',e=>{if(e.target.dataset?.j!=='file')return;const f=e.target.files[0];if(!f)return;S.ob.wbill=f.name;keep();track('Sent a bill while waiting');render();});


/* fix 7 (23 Dec): the open security panel scrolls fully into view, below the sticky header and above the input */
function secInView(){requestAnimationFrame(()=>requestAnimationFrame(()=>{
  const p=$('.dmsec.open'),t=p&&p.closest('#thread');if(!p||!t)return;
  const tr=t.getBoundingClientRect(),r=p.getBoundingClientRect(),hd=(AI.querySelector('header')?.offsetHeight||0)+12,pad=16;
  let by=0;if(r.bottom>tr.bottom-pad)by=r.bottom-(tr.bottom-pad);if(r.top-by<tr.top+hd)by=r.top-(tr.top+hd);   // too tall: show its top
  if(Math.abs(by)>2)t.scrollBy({top:by,behavior:calm()?'auto':'smooth'});}));}
