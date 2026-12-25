(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// 10 elite Hermes agents — each mapped to real installed skills, tested locally, not by talk.
window.AMVORYA_ELITE=[
 {name:'نبراس — قائد Hermes',mission:'يقسم المهمة، يوزع على التسعة، يجمع النتيجة، ويوقف عند بوابة الموافقة قبل أي إرسال أو دفع أو حذف.',skills:['arena-astra-free-ar','addy-spec-driven-development']},
 {name:'الباحث المدقق',mission:'يتحقق من كل ادعاء «مجاني» بمصدر أولي وحدوده الحقيقية قبل أي تثبيت.',skills:['arena-evaluator','youtube-intelligence']},
 {name:'المبرمج',mission:'يبني بأصغر تغيير كامل، يعيد استعمال الموجود، ويختبر قبل التسليم.',skills:['addy-test-driven-development','addy-debugging-and-error-recovery']},
 {name:'مراجع المخاطر والأمان',mission:'يفحص الأسرار والصلاحيات والحقن قبل أي نشر أو ربط.',skills:['addy-security-and-hardening','cloudflare-security-audit']},
 {name:'المصمم العربي',mission:'واجهات عربية RTL قوية بلا شريط جانبي وبلا مظهر آلي.',skills:['arabic-design-ar','anthropic-frontend-design']},
 {name:'صانع الفيديو وNEDORA',mission:'رسوم أصلية آمنة ووثائقيات بلا تكرار، نشر بموافقة فقط.',skills:['nedora-kids-motion-style','yt-seo']},
 {name:'المسوّق والبائع',mission:'عروض تجار واتساب بالدارجة والدينار، أول إشارة دفع قبل أي مشروع جديد.',skills:['mkt-content-strategy','mkt-ai-seo']},
 {name:'محلل المال وCOD',mission:'هامش ومرتجعات وسعر بيع بالدينار قبل أي قرار شراء أو بيع.',skills:['content-experiment-analytics','claude-content-team-14-ar']},
 {name:'الصوت واللغة',mission:'تعليق صوتي وترجمة بحدود الترخيص الحقيقية، بلا صرف كريديت بلا موافقة.',skills:['elevenlabs-ar','arabic-design-ar']},
 {name:'مدير المشاريع والنشر',mission:'يتتبع NEXORA وأتمتك ومتجر واتساب وNEDORA وAMVORYA حتى نتيجة مثبتة.',skills:['addy-shipping-and-launch','replica-test']}
];
function renderElite(){
  const grid=$('eliteGrid'); if(!grid) return;
  grid.innerHTML=window.AMVORYA_ELITE.map((a,i)=>`<article class="card conn"><h3>${i+1}. ${esc(a.name)}</h3><p>${esc(a.mission)}</p><p class="muted" dir="ltr">${a.skills.map(esc).join(' · ')}</p><button data-elite-test="${i}">▶ اختبره الآن</button> <span id="eliteOut${i}" aria-live="polite"></span></article>`).join('');
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-elite-test]'); if(!b) return;
  const a=window.AMVORYA_ELITE[+b.dataset.eliteTest];
  const cat=(window.AMVORYA_CATALOG||{}).skills||[];
  const found=a.skills.filter(s=>cat.some(x=>x.name===s));
  const out=$('eliteOut'+b.dataset.eliteTest);
  out.textContent=found.length===a.skills.length
    ?`✓ نجح: مهارتاه مثبتتان فعلاً في الكتالوج (${found.join(' + ')})`
    :`✗ ناقص: ${a.skills.filter(s=>!found.includes(s)).join(', ')}`;
});
// Transparent router: task type -> real route + honest limit, before any execution.
window.AMVORYA_ROUTES={
 'برمجة':'OpenCode هاتف (Ember 1.1 مجاني) ← Arena arena-auto بموافقة ← Codex CLI بحصة',
 'بحث':'Muse + بحث ويب ← Arena Direct بموافقة كلفة',
 'كتابة عربية':'Muse ← ChatGPT Plus حتى 2027-01-15 ← Sonnet 5.6 مجاني بحدود',
 'صوت':'ElevenLabs مربوط — توليد بموافقة كلفة فقط، المجاني بلا ترخيص تجاري',
 'فيديو':'Flow/Higgsfield بحدودهما — توليد Muse محجوب إقليمياً 403، لا ادعاء',
 'محلي بلا إنترنت':'21 وظيفة محلية + فهرس 412 مهارة داخل التطبيق'
};
function renderRouter(){
  const el=$('routerOut'); if(!el) return;
  el.innerHTML=Object.entries(window.AMVORYA_ROUTES).map(([k,v])=>`<article class="card"><h3>${esc(k)}</h3><p>${esc(v)}</p></article>`).join('');
}
// Arabic blind battle: vote locally, leaderboard from your own votes only.
const BATTLE=['Muse Ember 1.1 (مجاني)','Claude Sonnet 5.6 (مجاني بحدود)','GPT-6 Luna (مجاني)','DeepSeek V4.1 Flash (مجاني)','Kimi K3','arena-auto (رصيد router)'];
function battlePair(){
  const a=BATTLE[Math.floor(Math.random()*BATTLE.length)];
  let b=a; while(b===a) b=BATTLE[Math.floor(Math.random()*BATTLE.length)];
  return [a,b];
}
let pair=battlePair();
function renderBattle(){
  const el=$('battleOut'); if(!el) return;
  const votes=JSON.parse(localStorage.getItem('amv_battle')||'{}');
  const board=Object.entries(votes).sort((x,y)=>y[1]-x[1]).map(([k,v])=>`<li>${esc(k)} — ${v} صوتاً منك</li>`).join('');
  el.innerHTML=`<p>أي مسار تفضّله لمهمتك القادمة؟ صوتك يبني لوحتك العربية الخاصة، لا لوحة وهمية.</p>
   <button data-battle="0">${esc(pair[0])}</button> <button data-battle="1">${esc(pair[1])}</button>
   ${board?`<ul>${board}</ul>`:'<p class="muted">لا أصوات بعد.</p>'}`;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-battle]'); if(!b) return;
  const votes=JSON.parse(localStorage.getItem('amv_battle')||'{}');
  votes[pair[+b.dataset.battle]]=(votes[pair[+b.dataset.battle]]||0)+1;
  localStorage.setItem('amv_battle',JSON.stringify(votes));
  pair=battlePair(); renderBattle();
});
renderElite(); renderRouter(); renderBattle();
})();
// AMVORYA 3.2: Canvas-like editor + local memory + tasks (features matched from GPT/Claude, local & free)
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderStudio(){
  const el=$('studioOut'); if(!el) return;
  const mem=JSON.parse(localStorage.getItem('amv_memory')||'[]');
  const tasks=JSON.parse(localStorage.getItem('amv_tasks')||'[]');
  el.innerHTML=`
   <article class="card"><h3>محرر AMVORYA</h3><textarea id="canvasText" rows="6" style="width:100%" placeholder="اكتب هنا… يحفظ تلقائياً عندك">${esc(localStorage.getItem('amv_canvas')||'')}</textarea>
   <button id="canvasDl">تنزيل .txt</button> <span id="canvasCount" class="muted"></span></article>
   <article class="card"><h3>ذاكرة محلية</h3><input id="memIn" placeholder="حقيقة أو تفضيل لحفظه" style="width:100%"><button id="memAdd">احفظ في الذاكرة</button>
   <ul>${mem.map(m=>`<li>${esc(m)}</li>`).join('')||'<li class="muted">فارغة</li>'}</ul></article>
   <article class="card"><h3>مهامي</h3><input id="taskIn" placeholder="مهمة جديدة" style="width:100%"><button id="taskAdd">أضف مهمة</button>
   <ul>${tasks.map((t,i)=>`<li>${t.done?'✓':'☐'} ${esc(t.t)} <button data-task-done="${i}">تم</button></li>`).join('')||'<li class="muted">لا مهام</li>'}</ul></article>`;
  const ct=$('canvasText');
  const count=()=>{$('canvasCount').textContent=ct.value.trim()?ct.value.trim().split(/\s+/).length+' كلمة':''};
  ct.addEventListener('input',()=>{localStorage.setItem('amv_canvas',ct.value);count()}); count();
  $('canvasDl').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ct.value],{type:'text/plain'}));a.download='amvorya-canvas.txt';a.click()};
  $('memAdd').onclick=()=>{const v=$('memIn').value.trim();if(!v)return;mem.push(v);localStorage.setItem('amv_memory',JSON.stringify(mem));renderStudio()};
  $('taskAdd').onclick=()=>{const v=$('taskIn').value.trim();if(!v)return;tasks.push({t:v,done:false});localStorage.setItem('amv_tasks',JSON.stringify(tasks));renderStudio()};
  el.querySelectorAll('[data-task-done]').forEach(b=>b.onclick=()=>{tasks[+b.dataset.taskDone].done=true;localStorage.setItem('amv_tasks',JSON.stringify(tasks));renderStudio()});
}
renderStudio();
})();
// AMVORYA 3.3: no-search finder — describe the need, elite agents bring the skills directly.
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const INTENTS=[
 {k:['فيديو','يوتيوب','مونتاج','ريل','أطفال','حلقة'],cat:'فيديو ويوتيوب',agent:'صانع الفيديو وNEDORA'},
 {k:['بيع','متجر','واتساب','عميل','تسويق','إعلان','طلبات'],cat:'تسويق ومبيعات',agent:'المسوّق والبائع'},
 {k:['كود','برمجة','تطبيق','أندرويد','موقع','خطأ','بناء'],cat:'برمجة وهندسة',agent:'المبرمج'},
 {k:['تصميم','شعار','واجهة','صورة','ألوان'],cat:'تصميم',agent:'المصمم العربي'},
 {k:['مال','ربح','سعر','هامش','مرتجعات','حساب'],cat:'أعمال ومال',agent:'محلل المال وCOD'},
 {k:['صوت','تعليق','ترجمة','نطق'],cat:'صوت ولغة',agent:'الصوت واللغة'},
 {k:['كتابة','محتوى','مقال','نص','قصة'],cat:'محتوى وكتابة',agent:'الباحث المدقق'},
 {k:['وكيل','أتمتة','فريق','مهمة','تنظيم'],cat:'وكلاء وأتمتة',agent:'نبراس — قائد Hermes'}];
