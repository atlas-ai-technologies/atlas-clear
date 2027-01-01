import {mountPortraitEditor,purgePhotos} from './portrait.mjs?v=volume-2';
import {toggleSelection,beginTestAttempt} from './selection.mjs?v=tests-1';
import {TESTS,PRICE,VERSION,QUESTIONNAIRE_REVISION,getTest,validateAnswers} from './catalog.mjs?v=lanes-1';
import {escapeHtml,reportMarkup,downloadableHtml,reportText} from './report-view.mjs?v=lanes-1';
function makeReceipt(){return {id:crypto.randomUUID(),token:Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('')};}
function createApp(){
 purgePhotos().catch(()=>{});
 const app=document.getElementById('app'),status=document.getElementById('status-message'),key='atlas-iranytu-v2';
 let state={screen:'home',testId:null,step:0,answers:{},receipts:{},report:null,preview:false},config={ready:false,preview:false,emailReady:false,price:PRICE},busy=false,portraitController=null,portraitEpoch=0;
 let apiBase=window.ATLAS_CONFIG?.apiBase||(['127.0.0.1','localhost'].includes(location.hostname)?location.origin:'');
 try{const u=apiBase?new URL(apiBase):null;if(u&&u.protocol!=='https:'&&!['127.0.0.1','localhost'].includes(u.hostname))apiBase='';}catch{apiBase='';}
 try{const saved=JSON.parse(sessionStorage.getItem(key));if(saved&&saved.version===VERSION){const previous=saved.state||{};state=saved.revision===QUESTIONNAIRE_REVISION?{...state,...previous,report:null}:{...state,receipts:previous.receipts||{},currentReceipt:previous.currentReceipt||null};}}catch{}
 const e=escapeHtml,t=()=>getTest(state.testId),save=()=>{try{sessionStorage.setItem(key,JSON.stringify({version:VERSION,revision:QUESTIONNAIRE_REVISION,state:{...state,report:null}}));}catch{}};
 const say=message=>{status.textContent=message;};
 const notice=()=>config.preview?'<p class="availability">Belső bemutató · nincs valódi fizetés</p>':!config.ready?'<p class="availability">Az új tesztváltozat kipróbálható. A kiértékelések vásárlása még nem aktív, most nem történik terhelés.</p>':'';
 async function api(path,body,receipt){
  if(!apiBase)throw new Error('A fizetés még nincs bekapcsolva. Nem történt terhelés.');
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
  try{const r=await fetch(apiBase.replace(/\/$/,'')+path,{method:body?'POST':'GET',headers:{...(body?{'Content-Type':'application/json'}:{}),...(receipt?{Authorization:'Bearer '+receipt.token}:{})},body:body?JSON.stringify(body):undefined,signal:controller.signal,credentials:'omit',cache:'no-store'});let d;try{d=await r.json();}catch{throw new Error('A szolgáltatás válasza most nem olvasható.');}if(!r.ok)throw new Error(d.error||'A kérés most nem teljesíthető.');return d;}finally{clearTimeout(timer);}
 }
 function render(){
  portraitEpoch++;portraitController?.dispose();portraitController=null;
  document.body.dataset.mood=state.testId||'';
  if(state.screen==='home')home();
  if(state.screen==='intro')intro();
  if(state.screen==='question')question();
  if(state.screen==='paywall')paywall();
  if(state.screen==='report')result();
  save();
 }
 function testCard(test){return `<article class="card" data-family="${e(test.family)}"><div class="icon" aria-hidden="true">${test.icon}</div><span class="eyebrow">${e(test.category)}</span><h3>${e(test.name)}</h3><p>${e(test.description)}</p><div class="meta"><span>10 kérdés · 490 Ft / kiértékelés</span></div><div class="card-actions"><button class="primary" data-action="intro" data-test="${test.id}">Megnézem a tesztet</button><button class="quiet" data-action="share" data-test="${test.id}">Megosztom</button>${test.id==='aura'?'<a class="atlas-link" href="portrait-example.html">Auraportré kipróbálása</a>':''}</div></article>`;}
 function home(){
  app.innerHTML=`<section class="hero"><div><span class="eyebrow">ATLAS TECH · Egy kis idő önmagadra</span><h1>Fedezd fel,<br><em>mi rejlik benned.</em></h1><p>Két világ. Négy különböző teszt.<br>Válaszolj a saját tempódban, és kérj részletes, személyre szabott visszajelzést.</p><div class="hero-facts"><span>10 kérdés / teszt</span><span>1–2 válasz / kérdés</span><span>490 Ft / kiértékelés</span></div>${notice()}</div><figure class="human-scene"><div class="figure-halo" aria-hidden="true"></div><img class="human-figure" src="atlas-flaming-aura.png" width="1254" height="1254" alt="Lebegő férfialak sokszínű lángaurában, a homlokán és a tenyereiben zárt fényháromszöggel összekötött szemekkel." fetchpriority="high"><figcaption>ATLAS TECH · BELSŐ IRÁNYTŰ</figcaption></figure></section><nav class="test-lane-nav" aria-label="Tesztvilágok"><a href="#grounded-tests">Pszichológiai szemlélet</a><a href="#mystical-tests">Misztikus önismeret</a></nav>${[['grounded','grounded-tests','Megfigyelés és önismeret','Két pszichológiai szemléletű, saját kérdéssor. Konkrét tapasztalatok és árnyalt visszajelzés.'],['mystical','mystical-tests','Szimbólumok és belső képek','Két misztikus hangulatú játék. Képzeletbeli utazás, belső szereplők és saját lángaura.']].map(([family,id,title,description])=>`<section class="test-family" data-family="${family}" id="${id}"><div class="sectiontitle"><h2>${title}</h2><span>2 teszt · 10–10 kérdés</span></div><p class="family-description">${description}</p><div class="cards">${TESTS.filter(test=>test.family===family).map(testCard).join('')}</div></section>`).join('')}<section class="how-it-works"><h2>Így működik</h2><div class="steps"><div><h3>Válassz és válaszolj</h3><p>A kérdések kitöltése díjmentes. Kérdésenként egy vagy két választ jelölhetsz.</p></div><div><h3>Kérd a kiértékelést</h3><p>Egy teszt részletes eredménye egyszeri 490 Ft. Nincs előfizetés.</p></div><div><h3>Vidd magaddal</h3><p>Sikeres fizetés után megnyithatod és letöltheted. A dokumentum nyomtatható, PDF-ként is menthető. Az aurateszt után külön +490 Ft-ért fotós auraportré is kérhető, saját képpel és rövid összefoglalóval.</p></div></div></section><section class="faq"><h2>Amit érdemes tudnod</h2><details><summary>Mit kapok a kiértékelésben?</summary><p>Részletes értelmezést, a választásaidhoz kapcsolódó példákat, erősségeket, figyelmi szempontokat és három kipróbálható tanácsot. Az auratesztnél a kapott színkeverékből lobogó, szimbolikus auraképet is. Külön választható extra a saját fotós auraportré +490 Ft/kép áron, vízjeles előnézettel, külön fizetés után letölthető PNG-vel. <a href="portrait-example.html">Kipróbálom a fiktív portré-bemutatót</a>.</p></details><details><summary>Ez pszichológiai diagnózis?</summary><p>Nem. Saját összeállítású önismereti kérdéssorok, nem validált pszichológiai mérőeszközök. Az aurateszt szimbolikus, szórakoztató játék.</p></details><details><summary>Biztosan csak egyszer fizetek?</summary><p>Egy kiválasztott teszt kiértékelése 490 Ft. Nincs ismétlődő díj vagy előfizetés. A megvásárolt eredmény 30 napig érhető el online, a letöltött dokumentumot megtarthatod.</p></details></section><p class="note">A válaszok a kitöltés alatt ebben a böngészőlapban maradnak. A fizetési folyamat indításakor, a jóváhagyásoddal kerülnek a kiértékelést készítő szerverre. Nem használjuk őket reklámcélzásra.</p>`;
 }
 function intro(){
  const test=t();if(!test){state.screen='home';return home();}
  app.innerHTML=`<section class="panel"><button class="quiet" data-action="home">Vissza a tesztekhez</button><p class="eyebrow">${e(test.category)}</p><h1>${e(test.name)}</h1><p class="lead">${e(test.description)}</p><p class="test-method-note">${e(test.methodNote)}</p><p>${e(test.instructions)}</p>${(test.references||[]).length?`<p class="small-note">Modellháttér: ${test.references.map(ref=>`<a href="${e(ref.url)}" target="_blank" rel="noopener">${e(ref.title)}</a>`).join(' · ')}</p>`:''}<div class="intro-points"><p><b>10 kérdés, körülbelül 3–4 perc.</b> Minden kérdésnél egy vagy két választ jelölhetsz.</p><p><b>A kitöltés díjmentes.</b> A részletes kiértékelés egyszeri <b>490 Ft</b>, sikeres PayPal-fizetés után nyílik meg.</p><p>A magasabb arány nem jobb vagy rosszabb eredmény. A saját tapasztalatodhoz illő válaszokat keresd.</p></div>${notice()}<div class="actions"><button class="primary" data-action="start" data-test="${test.id}">Elkezdem a tesztet</button><button class="quiet" data-action="share" data-test="${test.id}">Megosztom</button></div></section>`;
 }
 function question(){
  const test=t();if(!test){state.screen='home';return home();}state.step=Math.max(0,Math.min(state.step,9));
  const q=test.questions[state.step],selected=state.answers[q.id]||[];
  app.innerHTML=`<section class="panel"><div class="topline"><button class="quiet" data-action="leave">Tesztlista</button><span>${state.step+1} / 10 kérdés</span></div><div class="progress" role="progressbar" aria-label="Haladás" aria-valuenow="${state.step+1}" aria-valuemin="0" aria-valuemax="10"><div style="width:${(state.step+1)*10}%"></div></div><p class="eyebrow">${e(test.name)}</p><h2 id="question-title" tabindex="-1">${e(q.text)}</h2><p id="choice-help">${e(test.instructions||'Válassz egy vagy két választ, amely most leginkább illik hozzád.')}</p><fieldset class="answers" aria-describedby="choice-help"><legend class="sr-only">${e(q.text)}</legend>${q.options.map(o=>`<label class="answer ${selected.includes(o.id)?'selected':''}"><input type="checkbox" name="answer" value="${o.id}" ${selected.includes(o.id)?'checked':''} ${selected.length===2&&!selected.includes(o.id)?'disabled':''}><span>${e(o.text)}</span></label>`).join('')}</fieldset><p class="selection-count" aria-live="polite">${selected.length} / 2 válasz kijelölve</p><div class="actions"><button class="quiet" data-action="back" ${state.step===0?'disabled':''}>Előző kérdés</button><button class="primary" data-action="next" ${selected.length?'':'disabled'}>${state.step===9?'Befejezem a kitöltést':'Tovább'}</button></div><p class="small-note">A részletes kiértékelés díja: 490 Ft. A fizetés a kitöltés után következik.</p></section>`;
 }
 function paywall(){
  const test=t();if(!test){state.screen='home';return home();}try{validateAnswers(test.id,state.answers);}catch{state.screen='question';return question();}
  app.innerHTML=`<section class="panel"><button class="quiet" data-action="review">Átnézem a válaszaimat</button><p class="eyebrow">A kitöltés elkészült</p><h1>Egy új nézőpont,<br><em>csak neked.</em></h1><p><b>${e(test.name)}</b>: mind a tíz kérdésre válaszoltál. A részletes kiértékelést sikeres fizetés után nyitjuk meg.</p><div class="checkout-box"><div class="checkout-price"><strong>490 Ft</strong><span>Egyszeri díj · egy teszt kiértékelése</span></div><ul><li>Részletes visszajelzés a konkrét választásaidra</li><li>Erősségek, figyelmi szempontok és gyakorlati tanácsok</li><li>Letölthető, nyomtatható dokumentum</li>${test.id==='aura'?'<li>A válaszaid színeiből felépülő, lobogó aurakép</li>':''}<li>30 napos online hozzáférés, előfizetés nélkül</li></ul>${config.ready?`<label class="consent"><input type="checkbox" id="terms-consent"><span>Elolvastam és elfogadom a <a href="${e(config.termsUrl)}" target="_blank" rel="noopener">vásárlási feltételeket</a>, és kérem a digitális kiértékelés azonnali elkészítését.</span></label><label class="consent"><input type="checkbox" id="data-consent"><span>Hozzájárulok, hogy a megjelölt válaszaimból elkészüljön a kiértékelés, és az adataim az <a href="${e(config.privacyUrl)}" target="_blank" rel="noopener">adatkezelési tájékoztató</a> szerint legfeljebb 30 napig megmaradjanak.</span></label>${config.emailReady?'<label class="email-label">E-mailes kézbesítés (nem kötelező)<input type="email" id="checkout-email" autocomplete="email" maxlength="254" placeholder="E-mail-címed"></label><p class="small-note">Ha megadod, a megvásárolt kiértékelést erre a címre is elküldjük. Nem iratkozol fel hírlevélre.</p>':''}<button class="primary full" data-action="pay" ${busy?'disabled':''}>${busy?'Kapcsolódás…':'Fizetés PayPallal · 490 Ft'}</button>${config.sandbox?'<p class="availability">PayPal tesztkörnyezet. Nem valódi fizetés.</p>':''}`:config.preview?'<p class="availability">Belső bemutató. A megtekintéshez nem tartozik fizetés.</p><button class="primary full" data-action="preview">Belső kiértékelés megtekintése</button>':'<p class="availability">A fizetés még nem aktív. Nem történt terhelés. A vásárlás megnyitása után itt kérheted majd a részletes kiértékelést.</p><button class="primary full" disabled>Fizetés hamarosan</button>'}</div><p class="note">Önismereti visszajelzés, nem pszichológiai diagnózis. Az aurateszt szimbolikus játék.</p><button class="quiet" data-action="home">Másik tesztet választok</button></section>`;
 }
 function result(){
  if(!state.report){state.screen='home';return home();}
  app.innerHTML=`<div class="report-toolbar no-print"><button class="quiet" data-action="home">Vissza a tesztekhez</button><span>${state.preview?'Belső bemutató – nem fizetett eredmény':'A kiértékelésed elkészült'}</span></div>${reportMarkup(state.report)}<div class="report-tools no-print"><button class="primary" data-action="download">Dokumentum letöltése</button><button class="quiet" data-action="text">Szöveges változat</button><button class="quiet" data-action="print">Nyomtatás / PDF</button>${config.emailReady&&!state.preview?'<button class="quiet" data-action="email-form">E-mailben kérem</button>':''}</div><div id="email-form"></div><p class="small-note no-print">A dokumentum HTML-formátumú: böngészőben megnyitható, internet nélkül is olvasható. PDF-hez válaszd a nyomtatásnál a Mentés PDF-ként lehetőséget.</p>`;
  if(state.report.testId==='aura'){
   const container=document.createElement('div');container.id='portrait-addon';app.append(container);
   const epoch=portraitEpoch,capture=!!state.capturePortrait;state.capturePortrait=false;
   mountPortraitEditor({container,report:state.report,baseReceipt:state.preview?null:state.currentReceipt,config,api,resumeReceipt:state.portraitReceipt||null,captureOnResume:capture,onReceipt:receipt=>{state.portraitReceipt=receipt;state.receipts[receipt.id]=receipt;save();}}).then(controller=>{if(epoch!==portraitEpoch)controller.dispose();else portraitController=controller;}).catch(error=>say(error.message));
  }

 }
 function setTestUrl(id){const url=new URL(location.href);for(const key of ['receipt','cancel','portrait_receipt','portrait_cancel'])url.searchParams.delete(key);if(id)url.searchParams.set('test',id);else url.searchParams.delete('test');history.replaceState(null,'',url.pathname+url.search+url.hash);}
 function go(screen){state.screen=screen;say('');render();window.scrollTo({top:0,behavior:'instant'});app.querySelector('h1,h2')?.focus({preventScroll:true});}
 async function share(id){
  const u=new URL(location.href);u.search='';u.hash='';if(id)u.searchParams.set('test',id);const test=getTest(id),data={title:test?.name||'Belső Iránytű · ATLAS TECH',text:'Négy rövid önismereti és játékos teszt. 10 kérdés, részletes kiértékelés 490 Ft-ért.',url:u.href};
  try{if(navigator.share){await navigator.share(data);}else if(navigator.clipboard){await navigator.clipboard.writeText(u.href);say('A megosztható linket a vágólapra másoltam.');}else{say('Megosztható link: '+u.href);}}catch(error){if(error.name!=='AbortError')say('A megosztható link: '+u.href);}
 }
 function download(content,type,filename){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
 async function pay(){
  if(busy||!config.ready)return;
  if(!document.getElementById('terms-consent')?.checked||!document.getElementById('data-consent')?.checked){say('A folytatáshoz kérjük, olvasd el és jelöld a két hozzájárulást.');return;}
  const email=document.getElementById('checkout-email')?.value.trim()||'';
  if(email&&!document.getElementById('checkout-email').checkValidity()){say('Kérjük, adj meg egy érvényes e-mail-címet.');return;}
  busy=true;say('Biztonságos fizetési oldal megnyitása…');
  let receipt=state.currentReceipt;if(!receipt){receipt=makeReceipt();state.currentReceipt=receipt;state.receipts[receipt.id]=receipt;save();}
  try{const d=await api('/api/checkout',{id:receipt.id,testId:state.testId,answers:state.answers,email,consent:true},receipt);if(d.paid)return await restore(receipt.id);const approval=new URL(d.approvalUrl);if(approval.protocol!=='https:'||!['www.paypal.com','www.sandbox.paypal.com'].includes(approval.hostname))throw new Error('Nem nyílt meg érvényes PayPal-fizetési oldal.');location.assign(approval.href);}catch(error){say(error.message);}finally{busy=false;}
 }
 async function restore(id){
  const receipt=state.receipts[id];if(!receipt){state.screen='home';render();say('Ezen a böngészőlapon nem található a rendelés hozzáférési kódja. Ha kértél e-mailes kézbesítést, ellenőrizd a leveleidet. Újabb fizetés helyett keresd az ügyfélszolgálatot a rendeléseddel.');return;}
  say('A fizetés ellenőrzése…');
  try{const d=await api('/api/capture',{id},receipt);state.currentReceipt=receipt;state.report=d.report;state.preview=false;go('report');if(d.emailStatus==='sent')say('A kiértékelést e-mailben is elküldtük.');if(d.emailStatus==='retry')say('A kiértékelés letölthető. Az e-mailes küldést most újra kell próbálni.');history.replaceState(null,'',location.pathname);}catch(error){state.screen='paywall';render();say(error.message+' Újabb fizetés helyett válaszd a fizetés ellenőrzését.');const button=document.createElement('button');button.className='quiet';button.textContent='Fizetés ellenőrzése újra';button.addEventListener('click',()=>restore(id));app.append(button);}
 }

 async function restorePortrait(id,capture){
  const receipt=state.receipts[id],parent=receipt&&state.receipts[receipt.parentId];
  if(!receipt||receipt.kind!=='portrait'||!parent){go('home');say('Ezen a böngészőlapon nem található az auraportré hozzáférési kódja. Újabb fizetés helyett keresd az ügyfélszolgálatot.');return;}
  try{const d=await api('/api/report',{id:parent.id},parent);state.currentReceipt=parent;state.portraitReceipt=receipt;state.capturePortrait=capture;state.report=d.report;state.preview=false;go('report');history.replaceState(null,'',location.pathname);if(!capture)say('Az auraportré fizetését megszakítottad. Nem történt új feloldás.');}
  catch(error){go('home');say(error.message);}
 }

 app.addEventListener('change',event=>{
  if(event.target.name!=='answer')return;
  const questionId=t().questions[state.step].id,id=event.target.value;state.answers[questionId]=toggleSelection(state.answers[questionId]||[],id);render();app.querySelector(`input[name="answer"][value="${id}"]`)?.focus();
 });
 app.addEventListener('click',async event=>{
  const button=event.target.closest('[data-action]');if(!button||button.disabled)return;
  const action=button.dataset.action;
  if(action==='home'){state.testId=null;setTestUrl(null);go('home');}
  if(action==='intro'){if(!getTest(button.dataset.test))return;state.testId=button.dataset.test;setTestUrl(state.testId);go('intro');}
  if(action==='start'){try{state={...state,...beginTestAttempt(button.dataset.test,TESTS)};setTestUrl(state.testId);go('question');}catch{state.testId=null;setTestUrl(null);go('home');say('Válassz tesztet a listából.');}}
  if(action==='leave'){state.testId=null;setTestUrl(null);go('home');}
  if(action==='back'){state.step=Math.max(0,state.step-1);go('question');}
  if(action==='next'){if(!(state.answers[t().questions[state.step].id]||[]).length)return;if(state.step<9){state.step++;go('question');}else go('paywall');}
  if(action==='review'){state.step=0;state.currentReceipt=null;go('question');}
  if(action==='share')await share(button.dataset.test);
  if(action==='pay')await pay();
  if(action==='preview'){try{const d=await api('/api/preview',{testId:state.testId,answers:state.answers});state.report=d.report;state.preview=true;go('report');}catch(error){say(error.message);}}
  if(action==='download'&&state.report)download(downloadableHtml(state.report),'text/html;charset=utf-8','belso-iranytu-eredmeny.html');
  if(action==='text'&&state.report)download(reportText(state.report),'text/plain;charset=utf-8','belso-iranytu-eredmeny.txt');
  if(action==='print')window.print();
  if(action==='email-form')document.getElementById('email-form').innerHTML='<label class="email-label">Hová küldjük a megvásárolt kiértékelést?<input id="result-email" type="email" autocomplete="email" maxlength="254"></label><button class="primary" data-action="send-email">Kiértékelés küldése</button>';
  if(action==='send-email'){const field=document.getElementById('result-email');if(!field?.value||!field.checkValidity()){say('Kérjük, adj meg érvényes e-mail-címet.');return;}try{button.disabled=true;await api('/api/email',{id:state.currentReceipt.id,email:field.value.trim()},state.currentReceipt);say('A kiértékelést elküldtük a megadott címre.');}catch(error){say(error.message);button.disabled=false;}}
 });
 document.querySelectorAll('[data-share-site]').forEach(button=>button.addEventListener('click',()=>share()));
 (async()=>{
  if(apiBase){try{config=await api('/api/config');}catch{config={...config,ready:false};}}
  const params=new URLSearchParams(location.search),receipt=params.get('receipt'),cancel=params.get('cancel'),test=params.get('test');
  const portraitReceipt=params.get('portrait_receipt'),portraitCancel=params.get('portrait_cancel');
  if(portraitReceipt||portraitCancel){render();await restorePortrait(portraitReceipt||portraitCancel,!!portraitReceipt);return;}
  if(receipt){render();await restore(receipt);return;}
  if(cancel&&state.currentReceipt){state.screen='paywall';render();say('A fizetést megszakítottad. Nem nyitottunk meg kiértékelést.');return;}
  if(test&&getTest(test)){state.testId=test;state.screen='intro';}
  if(state.screen==='report')state.screen='home';
  render();
 })();
}
createApp();
