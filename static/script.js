const $=id=>document.getElementById(id),root=document.documentElement,body=document.body;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
body.classList.add('go');
// ---------- Theme (dark / light) ----------
const metaT=document.querySelector('meta[name=theme-color]');
function setTheme(t,save){root.dataset.theme=t;if(metaT)metaT.setAttribute('content',t==='dark'?'#060a14':'#f6f8fc');
  const b=$('theme');b.setAttribute('aria-label','Switch to '+(t==='dark'?'light':'dark')+' theme');
  const f=document.querySelector('#m-demo iframe');if(f&&f.contentWindow)f.contentWindow.postMessage({theme:t},'*');
  if(save)try{localStorage.setItem('theme',t)}catch(e){}}
setTheme(root.dataset.theme);
$('theme').onclick=()=>setTheme(root.dataset.theme==='dark'?'light':'dark',true);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',e=>{let s=null;try{s=localStorage.getItem('theme')}catch(x){}if(!s)setTheme(e.matches?'dark':'light')});
// ---------- Page transition ----------
requestAnimationFrame(()=>requestAnimationFrame(()=>{root.classList.remove('arrive');try{sessionStorage.removeItem('nav')}catch(e){}}));
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href');
  if(!h||h.startsWith('#')||h.startsWith('mailto:')||a.target==='_blank'||a.hasAttribute('download')||a.origin!==location.origin||a.pathname===location.pathname||e.ctrlKey||e.metaKey)return;
  e.preventDefault();$('curtain').classList.add('cover');try{sessionStorage.setItem('nav','1')}catch(x){}setTimeout(()=>location.href=a.href,380)});
addEventListener('pageshow',e=>{if(e.persisted){$('curtain').classList.remove('cover');root.classList.remove('arrive')}});
// ---------- Hero name + typing ----------
const nm=$('name');if(nm)nm.innerHTML=[...nm.textContent].map((c,i)=>`<span class="ch" style="animation-delay:${.15+i*.06}s">${c===' '?'&nbsp;':c}</span>`).join('');
const t=$('typed');if(t){const roles=["web apps.","mobile apps.","database systems.","smart solutions."];let r=0,c=0,del=false;
  (function type(){const w=roles[r];c+=del?-1:1;t.textContent=w.slice(0,c);let d=del?45:90;
    if(!del&&c===w.length){del=true;d=1400}else if(del&&c===0){del=false;r=(r+1)%roles.length;d=300}setTimeout(type,d)})()}
// ---------- Scroll progress, glow, parallax (mouse devices only) ----------
addEventListener('scroll',()=>{$('progress').style.width=(scrollY/Math.max(1,document.body.scrollHeight-innerHeight)*100)+'%'},{passive:true});
if(fine&&!calm)addEventListener('mousemove',e=>{const g=$('glow');g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';
  document.querySelectorAll('.par').forEach(p=>{p.style.translate=`${(e.clientX/innerWidth-.5)*-24}px ${(e.clientY/innerHeight-.5)*-24}px`})});
// ---------- Reveal, bars, counters ----------
const count=(n,to,step,ms,fmt)=>{let v=0;const s=setInterval(()=>{v=Math.min(to,v+step);n.textContent=fmt(v);if(v>=to)clearInterval(s)},ms)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add('show');
  el.querySelectorAll('.bar i').forEach(b=>b.style.width=b.dataset.w+'%');
  el.querySelectorAll('.pc').forEach(n=>count(n,+n.dataset.to,2,26,v=>v+'%'));
  el.querySelectorAll('[data-count]').forEach(n=>{const to=+n.dataset.count;count(n,to,1,to>3?150:300,v=>v+(v===to&&to>=5?'+':''))});
  io.unobserve(el)}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// ---------- Tilt + magnetic (mouse devices only) ----------
if(fine&&!calm){
  document.querySelectorAll('.tilt').forEach(el=>{
    el.addEventListener('mousemove',e=>{const b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
      el.style.transform=`perspective(800px) rotateY(${(x-.5)*7}deg) rotateX(${(.5-y)*7}deg) translateY(-6px)`;el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%')});
    el.addEventListener('mouseleave',()=>el.style.transform='')});
  document.querySelectorAll('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();
    b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')})}
// ---------- Particle network (fewer particles on phones, paused when tab hidden) ----------
const cv=$('bg'),x=cv.getContext('2d');let W,H,P=[],mouse={x:-999,y:-999},rt;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;const n=W<600?30:W<1024?55:Math.min(95,W/18|0);
  P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}))}
size();addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(size,200)});
if(fine)addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});
function draw(){if(document.hidden){requestAnimationFrame(draw);return}
  x.clearRect(0,0,W,H);const col=getComputedStyle(root).getPropertyValue('--pri').trim();x.fillStyle=col;x.strokeStyle=col;
  P.forEach((p,i)=>{if(!calm){p.x+=p.vx;p.y+=p.vy}if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;x.globalAlpha=.45;x.beginPath();x.arc(p.x,p.y,1.8,0,7);x.fill();
    for(let j=i+1;j<P.length;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){x.globalAlpha=.12*(1-d/120);x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}
    const dm=Math.hypot(p.x-mouse.x,p.y-mouse.y);if(dm<160){x.globalAlpha=.4*(1-dm/160);x.beginPath();x.moveTo(p.x,p.y);x.lineTo(mouse.x,mouse.y);x.stroke()}});
  if(!calm)requestAnimationFrame(draw)}
