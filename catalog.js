(function(){
const C=window.AMVORYA_CATALOG||{skills:[],models:[],tools:[],comparisons:[]};
const $=id=>document.getElementById(id);
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// live counts
if($('statSkills'))$('statSkills').textContent=C.skills.length;
if($('statModels'))$('statModels').textContent=C.models.length;
if($('statTools'))$('statTools').textContent=C.tools.length;
// favorites
const favs=()=>JSON.parse(localStorage.getItem('amv_fav')||'[]');
let favOnly=false;
function dashCounts(){
  if($('dashFav'))$('dashFav').textContent=favs().length;
  if($('dashHist'))$('dashHist').textContent=JSON.parse(localStorage.getItem('amv_hist')||'[]').length;
}
// Skills
const cats=[...new Set(C.skills.map(s=>s.cat))];
$('skillCat').innerHTML='<option value="">كل الفئات</option>'+cats.map(c=>`<option>${esc(c)}</option>`).join('');
function skillCard(s){
  const f=favs().includes(s.name);
  return `<article class="card skill"><h3 dir="ltr">${esc(s.name)}</h3><p>${esc(s.desc)}</p><p class="muted">${esc(s.cat)} · ${esc(s.src)}</p><button data-run="${esc(s.name)}">▶ شغّل</button> <button data-read="${esc(s.name)}">نصها</button> <button data-fav="${esc(s.name)}" aria-label="مفضلة">${f?'★':'☆'}</button></article>`;
}
function renderSkills(){
  const q=($('skillSearch').value||'').toLowerCase(),cat=$('skillCat').value,src=$('skillSrc').value;
  const list=C.skills.filter(s=>(!cat||s.cat===cat)&&(!src||s.src.includes(src))&&(!favOnly||favs().includes(s.name))&&(!q||(s.name+' '+s.desc).toLowerCase().includes(q)));
  $('skillCount').textContent=list.length+' / '+C.skills.length+' مهارة مثبتة';
  $('skillGrid').innerHTML=list.slice(0,120).map(skillCard).join('')+(list.length>120?`<p class="muted">و${list.length-120} أخرى — ضيّق البحث لعرضها.</p>`:'');
}
['skillSearch','skillCat','skillSrc'].forEach(id=>$(id).addEventListener('input',renderSkills));
if($('favOnly'))$('favOnly').onclick=()=>{favOnly=!favOnly;$('favOnly').classList.toggle('primary',favOnly);renderSkills();};
renderSkills();dashCounts();
// Models with access filter
function renderModels(access){
  const list=C.models.filter(m=>!access||m.access===access);
  if($('modelCount'))$('modelCount').textContent=list.length+' / '+C.models.length;
  $('modelGrid').innerHTML=list.map(m=>`<article class="card"><h3 dir="ltr">${esc(m.name)}</h3><p>${esc(m.notes_ar)}</p><p class="muted">${esc(m.provider||'')} · ${esc(m.access||'')} · ${esc(m.status||'')}</p></article>`).join('');
}
renderModels('');
if($('modelFilters'))$('modelFilters').addEventListener('click',e=>{
  const b=e.target.closest('[data-access]');if(!b)return;
  document.querySelectorAll('#modelFilters button').forEach(x=>x.classList.remove('primary'));
  b.classList.add('primary');renderModels(b.dataset.access);
});
// Connections = tools actually connected/working through Muse
const conn=C.tools.filter(t=>/متصل|يعمل|جاهز|مثبت/.test(t.status||''));
if($('connGrid'))$('connGrid').innerHTML=conn.map(t=>`<article class="card conn"><h3 dir="ltr">${esc(t.name)}</h3><p>${esc(t.notes_ar)}</p><p class="muted">${esc(t.category||'')} · <span class="badge">${esc(t.status||'')}</span></p></article>`).join('');
$('toolGrid').innerHTML=C.tools.map(t=>`<article class="card"><h3 dir="ltr">${esc(t.name)}</h3><p>${esc(t.notes_ar)}</p><p class="muted">${esc(t.category||'')} · ${esc(t.status||'')}</p></article>`).join('');
// Comparisons
$('compareWrap').innerHTML=C.comparisons.map(c=>`<article class="card compare"><h3>${esc(c.title_ar)}</h3><div class="tablewrap"><table><thead><tr>${(c.columns||[]).map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${(c.rows||[]).map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p><b>الحكم:</b> ${esc(c.verdict_ar)}</p></article>`).join('');
// Global search across skills + models + tools
if($('globalForm'))$('globalForm').addEventListener('submit',e=>{
  e.preventDefault();
  const q=($('globalSearch').value||'').trim().toLowerCase();if(!q)return;
  const hit=(n,d)=>((n||'')+' '+(d||'')).toLowerCase().includes(q);
  const sk=C.skills.filter(s=>hit(s.name,s.desc)).slice(0,12);
  const mo=C.models.filter(m=>hit(m.name,m.notes_ar)).slice(0,6);
  const to=C.tools.filter(t=>hit(t.name,t.notes_ar)).slice(0,6);
  $('globalOut').innerHTML=
    sk.map(skillCard).join('')+
    mo.map(m=>`<article class="card"><h3 dir="ltr">${esc(m.name)}</h3><p>${esc(m.notes_ar)}</p><p class="muted">نموذج · ${esc(m.status||'')}</p></article>`).join('')+
    to.map(t=>`<article class="card"><h3 dir="ltr">${esc(t.name)}</h3><p>${esc(t.notes_ar)}</p><p class="muted">أداة/ارتباط · ${esc(t.status||'')}</p></article>`).join('')+
    ((sk.length+mo.length+to.length)?'':'<p class="muted">لا نتيجة — جرّب كلمة أخرى.</p>');
});
// favorite toggle + skill reader
document.addEventListener('click',e=>{
  const fb=e.target.closest('[data-fav]');
  if(fb){let f=favs();const n=fb.dataset.fav;
    f=f.includes(n)?f.filter(x=>x!==n):[...f,n];
    localStorage.setItem('amv_fav',JSON.stringify(f));fb.textContent=f.includes(n)?'★':'☆';dashCounts();if(favOnly)renderSkills();return;}
  const b=e.target.closest('[data-read]'); if(!b) return;
  const show=()=>{const t=(window.AMVORYA_SKILLS_FULL||{})[b.dataset.read]||'غير موجودة';
    let m=document.getElementById('skillModal');
    if(!m){m=document.createElement('div');m.id='skillModal';
      m.innerHTML='<div class="modalbox"><button id="skillClose">✕ إغلاق</button> <button id="skillCopy">نسخ</button><h3 id="skillTitle" dir="ltr"></h3><pre id="skillText"></pre></div>';
      document.body.appendChild(m);
      m.addEventListener('click',ev=>{if(ev.target===m||ev.target.id==='skillClose')m.style.display='none';
        if(ev.target.id==='skillCopy')navigator.clipboard&&navigator.clipboard.writeText(document.getElementById('skillText').textContent);});}
    document.getElementById('skillTitle').textContent=b.dataset.read;
    document.getElementById('skillText').textContent=t;
    m.style.display='flex';};
  if(window.AMVORYA_SKILLS_FULL) show();
  else {const sc=document.createElement('script');sc.src='skills-full.js';sc.onload=show;document.head.appendChild(sc);}
});
})();
