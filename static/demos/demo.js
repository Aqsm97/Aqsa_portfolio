(function(){var t=new URLSearchParams(location.search).get('t')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark');document.documentElement.dataset.t=t;
addEventListener('message',function(e){if(e.data&&e.data.theme)document.documentElement.dataset.t=e.data.theme})})();
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