draw();
// ---------- Mobile menu ----------
const links=$('links'),mb=$('menu');
const setMenu=o=>{links.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'✕':'☰'};
mb.onclick=e=>{e.stopPropagation();setMenu(!links.classList.contains('open'))};
links.onclick=e=>{if(e.target.closest('a'))setMenu(false)};
document.addEventListener('click',e=>{if(!e.target.closest('.nav'))setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>850)setMenu(false)});
// ---------- Projects: filter + app launcher popup ----------
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  document.querySelectorAll('.card[data-cat]').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f))});
const m=$('modal');let lastCard=null;
if(m){
  const act=$('m-actions'),demo=$('m-demo'),note=$('m-note');
  const btn=(txt,href,attrs,ghost)=>{const a=document.createElement('a');a.className='btn'+(ghost?' ghost':'');a.textContent=txt;a.href=href;Object.keys(attrs||{}).forEach(k=>a.setAttribute(k,attrs[k]));act.append(a)};
  const openM=(b)=>{const p=PROJECTS[b.dataset.i],L=p.link||'';lastCard=b;
    $('m-title').textContent=p.title;$('m-cat').textContent=p.category;$('m-desc').textContent=p.details;$('m-tech').textContent='Built with: '+p.tech;
    $('m-feat').innerHTML=p.features.split(',').map(f=>`<li>${f}</li>`).join('');
    const img=$('m-img');if(p.image){img.style.display='block';img.src=p.image;img.alt=p.title}else img.style.display='none';
    act.innerHTML='';demo.innerHTML='';note.textContent='';m.querySelector('.box').classList.remove('wide');
    if(/\.apk$/i.test(L)){btn('⬇ Download APK (Android)',L,{download:''});
      note.textContent='Android 7.0 or newer. Open the downloaded file and allow “Install unknown apps” if your phone asks. It cannot run on iPhone or in the browser.'}
    else if(L.indexOf('play.google.com')>-1){btn('▶ Open on Google Play',L,{target:'_blank',rel:'noopener'});
      note.textContent='On Android this opens the Google Play app so you can install it.'}
    else if(/demos\//.test(L)){const u=L+'?t='+root.dataset.theme;m.querySelector('.box').classList.add('wide');
      const f=document.createElement('iframe');f.src=u;f.title=p.title+' live demo';f.loading='lazy';f.setAttribute('sandbox','allow-scripts allow-same-origin');demo.append(f);
      btn('↗ Open full screen',u,{target:'_blank',rel:'noopener'},true);note.textContent='This is a working app. Try it right here.'}
    m.classList.add('open');m.setAttribute('aria-hidden','false');body.style.overflow='hidden';$('close').focus()};
  const closeM=()=>{m.classList.remove('open');m.setAttribute('aria-hidden','true');demo.innerHTML='';body.style.overflow='';if(lastCard)lastCard.focus()};
  document.querySelectorAll('.card[data-i]').forEach(b=>b.onclick=()=>openM(b));
  $('close').onclick=closeM;m.onclick=e=>{if(e.target===m)closeM()};
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeM();setMenu(false)}})}
// ---------- Contact form + working email ----------
const MAIL='aqsa.imtiyaz976@gmail.com';
const gmail=(name,email,msg)=>'https://mail.google.com/mail/?view=cm&fs=1&to='+MAIL+'&su='+encodeURIComponent('Portfolio message from '+name)+'&body='+encodeURIComponent(msg+'\n\n'+name+' ('+email+')');
const f=$('form');
if(f){
  const vals=()=>Object.fromEntries(new FormData(f)),ok=d=>d.name.trim()&&/\S+@\S+\.\S+/.test(d.email)&&d.message.trim();
  f.onsubmit=async e=>{e.preventDefault();const s=$('status'),d=vals();
    if(!ok(d)){s.textContent='Please fill in all fields with a valid email.';return}
    s.textContent='Sending...';
    try{const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});
      if(res.ok){s.textContent='Thank you! Your message has been sent.';f.reset();return}
      throw 0}
    catch(err){s.textContent='Opening Gmail so you can send it directly...';window.open(gmail(d.name,d.email,d.message),'_blank')}};
  $('gmailBtn').onclick=()=>{const d=vals(),s=$('status');if(!ok(d)){s.textContent='Please fill in all fields with a valid email.';return}window.open(gmail(d.name,d.email,d.message),'_blank')};
}
const ce=$('copyEmail');if(ce)ce.onclick=async()=>{try{await navigator.clipboard.writeText(MAIL);ce.textContent='Copied!'}catch(e){ce.textContent=MAIL}setTimeout(()=>ce.textContent='Copy email address',2200)};
$('year').textContent=new Date().getFullYear();
