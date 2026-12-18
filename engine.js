// AMVORYA Skill Engine: skills as executable functions, not texts.
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function modal(){
  let m=$('runModal'); if(m) return m;
  m=document.createElement('div'); m.id='runModal';
  m.innerHTML=`<div class="modalbox">
    <button id="runClose">✕ إغلاق</button>
    <h3 id="runTitle" dir="ltr"></h3>
    <label>المهمة<textarea id="runTask" rows="4" placeholder="اكتب ما تريد تنفيذه بهذه المهارة…"></textarea></label>
    <label>النموذج<select id="runModel">
      <option value="openai">Pollinations GPT — مجاني بلا مفتاح</option>
      <option value="custom">نقطة اتصالي المحفوظة (OpenCode/محلي)</option>
    </select></label>
    <button id="runGo">▶ شغّل المهارة</button> <button id="runCopy">نسخ النتيجة</button>
    <pre id="runOut">النتيجة تظهر هنا.</pre></div>`;
  document.body.appendChild(m);
  m.addEventListener('click',e=>{if(e.target===m||e.target.id==='runClose')m.style.display='none';
    if(e.target.id==='runCopy'&&navigator.clipboard)navigator.clipboard.writeText($('runOut').textContent);});
  $('runGo').onclick=run;
  return m;
}
let currentSkill='';
async function skillText(name){
  if(!window.AMVORYA_SKILLS_FULL){
    await new Promise((res,rej)=>{const s=document.createElement('script');s.src='skills-full.js';s.onload=res;s.onerror=rej;document.head.appendChild(s);});
  }
  return (window.AMVORYA_SKILLS_FULL||{})[name]||'';
}
async function run(){
  const task=$('runTask').value.trim(); if(!task){$('runOut').textContent='اكتب المهمة أولاً.';return;}
  $('runOut').textContent='جارٍ التنفيذ…';
  try{
    const skill=(await skillText(currentSkill)).slice(0,1200);
    const prompt='أنت وكيل AMVORYA. طبّق المهارة التالية حرفياً على المهمة، بالعربية، نتيجة عملية مباشرة بلا مقدمات.\n\n=== المهارة: '+currentSkill+' ===\n'+skill+'\n\n=== المهمة ===\n'+task;
    let out='';
    if($('runModel').value==='custom'){
      const url=localStorage.getItem('amv_ep_url'),model=localStorage.getItem('amv_ep_model'),key=localStorage.getItem('amv_ep_key');
      if(!url) throw new Error('لا نقطة اتصال محفوظة — احفظها في قسم المحادثة أولاً.');
      const r=await fetch(url.replace(/\/$/,'')+'/chat/completions',{method:'POST',
        headers:{'Content-Type':'application/json',...(key?{Authorization:'Bearer '+key}:{})},
        body:JSON.stringify({model:model||'default',messages:[{role:'user',content:prompt}]})});
      const j=await r.json(); out=j.choices?.[0]?.message?.content||JSON.stringify(j).slice(0,2000);
    }else{
      const r=await fetch('https://text.pollinations.ai/',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({model:'openai',messages:[{role:'user',content:prompt}]})});
      out=await r.text();
      try{const j=JSON.parse(out); out=j.choices?.[0]?.message?.content||out;}catch(_){}
    }
    $('runOut').textContent=out;
    const hist=JSON.parse(localStorage.getItem('amv_hist')||'[]');
    hist.unshift({skill:currentSkill,task,out:out.slice(0,1200),at:new Date().toISOString()});
    localStorage.setItem('amv_hist',JSON.stringify(hist.slice(0,50)));
  }catch(err){ $('runOut').textContent='فشل التنفيذ: '+err.message+'\nتحقق من الإنترنت أو جرّب نموذجاً آخر.'; }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-run]'); if(!b) return;
  currentSkill=b.dataset.run; const m=modal();
  $('runTitle').textContent='▶ '+currentSkill; m.style.display='flex'; $('runTask').focus();
});
// ---- Local function toolbox (works offline) ----
const F={
 'عدّاد كلمات ووقت قراءة':t=>{const w=t.trim().split(/\s+/).filter(Boolean).length;return `كلمات: ${w}\nأحرف: ${t.length}\nوقت قراءة: ${Math.max(1,Math.round(w/180))} دقيقة`;},
 'محلّل عنوان SEO':t=>{const n=t.length;return `الطول: ${n} حرفاً ${n>=30&&n<=60?'✅ مثالي':n<30?'⚠️ قصير':'⚠️ طويل'}\nكلمات: ${t.split(/\s+/).length}\nفيه رقم: ${/\d/.test(t)?'نعم ✅':'لا'}`;},
 'مولّد هاشتاغات':t=>t.split(/[\s,،]+/).filter(Boolean).map(w=>'#'+w.replace(/[^\p{L}\p{N}_]/gu,'')).join(' '),
 'كلمة سر قوية':()=>{const c='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%';return Array.from(crypto.getRandomValues(new Uint8Array(20))).map(x=>c[x%c.length]).join('');},
 'UUID':()=>crypto.randomUUID(),
 'تنسيق وفحص JSON':t=>{try{return JSON.stringify(JSON.parse(t),null,2);}catch(e){return 'JSON غير صالح: '+e.message;}},
 'Base64 ترميز':t=>btoa(unescape(encodeURIComponent(t))),
 'Base64 فك':t=>decodeURIComponent(escape(atob(t.trim()))),
 'رابط Slug':t=>t.trim().toLowerCase().replace(/\s+/g,'-').replace(/[^\p{L}\p{N}-]/gu,''),
 'حاسبة ربح COD (سعر,تكلفة,توصيل,نسبة مرتجع%)':t=>{const[p,c,d,r]=t.split(/[,\s]+/).map(Number);const ok=p*(1-r/100);return `ربح الطلب المؤكد: ${p-c-d} دج\nالمتوقع بعد المرتجعات: ${Math.round(ok-c-d)} دج لكل طلب`;},
 'خصم ونسبة (سعر,نسبة%)':t=>{const[p,r]=t.split(/[,\s]+/).map(Number);return `بعد الخصم: ${Math.round(p*(1-r/100))}\nوفّرت: ${Math.round(p*r/100)}`;},
 'لوحة ألوان من كلمة':t=>{let h=0;for(const ch of t)h=(h*31+ch.charCodeAt(0))%360;return [0,40,80,180,220].map(o=>`hsl(${(h+o)%360},65%,55%)`).join('\n');},
 'تحويل حالة النص':t=>`UPPER: ${t.toUpperCase()}\nlower: ${t.toLowerCase()}\nTitle: ${t.replace(/\b\w/g,c=>c.toUpperCase())}`,
};
function toolbox(){
  const sec=document.getElementById('tools'); if(!sec||$('fnBox'))return;
  const div=document.createElement('div'); div.id='fnBox'; div.className='card';
  div.innerHTML=`<h3>وظائف محلية فورية (بلا إنترنت)</h3>
    <select id="fnSel">${Object.keys(F).map(k=>`<option>${esc(k)}</option>`).join('')}</select>
    <textarea id="fnIn" rows="3" placeholder="المدخل…"></textarea>
    <button id="fnGo">نفّذ</button><pre id="fnOut"></pre>`;
  sec.appendChild(div);
  $('fnGo').onclick=()=>{try{$('fnOut').textContent=F[$('fnSel').value]($('fnIn').value);}catch(e){$('fnOut').textContent='خطأ: '+e.message;}};
}
document.addEventListener('DOMContentLoaded',toolbox); toolbox();
})();
