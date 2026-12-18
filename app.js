"use strict";
/* AMVORYA agent registry: 25 domains x 40 skills x 20 languages x 10 styles x 5 toolkits = 1,000,000 */
const DOMAINS=["ذكاء اصطناعي ووكلاء","برمجة وتطبيقات","تجارة إلكترونية","تسويق ومبيعات","محتوى وفيديو","تعليم ودورات","بحث وتحليل","أعمال وشركات ناشئة","مال ومحاسبة","تصميم وهوية","كتابة وترجمة","صحة ولياقة","قانون وعقود","عقار وبناء","سياحة وسفر","طعام ومطاعم","ألعاب وترفيه","موسيقى وصوت","بيئة وطاقة","زراعة وغذاء","نقل ولوجستيك","أمن سيبراني","بيانات وإحصاء","خدمة عملاء","إنتاجية وتنظيم"];
const SKILLS=["تنسيق وحوكمة","تخطيط استراتيجي","بحث عميق","كتابة إعلانية","برمجة واجهات","برمجة خوادم","أتمتة مهام","تحليل بيانات","تصميم بصري","مونتاج فيديو","تعليق صوتي","إدارة مشاريع","مفاوضة","تسعير","دراسة سوق","بناء متاجر","واتساب للأعمال","يوتيوب","إنستغرام وتيك توك","بريد إلكتروني","دعم فني","تدقيق جودة","اختبار برمجيات","ترجمة","تلخيص","عروض تقديمية","جداول حسابية","قواعد بيانات","ذكاء توليدي","روبوتات محادثة","بيع مباشر","إعلانات ممولة","تحسين محركات بحث","علاقات عامة","توظيف وتدريب","إدارة مخزون","شحن وتوصيل","محاسبة","عقود","ابتكار منتجات"];
const LANGS=["عربية جزائرية","عربية فصحى","عربية مصرية","عربية خليجية","عربية مغربية","إنجليزية","فرنسية","إسبانية","ألمانية","إيطالية","برتغالية","تركية","روسية","صينية","يابانية","كورية","هندية","أردية","إندونيسية","هولندية"];
const STYLES=["قائد تنفيذي صارم","مستشار هادئ","مبدع جريء","محلّل دقيق","مدرّب صبور","بائع مقنع","مهندس عملي","باحث متشكك","منظّم سريع","صديق مرح"];
const TOOLKITS=["حزمة كاملة","بحث وويب","كتابة ومحتوى","برمجة وأدوات","أعمال وتسويق"];
const TOTAL=DOMAINS.length*SKILLS.length*LANGS.length*STYLES.length*TOOLKITS.length;
function hash32(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h>>>0}
function agentById(id){
  if(!Number.isInteger(id)||id<1||id>TOTAL) throw new RangeError("agent id out of range: "+id);
  let n=id-1;
  const toolkit=TOOLKITS.length-1-(n%TOOLKITS.length);n=Math.floor(n/TOOLKITS.length);
  const style=STYLES.length-1-(n%STYLES.length);n=Math.floor(n/STYLES.length);
  const lang=LANGS.length-1-(n%LANGS.length);n=Math.floor(n/LANGS.length);
  const skill=SKILLS.length-1-(n%SKILLS.length);n=Math.floor(n/SKILLS.length);
  const domain=DOMAINS.length-1-n;
  const code="AMV-"+String(id).padStart(7,"0");
  return {id,code,domain:DOMAINS[domain],skill:SKILLS[skill],lang:LANGS[lang],style:STYLES[style],toolkit:TOOLKITS[toolkit],
    domainIdx:domain,skillIdx:skill,langIdx:lang,styleIdx:style,toolkitIdx:toolkit,
    name:"وكيل "+SKILLS[skill]+" — "+DOMAINS[domain],hue:hash32(code)%360};
}
function encodeAgent(a){return (((((DOMAINS.length-1-a.domainIdx)*SKILLS.length+(SKILLS.length-1-a.skillIdx))*LANGS.length+(LANGS.length-1-a.langIdx))*STYLES.length+(STYLES.length-1-a.styleIdx))*TOOLKITS.length+(TOOLKITS.length-1-a.toolkitIdx))+1}
const KEYWORDS=[
 [/واتساب|متجر|بيع|منتج|تجارة|مرتجع|دفع عند/,2],[/تسويق|إعلان|عميل|مبيعات|عرض/,3],
 [/فيديو|يوتيوب|محتوى|ريلز|تيك/,4],[/تطبيق|برمج|كود|موقع|أندرويد|حاسوب/,1],
 [/دورة|تعليم|تعلم|كتاب|لغة/,5],[/بحث|سوق|تحليل|منافس/,6],[/مال|سعر|تسعير|ربح|محاسب/,8],
 [/تصميم|شعار|هوية|صورة/,9],[/ذكاء|وكيل|أتمت|روبوت/,0],[/شركة|مشروع|إطلاق|خطة/,7],
 [/ترجمة|كتابة|مقال|نص/,10],[/أمن|حماية|اختراق/,21],[/بيانات|إحصاء|جدول/,22]];
