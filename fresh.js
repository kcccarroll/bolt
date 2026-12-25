// Preview site only: loads the newest version of the page when the browser is showing a saved copy.
{const mine=document.currentScript.dataset.v,dirty=()=>[...document.querySelectorAll('input,textarea,select')].some(e=>/checkbox|radio/.test(e.type)?e.checked!==e.defaultChecked:e.tagName==='SELECT'?e.selectedIndex>0:e.value!==e.defaultValue);
const check=async()=>{try{const r=await fetch('version.txt?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=(await r.text()).trim(),u=new URL(location.href);if(!/^\d+$/.test(v)||+v<=+mine||u.searchParams.get('new')===v||dirty())return;u.searchParams.set('new',v);location.replace(u)}catch{}};
check();document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});addEventListener('pageshow',e=>{if(e.persisted)check()})}
