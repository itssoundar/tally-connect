/* 28 Dec 2026: the public page (GitHub). No key and no team code here: the link below can only add known visit steps and start a short call. It can't read the sheet.
   Live voice is on only when the script says so. It has a daily limit, and it can be switched off from the sheet's script (PUBLIC_VOICE = off). Otherwise the recorded call plays. */
if(!['127.0.0.1','localhost'].includes(location.hostname)){
  window.ZLIVE={url:'https://script.google.com/macros/s/AKfycbzrQoQTaDJnzTnC-6eQ9hbXcQQPfmpVmMUlsUjNkzYXdVgzGDThNuf8Qoz18PtPyJCp0w/exec',code:'',pub:true,voice:false};
  /* Google's free plan may not be used for people in the EU, UK or Switzerland, so they get the recorded call */
  let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';}catch(e){}
  if(!/^(Europe\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)|Asia\/Nicosia|Asia\/Famagusta|Arctic\/)/.test(tz)&&isPhone())fetch(ZLIVE.url).then(r=>r.json()).then(r=>{ZLIVE.voice=r.voice===true;}).catch(()=>{});
}