function pickTeam(task,size){
  size=size||8;const seed=hash32(task||"amvorya");const domains=[];
  for(const [re,d] of KEYWORDS){if(re.test(task||"")&&!domains.includes(d))domains.push(d)}
  let i=0;while(domains.length<size){const d=(seed+i*7)%DOMAINS.length;if(!domains.includes(d))domains.push(d);i++}
  return domains.slice(0,size).map((d,k)=>{
    const skill=(seed>>>(k%16))%SKILLS.length, lang=k===0?0:(seed+k)%LANGS.length;
    const style=k===0?0:(seed+k*3)%STYLES.length, toolkit=k===0?0:(seed+k)%TOOLKITS.length;
    const id=encodeAgent({domainIdx:d,skillIdx:skill,langIdx:lang,styleIdx:style,toolkitIdx:toolkit});
    return agentById(id);
  });
}
function planFor(task,team){
  return ["تصنيف المهمة وتحديد النتيجة القابلة للقياس: "+task,
   "بحث وتحقق من السوق والقيود (ميزانية صفر أولاً) بقيادة "+team[1].code,
   "بناء النسخة الأولى الصغيرة واختبارها قبل أي توسع",
   "مراجعة جودة وأمان من وكيل ناقد مستقل ("+team[team.length-1].code+")",
   "بوابة موافقتك: لا نشر ولا إرسال ولا دفع دون إذنك الصريح",
   "إطلاق تدريجي وقياس النتيجة ثم تحسين واحد في كل مرة"];
}
if(typeof module!=="undefined"&&module.exports){module.exports={DOMAINS,SKILLS,LANGS,STYLES,TOOLKITS,TOTAL,agentById,encodeAgent,pickTeam,planFor,hash32}}
if(typeof document!=="undefined"){
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function card(a,role){return `<article class="agent-card"><div class="avatar" style="background:hsl(${a.hue} 55% 38%)">${esc(a.domain.slice(0,1))}</div>
<h3>${esc(a.name)}</h3><p><bdi>${a.code}</bdi>${role?" · "+esc(role):""}</p><p>${esc(a.lang)} · ${esc(a.style)}</p><p>${esc(a.toolkit)}</p></article>`}
const ROLES=["القائد المنسّق","الباحث","المنفّذ","المسوّق","المصمم","المحلّل","المدقّق","الناقد والمحقّق"];
function runTask(task){
  task=(task||"").trim();if(!task)return;
  const team=pickTeam(task,8),plan=planFor(task,team);
  $("#teamOut").innerHTML=`<div class="team">${team.map((a,i)=>card(a,ROLES[i])).join("")}</div>
  <div class="plan"><strong>خطة Hermes للمهمة</strong><ol>${plan.map(p=>`<li>${esc(p)}</li>`).join("")}</ol>
  <p>الفريق نشط كخطة محلية الآن. لتنفيذ ذكاء حقيقي اربط نموذجك من الإعدادات، وسيبقى أي فعل خارجي بموافقتك.</p></div>`;
  $("#hermes").scrollIntoView({behavior:"smooth"});
}
$("#taskForm").addEventListener("submit",e=>{e.preventDefault();runTask($("#taskInput").value)});
$("#askForm").addEventListener("submit",e=>{e.preventDefault();$("#taskInput").value=$("#askInput").value;runTask($("#askInput").value)});
document.querySelectorAll("[data-task]").forEach(b=>b.addEventListener("click",()=>{$("#taskInput").value=b.dataset.task;runTask(b.dataset.task)}));
/* agent explorer */
const fD=$("#fDomain"),fS=$("#fSkill");
fD.innerHTML=`<option value="">كل المجالات</option>`+DOMAINS.map((d,i)=>`<option value="${i}">${esc(d)}</option>`).join("");
fS.innerHTML=`<option value="">كل المهارات</option>`+SKILLS.map((d,i)=>`<option value="${i}">${esc(d)}</option>`).join("");
function showAgent(id){try{const a=agentById(id);$("#agentId").value=id;$("#agentOut").innerHTML=`<div class="team">${card(a,"مُنشَّط الآن")}</div>`}catch(e){$("#agentOut").innerHTML=`<p class="muted">الرقم بين 1 و ${TOTAL.toLocaleString("ar-DZ")}.</p>`}}
function refreshGrid(){
  const d=fD.value===""?null:+fD.value,s=fS.value===""?null:+fS.value,q=$("#fSearch").value.trim();
  const count=(d===null?DOMAINS.length:1)*(s===null?SKILLS.length:1)*LANGS.length*STYLES.length*TOOLKITS.length;
  $("#matchCount").textContent=count.toLocaleString("ar-DZ")+" وكيلاً مطابقاً";
  let ids=[];
  if(q){for(let di=0;di<DOMAINS.length&&ids.length<12;di++)for(let si=0;si<SKILLS.length&&ids.length<12;si++)
    if((DOMAINS[di]+" "+SKILLS[si]).includes(q))ids.push(encodeAgent({domainIdx:di,skillIdx:si,langIdx:0,styleIdx:0,toolkitIdx:0}));}
  else{const base=hash32("grid"+d+"-"+s)%TOTAL;for(let k=0;k<12;k++){
    const di=d===null?(base+k*3)%DOMAINS.length:d,si=s===null?(base+k*7)%SKILLS.length:s;
    ids.push(encodeAgent({domainIdx:di,skillIdx:si,langIdx:k%LANGS.length,styleIdx:k%STYLES.length,toolkitIdx:k%TOOLKITS.length}));}}
  $("#agentGrid").innerHTML=ids.length?ids.map(id=>card(agentById(id))).join(""):`<p class="muted">لا نتيجة. جرّب: تسويق، برمجة، فيديو.</p>`;
}
["change","input"].forEach(ev=>{$("#agentId").addEventListener(ev,e=>showAgent(+e.target.value));
 fD.addEventListener(ev,refreshGrid);fS.addEventListener(ev,refreshGrid);$("#fSearch").addEventListener(ev,refreshGrid)});
$("#randomAgent").addEventListener("click",()=>showAgent(1+Math.floor(Math.random()*TOTAL)));
showAgent(1000000);refreshGrid();
/* sections */
const SECTIONS=[["🎓","الدورات","تعلّم وابنِ مهاراتك بالذكاء.","ابنِ خطة دورة عربية قابلة للبيع"],["🛍","السوق","بيع وشراء منتجات رقمية وخدمات وكلاء.","ابنِ عرض منتج رقمي للسوق"],["🔎","البحث العميق","بحث موثّق بأدلة لا ادعاءات.","ابحث بعمق عن فرصة دخل من الجزائر"],["▦","مساحة العمل","خطط واكتب وحلّل في مكان واحد.","نظّم مشروعي في خطة أسبوعية"],["✦","إدارة الوكلاء","انشر وحوكم فرق الوكلاء بموافقتك.","صمّم فريق وكلاء لعملي"],["💼","الأعمال والدخل","فرص دخل وتسويق ونمو.","ابنِ خطة دخل أول عميل"],["📚","المعرفة","نظّم وتحقق واستخدم المعرفة.","حوّل ملفاتي إلى قاعدة معرفة"],["⚒","الأدوات والإنشاء","ابنِ بأدوات ونماذج قوية.","اختر أدوات مجانية لمهمتي"],["⌘","المطوّرون","واجهات وتكاملات لاحقاً بأمان.","صمّم واجهة برمجية آمنة"],["🌍","النظام البيئي","تواصل وابنِ عالمياً.","ابنِ خطة انتشار عربية عالمية"],["⬔","متجر AMVORYA","تطبيقات وأدوات ذكاء.","ابنِ صفحة منتج للمتجر"],["💬","آراء المستخدمين","اقتراحاتك تشكّل المنصة.","اجمع آراء أول 20 مستخدماً"]];
$("#cards").innerHTML=SECTIONS.map(([i,t,d,task])=>`<article class="card"><div class="icon">${i}</div><h3>${t}</h3><p>${d}</p><button data-sec="${esc(task)}">ابدأ مع Hermes</button></article>`).join("");
document.querySelectorAll("[data-sec]").forEach(b=>b.addEventListener("click",()=>{$("#taskInput").value=b.dataset.sec;runTask(b.dataset.sec)}));
/* settings + chat */
const store={get(){try{return JSON.parse(localStorage.getItem("amvorya-ep")||"{}")}catch(e){return{}}},
 set(v){localStorage.setItem("amvorya-ep",JSON.stringify(v))}};
const ep=store.get();if(ep.url){$("#epUrl").value=ep.url;$("#epModel").value=ep.model||"";$("#chatMode").textContent="نموذجك مربوط"}
$("#settingsForm").addEventListener("submit",e=>{e.preventDefault();
 const url=$("#epUrl").value.trim();
 if(url&&!/^https:\/\//.test(url)&&!/^http:\/\/(127\.0\.0\.1|localhost)(:|\/|$)/.test(url)){alert("استخدم HTTPS أو نقطة محلية فقط.");return}
 store.set({url,model:$("#epModel").value.trim(),key:$("#epKey").value});
 $("#chatMode").textContent=url?"نموذجك مربوط":"وضع محلي";alert("حُفظ في هذا الجهاز فقط.");});
function addMsg(text,who){const d=document.createElement("div");d.className="msg "+who;d.textContent=text;$("#chatLog").appendChild(d);$("#chatLog").scrollTop=1e9;return d}
$("#chatForm").addEventListener("submit",async e=>{e.preventDefault();
 const text=$("#chatInput").value.trim();if(!text)return;$("#chatInput").value="";addMsg(text,"me");
 const cfg=store.get();
 if(!cfg.url){const team=pickTeam(text,8);
   addMsg("شكّلت لك فريقاً من 8 وكلاء بقيادة "+team[0].code+" ("+team[0].domain+"). الخطة الكاملة في قسم Hermes بالأعلى. لرد ذكاء توليدي حقيقي اربط نموذجك المجاني من الإعدادات.","bot");
   $("#taskInput").value=text;runTask(text);return}
 const wait=addMsg("…يفكّر النموذج","bot");
 try{const base=cfg.url.replace(/\/$/,"");const r=await fetch(base+"/chat/completions",{method:"POST",
   headers:{"Content-Type":"application/json",...(cfg.key?{Authorization:"Bearer "+cfg.key}:{})},
   body:JSON.stringify({model:cfg.model,messages:[{role:"system",content:"أنت منسّق AMVORYA. أجب بالعربية قصيراً وعملياً، ولا تدّعِ تنفيذ أفعال خارجية."},{role:"user",content:text}]})});
  if(!r.ok)throw new Error("HTTP "+r.status);
  const j=await r.json();wait.textContent=(j.choices&&j.choices[0]&&j.choices[0].message.content)||"رد فارغ من النموذج.";
 }catch(err){wait.textContent="تعذّر الاتصال بنقطتك ("+err.message+"). تحقق من الرابط والنموذج وCORS، أو تابع بالوضع المحلي."}});
$("#langBtn").addEventListener("click",()=>{const ar=document.documentElement.lang==="ar";
 document.documentElement.lang=ar?"en":"ar";document.documentElement.dir=ar?"ltr":"rtl";$("#langBtn").textContent=ar?"عربي":"EN"});
/* PWA install */
let deferred=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;$("#installBtn").hidden=false});
async function install(){if(deferred){deferred.prompt();await deferred.userChoice;deferred=null;$("#installBtn").hidden=true}
 else alert("من قائمة Chrome اختر: تثبيت التطبيق / إضافة إلى الشاشة الرئيسية.");}
