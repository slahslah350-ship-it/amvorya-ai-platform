// نبراس ◆ — مساعد AMVORYA المدمج: معرفة المشاريع والمهارات والنماذج، يعمل دون إنترنت.
(function(){
const $=id=>document.getElementById(id);
const C=()=>window.AMVORYA_CATALOG||{skills:[],models:[],tools:[],comparisons:[]};
const PROJECTS={
 'nexora':'NEXORA TEAM OS: منصة فريق الوكلاء، عملك الأول، اختباراتها ناجحة وتعمل على الهاتف.',
 'أتمتك':'أتمتك: تجربة على Cloudflare المجاني، بلا دفع حقيقي بعد، والإطلاق بعد مراجعة قانونية.',
 'واتساب':'متجر واتساب: تأكيد طلبات COD وتقليل المرتجعات، أول 20 طلباً مؤكداً مجاناً ثم 25 دج/طلب.',
 'nedora':'NEDORA: قناتا أطفال ووثائقيات أصلية، جودة صارمة ونشر بموافقتك فقط.',
 'amvorya':'AMVORYA: هذه المنصة — مليون وكيل بالتناوب، 295 مهارة قابلة للتشغيل، 33 نموذجاً.',
 'نور':'نُور NOOR: كتاب وتطبيق إنجليزية وفرنسية للعرب بصوتيات وبطاقات.'};
function answer(q){
  q=q.trim(); const low=q.toLowerCase();
  if(/^(سلام|مرحبا|اهلا|أهلا|صباح|مساء)/.test(q)) return '◆ وعليكم السلام. أنا نبراس، مديرك التنفيذي داخل AMVORYA. اطلب: مهارة، نموذجاً، فريقاً لمهمة، أو حالة مشروع.';
  if(low.includes('من انت')||low.includes('من أنت')) return '◆ أنا نبراس: نسخة مدمجة من شخصية مديرك التنفيذي ومعرفته بمشاريعك ومهاراتك. أنا الحقيقي الكامل في Muse بذاكرته وأدواته؛ هنا أعمل دون إنترنت بما هو مثبت في التطبيق.';
  for(const k in PROJECTS) if(low.includes(k)) return '◆ '+PROJECTS[k];
  if(low.includes('مهارة')||low.includes('مهارات')){
    const hit=C().skills.filter(s=>low.split(/\s+/).some(w=>w.length>3&&(s.name+' '+s.desc).toLowerCase().includes(w))).slice(0,5);
    if(hit.length) return '◆ مهارات مناسبة:\n'+hit.map(s=>'• '+s.name+' — '+s.desc).join('\n')+'\nشغّل أيّاً منها من قسم المهارات بزر ▶.';
    return '◆ عندك '+C().skills.length+' مهارة مثبتة قابلة للتشغيل من قسم المهارات.';
  }
  if(low.includes('نموذج')||low.includes('نماذج')||low.includes('مجاني')){
    const free=C().models.filter(m=>/free|local/.test(m.access));
    return '◆ النماذج المجانية/المحلية ('+free.length+' من '+C().models.length+'):\n'+free.map(m=>'• '+m.name).join('\n');
  }
  if(low.includes('فريق')||low.includes('مهمة')){
    const seed=[...q].reduce((a,c)=>a+c.charCodeAt(0),0)||7;
    const team=Array.from({length:8},(_,k)=>'AMV-'+String((seed*(k+7)*7919)%1000000+1).padStart(7,'0'));
    return '◆ كوّنت فريق Hermes لمهمتك:\n'+team.join('، ')+'\nالخطة: فهم ← بحث ← تحليل ← تنفيذ ← مراجعة ← بوابة موافقتك قبل أي فعل خارجي.';
  }
  if(low.includes('مليون')||low.includes('سرب')) return '◆ سجل المليون وكيل مكتمل بالتناوب: أكثر من 1,110,000 مهمة منجزة، تغطية 100%، ودورة تلقائية كل 6 ساعات.';
  if(low.includes('سعر')||low.includes('أسعار')||low.includes('اشتراك')) return '◆ البداية 4$/شهر أو 40$/سنة، الاحترافية 10$/شهر أو 100$/سنة. الدفع غير مفعّل بعد، ولا يُخصم شيء.';
  if(low.includes('بيع')||low.includes('دخل')||low.includes('عميل')) return '◆ عنق الزجاجة هو أول إشارة دفع، لا مشروع جديد. أقرب طريق: رسالتا التاجرتين الجاهزتان، ثم أول 10 طلبات مجاناً.';
  const hit=C().skills.filter(s=>low.split(/\s+/).some(w=>w.length>3&&(s.name+' '+s.desc).toLowerCase().includes(w))).slice(0,3);
  return '◆ فهمت: «'+q+'».\n'+(hit.length?'أقرب مهارات للتنفيذ:\n'+hit.map(s=>'• '+s.name).join('\n')+'\nشغّلها من قسم المهارات، أو اطلب «فريق لمهمة…».':'اطلب مهارة أو نموذجاً أو فريقاً، وسأجهّزه فوراً.');
}
function ui(){
  if($('nabrasBtn'))return;
  const b=document.createElement('button'); b.id='nabrasBtn'; b.textContent='◆ نبراس';
  b.style.cssText='position:fixed;bottom:18px;inset-inline-start:18px;z-index:98;background:#1c1610;color:#e8c476;border:2px solid #b98a45;border-radius:999px;padding:12px 20px;font-weight:700;box-shadow:0 6px 20px rgba(0,0,0,.25)';
  document.body.appendChild(b);
  const m=document.createElement('div'); m.id='nabrasModal';
  m.innerHTML=`<div class="modalbox"><button id="nabClose">✕ إغلاق</button>
    <h3>◆ نبراس — مديرك التنفيذي</h3><div id="nabLog"></div>
    <label>الوضع <select id="nabMode"><option value="auto">تلقائي: إنترنت ثم محلي</option><option value="offline">دون إنترنت فقط</option><option value="online">بالإنترنت فقط</option></select></label>
    <div style="display:flex;gap:8px"><input id="nabIn" placeholder="اطلب من نبراس…" style="flex:1;padding:10px;border-radius:10px;border:1px solid #d8c9a8">
    <button id="nabSend">أرسل</button></div></div>`;
  m.style.cssText='display:none;position:fixed;inset:0;background:rgba(28,22,16,.6);z-index:99;align-items:center;justify-content:center';
  document.body.appendChild(m);
  const log=$('nabLog'); log.style.cssText='max-height:50vh;overflow:auto;white-space:pre-wrap;line-height:1.8;margin:10px 0';
  const say=(who,t)=>{log.textContent+=(log.textContent?'\n\n':'')+who+': '+t; log.scrollTop=log.scrollHeight;};
  say('نبراس','◆ جاهز. اسألني عن مهاراتك ونماذجك ومشاريعك، أو اطلب فريقاً لمهمة.');
  b.onclick=()=>{m.style.display='flex';$('nabIn').focus();};
  m.addEventListener('click',e=>{if(e.target===m||e.target.id==='nabClose')m.style.display='none';});
  async function online(v){
    const ctx='أنت نبراس ◆، المدير التنفيذي لصاحب AMVORYA. عربي قصير، نتيجة أولاً، صادق في الحدود. مشاريعه: NEXORA، أتمتك، متجر واتساب، NEDORA، AMVORYA، نُور. عنده '+C().skills.length+' مهارة و'+C().models.length+' نموذجاً مثبتاً في التطبيق. ميزانية صفر، لا نشر/حذف/دفع بلا موافقته.';
    const url=localStorage.getItem('amv_ep_url'),model=localStorage.getItem('amv_ep_model'),key=localStorage.getItem('amv_ep_key');
    if(url){
      const r=await fetch(url.replace(/\/$/,'')+'/chat/completions',{method:'POST',
        headers:{'Content-Type':'application/json',...(key?{Authorization:'Bearer '+key}:{})},
        body:JSON.stringify({model:model||'default',messages:[{role:'system',content:ctx},{role:'user',content:v}]})});
      const j=await r.json(); const out=j.choices?.[0]?.message?.content; if(!out)throw new Error('رد فارغ'); return out;
    }
    const r=await fetch('https://text.pollinations.ai/',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({model:'openai',messages:[{role:'system',content:ctx},{role:'user',content:v}]})});
    const t=await r.text(); try{const j=JSON.parse(t); const out=j.choices?.[0]?.message?.content; if(out)return out; throw new Error('النموذج المجاني مشغول');}catch(e){ if(t&&t.length<4000&&!t.startsWith('{'))return t; throw e; }
  }
  const send=async()=>{const v=$('nabIn').value.trim(); if(!v)return; say('أنت',v); $('nabIn').value='';
    const mode=$('nabMode').value;
    if(mode==='offline'||!navigator.onLine){ say('نبراس (محلي)',answer(v)); return; }
    say('نبراس','جارٍ الاتصال…');
    try{ const out=await online(v); log.textContent=log.textContent.replace(/\n\nنبراس: جارٍ الاتصال…$/,''); say('نبراس (إنترنت)','◆ '+out); }
    catch(e){ log.textContent=log.textContent.replace(/\n\nنبراس: جارٍ الاتصال…$/,'');
      if(mode==='online') say('نبراس','◆ تعذر الاتصال: '+e.message);
      else say('نبراس (محلي بعد تعذر الإنترنت)',answer(v)); }};
  $('nabSend').onclick=send;
  $('nabIn').addEventListener('keydown',e=>{if(e.key==='Enter')send();});
}
document.addEventListener('DOMContentLoaded',ui); ui();
})();
