/* 24 Dec (later): on a phone, the example plays as a small product screen, taken from "Zane real workflows":
   a row of stage boxes, one short line for what is happening, and the bill, statement or invoice moving underneath.
   Tap the screen to go faster. Tap a stage box to jump to it. Desktop keeps the accordion.
   The screen sits in its own shadow root, so its styles never touch the chat's. */
const WFX=(()=>{
const I={check:'<path d="M20 6 9 17l-5-5"/>',mail:'<path d="M3 6h18v13H3zM3 7l9 7 9-7"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/>',boxi:'<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',bnk:'<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z"/>',clk:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',al:'<circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>',doc:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const on=(a,b)=>`data-on="${a}"${b!=null?` data-off="${b}"`:''}`,lit=(a,b)=>`class="lit" data-lit="${a},${b}"`;
const BK=[['03 Nov','CITY ELEC 1041','City Electricals','+48,200','y'],['04 Nov','MODEL TRADERS','Model Traders','−18,880','y'],['06 Nov','METRO COURIERS','Metro Couriers','−4,130','y'],['07 Nov','CHQ 004512','Office Hub','−9,440','p','Bank <b>7 Nov</b> · Books <b>5 Nov</b>','Confirm','Confirmed'],['09 Nov','SMPL RTL 1043','Sample Retail','+1,41,600','y'],['11 Nov','IMPS SPECIMEN','Specimen Tools','−26,300','p','Bank <b>11 Nov</b> · Books <b>13 Nov</b>','Confirm','Confirmed'],['12 Nov','CHGS INCL GST','Bank charges','−590','n','Not in books','Add entry','Added'],['14 Nov','NEFT NORTH STAR','North Star','+12,000','n','Advance?','Ask','Asked']];
/* the bank statement as the bank prints it. The balance runs from the opening amount through the same 8 transactions. */
const STMT=()=>{const num=t=>+t.replace(/[^0-9]/g,''),f=n=>n.toLocaleString('en-IN')+'.00',open=125000;let bal=open,dr=0,cr=0;
 const how=['NEFT CR','NEFT DR','UPI DR','CLG','NEFT CR','','',''];
 const rows=BK.map((x,i)=>{const n=num(x[3]),inn=x[3][0]==='+';bal+=inn?n:-n;inn?cr+=n:dr+=n;return `<tr><td>${x[0]}</td><td>${how[i]?how[i]+' ':''}${x[1]}</td><td>${inn?'':f(n)}</td><td>${inn?f(n):''}</td><td>${f(bal)}</td></tr>`;}).join('');
 return `<div class="doc paper num" id="stmt" ${on(0,1)}><i class="scan" data-scan="0"></i><div class="ph"><i class="mk bk">${ic('bnk')}</i><div><b>Sample Bank</b><span>Peenya Branch, Bengaluru. IFSC SMPL0000123</span></div></div>
  <div class="pt">STATEMENT OF ACCOUNT<small>1 to 15 Nov 2026</small></div>
  <div class="pg"><div><small>Account holder</small><b>Inter Test</b><span>Bengaluru, Karnataka</span></div><div><p><small>Current a/c</small><b>XXXXXX4821</b></p><p><small>Opening bal.</small><b>${f(open)}</b></p></div></div>
  <table><tr><th>Date</th><th>Narration</th><th>Withdrawal</th><th>Deposit</th><th>Balance</th></tr>${rows}<tr class="tt"><td></td><td>Total</td><td>${f(dr)}</td><td>${f(cr)}</td><td>${f(bal)}</td></tr></table>
  <div class="pn">Computer generated statement. No signature needed.<span>Page 1 of 1</span></div></div>`;};
const PL={y:['ok','Matched'],p:['am','Check'],n:['bad','Missing']};
/* gst: supplier, bill no, tax in books, tax in GSTR-2B, state */
const GS=[['Metro Couriers','MC/882','630','630','y'],['Model Traders','MT/2026/1187','2,880','','n','Supplier hasn’t filed','Remind','Reminded'],['Office Hub','OH/2291','1,440','1,440','y'],['Specimen Tools','SPT/419','4,320','4,230','p','<b>₹90</b> apart','Fix','Fixed'],['Example Packaging','EP/77','4,140','4,140','y'],['Demo Chemicals','DC/305','','1,800','p','Bill not in books','Add bill','Added']];
const none=`<b class="pop" data-on="3" style="--d:.1s;display:inline-block;color:var(--bad)">None</b>`;
const fix=r=>`<div class="fx" ${on('F')}><span class="why">${r[5]}</span><button type="button" class="act" data-did="${r[7]}">${r[6]}</button></div>`;
/* the summary at the end of bank and GST: one panel, like the table before it. Reading order: how much is left (totals),
   who and how much, what is wrong, what to do, then the date or bill number.
   Bank shows one amount and a status. GST shows the two amounts being compared (cols), so the gap is visible.
   set: the button settles the row, so the row turns to matched and the totals move. Ask and Remind don't settle anything. */
const SX=(top,items,cols)=>`<div class="sx" ${on('F')}><div class="tz">${top.map(([c,n,l,k])=>`<div class="${c}"><b>${n}</b><span>${k!=null?`<u>${k}</u> `:''}${l}</span></div>`).join('')}</div>
 ${cols?`<div class="xh" aria-hidden="true"><span></span>${cols.map(c=>`<span>${c}</span>`).join('')}</div>`:''}${items.map((x,k)=>`<div class="xc${cols?' two':''}" data-t="${x.c}"${x.set?` data-set="${x.set}"`:''} ${on('F')} style="--d:${(.15+k*.12).toFixed(2)}s"><b class="xn">${x.name}</b>${cols?x.two.map((v,i)=>`<b class="xa"><span class="sr">${cols[i]} </span><span class="v${v?'':' no'}">${v||'None'}</span></b>`).join(''):`<b class="xa">${x.amt}</b><span class="pill ${x.c}">${x.pill}</span>`}
 <small class="xw"><span><em>${x.why}</em><i${x.late?' class="late"':''}><u> · </u>${x.ref}</i></span></small><button type="button" class="act" data-did="${x.did}">${x.act}</button></div>`).join('')}</div>`;
const settle=a=>{const c=a.closest('.xc');if(!c||!c.dataset.set)return;const sx=c.closest('.sx'),f=sx.querySelector('.tz .'+c.dataset.t+' b'),t=sx.querySelector('.tz .ok b');
  /* bank totals are counts; GST totals are credit in rupees with the count in the label */
  const num=e=>+e.textContent.replace(/[^0-9]/g,''),amt=c.classList.contains('two'),by=amt?+c.dataset.set.replace(/,/g,''):1;
  for(const[e,d]of[[f,-1],[t,1]]){const n=num(e)+d*by;e.textContent=(amt?'₹':'')+n.toLocaleString('en-IN');const u=e.parentNode.querySelector('u');if(u)u.textContent=+u.textContent+d;}
  c.classList.add('done');
  const p=c.querySelector('.pill'),v=c.querySelector('.v');if(p){p.className='pill ok';p.textContent='Matched';}else if(v){v.textContent=c.dataset.set;v.classList.remove('no');}};
const W={
bills:{st:['The bill','Details','Checks','Tally entry'],end:'Ready for your OK',
 s:[[1000,'New bill',0],[1350,'Reading it',0],[850,'Supplier found',1],[850,'Bill number found',1],[950,'Items found',1],[1500,'Checking GST',2],[1500,'Checking the total',2],[1500,'Writing the entry',3],[900,'Both sides match',3]],
 h:()=>`<div class="card mail" ${on(0,5)}>${ic('mail')}<div><b>Model Traders</b><small>Bill MT-2026-1187.pdf</small></div></div>
 <div class="doc paper" id="bill" ${on(1)} data-sm="5"><i class="scan" data-scan="1"></i>
  <div class="ph"><i class="mk">MT</i><div ${lit(2,5)}><b>Model Traders</b><span>No. 14, Sample Road, Peenya, Bengaluru 560058</span><span>GSTIN 29AAAAA0000A1ZY</span></div></div>
  <div class="pt">TAX INVOICE<small>Original for recipient</small></div>
  <div class="pg"><div><small>Bill to</small><b>Inter Test</b><span>Bengaluru, Karnataka</span></div><div ${lit(3,5)}><p><small>Invoice no.</small><b>MT/2026/1187</b></p><p><small>Date</small><b>12 Oct 2026</b></p></div></div>
  <table class="num"><tr><th>No.</th><th>Description of goods</th><th>Qty</th><th>Rate</th><th>Amount</th></tr><tbody ${lit(4,5)}><tr><td>1</td><td>Cartons, 5 ply</td><td>200</td><td>62.00</td><td>12,400.00</td></tr><tr><td>2</td><td>Tape, 48 mm</td><td>60</td><td>60.00</td><td>3,600.00</td></tr></tbody></table>
  <div class="pb num"><div class="pw"><small>Amount in words</small>Rupees eighteen thousand eight hundred eighty only<small style="margin-top:6px">Bank details</small>Sample Bank, Peenya<br>A/c XXXXXX7310</div><div class="ps"><p><span>Taxable value</span><span>16,000.00</span></p><p><span>CGST 9%</span><span>1,440.00</span></p><p><span>SGST 9%</span><span>1,440.00</span></p><p><span>Total</span><span>₹18,880.00</span></p></div></div>
  <div class="pf"><span>Goods once sold will not<br>be taken back.</span><div class="sg"><svg viewBox="0 0 90 30" aria-hidden="true"><path d="M4 21c8-14 13-19 15-14s-9 17-5 17 9-14 13-14-3 12 1 12 6-10 9-10-1 9 3 9 7-13 11-12-5 13 0 12 14-8 30-9"/></svg><i class="seal">MODEL<br>TRADERS</i><small>Authorised signatory</small></div></div></div>
 <div class="card num" style="top:140px" ${on(5,7)}><div class="ck"><div>GST type is right<small>CGST 9% + SGST 9%, within Karnataka</small></div><span class="pop" ${on(5)} style="--d:.6s">${ic('check')}</span></div><div class="ck"><div>Total adds up<small>16,000 + 2,880 = 18,880</small></div><span class="pop" ${on(6)} style="--d:.15s">${ic('check')}</span></div><div class="ck"><div>GST number is valid<small>29AAAAA0000A1ZY</small></div><span class="pop" ${on(6)} style="--d:.5s">${ic('check')}</span></div><div class="ck"><div>Not entered before<small>Bill MT/2026/1187</small></div><span class="pop" ${on(6)} style="--d:.85s">${ic('check')}</span></div></div>
 <div class="card num" style="top:140px" ${on(7)}><h2>Purchase entry <span class="mut" style="font-weight:400;font-size:13px">12 Oct 2026</span></h2><table><tr><th>Account</th><th>Debit</th><th>Credit</th></tr>${[['Packing Materials','16,000',''],['Input CGST 9%','1,440',''],['Input SGST 9%','1,440',''],['Model Traders','','18,880']].map((r,i)=>`<tr ${on(7)} style="--d:${.2+i*.22}s"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}<tr class="tot" ${on(8)}><td>Total</td><td>18,880</td><td>18,880</td></tr></table></div>`},
bank:{fy:at=>{const t={3:'y',4:'p',5:'n'}[at];if(!t)return null;const ys=BK.map((r,i)=>r[4]===t?46+i*51+25:null).filter(x=>x!=null);return (Math.min(...ys)+Math.max(...ys))/2;},st:['Statement','Transactions','Matching','Needs a look','Summary'],warn:3,fin:6,end:'4 need your look',
 s:[[2300,'Reading the statement',0],[900,'8 transactions',1],[1000,'Comparing with books',2],[1700,'4 sure matches',2],[1200,'2 likely matches',2],[1300,'2 not in books',3],[1100,'4 need your look',4]],
 h:()=>{const y1={3:0,5:1,6:2,7:3},c={y:0,p:0,n:0};return `${STMT()}<div class="card num" id="rec" ${on(1)}><div class="rh"><div class="bt">Sample Bank <small>1 to 15 Nov 2026</small></div><div class="bc" aria-hidden="true"><span>Date</span><span>Details</span><span>Amount</span><span>Status</span></div></div>${BK.map((r,i)=>{const s={y:3,p:4,n:5}[r[4]],d=(c[r[4]]++*.28).toFixed(2);return `<div class="row ${r[4]}" style="--y:${46+i*51}px;--y1:${94+(y1[i]||0)*91}px"><div class="m"><small class="mut">${r[0]}</small><div class="w"><span class="raw" ${on(0,s)}>${r[1]}</span><span ${on(s)} style="--d:${d}s">${r[2]}</span></div><b>${r[3]}</b><div class="st"><i class="sk" style="width:60px" ${on(2,s)}></i><span class="pill pop ${PL[r[4]][0]}" ${on(s)} style="--d:${d}s">${PL[r[4]][1]}</span></div></div></div>`}).join('')}</div>
 ${SX([['ok',4,'Matched'],['am',2,'Confirm'],['bad',2,'Missing']],BK.filter(r=>r[5]).map(r=>({ref:r[0],late:r[4]==='p',amt:r[3],c:PL[r[4]][0],pill:PL[r[4]][1],name:r[2],why:r[5],act:r[6],did:r[7],set:r[6]==='Ask'?'':'1'})))}`}},
sales:{st:['The request','Customer and items','GST','Invoice','Ready to check'],end:'Saved, not sent',
 s:[[2300,'Reading your message',0],[1000,'Customer found',1],[1100,'Items added',1],[1900,'Working out GST',2],[1700,'Making the invoice',3],[900,'Saved, not sent',4]],
 h:()=>{let i=0;const w=t=>t.split(' ').map(x=>`<u style="--w:${(.2+i++*.12).toFixed(2)}s">${x} </u>`).join('');return `<div class="say">${w('Invoice')}<span ${lit(1,4)}>${w('Sample Retail')}</span>${w('for')}<span ${lit(2,4)}>${w('50 steel storage racks at ₹2,400')}</span>${w('each, to')}<span ${lit(3,4)}>${w('Chennai')}</span></div>
 <div class="card fa" style="top:114px" ${on(1,4)}>${ic('user')}<div><b>Sample Retail Pvt Ltd</b><small>33AAACS0000S1ZM</small></div><span class="pill ok">In books</span></div>
 <div class="card fa num" style="top:192px" ${on(2,4)}>${ic('boxi')}<div><b>50 × ₹2,400</b><small>Steel storage rack, HSN 9403</small></div><b>1,20,000</b></div>
 <div class="card rt num" style="top:270px" ${on(3,4)}><div class="ln">Karnataka<i></i>Tamil Nadu</div><p><span>IGST 18%</span><b>₹21,600</b></p></div>
 <div class="doc num" style="top:114px;height:334px" ${on(4)}><i class="scan" data-scan="4"></i><div class="dh"><div><b>Inter Test</b><span>Bengaluru, Karnataka</span></div><div><b>Tax invoice</b><span>SI/2026/0042</span></div></div><p style="padding:0 14px 12px">To: <b>Sample Retail Pvt Ltd</b>, Chennai</p><table><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr><tr><td>Steel rack</td><td>50</td><td>2,400.00</td><td>1,20,000.00</td></tr></table><div class="sum"><div><span>Taxable value</span><span>1,20,000.00</span></div><div><span>IGST 18%</span><span>21,600.00</span></div><div><span>Total</span><span>1,41,600.00</span></div></div><span class="pill am stamp pop" ${on(5)}>Draft</span></div>`}},
gst:{fy:at=>{if(at!==2&&at!==3)return null;const ys=GS.map((r,i)=>(r[4]==='y')===(at===2)?46+i*66+31:null).filter(x=>x!=null),t=Math.min(...ys)-31,e=Math.max(...ys)+31;return e-t>CROP-16?t-8+CROP/2:(t+e)/2;},st:['GSTR-2B','Books','Matching','Mismatches','Summary'],warn:3,fin:4,end:'3 need your look',
 s:[[1500,'Getting GSTR-2B',0],[1400,'Opening your books',1],[2100,'Matching each bill',2],[1700,'3 don’t match',3],[1100,'3 need your look',4]],
 h:()=>{const y1={1:0,3:1,5:2},c={y:0,x:0};return `<div class="card num g" id="rec"><div class="rh g"><span>GST credit, Oct 2026</span><span ${on(1)}>Books</span><span ${on(0)}>2B</span><span></span></div>${GS.map((r,i)=>{const y=r[4]==='y',s=y?2:3,d=((y?c.y++:c.x++)*.4+.1).toFixed(2);return `<div class="row ${r[4]}" style="--y:${46+i*66}px;--y1:${94+(y1[i]||0)*118}px"><div class="m"><div><b>${r[0]}</b><small>${r[1]}</small></div><span ${on(1)} style="--d:${i*.08}s">${r[2]||none}</span><span ${on(0)} style="--d:${.3+i*.1}s">${r[3]||none}</span><span class="pop" ${on(s)} style="--d:${d}s;color:var(--${y?'ok':r[4]==='n'?'bad':'am'})">${ic(y?'check':'x')}</span></div></div>`}).join('')}</div>
 ${SX([['ok','₹6,210','matched',3],['am','₹6,030','to fix',2],['bad','₹2,880','waiting',1]],GS.filter(r=>r[5]).sort((a,b)=>(a[4]==='n')-(b[4]==='n')).map(r=>({two:[r[2],r[3]],ref:r[1],c:r[4]==='n'?'bad':'am',name:r[0],why:r[5],act:r[6],did:r[7],set:r[4]==='p'?r[3]:''})),['Books','GSTR-2B'])}`}}};

const CSS=`:host{display:block;--p:#3146B0;--fg:#1F1F1F;--mut:#63656F;--line:#E6E8F2;--inp:#BAC3F4;--acc:#EEF0FF;--ok:#067A03;--okb:#E6F8E6;--bad:#CC1418;--badb:#FFE9E9;--am:#8A5200;--amb:#FFF1D6;--e:cubic-bezier(.2,.8,.2,1);color:var(--fg);font:14px/1.4 inherit;font-family:inherit;margin-top:12px}
*{box-sizing:border-box;min-width:0}button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;padding:0}h2,h3,p{margin:0}
:focus-visible{outline:3px solid #7C8FF0;outline-offset:2px}
.top{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin-bottom:2px}
:host([data-play]) .hd{position:sticky;top:var(--hh,56px);z-index:5;background:#fff;margin:0 -3px;padding:4px 3px 0}
.ey{font-size:17px;line-height:24px;font-weight:700;color:var(--fg);margin:0}
.ti{font-size:20px;font-weight:800;letter-spacing:-.02em;line-height:1.2;min-height:24px}.ti span{display:block;animation:up .3s var(--e)}@keyframes up{from{opacity:0;transform:translateY(8px)}}
.rail{display:flex;padding:4px 0 8px;list-style:none;margin:0 0 0 -11px}
.rail li{flex:1;position:relative}.rail li:last-child{flex:none}
.rail li:not(:last-child)::before,.rail li:not(:last-child)::after{content:"";position:absolute;left:37px;right:-7px;top:21px;height:2px;background:var(--line)}
.rail li::after{background:var(--ok)!important;transform:scaleX(0);transform-origin:0 0;transition:transform .4s}.rail li.done::after{transform:none!important}
.rail button{width:44px;height:44px;display:grid;place-items:center;position:relative;z-index:1}
.rail i{width:22px;height:22px;border-radius:5px;border:2px solid #C9CCDA;background:#fff;display:grid;place-items:center;color:#fff}
.rail i svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round;opacity:0}
.rail .done i{background:var(--ok);border-color:var(--ok)}.rail .done svg{opacity:1}.rail .warn i{background:#C77700;border-color:#C77700}
.rail .now i{border-color:var(--p);border-right-color:transparent;border-radius:50%;animation:spin .8s linear infinite}@keyframes spin{to{transform:rotate(1turn)}}
.rail .view i{box-shadow:0 0 0 3px #C9D0F5}
.box{position:relative;height:calc(470px*var(--k,1));cursor:pointer;-webkit-tap-highlight-color:transparent}
.sf{position:absolute;left:0;top:0;width:350px;height:470px;transform-origin:0 0;transform:translateY(var(--py,0px)) scale(var(--k,1))}
.cap{position:absolute;width:1px;height:1px;min-height:0;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;margin:0}
.again{min-height:44px;padding:0 4px;margin:-12px 0;font:inherit;font-weight:600;color:var(--p);background:none;border:0;cursor:pointer;flex:none}.again:focus-visible{outline:2px solid var(--p);outline-offset:2px;border-radius:6px}
.rail li.now::after{transform:scaleX(var(--f,0))}
.ft{margin-top:8px;font-size:13px;color:var(--mut);display:flex;justify-content:space-between;gap:10px}.ft b{color:var(--fg);font-weight:600}
svg.i{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;flex:none}
[data-on]{transition:opacity .3s var(--d,0s),transform .5s var(--e) var(--d,0s)}
.h{opacity:0!important;transform:translateY(12px);transition-delay:0s!important;pointer-events:none;visibility:hidden}.pop.h{transform:scale(.6)}
.snap *,.snap{transition:none!important}
.card,.doc{position:absolute;left:0;right:0;background:#fff;border:1px solid var(--inp);border-radius:10px}
.doc{border-color:#D5D8E6;border-radius:4px;box-shadow:0 8px 24px #21263c1c;overflow:hidden;font-size:13px}
.num{font-variant-numeric:tabular-nums}.mut{color:var(--mut)}small{font-size:13px}
.lit{border-radius:4px;box-shadow:0 0 0 4px #fff0;transition:background .3s,box-shadow .3s}.lit.on{background:#DDE3FF;box-shadow:0 0 0 4px #DDE3FF}
.scan{position:absolute;left:0;right:0;top:0;height:70px;background:linear-gradient(#5B78F000,#5B78F055);border-bottom:3px solid #4C68E6;opacity:0;z-index:2}
.scan.on{animation:scan 1.15s linear}@keyframes scan{0%{opacity:1;transform:translateY(-70px)}95%{opacity:1}100%{opacity:0;transform:translateY(400px)}}
.dh{display:flex;justify-content:space-between;gap:10px;padding:14px 14px 12px}.dh>div:last-child{text-align:right}.dh b{font-size:15px;display:block}.dh span{display:block}
table{width:100%;border-collapse:collapse}.doc th{background:#F2F3F7;font-weight:600;text-align:right;padding:7px 14px 7px 0}.doc td{padding:9px 14px 9px 0;text-align:right;border-bottom:1px solid var(--line)}th:first-child,td:first-child{text-align:left!important;padding-left:14px!important}
.sum{margin:10px 14px 0 110px}.sum div{display:flex;justify-content:space-between;padding:5px 0}.sum div:last-child{font-weight:700;font-size:15px}
.mail{display:flex;align-items:center;gap:10px;height:52px;padding:0 12px;color:var(--p)}.mail b{color:var(--fg);display:block;font-size:15px;line-height:20px;font-weight:600}.mail small{display:block;line-height:18px;color:var(--mut)}
#bill{top:62px;height:404px;transform-origin:50% 0;transition:opacity .3s,transform .6s var(--e)}#bill.h{transform:translateY(-30px) scale(.9)}#bill.sm{transform:translateY(-62px) scale(.32)}
.ck{display:flex;align-items:center;gap:10px;height:66px;padding:0 14px;font-size:15px;line-height:22px;font-weight:600}.ck+.ck{border-top:1px solid var(--line)}
.ck small{display:block;margin-top:1px;line-height:18px;font-weight:400;color:var(--mut)}.ck div{flex:1}.ck .i{color:#fff;background:var(--ok);border-radius:5px;padding:3px;width:22px;height:22px;stroke-width:3.5}
.card h2{font-size:15px;padding:13px 14px 8px;display:flex;justify-content:space-between;align-items:center}
.card th{font-size:13px;font-weight:400;color:var(--mut);text-align:right;padding:6px 14px 6px 0}.card td{text-align:right;padding:11px 14px 11px 0;border-top:1px solid var(--line);font-size:14px}
.tot td{font-weight:700;background:var(--okb);color:var(--ok)}
.pill{font-size:13px;font-weight:700;border-radius:6px;padding:3px 9px;white-space:nowrap;display:inline-flex;gap:4px;align-items:center}.pill.ok{background:var(--okb);color:var(--ok)}.pill.am{background:var(--amb);color:var(--am)}.pill.bad{background:var(--badb);color:var(--bad)}
.paper{background:linear-gradient(100deg,#FFFEFB,#FBF9F3);border-color:#DAD7CC;border-radius:2px;font-size:11px;line-height:15px;color:#22242B;box-shadow:0 1px 1px #21263c22,0 10px 26px #21263c26}.paper small{font-size:10px;line-height:14px;color:#6A6B70;display:block}.paper b{font-weight:700}
.ph{display:flex;gap:10px;align-items:center;padding:10px 14px 8px}.ph b{display:block;font-size:16px;line-height:20px}.ph span{display:block;color:#4C4E57}.mk{flex:none;width:36px;height:36px;border-radius:50%;background:#8C2F2B;color:#fff;font-size:14px;font-weight:800;font-style:normal;text-align:center;display:grid;place-items:center}.mk.bk{background:#1F5C57;border-radius:6px}.mk svg{width:20px;height:20px}
.pt{display:flex;justify-content:center;align-items:center;position:relative;margin:0 14px;border:1px solid #8E8F96;border-width:1px 0;padding:3px 0;font-weight:700;letter-spacing:.08em;font-size:11px}.pt small{position:absolute;right:0;letter-spacing:0;font-weight:400}#stmt .pt{justify-content:flex-start}
.pg{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:7px 14px}.pg b,.pg span{display:block}.pg b{font-size:12px;line-height:16px}.pg p{display:flex;justify-content:space-between;gap:6px;align-items:baseline}
.paper table{width:calc(100% - 28px);margin:0 14px;border:1px solid #A9AAB0}.paper th,.paper td{border:1px solid #C9C9CE;padding:4px 6px!important;text-align:right;font-size:11px;line-height:14px;white-space:nowrap}.paper th{background:#EFEDE6;font-weight:600;font-size:10px}.paper th:nth-child(2),.paper td:nth-child(2){text-align:left;white-space:normal}.paper th:first-child,.paper td:first-child{text-align:center!important}
.pb{display:grid;grid-template-columns:1fr 158px;gap:12px;padding:6px 14px 0}.ps p{display:flex;justify-content:space-between;padding:1px 6px 1px 0}.ps p:last-child{border-top:1px solid #8E8F96;margin-top:3px;padding-top:3px;font-weight:700;font-size:13px;line-height:18px}
.pf{position:absolute;left:14px;right:14px;bottom:8px;display:flex;justify-content:space-between;align-items:flex-end;font-size:10px;line-height:13px;color:#6A6B70}.sg{position:relative;text-align:center;width:120px}.sg svg{display:block;width:90px;height:30px;margin:0 auto -4px;fill:none;stroke:#23399B;stroke-width:1.6;stroke-linecap:round}.seal{position:absolute;left:-34px;bottom:2px;width:62px;height:62px;border-radius:50%;border:1.5px solid #5A3FA0;color:#5A3FA0;opacity:.55;transform:rotate(-14deg);font-size:9px;line-height:11px;font-weight:700;font-style:normal;display:grid;place-content:center;text-align:center;box-shadow:inset 0 0 0 3px #FBF9F3,inset 0 0 0 4px #5A3FA0}
#stmt{top:0;height:462px}#stmt th,#stmt td{padding:3px 4px!important;font-size:10px;line-height:12px;height:31px}#stmt th{height:22px}#stmt td:first-child,#stmt th:first-child{padding:3px!important}#stmt .tt td{font-weight:700;background:#EFEDE6;height:22px}#stmt .pg{padding:5px 14px}.pn{position:absolute;left:14px;right:14px;bottom:6px;display:flex;justify-content:space-between;font-size:9.5px;line-height:13px;color:#6A6B70}
.stamp{position:absolute;right:14px;bottom:14px}
#rec{top:0;height:462px;overflow:hidden;transition:opacity .3s}
.rh{position:absolute;left:0;right:0;top:0;height:46px}.bt{display:flex;align-items:center;gap:8px;height:27px;padding:4px 12px 0 14px;font-weight:700;font-size:15px}.bt small{margin-left:auto;font-weight:400;color:var(--mut)}.bc{display:grid;grid-template-columns:44px 1fr 72px 76px;gap:6px;height:19px;align-items:end;padding:0 12px 3px 14px;font-size:12px;line-height:14px;font-weight:600;color:var(--mut)}.bc span:nth-child(3){text-align:right}.bc span:nth-child(4){text-align:right}
.row{position:absolute;left:0;right:0;top:0;height:51px;border-top:1px solid var(--line);transform:translateY(var(--y));transition:transform .55s var(--e),opacity .25s;background:#fff}
.row .m>b{text-align:right}.row .m{display:grid;grid-template-columns:44px 1fr 72px 76px;gap:6px;align-items:center;height:51px;padding:0 12px 0 14px}
.row .w{position:relative;height:20px;font-weight:600;font-size:14px}.row .w span{position:absolute;inset:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.row .w .raw{font:12px/20px ui-monospace,Menlo,monospace;color:var(--mut)}
.row .st{justify-self:end;position:relative;display:flex;align-items:center;height:26px}.sk{position:absolute;right:0;top:3px;display:block;height:8px;border-radius:4px;background:#E4E7F6;margin:6px 0}
.fin .row{transform:translateY(var(--y1))}.fin .row.y{opacity:0;visibility:hidden}
.rh.g{display:grid;grid-template-columns:1fr 62px 62px 30px;align-items:center;text-align:right;gap:6px;height:46px;padding:0 14px;font-weight:700;font-size:13px}.rh.g>:first-child{text-align:left;white-space:nowrap}
.g .row{height:62px}.g .row .m{grid-template-columns:1fr 62px 62px 30px;padding:0 14px;text-align:right;height:62px}.g .row .m>:first-child{text-align:left}.g .m small{display:block;color:var(--mut);font-weight:400}
#rec.fin{opacity:0;visibility:hidden;transition:opacity .35s,visibility 0s .35s}
.sx{position:absolute;left:0;right:0;top:0;z-index:3;background:#fff;border:1px solid var(--inp);border-radius:10px;overflow:hidden}
.tz{display:flex;height:84px}.tz>div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-bottom:5px solid}
.tz b{font-size:24px;font-weight:800;line-height:30px;letter-spacing:-.02em}.tz span{font-size:13px;line-height:18px;font-weight:600}
.tz u{text-decoration:none}.tz .ok{color:var(--ok);border-color:#1E9A2E}.tz .am{color:var(--am);border-color:#D9A21B}.tz .bad{color:var(--bad);border-color:#E0243A}
.xc{display:grid;grid-template-columns:1fr auto 76px;grid-template-rows:26px 34px;column-gap:8px;row-gap:9px;align-items:center;padding:11px 12px 12px 14px}.xc+.xc{border-top:1px solid var(--line)}
.xc.two,.xh{grid-template-columns:1fr 60px 64px}
.xh{display:grid;column-gap:8px;padding:10px 12px 0 14px;font-size:12px;line-height:16px;font-weight:600;color:var(--mut);text-align:right}.xh+.xc{border-top:0;padding-top:4px}
.xa .no{color:var(--bad)}.xc.two.done .xa{color:var(--ok)}
.xw{font-size:13px;line-height:18px;color:var(--mut);white-space:nowrap}.xw em{font-style:normal;color:var(--fg)}.xw i{font-style:normal}.xw u{text-decoration:none}.xw .late,.done .xw em,.done .xw u{display:none}.done .xw .late{display:inline}
.xn{font-size:15px;line-height:22px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.xa{font-size:15px;line-height:22px;font-weight:700;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
.xc .pill{justify-self:end}
.xw{grid-row:2;grid-column:1/-1;padding-right:98px}.xw b{color:var(--fg);font-weight:600}.xw span{display:block;overflow:hidden;text-overflow:ellipsis}
.xc .act{grid-row:2;grid-column:1/-1;justify-self:end;min-height:34px;border-color:var(--inp);font-weight:600}.xc .act.did{display:inline-flex;align-items:center;gap:4px;padding:0;background:none;border-color:transparent;cursor:default}.xc .act.did svg{width:15px;height:15px;stroke-width:2.6}
.fx{position:absolute;left:14px;right:12px;top:46px;display:flex;align-items:center;gap:8px;font-size:13px}.fx .why{flex:1;color:var(--mut)}.fx b{color:var(--fg)}
.act{min-height:36px;padding:0 12px;border-radius:8px;border:1px solid var(--p);color:var(--p);font-weight:700;font-size:13px;background:#fff;position:relative}.act::after{content:"";position:absolute;inset:-5px}.act.did{background:var(--okb);border-color:var(--okb);color:var(--ok)}
.tri{position:absolute;left:0;right:0;top:0;height:94px;display:flex;background:#fff;z-index:2}.tri div{flex:1;text-align:center;padding-top:16px;border-bottom:5px solid}.tri b{display:block;font-size:30px;font-weight:800;line-height:1.1;letter-spacing:-.03em}
.tri .ok{color:var(--ok)}.tri .am{color:var(--am)}.tri .bad{color:var(--bad)}
.say{position:absolute;right:0;top:0;width:310px;background:var(--acc);border-radius:16px 16px 4px 16px;padding:12px 16px;font-size:16px;line-height:1.5}
.say u{text-decoration:none;opacity:0;animation:wd .01s var(--w) forwards}@keyframes wd{to{opacity:1}}
.fa{display:flex;align-items:center;gap:12px;height:68px;padding:0 14px;color:var(--p)}.fa div{color:var(--fg);flex:1}.fa b{display:block;font-size:15px;line-height:22px;font-weight:600}.fa small{color:var(--mut)}
.rt{height:138px;padding:22px 20px}.rt .ln{display:flex;align-items:center;gap:10px;font-weight:700;font-size:15px}.rt .ln i{flex:1;height:3px;background:var(--p);position:relative;transform-origin:0 0;transition:transform .7s var(--e) .3s}.rt.h .ln i{transform:scaleX(0)}.rt .ln i::after{content:"";position:absolute;right:0;top:-5px;border:6px solid transparent;border-left:9px solid var(--p);border-right:0}
.rt p{display:flex;justify-content:space-between;align-items:baseline;margin-top:24px}.rt p b{font-size:24px;line-height:30px;font-weight:800;letter-spacing:-.02em}.rt p span{font-size:15px;line-height:22px;font-weight:600;color:var(--p)}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.scan{display:none}.say u{opacity:1}}`;

/* draw one frame: every piece appears, lights up or leaves on its own step */
function show(root,g,at,fin,view){root.host._at=at;
  const w=W[g],sf=root.querySelector('.sf'),s=w.s[at];
  for(const e of sf.querySelectorAll('[data-on]')){const a=e.dataset.on==='F'?w.fin:+e.dataset.on;e.classList.toggle('h',!(at>=a&&(!e.dataset.off||at<+e.dataset.off)));}
  for(const e of sf.querySelectorAll('[data-lit]')){const[a,b]=e.dataset.lit.split(',');e.classList.toggle('on',at>=+a&&at<+b);}
  for(const e of sf.querySelectorAll('[data-scan]'))e.classList.toggle('on',at===+e.dataset.scan&&!fin&&view==null);
  for(const e of sf.querySelectorAll('[data-sm]'))e.classList.toggle('sm',at>=+e.dataset.sm);
  const rec=sf.querySelector('#rec');if(rec)rec.classList.toggle('fin',at>=w.fin);
  const ti=fin&&view==null?w.end:s[1],ey=fin&&view==null?'Example finished':w.st[s[2]],T=root.querySelector('.ti');
  if(!T)return;if(T.textContent!==ti)T.innerHTML=`<span>${ti}</span>`;root.querySelector('.ey').textContent=ey;
  [...root.querySelectorAll('.rail li')].forEach((li,i)=>{const done=fin||i<s[2];li.className=(done?'done'+(i===w.warn?' warn':''):i===s[2]?'now':'')+(view===i?' view':'');
    const b=li.firstElementChild;b.setAttribute('aria-label',`${w.st[i]}, ${done?'done':i===s[2]?'in progress':'not started'}`);if(i===s[2]&&!fin)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
  const rp=!!root.host._rp,ss=w.s.filter(x=>x[2]===s[2]).length,pos=w.s.slice(0,at+1).filter(x=>x[2]===s[2]).length;
  const nowLi=root.querySelectorAll('.rail li')[s[2]];if(nowLi&&!fin)nowLi.style.setProperty('--f',(pos/(ss+1)).toFixed(2));
  const ft=root.querySelector('.ft span');if(ft)ft.innerHTML=rp?'Playing it again':fin?'Tap a box to see it again':'Tap the screen to go faster';
  const ag=root.querySelector('.again');if(ag)ag.hidden=!(fin&&view==null&&!rp);
}
/* V1 rows: a short window on the screen that moves to the part that changes */
function pan(host){const r=host.shadowRoot;if(host.dataset.crop==null||!r)return;const sf=r.querySelector('.sf'),w=W[host._g];if(!sf||!w)return;
  const k=parseFloat(host.style.getPropertyValue('--k'))||1,H=CROP,fy=w.fy&&w.fy(host._at);let el=fy!=null?null:[...sf.querySelectorAll('[data-lit].on')].pop(),best=-1;
  if(!el&&fy==null)for(const e of sf.querySelectorAll('[data-on]:not(.h)')){const a=e.dataset.on==='F'?w.fin:+e.dataset.on;if(a>=best){best=a;el=e;}}
  const ofs=x=>{let t=0,e=x;while(e&&e!==sf){t+=e.offsetTop;e=e.offsetParent;}return [t,t+x.offsetHeight];};
  let y=fy!=null?fy-H/2:0;if(el){const[t,b]=ofs(el);y=b-t>H-16?t-8:(t+b)/2-H/2;
    const all=[...sf.querySelectorAll('[data-lit].on')].map(ofs);if(all.length>1){const t0=Math.min(...all.map(x=>x[0])),b0=Math.max(...all.map(x=>x[1]));if(b0-t0<=H-16)y=(t0+b0)/2-H/2;}}
  y=Math.max(0,Math.min(470-H,y));const bx=r.querySelector('.box');if(bx){bx.style.setProperty('--mt',y>2?'22px':'0px');bx.style.setProperty('--mb',y<470-H-2?'28px':'0px');}const v=(-y*k).toFixed(1)+'px';if(sf.style.getPropertyValue('--py')!==v)sf.style.setProperty('--py',v);}
const CROP=236;
/* V2: play the screen again after the end, without touching the chat */
async function replay(host){const m=dm();if(!m)return;const g=m.goal,w=W[g],tok=host._rp=(host._rp||0)+1,r=host.shadowRoot;
  track('Watched the example again');if(typeof pev==='function')pev('example_replayed',{example:g});
  for(let i=0;i<w.s.length;i++){if(host._rp!==tok)return;show(r,g,i,false,null);await new Promise(z=>setTimeout(z,FAST?40:w.s[i][0]));}
  if(host._rp!==tok)return;host._rp=0;show(r,g,w.s.length-1,true,null);}
/* the frame to show: the step playing, or the last step of a stage picked after the end */
function frame(m,v){const w=W[m.goal];
  if(v!=null){const cur=m.end?-1:w.s[Math.min(m.wat||0,w.s.length-1)][2];if(v===cur)return [Math.min(m.wat||0,w.s.length-1),false,null];
    let at=w.s.length-1;for(let i=0;i<w.s.length;i++)if(w.s[i][2]===v)at=i;return [at,true,v];}
  if(!m.end)return [Math.min(m.wat||0,w.s.length-1),false,null];
  if(m.wv!=null){let at=w.s.length-1;for(let i=0;i<w.s.length;i++)if(w.s[i][2]===m.wv)at=i;return [at,true,m.wv];}
  return [w.s.length-1,true,null];}
function mount(host,m){
  const g=m.goal,w=W[g],r=host.shadowRoot||host.attachShadow({mode:'open'});
  const bare=host.dataset.bare!=null;
  if(host._g!==g){host._g=g;
    r.innerHTML=bare?`<style>${CSS}:host{margin:0}.box{width:calc(350px*var(--k,1));margin:0 auto}:host([data-crop]) .box{height:calc(${CROP}px*var(--k,1));overflow:hidden;border-radius:12px;-webkit-mask-image:linear-gradient(#0000,#000 var(--mt,0px),#000 calc(100% - var(--mb,0px)),#0000);mask-image:linear-gradient(#0000,#000 var(--mt,0px),#000 calc(100% - var(--mb,0px)),#0000)}:host([data-crop]) .sf{transition:transform .45s cubic-bezier(.2,.8,.2,1)}</style><div class="box" role="img" aria-label="Example screen"><div class="sf">${w.h()}</div></div>`:`<style>${CSS}</style><div class="hd"><div class="top"><div><p class="ey"></p></div></div>
    <ol class="rail" aria-label="Steps">${w.st.map((x,i)=>`<li><button type="button" data-i="${i}" title="${x}"><i>${ic('check')}</i></button></li>`).join('')}</ol></div>
    <div class="box" role="button" tabindex="0" aria-label="Example screen. Tap to go faster."><div class="sf">${w.h()}</div></div>
    <p class="ti cap" aria-live="polite"></p>`;
    const sf=r.querySelector('.sf');sf.classList.add('snap');sf.querySelectorAll('[data-on]').forEach(e=>e.classList.add('h'));
    const fit=()=>{const top=host.getBoundingClientRect().top,room=innerHeight-Math.max(0,top)-24,acc=host.closest('.dmacc'),k=bare?Math.min(acc?1:1.3,host.clientWidth/350,acc&&host.dataset.crop==null?9:Math.max(.6,room/(host.dataset.crop!=null?CROP:470))):Math.min(1.15,host.clientWidth/350);const v=k.toFixed(3);if(k>0&&host.style.getPropertyValue('--k')!==v){host.style.setProperty('--k',v);pan(host);}};new ResizeObserver(()=>requestAnimationFrame(fit)).observe(host);fit();
    r.addEventListener('click',e=>{const t=e.target,a=t.closest('.act'),b=t.closest('.rail button'),m=dm();if(!m)return;
      if(t.closest('.again')){replay(host);return;}
      if(b&&host._rp){host._rp=0;}
      if(a){if(!a.classList.contains('did')){a.classList.add('did');a.innerHTML=ic('check')+a.dataset.did;settle(a);}return;}
      if(b){const i=+b.dataset.i;if(!m.end){if(W[m.goal].s[m.wat][2]===i)return;m.wj=W[m.goal].s.findIndex(s=>s[2]===i);track('Jumped to step: '+W[m.goal].st[i]);if(pGo)pGo();}
        else{m.wv=m.wv===i?null:i;update(host,m);}return;}
      if(t.closest('.box')&&!m.end&&pGo){pGo();track('Tapped the screen to go faster');}});
    r.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('box')){e.preventDefault();if(!dm().end&&pGo)pGo();}});
    update(host,m);requestAnimationFrame(()=>requestAnimationFrame(()=>{sf.classList.remove('snap');pan(host);trim(host);}));return;}
  update(host,m);}
function update(host,m){if(host._rp)return;const v=host.dataset.v!=null?+host.dataset.v:null,[at,fin,view]=frame(m,v);show(host.shadowRoot,m.goal,at,fin,view);pan(host);trim(host);}
/* on a phone the screen keeps one height while the example plays, then fits what it shows, so there is no gap above the next message.
   An opened finished row in the accordion is also only as tall as what it shows, with no empty space below */
function trim(host){const r=host.shadowRoot,sf=r&&r.querySelector('.sf'),bx=r&&r.querySelector('.box');if(!sf||!bx)return;
  const m=dm(),player=host.dataset.bare==null;if(host.dataset.crop!=null||(player?!(m&&m.end):!host.closest('.dmacc')||host.closest('.acc.run'))){bx.style.height='';return;}
  let b=0;for(const e of sf.children){if(e.classList.contains('h')||e.matches('#rec.fin'))continue;b=Math.max(b,e.classList.contains('sm')?e.offsetHeight*.32:e.offsetTop+e.offsetHeight);}   // .sm: the bill, shrunk to the top
  bx.style.height=b?`calc(${Math.min(470,b+6)}px*var(--k,1))`:'';}
return {W,mount,update,frame};
})();

/* V1 (?v=1): the phone keeps the accordion, with the new names, short lines and screens. V2 (default): the phone plays the screen. */
const WFV1=new URLSearchParams(location.search).get('v')==='1';
/* the turn: the accordion is swapped for the screen, on a phone only (V2) */
const demoTurnsWF=demoTurns;
demoTurns=()=>{const L=demoTurnsWF();const m=dm();if(!isPhone()||WFV1||!m||!m.goal||!WFX.W[m.goal])return L;
  return L.map(([k,h,c])=>{if(k!=='dm-ack')return [k,h,c];
    h=h.replace(/<div class="dmsteps">[\s\S]*<\/ol><\/div>/,`<div class="wfp" data-g="${m.goal}"></div>`)
       .replace(/It plays by itself\. Tap the open step to go faster\./,'It plays by itself.');
    return [k,h,c];});};
const drawAIWF=drawAI;
drawAI=()=>{drawAIWF();const m=dm();if(!m||!m.goal)return;document.querySelectorAll('.wfp').forEach(h=>WFX.mount(h,m));};
const drawAIHold=drawAI;drawAI=()=>{drawAIHold();wfHold();};
function wfTop(){requestAnimationFrame(()=>{if(svHold)return;const t=$('#thread'),n=t&&t.querySelector('[data-k="dm-ack"]');if(!n)return;
  wfHold();const p=n.querySelector('.wfp');if(p&&p._go!=null)return;
  t.scrollTo({top:wfStart(n),behavior:calm()?'auto':'smooth'});});}
const wfStart=n=>Math.max(0,n.offsetTop+$('#tin').offsetTop-AI.querySelector('header').offsetHeight-8);
/* while an example plays, the reader may scroll up, but not down into empty space: the page ends where the example ends.
   The heading and the step boxes stay at the top (sticky). On a short phone the page moves by itself to the part that is changing,
   unless the reader has scrolled up to read (svHold). */
let wfTouched=0;for(const e of['touchstart','wheel'])addEventListener(e,()=>{wfTouched=performance.now();},{passive:true});
function wfHold(){const t=$('#thread'),tin=$('#tin');if(!t||!tin)return;const m=dm(),h=t.querySelector('.wfp'),n=h&&h.closest('[data-k="dm-ack"]'),bx=h&&h.shadowRoot&&h.shadowRoot.querySelector('.box');
  if(WFV1||!isPhone()||!m||m.phase!=='run'||!n||!bx){if(tin.dataset.pad){tin.style.paddingBottom=tin.style.minHeight='';delete tin.dataset.pad;}if(h)h.removeAttribute('data-play');return;}
  const hd=AI.querySelector('header').offsetHeight;h.style.setProperty('--hh',hd+'px');h.setAttribute('data-play','');
  const H=t.clientHeight,y0=t.getBoundingClientRect().top-t.scrollTop,of=e=>e.getBoundingClientRect().bottom-y0,top=wfStart(n),end=of(bx)+24-H;   // 24: clear of the fade at the bottom
  const fits=of(bx)<=top+H,a=fits?top:Math.min(end,h.getBoundingClientRect().top-y0-hd),b=fits?top:end;
  tin.style.paddingBottom='0px';tin.style.minHeight=Math.ceil(b+H-tin.offsetTop)+'px';tin.dataset.pad='1';   // just enough page to stay at that place
  if(svHold)return;
  if(m.end&&fits&&t.scrollTop<top)t.scrollTop=top;               // the screen just got shorter: don't let the page slip
  if(!fits){                                                     // what is changing now: the lit parts, else the pieces that came last
    const sf=bx.querySelector('.sf'),w=WFX.W[m.goal];let el=[...sf.querySelectorAll('[data-lit].on')],best=-1;
    if(!el.length)for(const e of sf.querySelectorAll('[data-on]:not(.h)')){const x=e.dataset.on==='F'?w.fin:+e.dataset.on;if(x>best){best=x;el=[];}if(x===best)el.push(e);}
    if(!h._t0){h._t0=performance.now();setTimeout(wfHold,1400);}const first=m.wat===0&&performance.now()-h._t0<1350;   // the first page: its top, then on down with the scan
    const low=Math.max(0,...el.map(of)),go=Math.round(low>a+H-24&&!first?b:a),cut=h._when>wfTouched&&performance.now()-h._when>500;   // cut: another scroll of ours stopped this one
    if(h._go!==go||cut&&Math.abs(t.scrollTop-go)>1){h._go=go;h._when=performance.now();t.scrollTo({top:go,behavior:calm()?'auto':'smooth'});setTimeout(wfHold,560);}}
  if(!h._hold){h._hold=new ResizeObserver(()=>requestAnimationFrame(wfHold));h._hold.observe(h);}}
addEventListener('resize',()=>requestAnimationFrame(wfHold));

/* the run on a phone: the steps of the screen, at their own pace; a tap goes faster, a box jumps */
const dmRunWF=dmRun;
dmRun=async goal=>{if(!isPhone()||!WFX.W[goal])return dmRunWF(goal);
  const m=dm(),id=S.run,o=S.ob,tok=++m.tok,ok=()=>id===S.run&&S.ob===o&&dm()===m&&m.tok===tok,d=DEMOS[goal],w=WFX.W[goal];
  Object.assign(m,{goal,at:0,end:false,phase:'run',open:{},seen:{},view:false,skipped:false,pok:false,back:false,rem:'',cas:'',wat:0,wj:null,wv:null});delete m.ln;delete m.cl;
  track('Chose: '+d.label);pev('example_chosen',{example:goal});render();wfTop();
  await pWait(700);
  while(m.wat<w.s.length){if(!ok())return;const stg=wfStage();
    if(WFV1)wfTick();else{document.querySelectorAll('.wfp').forEach(h=>WFX.update(h,m));wfHold();setTimeout(wfHold,620);}   // and once the pieces have slid into place
    await pWait(FAST?40:w.s[m.wat][0]);if(!ok())return;
    if(m.wj!=null){m.wat=m.wj;m.wj=null;}else m.wat++;
    if(WFV1&&m.wat<w.s.length&&wfStage()!==stg)render();}
  if(!ok())return;m.at=d.steps.length;m.end=true;Pal.react('happy',1800);track('Watched the demo');pev('example_finished',{example:goal});render();
  await wait(600);if(!ok())return;m.phase='value';render();toEnd();
  await pWait(2200);if(!ok()||m.phase!=='value')return;m.phase='tally';track('Asked where Tally is');render();toEnd();
};

/* ---------- desktop: the accordion stays, with the new content ----------
   Rows: the stage boxes and names (no numbers); the running row says the short line of the new screen.
   Beside the chat, the panel shows the new screen instead of the old cards. An opened row shows its stage on the same screen. */
const wfOn=()=>{const m=dm();return !!m&&!!WFX.W[m.goal]&&(m.wat!=null||m.end);};   // a finished example (also one brought back after a reload) always uses the new screens
const wfStage=()=>{const m=dm();if(!wfOn()||m.end)return stageAt();const w=WFX.W[m.goal];return w.s[Math.min(m.wat,w.s.length-1)][2];};
const accStateWF=accState;
accState=si=>{if(!wfOn())return accStateWF(si);const m=dm(),cur=wfStage();return m.end||si<cur?'done':si===cur?'run':'wait';};
const NX={bills:['Reads the bill from the email','Finds the supplier, bill number and items','Checks GST and the total','Writes the purchase entry'],
  bank:['Reads the statement','Lists each transaction','Matches them with your books','Shows what needs your look','Sums it up'],
  sales:['Reads what you asked for','Finds the customer and items','Works out GST','Makes the invoice','Saves it for you to check'],
  gst:['Gets GSTR-2B','Opens your books','Matches each bill','Shows what doesn’t match','Sums it up']};
const stageCardsWF=stageCards;
stageCards=()=>{if(!wfOn())return stageCardsWF();
  const m=dm(),d=DMX();
  return `<ol class="dmacc">${d.stages.map((s,si)=>{
    const st=accState(si),open=accOpen(si),mood=st==='done'&&(ACCMOOD[m.goal]||{})[si]||'';
    const sum=st==='done'?SUMS[m.goal][si]:'';
    return `<li class="acc ${st} ${mood} ${open?'open':''}"><button class="acch" ${st==='wait'?'disabled':`data-a="dmOpen" data-v="${si}"`} aria-expanded="${open}">
      <span class="accbox">${st==='done'?ic(mood==='warn'?'minus':'check',14):''}</span><span class="acct"><b>${esc(s)}<span class="sr">, ${st==='done'?(mood==='warn'?'done, needs a look':'done'):st==='run'?'in progress':'not started'}</span></b>${st==='run'?'<small class="wfnow"></small>':sum&&!open?`<small>${esc(sum)}</small>`:st==='wait'&&isPhone()&&NX[m.goal]?`<small class="nx">${esc(NX[m.goal][si]||'')}</small>`:''}</span>${st!=='wait'?ic('chevron-down',16,'accchev'):''}</button>
      ${open?`<div class="accb dmprev"><div class="wfp" data-g="${m.goal}" data-bare${isPhone()&&WFV1&&st==='run'?' data-crop':''} data-v="${si}"></div></div>`:''}</li>`;}).join('')}</ol>`;};
const panelHTMLWF=panelHTML;
panelHTML=over=>{if(!wfOn())return panelHTMLWF(over);const m=dm(),d=DMX();
  return `<div class="dmhead"><div><b>${d.label}</b><span class="dmsample">Example only</span>${over?`<button class="dmx" data-a="dmClose" aria-label="Close">${ic('x',18)}</button>`:''}</div></div>
   <p class="dmnow" aria-live="polite">${m.end?ic('check',16)+'Done. This was an example. Nothing went into Tally.':ck('doing',16,true)+'<span class="wfnow"></span>'}</p><div class="dmbody"><div class="wfp" data-g="${m.goal}" data-bare></div></div>`;};
/* each step: the screens and the short lines change in place; the chat is redrawn only when the stage changes */
function wfTick(){const m=dm();if(!wfOn())return;const w=WFX.W[m.goal],s=w.s[Math.min(m.wat,w.s.length-1)];
  document.querySelectorAll('.wfp').forEach(h=>{if(h.shadowRoot)WFX.update(h,m);else WFX.mount(h,m);});
  document.querySelectorAll('.wfnow').forEach(e=>{const t=s[1]+'…';if(e.textContent!==t)e.textContent=t;});}
const drawAIWF2=drawAI;drawAI=()=>{drawAIWF2();wfTick();};
const dmRunWF2=dmRun;
dmRun=async goal=>{if(isPhone()||!WFX.W[goal])return dmRunWF2(goal);
  const m=dm(),id=S.run,o=S.ob,tok=++m.tok,ok=()=>id===S.run&&S.ob===o&&dm()===m&&m.tok===tok,d=DEMOS[goal],w=WFX.W[goal];
  Object.assign(m,{goal,at:0,end:false,phase:'run',open:{},seen:{},view:false,wat:0,wj:null,wv:null});track('Chose: '+d.label);render();toEnd();
  await wait(700);
  while(m.wat<w.s.length){if(!ok())return;const stg=wfStage();wfTick();
    await pWait(FAST?40:w.s[m.wat][0]);if(!ok())return;
    if(m.wj!=null){m.wat=m.wj;m.wj=null;}else m.wat++;
    if(m.wat<w.s.length&&wfStage()!==stg){render();toEndSoft();}}
  if(!ok())return;m.at=d.steps.length;m.end=true;Pal.react('happy',1800);track('Watched the demo');render();
  await wait(1100);if(!ok())return;m.phase='value';render();toEnd();
  await wait(3600);if(!ok())return;m.phase='tally';track('Asked where Tally is');render();toEnd();
};