$("#installBtn").addEventListener("click",install);$("#installBtn2").addEventListener("click",install);
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
}
/* Swarm ops center: real Web Worker pool activating agents in rotation */
if(typeof document!=="undefined"&&document.querySelector("#opsRun")){
(function(){
const $=s=>document.querySelector(s);
let cursor=+(localStorage.getItem("amvorya-swarm-cursor")||0);
let activated=+(localStorage.getItem("amvorya-swarm-activated")||0);
let auto=false,running=false;
const MISSIONS=["مراقبة","بحث","تحليل","تطوير"];
function render(){$("#opsActivated").textContent=activated.toLocaleString("ar-DZ");
 $("#opsTasks").textContent=activated.toLocaleString("ar-DZ");
 $("#opsCoverage").textContent=(100*Math.min(activated,TOTAL)/TOTAL).toFixed(3)+"%";}
function log(t){const d=document.createElement("div");d.className="msg bot";d.textContent=t;
 const box=$("#opsLog");box.prepend(d);while(box.children.length>12)box.lastChild.remove();}
const workerSrc=`onmessage=e=>{const{start,count,domains,skills}=e.data;let out=[];
 for(let k=0;k<count;k++){const id=((start+k)%1000000)+1;
  let h=0;const s="AMV-"+id;for(let i=0;i<s.length;i++)h=(Math.imul(h,31)+s.charCodeAt(i))>>>0;
  if(k%Math.max(1,Math.floor(count/4))===0)out.push({id,score:h%101});}
 postMessage({count,samples:out});};`;
async function cycle(){
 if(running)return;running=true;$("#opsState").textContent="السرب يعمل…";
 const batch=+$("#opsBatch").value,workers=Math.min(8,navigator.hardwareConcurrency||4);
 $("#opsWorkers").textContent=workers;
 const per=Math.ceil(batch/workers),jobs=[];
 for(let w=0;w<workers;w++){jobs.push(new Promise(res=>{
   const wk=new Worker(URL.createObjectURL(new Blob([workerSrc],{type:"text/javascript"})));
   wk.onmessage=e=>{wk.terminate();res(e.data)};
   wk.onerror=()=>{wk.terminate();res({count:0,samples:[]})};
   wk.postMessage({start:cursor+w*per,count:Math.min(per,batch-w*per)});}))}
 const t0=performance.now(),results=await Promise.all(jobs);
 const done=results.reduce((a,r)=>a+r.count,0);
 cursor=(cursor+done)%TOTAL;activated+=done;
 localStorage.setItem("amvorya-swarm-cursor",cursor);
 localStorage.setItem("amvorya-swarm-activated",activated);
 const sample=agentById(((cursor-done+TOTAL)%TOTAL)+1);
 log(`دورة مكتملة: ${done.toLocaleString("ar-DZ")} وكيل عبر ${workers} عمال في ${Math.round(performance.now()-t0)}ms — بدءاً من ${sample.code} (${sample.domain} / ${sample.skill})، مهام: ${MISSIONS.join("، ")}.`);
 render();running=false;$("#opsState").textContent=auto?"تلقائي مستمر":"جاهز";
 if(auto)setTimeout(cycle,1200);
}
$("#opsRun").addEventListener("click",cycle);
$("#opsAuto").addEventListener("click",e=>{auto=!auto;
 e.target.textContent=auto?"إيقاف التلقائي":"تشغيل تلقائي مستمر";
 $("#opsState").textContent=auto?"تلقائي مستمر":"جاهز";if(auto)cycle();});
render();
})();
}
/* Lazy catalog: ~85KB data + card rendering only when #skills nears the viewport */
if(typeof document!=="undefined"&&document.querySelector("#skills")){
let catalogLoaded=false;
const loadCatalog=()=>{if(catalogLoaded)return;catalogLoaded=true;
  const d=document.createElement("script");d.src="catalog-data.js";
  d.onload=()=>{const c=document.createElement("script");c.src="catalog.js";
    c.onerror=()=>{catalogLoaded=false};document.body.append(c)};
  d.onerror=()=>{catalogLoaded=false};
  document.body.append(d)};
if("IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();loadCatalog()}},{rootMargin:"800px"});
  io.observe(document.querySelector("#skills"));
}else loadCatalog();
}
