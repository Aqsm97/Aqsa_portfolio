const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0),today=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)},Rs=n=>'Rs '+Math.round(n).toLocaleString();
function runSystem(C){
  const $=id=>document.getElementById(id),KEY='sys_'+C.id,T=k=>C.tabs.find(t=>t.key===k);
  let D=store.get(KEY,null),cur=C.tabs[0].key,editing=null,q='',timer;
  const seed=()=>{D=JSON.parse(JSON.stringify(C.seed));C.tabs.forEach(t=>(D[t.key]=D[t.key]||[]).forEach((r,i)=>r.id=i+1))},save=()=>store.set(KEY,D);
  if(!D){seed();save()}C.tabs.forEach(t=>D[t.key]=D[t.key]||[]);
  document.body.classList.add('wide');
  $('app').innerHTML=`<h1>${esc(C.title)}</h1><div id="kpi" class="kpis"></div><div class="tabs" id="tabs"></div>
<div class="card"><b id="fh"></b><form id="form" class="fgrid" style="margin-top:10px"></form></div><div id="msg" class="msg" role="status"></div>
<div class="card"><div class="row"><input id="q" placeholder="Search..." aria-label="Search"><span id="tools" class="row"></span></div><div class="scrollx"><table class="tbl" id="tbl"></table></div></div>
<button class="g dn" id="reset">Reset demo data</button>`;
  const msg=(m,ok)=>{const e=$('msg');e.textContent=m||'';e.className='msg '+(ok?'ok':'err');clearTimeout(timer);timer=setTimeout(()=>e.textContent='',3500)};
  const lab=(k,id)=>{const r=D[k].find(x=>x.id==id);return r?r[T(k).label||T(k).fields[0].k]:'(deleted)'};
  const F=(t,k)=>t.fields.find(f=>f.k===k);
  const val=(t,r,c)=>{if(typeof c!=='string')return c.f(r,D);const f=F(t,c);return f.ref?lab(f.ref,r[c]):f.m?Rs(r[c]):r[c]};
  const head=(t,c)=>typeof c==='string'?F(t,c).l:c.l;
  const remove=(k,id)=>{D[k]=D[k].filter(r=>r.id!==id);C.tabs.forEach(t=>t.fields.forEach(f=>{if(f.ref===k)D[t.key]=D[t.key].filter(r=>r[f.k]!==id)}))};
  function drawTop(){
    $('kpi').innerHTML=C.stats(D).map(s=>`<div class="card"><span class="mut">${esc(s[0])}</span><b>${esc(s[1])}</b></div>`).join('');
    $('tabs').innerHTML=C.tabs.map(t=>`<button class="g${t.key===cur?' on':''}" data-t="${t.key}">${t.icon||''} ${esc(t.name)} (${D[t.key].length})</button>`).join('')}
  function field(f,v){
    const dv=v!==undefined?v:(f.d==='today'?today():(typeof f.d==='string'&&f.d[0]==='+')?today(+f.d.slice(1)):(f.d!==undefined?f.d:'')),id='f_'+f.k;let h;
    if(f.ref)h=`<select id="${id}" required><option value="">Select ${esc(f.l)}</option>${D[f.ref].map(r=>`<option value="${r.id}"${r.id==dv?' selected':''}>${esc(r[T(f.ref).label||T(f.ref).fields[0].k])}</option>`).join('')}</select>`;
    else if(f.o)h=`<select id="${id}">${f.o.map(o=>`<option${o==dv?' selected':''}>${esc(o)}</option>`).join('')}</select>`;
    else h=`<input id="${id}" type="${f.t||'text'}" ${f.t==='number'?'min="0" step="any"':'maxlength="80"'} value="${esc(dv)}" ${f.req?'required':''} placeholder="${esc(f.l)}">`;
    return `<label>${esc(f.l)}${h}</label>`}
  function drawForm(){const t=T(cur),r=editing?D[cur].find(x=>x.id===editing):{};
    $('fh').textContent=(editing?'Edit ':'Add ')+t.one;
    $('form').innerHTML=t.fields.map(f=>field(f,r[f.k])).join('')+`<div class="row"><button>${editing?'Update':'Add'}</button>${editing?'<button type="button" class="g" id="cancel">Cancel</button>':''}</div>`;
    if(editing)$('cancel').onclick=()=>{editing=null;drawForm()}}
  function drawTable(){const t=T(cur),acts=t.acts||[];
    const rows=D[cur].slice().reverse().map(r=>({r,c:t.cols.map(c=>val(t,r,c))})).filter(x=>!q||x.c.join(' ').toLowerCase().includes(q));
    let h='<thead><tr>'+t.cols.map(c=>`<th>${esc(head(t,c))}</th>`).join('')+'<th></th></tr></thead><tbody>';
    h+=rows.length?rows.map(({r,c})=>'<tr>'+c.map((v,i)=>{const col=t.cols[i],H=head(t,col);
      const cell=(typeof col==='object'&&col.bar)?`<div class="barc"><div class="bar"><i style="width:${Math.min(100,v)}%"></i></div>${esc(v)}%</div>`
        :/status/i.test(H)?`<span class="st st-${esc(String(v).toLowerCase().replace(/\W+/g,''))}">${esc(v)}</span>`:esc(v);
      return `<td data-l="${esc(H)}">${cell}</td>`}).join('')+'<td class="act">'+acts.map((a,i)=>(!a.show||a.show(r))?`<button data-a="act" data-i="${i}" data-id="${r.id}">${esc(a.l)}</button>`:'').join('')
      +`<button class="g" data-a="edit" data-id="${r.id}">Edit</button><button class="dn" data-a="del" data-id="${r.id}">Delete</button></td></tr>`).join('')
      :`<tr><td colspan="${t.cols.length+1}" class="mut">No records found.</td></tr>`;
    $('tbl').innerHTML=h+'</tbody>'}
  const draw=()=>{drawTop();drawForm();drawTable()};
  $('tabs').onclick=e=>{const b=e.target.closest('[data-t]');if(b){cur=b.dataset.t;editing=null;q='';$('q').value='';draw()}};
  $('q').oninput=e=>{q=e.target.value.trim().toLowerCase();drawTable()};
  $('form').onsubmit=e=>{e.preventDefault();const t=T(cur),row={};
    for(const f of t.fields){let v=$('f_'+f.k).value.trim();
      if(f.t==='number'){v=v===''?0:parseFloat(v);if(isNaN(v)||v<0)return msg(f.l+' must be a positive number.');if(f.max!=null&&v>f.max)return msg(f.l+' cannot be more than '+f.max+'.')}
      if(f.ref)v=+v;row[f.k]=v}
    const m=t.check&&t.check(row,D,editing);if(m)return msg(m);
    if(editing)Object.assign(D[cur].find(x=>x.id===editing),row);else{row.id=Math.max(0,...D[cur].map(x=>x.id))+1;D[cur].push(row)}
    const was=editing;editing=null;save();draw();msg(was?'Updated.':'Added.',1)};
  $('tbl').onclick=e=>{const b=e.target.closest('button');if(!b)return;const id=+b.dataset.id,t=T(cur),r=D[cur].find(x=>x.id===id);
    if(b.dataset.a==='edit'){editing=id;drawForm();$('form').scrollIntoView({behavior:'smooth',block:'center'})}
    else if(b.dataset.a==='del'){if(b.dataset.s){remove(cur,id);save();draw();msg('Deleted.',1)}else{b.dataset.s=1;b.textContent='Sure?';setTimeout(()=>{b.dataset.s='';b.textContent='Delete'},2500)}}
    else if(b.dataset.a==='act'){const m=t.acts[+b.dataset.i].f(r,D);save();draw();if(m)msg(m,1)}};
  $('tools').innerHTML=(C.tools||[]).map((x,i)=>`<button class="g" data-x="${i}">${esc(x.l)}</button>`).join('');
  $('tools').onclick=e=>{const b=e.target.closest('[data-x]');if(b){const m=C.tools[+b.dataset.x].f(D);save();draw();msg(m,1)}};
  $('reset').onclick=e=>{const b=e.target;if(b.dataset.s){seed();save();cur=C.tabs[0].key;editing=null;draw();b.textContent='Reset demo data';b.dataset.s='';msg('Demo data restored.',1)}
    else{b.dataset.s=1;b.textContent='Click again to confirm reset';setTimeout(()=>{b.dataset.s='';b.textContent='Reset demo data'},3000)}};
  draw();
}