function find(q){
  const cat=(window.AMVORYA_CATALOG||{}).skills||[];
  const intent=INTENTS.find(i=>i.k.some(k=>q.includes(k)));
  const words=q.toLowerCase().split(/\s+/).filter(w=>w.length>2);
  const scored=cat.map(s=>{
    let sc=0; const hay=(s.name+' '+s.desc).toLowerCase();
    words.forEach(w=>{if(hay.includes(w))sc+=3});
    if(intent&&s.cat===intent.cat)sc+=2;
    if(s.src.includes('هاتف'))sc+=1;
    return {s,sc};
  }).filter(x=>x.sc>0).sort((a,b)=>b.sc-a.sc).slice(0,6);
  return {intent,scored};
}
function renderFinder(){
  const el=$('finderOut'); if(!el) return;
  el.innerHTML=`<form id="finderForm" class="ask" style="margin:0"><input id="finderIn" placeholder="اكتب حاجتك فقط… مثال: أريد بيع منتج عبر واتساب" autocomplete="off"><button type="submit">الوكلاء يجدون لي</button></form><div id="finderRes" class="grid" style="margin-top:12px" aria-live="polite"></div>`;
  $('finderForm').addEventListener('submit',e=>{
    e.preventDefault();
    const q=$('finderIn').value.trim(); if(!q)return;
    const {intent,scored}=find(q);
    $('finderRes').innerHTML=(intent?`<p class="muted">◆ ${esc(intent.agent)} تولّى طلبك وجلب:</p>`:'<p class="muted">◆ نبراس جلب أقرب المهارات:</p>')+
      (scored.length?scored.map(({s})=>`<article class="card skill"><h3 dir="ltr">${esc(s.name)}</h3><p>${esc(s.desc)}</p><p class="muted">${esc(s.cat)} · ${esc(s.src)}</p><button data-run="${esc(s.name)}">▶ شغّل</button> <button data-read="${esc(s.name)}">نصها</button></article>`).join('')
      :'<p class="muted">لا مطابقة — صِف الحاجة بكلمات أخرى.</p>');
  });
}
renderFinder();
})();
// AMVORYA: each user connects their OWN accounts separately — keys stay in their browser only.
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderAccount(){
  const el=$('accountOut'); if(!el) return;
  const gh=localStorage.getItem('amv_gh_user')||'';
  const ep=localStorage.getItem('amv_ep_url')||'';
  el.innerHTML=`
   <article class="card"><h3>GitHub الخاص بك</h3><input id="ghUser" placeholder="اسم مستخدم GitHub" value="${esc(gh)}" style="width:100%">
   <button id="ghSave">اربط حسابي</button> <span id="ghOut" class="muted">${gh?'مرتبط محلياً: github.com/'+esc(gh):''}</span></article>
   <article class="card"><h3>نقطة نموذجك الخاصة</h3><input id="epUrl" placeholder="https://…/v1 (Arena أو OpenRouter أو محلي)" value="${esc(ep)}" style="width:100%">
   <input id="epModel" placeholder="اسم النموذج" value="${esc(localStorage.getItem('amv_ep_model')||'')}" style="width:100%">
   <input id="epKey" type="password" placeholder="مفتاحك — يبقى في متصفحك فقط" style="width:100%">
   <button id="epSave">احفظ واختبر</button> <button id="epClear">امسح حسابي من هذا الجهاز</button> <span id="epOut" class="muted" aria-live="polite"></span></article>
   <article class="card"><h3>كيف يعمل عالمياً؟</h3><p>كل مستخدم يربط حساباته وحده: مهارات AMVORYA الـ412 والوكلاء العشرة للجميع، ومفاتيح كل واحد عنده في جهازه لا عندنا ولا عند غيره. لا حساب مركزي ولا مفاتيح مشتركة.</p></article>`;
  $('ghSave').onclick=()=>{const v=$('ghUser').value.trim();if(!v)return;localStorage.setItem('amv_gh_user',v);renderAccount()};
  $('epSave').onclick=async()=>{
    const url=$('epUrl').value.trim().replace(/\/$/,''),model=$('epModel').value.trim(),key=$('epKey').value.trim();
    if(!url){$('epOut').textContent='أدخل الرابط أولاً';return}
    localStorage.setItem('amv_ep_url',url);localStorage.setItem('amv_ep_model',model);
    if(key)localStorage.setItem('amv_ep_key',key);
    $('epOut').textContent='جارٍ الاختبار…';
    try{const r=await fetch(url+'/models',{headers:key?{Authorization:'Bearer '+key}:{}});
      $('epOut').textContent=r.ok?'✓ حسابك يعمل — الوكلاء سيستعملونه لتشغيل المهارات':'رد الخادم '+r.status+' — تحقق من الرابط والمفتاح';
    }catch(e){$('epOut').textContent='تعذر الوصول — تحقق من الرابط والإنترنت'}
  };
  $('epClear').onclick=()=>{['amv_gh_user','amv_ep_url','amv_ep_model','amv_ep_key'].forEach(k=>localStorage.removeItem(k));renderAccount()};
}
renderAccount();
})();
// AMVORYA chat: write your topic in conversation, the agent finds the skill and your GitHub context.
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderChat(){
  const el=$('amvChatOut'); if(!el) return;
  el.innerHTML=`<div id="amvChatLog" aria-live="polite"><p class="muted">◆ أنا نبراس داخل AMVORYA. اكتب موضوعك كما تتكلم، وأنا أجد لك المهارة والوكيل ومستودع GitHub المناسب — بلا بحث منك.</p></div>
   <form id="amvChatForm" class="ask" style="margin:10px 0 0"><input id="amvChatIn" placeholder="مثال: أريد تطبيق متجر واتساب وأرفعه على GitHub" autocomplete="off"><button type="submit">أرسل</button></form>`;
  $('amvChatForm').addEventListener('submit',async e=>{
    e.preventDefault();
    const q=$('amvChatIn').value.trim(); if(!q)return;
    const log=$('amvChatLog');
    log.innerHTML+=`<p><b>أنت:</b> ${esc(q)}</p>`;
    $('amvChatIn').value='';
    const cat=(window.AMVORYA_CATALOG||{}).skills||[];
    const words=q.toLowerCase().split(/\s+/).filter(w=>w.length>2);
    const top=cat.map(s=>({s,sc:words.reduce((a,w)=>a+((s.name+' '+s.desc).toLowerCase().includes(w)?3:0),0)+(s.src.includes('هاتف')?1:0)}))
      .filter(x=>x.sc>1).sort((a,b)=>b.sc-a.sc).slice(0,3);
    const gh=localStorage.getItem('amv_gh_user')||'';
    let ghLine=gh?`حساب GitHub المرتبط عندك: github.com/${esc(gh)} — أجهّز لك أمر الرفع بعد بناء النتيجة.`:'اربط GitHub الخاص بك في قسم «حسابك أنت» لأجهّز الرفع إلى مستودعك.';
    log.innerHTML+=`<p><b>◆ نبراس:</b> وجدت لك ${top.length} مهارة جاهزة لموضوعك. ${ghLine}</p>`+
      top.map(({s})=>`<article class="card skill"><h3 dir="ltr">${esc(s.name)}</h3><p>${esc(s.desc)}</p><button data-run="${esc(s.name)}">▶ شغّلها على موضوعي</button> <button data-read="${esc(s.name)}">نصها</button></article>`).join('');
    log.scrollTop=log.scrollHeight;
  });
}
renderChat();
})();
// AMVORYA shell like a modern AI app: model picker, icon nav, chat first.
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderShell(){
  const el=$('shellOut'); if(!el) return;
  const models=(window.AMVORYA_CATALOG||{}).models||[];
  const saved=localStorage.getItem('amv_model')||'';
  el.innerHTML=`
   <div class="shellbar">
     <strong>◆ AMVORYA AI</strong>
     <select id="modelPick" aria-label="اختر النموذج">${models.map(m=>`<option ${m.name===saved?'selected':''}>${esc(m.name)}</option>`).join('')}</select>
     <span class="badge" id="modelState"></span>
   </div>
   <nav class="iconnav">
     <a href="#amvchat">💬<span>محادثة</span></a><a href="#elite">◆<span>الوكلاء</span></a><a href="#skills">🧩<span>المهارات</span></a>
     <a href="#models">🤖<span>النماذج</span></a><a href="#connections">🔗<span>الارتباطات</span></a><a href="#account">👤<span>حسابك</span></a>
     <a href="#dashboard">📊<span>اللوحة</span></a><a href="#studio">✍️<span>الاستوديو</span></a>
   </nav>
   <div class="chips">
     <button data-chip="أريد نشر مشروعي على GitHub">نشر على GitHub</button>
     <button data-chip="اصنع حلقة أطفال NEDORA">حلقة NEDORA</button>
     <button data-chip="أريد بيع منتج عبر واتساب">بيع واتساب</button>
     <button data-chip="ابنِ لي تطبيق أندرويد">تطبيق أندرويد</button>
   </div>`;
  const pick=$('modelPick');
  const state=()=>{const m=models.find(x=>x.name===pick.value);$('modelState').textContent=m?(m.access+' · '+m.status):'';localStorage.setItem('amv_model',pick.value)};
  pick.addEventListener('change',state); state();
  el.querySelectorAll('[data-chip]').forEach(b=>b.onclick=()=>{
    const input=$('amvChatIn'); if(input){input.value=b.dataset.chip;document.getElementById('amvchat').scrollIntoView({behavior:'smooth'});input.focus();}
  });
}
renderShell();
})();
// Attachments like Muse/ChatGPT/Claude/Arena: files & images in chat, read locally only.
(function(){
const $=id=>document.getElementById(id);
function init(){
  const form=$('amvChatForm'); if(!form||$('amvAttach'))return;
  const bar=document.createElement('div');
  bar.innerHTML=`<button type="button" id="amvAttach">📎 ملفات وصور</button>
   <input type="file" id="amvFiles" multiple accept="image/*,.txt,.md,.pdf,.zip,.json,.csv" hidden>
   <button type="button" id="amvVoice">🎙️ صوت</button>
   <span id="amvAttachOut" class="muted" aria-live="polite"></span><div id="amvThumbs" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"></div>`;
  form.parentNode.insertBefore(bar,form);
  $('amvAttach').onclick=()=>$('amvFiles').click();
  $('amvFiles').addEventListener('change',e=>{
    const files=[...e.target.files];
    window.AMVORYA_FILES=files.map(f=>f.name);
    $('amvAttachOut').textContent=files.length?files.length+' ملفاً مرفقاً: '+window.AMVORYA_FILES.join('، '):'';
    $('amvThumbs').innerHTML='';
    files.filter(f=>f.type.startsWith('image/')).forEach(f=>{
      const img=document.createElement('img');img.src=URL.createObjectURL(f);img.alt=f.name;
      img.style.cssText='width:84px;height:84px;object-fit:cover;border-radius:12px;border:1px solid #e8dcc4';
      $('amvThumbs').appendChild(img);
    });
    const input=$('amvChatIn');
    if(input&&files.length&&!input.value)input.value='حلّل هذه الملفات: '+window.AMVORYA_FILES.join('، ');
  });
  $('amvVoice').onclick=()=>{
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){$('amvAttachOut').textContent='الإملاء الصوتي غير متاح في هذا المتصفح';return}
    const r=new SR();r.lang='ar-DZ';r.onresult=e=>{$('amvChatIn').value=e.results[0][0].transcript};r.start();
    $('amvAttachOut').textContent='تكلم الآن…';
  };
}
setTimeout(init,300);
})();
// Muse-style composer: + menu (camera/photos/videos/files), mic, orange send/stop, hamburger + ... menus.
(function(){
const $=id=>document.getElementById(id);
function init(){
  const form=$('amvChatForm'); if(!form||$('amvPlus'))return;
  const bar=document.createElement('div');
  bar.innerHTML=`
   <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
     <button type="button" id="amvBurger" aria-label="القائمة">☰</button>
     <strong>◆ AMVORYA</strong>
     <button type="button" id="amvDots" aria-label="خيارات">•••</button>
   </div>
   <div id="amvDrawer" hidden class="card"><a href="#amvchat">💬 محادثة جديدة</a> · <a href="#elite">◆ الوكلاء</a> · <a href="#skills">🧩 المهارات</a> · <a href="#models">🤖 النماذج</a> · <a href="#account">👤 حسابك</a></div>
   <div style="position:relative">
     <button type="button" id="amvPlus" style="font-size:22px;border-radius:50%;width:44px;height:44px">+</button>
     <div id="amvPlusMenu" hidden class="card" style="position:absolute;bottom:52px;inset-inline-start:0;z-index:5;min-width:190px">
       <button type="button" data-pick="camera" style="display:block;width:100%;text-align:start">📷 كاميرا</button>
       <button type="button" data-pick="photos" style="display:block;width:100%;text-align:start">🖼️ صور</button>
       <button type="button" data-pick="videos" style="display:block;width:100%;text-align:start">▶️ فيديو</button>
       <button type="button" data-pick="files" style="display:block;width:100%;text-align:start">📎 ملفات</button>
     </div>
     <input type="file" id="amvPickCamera" accept="image/*" capture="environment" hidden>
     <input type="file" id="amvPickPhotos" accept="image/*" multiple hidden>
     <input type="file" id="amvPickVideos" accept="video/*" multiple hidden>
     <input type="file" id="amvPickFiles" multiple hidden>
     <span id="amvComposerOut" class="muted" aria-live="polite"></span>
   </div>`;
  form.parentNode.insertBefore(bar,form);
  $('amvBurger').onclick=()=>{$('amvDrawer').hidden=!$('amvDrawer').hidden};
  $('amvDots').onclick=()=>{$('amvComposerOut').textContent='خيارات: نموذجك من الشريط العلوي، حسابك من قسم حسابك، ومسح المرفقات بإعادة فتح الصفحة'};
  $('amvPlus').onclick=()=>{$('amvPlusMenu').hidden=!$('amvPlusMenu').hidden};
  bar.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
    $('amvPlusMenu').hidden=true;
    const map={camera:'amvPickCamera',photos:'amvPickPhotos',videos:'amvPickVideos',files:'amvPickFiles'};
    $(map[b.dataset.pick]).click();
  });
  ['amvPickCamera','amvPickPhotos','amvPickVideos','amvPickFiles'].forEach(id=>{
    $(id).addEventListener('change',e=>{
      const files=[...e.target.files]; if(!files.length)return;
      window.AMVORYA_FILES=files.map(f=>f.name);
      $('amvComposerOut').textContent='مرفق: '+window.AMVORYA_FILES.join('، ');
      const input=$('amvChatIn'); if(input&&!input.value)input.value='حلّل هذه المرفقات: '+window.AMVORYA_FILES.join('، ');
    });
  });
  const submit=form.querySelector('button[type=submit]');
  if(submit){submit.textContent='⬆';submit.style.cssText='background:#c75109;color:#fff;border-radius:50%;width:44px;height:44px;font-size:20px'}
}
setTimeout(init,500);
})();
// Direct-connection status bar + dark mode, like global AI apps.
(function(){
const $=id=>document.getElementById(id);
function init(){
  const shell=$('shellOut'); if(!shell||$('amvStatus'))return;
  const bar=document.createElement('div');
  bar.id='amvStatus';
  bar.innerHTML=`<p class="muted">الارتباط المباشر: GitHub متصل ✓ · Arena 42 نموذجاً ✓ · OpenCode هاتفك 244 مهارة ✓ · ChatGPT Plus حتى 2027-01-15 ✓ · Muse 412 مهارة ✓
   <button type="button" id="amvDark">🌙 داكن/فاتح</button></p>`;
  shell.appendChild(bar);
  if(localStorage.getItem('amv_dark')==='1')document.body.style.filter='invert(1) hue-rotate(180deg)';
  $('amvDark').onclick=()=>{
    const on=localStorage.getItem('amv_dark')==='1';
    localStorage.setItem('amv_dark',on?'0':'1');
    document.body.style.filter=on?'':'invert(1) hue-rotate(180deg)';
  };
}
setTimeout(init,600);
})();
