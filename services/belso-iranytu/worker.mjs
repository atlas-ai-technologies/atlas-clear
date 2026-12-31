import {validateAnswers,VERSION} from '../../portfolio/apps/belso-iranytu/catalog.mjs';
import {generateReport} from './report-engine.mjs';
import {downloadableHtml,reportText} from '../../portfolio/apps/belso-iranytu/report-view.mjs';
export function publicConfig(env,request){
 const url=new URL(request.url),preview=env.ALLOW_LOCAL_PREVIEW==='true'&&['127.0.0.1','localhost'].includes(url.hostname);
 const required=['PAYPAL_CLIENT_ID','PAYPAL_CLIENT_SECRET','PAYPAL_MERCHANT_ID','PAYPAL_WEBHOOK_ID','FRONTEND_URL','SELLER_NAME','SELLER_ADDRESS','SELLER_EMAIL','TERMS_URL','PRIVACY_URL'];
 const safeUrl=value=>{try{return new URL(value).protocol==='https:';}catch{return false;}};
 const ready=[env.FRONTEND_URL,env.TERMS_URL,env.PRIVACY_URL].every(safeUrl)&&env.PAYMENTS_ENABLED==='true'&&env.LEGAL_APPROVED==='true'&&!!env.DB&&required.every(k=>!!env[k])&&['live','sandbox'].includes(env.PAYPAL_ENV);
 return {price:{value:'490',currency:'HUF',label:'490 Ft'},portraitPrice:{value:'490',currency:'HUF',label:'+490 Ft / kép'},portraitReady:ready,ready,preview,sandbox:env.PAYPAL_ENV==='sandbox',emailReady:!!(env.RESEND_API_KEY&&env.EMAIL_FROM),seller:ready?{name:env.SELLER_NAME,email:env.SELLER_EMAIL,address:env.SELLER_ADDRESS}:null,termsUrl:ready?env.TERMS_URL:null,privacyUrl:ready?env.PRIVACY_URL:null};
}
export class ApiError extends Error{constructor(status,message){super(message);this.status=status;}}
export async function readJson(request,limit=16384){
 if(!request.headers.get('content-type')?.includes('application/json'))throw new ApiError(415,'JSON formátum szükséges.');
 const reader=request.body?.getReader();if(!reader)throw new ApiError(400,'Hiányzó adatok.');let total=0,parts=[];for(;;){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>limit){await reader.cancel();throw new ApiError(413,'Túl nagy kérés.');}parts.push(value);}const all=new Uint8Array(total);let at=0;for(const p of parts){all.set(p,at);at+=p.length;}try{return JSON.parse(new TextDecoder().decode(all));}catch{throw new ApiError(400,'Érvénytelen JSON.');}
}
export async function tokenHash(token){if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token))throw new ApiError(401,'Hiányzó vagy érvénytelen hozzáférési kód.');return [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token)))].map(v=>v.toString(16).padStart(2,'0')).join('');}
export function bearer(request){return (request.headers.get('authorization')||'').replace(/^Bearer /,'');}
export function validId(id){return typeof id==='string'&&/^[a-f0-9-]{36}$/.test(id);}
export function emailValid(email){return typeof email==='string'&&email.length<=254&&/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)&&!/[\r\n]/.test(email);}
export function validatePaidOrder(order,row,merchantId){
 const unit=order?.purchase_units?.[0],captures=unit?.payments?.captures||[];
 if(order?.id!==row.providerId||order?.status!=='COMPLETED'||order?.purchase_units?.length!==1||unit.custom_id!==row.id||unit.payee?.merchant_id!==merchantId||unit.amount?.currency_code!=='HUF'||unit.amount?.value!=='490'||captures.length!==1)throw new ApiError(402,'A fizetést még nem sikerült igazolni.');
 const capture=captures[0];if(capture.status!=='COMPLETED'||capture.amount?.currency_code!=='HUF'||capture.amount?.value!=='490'||!capture.id)throw new ApiError(402,'A fizetés még nem lezárt. A kiértékelést csak sikeres fizetés után nyitjuk meg.');
 return capture.id;
}
export class PayPalClient{
 constructor(env,fetcher=fetch){this.env=env;this.fetcher=fetcher;this.base=env.PAYPAL_ENV==='live'?'https://api-m.paypal.com':'https://api-m.sandbox.paypal.com';}
 async call(path,{method='GET',body,idempotency}={}){
  const tokenRes=await this.fetcher(this.base+'/v1/oauth2/token',{method:'POST',headers:{Authorization:'Basic '+btoa(this.env.PAYPAL_CLIENT_ID+':'+this.env.PAYPAL_CLIENT_SECRET),'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=client_credentials'});
  if(!tokenRes.ok)throw new ApiError(503,'A fizetési szolgáltató most nem érhető el. Nem nyitottunk meg kiértékelést.');
  const auth=await tokenRes.json(),headers={Authorization:'Bearer '+auth.access_token,'Content-Type':'application/json',Prefer:'return=representation'};if(idempotency)headers['PayPal-Request-Id']=idempotency;
  const r=await this.fetcher(this.base+path,{method,headers,body:body?JSON.stringify(body):undefined});
  if(!r.ok)throw new ApiError(503,'A fizetés ellenőrzése most nem fejeződött be. Újabb fizetés helyett próbáld meg újra az ellenőrzést.');
  return r.json();
 }
 async create(row){
  const base=new URL(this.env.FRONTEND_URL);if(base.protocol!=='https:')throw new ApiError(503,'A fizetés még nincs beállítva.');
  const success=new URL(base);success.searchParams.set(row.kind==='portrait'?'portrait_receipt':'receipt',row.id);const cancel=new URL(base);cancel.searchParams.set(row.kind==='portrait'?'portrait_cancel':'cancel',row.id);
  const order=await this.call('/v2/checkout/orders',{method:'POST',idempotency:row.id+'-create',body:{intent:'CAPTURE',purchase_units:[{custom_id:row.id,invoice_id:row.id,description:row.kind==='portrait'?'Belső Iránytű – auraportré egy fotóhoz':'Belső Iránytű – egy teszt részletes kiértékelése',amount:{currency_code:'HUF',value:'490'},payee:{merchant_id:this.env.PAYPAL_MERCHANT_ID}}],payment_source:{paypal:{experience_context:{brand_name:'ATLAS TECH',user_action:'PAY_NOW',shipping_preference:'NO_SHIPPING',return_url:success.href,cancel_url:cancel.href}}}}});
  const approval=order.links?.find(l=>['payer-action','approve'].includes(l.rel))?.href;let parsed;try{parsed=new URL(approval);}catch{throw new ApiError(503,'Nem jött létre a fizetési oldal.');}
  const host=this.env.PAYPAL_ENV==='live'?'www.paypal.com':'www.sandbox.paypal.com';if(parsed.protocol!=='https:'||parsed.hostname!==host||!order.id)throw new ApiError(503,'Érvénytelen fizetési cél.');
  return {id:order.id,approval:parsed.href};
 }
 get(id){return this.call('/v2/checkout/orders/'+encodeURIComponent(id));}
 async capture(id,receipt){const r=await this.call('/v2/checkout/orders/'+encodeURIComponent(id)+'/capture',{method:'POST',idempotency:receipt+'-capture',body:{}});return r;}
 async verifyWebhook(request,event){
  const headers=['paypal-auth-algo','paypal-cert-url','paypal-transmission-id','paypal-transmission-sig','paypal-transmission-time'];if(headers.some(h=>!request.headers.get(h)))return false;
  const r=await this.call('/v1/notifications/verify-webhook-signature',{method:'POST',body:{auth_algo:request.headers.get(headers[0]),cert_url:request.headers.get(headers[1]),transmission_id:request.headers.get(headers[2]),transmission_sig:request.headers.get(headers[3]),transmission_time:request.headers.get(headers[4]),webhook_id:this.env.PAYPAL_WEBHOOK_ID,webhook_event:event}});
  return r.verification_status==='SUCCESS';
 }
}
export class D1Store{
 constructor(db){this.db=db;}
 unpack(row){return row?{...JSON.parse(row.data),_rev:row.revision}:null;}
 async get(id){return this.unpack(await this.db.prepare('SELECT data, revision FROM assessments WHERE id = ?').bind(id).first());}
 async insert(row){await this.db.prepare('INSERT OR IGNORE INTO assessments (id, provider_id, capture_id, data, expires_at) VALUES (?, ?, ?, ?, ?)').bind(row.id,row.providerId||null,row.captureId||null,JSON.stringify(row),row.expiresAt).run();}
 async save(row){const expected=row._rev??0,next={...row};delete next._rev;const r=await this.db.prepare('UPDATE assessments SET provider_id = ?, capture_id = ?, data = ?, expires_at = ?, revision = revision + 1 WHERE id = ? AND revision = ?').bind(row.providerId||null,row.captureId||null,JSON.stringify(next),row.expiresAt,row.id,expected).run();if(r.meta.changes!==1)throw new ApiError(409,'A rendelés állapota közben megváltozott. Kérjük, ellenőrizd újra.');row._rev=expected+1;}
 async byProvider(id){return this.unpack(await this.db.prepare('SELECT data, revision FROM assessments WHERE provider_id = ?').bind(id).first());}
 async byCapture(id){return this.unpack(await this.db.prepare('SELECT data, revision FROM assessments WHERE capture_id = ?').bind(id).first());}
 async allowed(key,limit,now){const slot=Math.floor(now/3600000),k=key+':'+slot;await this.db.prepare('INSERT INTO request_limits (key, count, expires_at) VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET count = count + 1').bind(k,(slot+2)*3600000).run();const r=await this.db.prepare('SELECT count FROM request_limits WHERE key = ?').bind(k).first();return r.count<=limit;}
 async eventSeen(id){return !!(await this.db.prepare('SELECT id FROM webhook_events WHERE id = ?').bind(id).first());}
 async eventDone(id,now){await this.db.prepare('INSERT OR IGNORE INTO webhook_events (id, created_at) VALUES (?, ?)').bind(id,now).run();}
 async cleanup(now){await this.db.batch([this.db.prepare('DELETE FROM assessments WHERE expires_at < ?').bind(now),this.db.prepare('DELETE FROM request_limits WHERE expires_at < ?').bind(now),this.db.prepare('DELETE FROM webhook_events WHERE created_at < ?').bind(now-30*86400000)]);}
}
export async function deliverEmail(row,env,store,fetcher=fetch){
 if(!row.email||row.emailSent)return row;
 if(!env.RESEND_API_KEY||!env.EMAIL_FROM)throw new ApiError(503,'Az e-mailes kézbesítés még nincs beállítva. A kiértékelést továbbra is letöltheted.');
 const report=generateReport(row.testId,row.answers,{date:new Date(row.createdAt).toISOString().slice(0,10)}),html=downloadableHtml(report),bytes=new TextEncoder().encode(html),content=btoa(Array.from(bytes,b=>String.fromCharCode(b)).join(''));
 const r=await fetcher('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':row.id+'-report'},body:JSON.stringify({from:env.EMAIL_FROM,to:[row.email],subject:'A Belső Iránytű kiértékelésed',text:reportText(report),html:'<p>Elkészült a kiértékelésed. A teljes, megnyitható és nyomtatható változatot a mellékletben találod.</p>',attachments:[{filename:'belso-iranytu-eredmeny.html',content}]})});
 if(!r.ok)throw new ApiError(503,'Az e-mail küldése most nem sikerült. A letöltés működik; a küldést később újra próbálhatod.');
 row.emailSent=true;await store.save(row);return row;
}
export async function authorizeReceipt(request,id,store,now){
 if(!validId(id))throw new ApiError(404,'Nem található kiértékelés.');
 const hash=await tokenHash(bearer(request)),row=await store.get(id);
 if(!row||row.tokenHash!==hash)throw new ApiError(403,'Ehhez a kiértékeléshez nincs hozzáférésed.');
 if(row.expiresAt<now)throw new ApiError(410,'Ennek a kiértékelésnek lejárt az online elérhetősége.');
 return row;
}
export async function reconcile(row,paypal,env,store,{capture=false}={}){
 if(row.status==='revoked')throw new ApiError(403,'Ehhez a rendeléshez már nem tartozik aktív hozzáférés.');
 let order=await paypal.get(row.providerId);
 if(order.status==='APPROVED'&&capture){await paypal.capture(row.providerId,row.id);order=await paypal.get(row.providerId);}
 const captureId=validatePaidOrder(order,row,env.PAYPAL_MERCHANT_ID);
 const latest=await store.get(row.id);if(latest?.status==='revoked')throw new ApiError(403,'A hozzáférést visszavonták.');
 row={...latest,status:'paid',captureId};await store.save(row);return row;
}
export async function apiHandler(request,env,services={}){
 const url=new URL(request.url),origin=request.headers.get('origin'),allowed=(()=>{try{return new URL(env.FRONTEND_URL).origin;}catch{return null;}})();
 const cors=origin===allowed?{'Access-Control-Allow-Origin':origin,Vary:'Origin','Access-Control-Allow-Headers':'Content-Type, Authorization','Access-Control-Allow-Methods':'GET, POST, OPTIONS'}:{};
 const response=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...cors}});
 const webhook=url.pathname==='/api/paypal/webhook';
 try{
  if(origin&&origin!==allowed)throw new ApiError(403,'Nem engedélyezett webhely.');
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
  const config=publicConfig(env,request),now=services.now??Date.now();
  if(request.method==='GET'&&url.pathname==='/api/config')return response(config);
  if(url.pathname==='/api/preview'&&request.method==='POST'){
   if(!config.preview)throw new ApiError(404,'Nem található.');
   const body=await readJson(request);return response({report:generateReport(body.testId,body.answers),preview:true});
  }
  if(!config.ready&&url.pathname==='/api/checkout')throw new ApiError(503,'A fizetés még nem aktív. Nem történt terhelés.');
  if(!env.DB||!env.PAYPAL_CLIENT_ID||!env.PAYPAL_CLIENT_SECRET||!env.PAYPAL_MERCHANT_ID)throw new ApiError(503,'A kiértékelési szolgáltatás most nem érhető el.');
  const store=services.store||new D1Store(env.DB),paypal=services.paypal||new PayPalClient(env);
  if(webhook&&request.method==='POST'){
   const event=await readJson(request,65536);if(!event.id||!(await paypal.verifyWebhook(request,event)))throw new ApiError(400,'Nem hitelesített esemény.');
   if(await store.eventSeen(event.id))return response({received:true});
   const orderId=event.resource?.supplementary_data?.related_ids?.order_id,resourceId=event.resource?.id;
   if(event.event_type==='PAYMENT.CAPTURE.COMPLETED'){
    const row=orderId?await store.byProvider(orderId):null;
    if(row&&row.expiresAt>=now&&row.status!=='revoked'){const paid=await reconcile(row,paypal,env,store);if(paid.email)await deliverEmail(paid,env,store,services.mailFetcher);}
   }else if(['PAYMENT.CAPTURE.REFUNDED','PAYMENT.CAPTURE.REVERSED','PAYMENT.CAPTURE.DENIED'].includes(event.event_type)){
    const up=event.resource?.links?.find(l=>l.rel==='up')?.href;
    let linkedCapture=null;try{const u=new URL(up);if(['api-m.paypal.com','api-m.sandbox.paypal.com'].includes(u.hostname)&&u.protocol==='https:')linkedCapture=u.pathname.match(/^\/v2\/payments\/captures\/([A-Z0-9]+)$/)?.[1];}catch{}
    const captureId=event.resource?.supplementary_data?.related_ids?.capture_id||linkedCapture||resourceId;
    const row=(captureId?await store.byCapture(captureId):null)||(orderId?await store.byProvider(orderId):null)||(resourceId?await store.byCapture(resourceId):null);
    if(row){row.status='revoked';await store.save(row);}
   }
   await store.eventDone(event.id,now);return response({received:true});
  }
  if(!origin||origin!==allowed)throw new ApiError(403,'Nem engedélyezett kérés.');
  if(request.method!=='POST')throw new ApiError(405,'Nem támogatott művelet.');
  const body=await readJson(request);
  if(url.pathname==='/api/checkout'){
   if(!validId(body.id)||body.consent!==true)throw new ApiError(400,'Az azonnali teljesítéshez és az adatkezeléshez jelölt hozzájárulás szükséges.');
   const hash=await tokenHash(bearer(request));let answers;try{answers=validateAnswers(body.testId,body.answers);}catch(e){throw new ApiError(400,e.message);}
   if(body.email&&(!config.emailReady||!emailValid(body.email)))throw new ApiError(400,'Az e-mailes kézbesítés nem kérhető ezekkel az adatokkal.');
   const ip=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(request.headers.get('cf-connecting-ip')||'local'));
   const key=Array.from(new Uint8Array(ip),b=>b.toString(16).padStart(2,'0')).join('');
   if(!(await store.allowed('checkout:'+key,12,now)))throw new ApiError(429,'Túl sok próbálkozás. Kérjük, próbáld később.');
   let row=await store.get(body.id);
   if(row&&(row.kind==='portrait'||row.tokenHash!==hash||row.testId!==body.testId||JSON.stringify(row.answers)!==JSON.stringify(answers)))throw new ApiError(409,'A rendeléshez más válaszok tartoznak.');
   if(!row){row={id:body.id,tokenHash:hash,testId:body.testId,answers,status:'pending',createdAt:now,expiresAt:now+30*86400000,email:body.email||null,emailSent:false,consentAt:now,termsVersion:'2026-12-31',version:VERSION,providerId:null};await store.insert(row);row=await store.get(body.id);if(row.tokenHash!==hash)throw new ApiError(409,'A rendelésazonosító már használatban van.');}
   if(row.status==='revoked'||row.expiresAt<now)throw new ApiError(410,'Ez a rendelés már nem aktív.');
   if(row.status==='paid')return response({id:row.id,paid:true});
   if(!row.providerId){const payment=await paypal.create(row);row.providerId=payment.id;row.approval=payment.approval;await store.save(row);}
   return response({id:row.id,approvalUrl:row.approval});
  }

  if(['/api/portrait/checkout','/api/portrait/capture','/api/portrait/entitlement'].includes(url.pathname)){
   if(url.pathname==='/api/portrait/checkout'){
    if(!config.ready)throw new ApiError(503,'Az auraportré vásárlása még nem aktív. Nem történt terhelés.');
    const parent=await authorizeReceipt(request,body.parentId,store,now);
    if(parent.kind==='portrait'||parent.testId!=='aura'||parent.status!=='paid')throw new ApiError(403,'Az auraportré megvásárolt aurateszt-kiértékeléshez kérhető.');
    if(!validId(body.id)||body.consent!==true||typeof body.photoHash!=='string'||!/^[a-f0-9]{64}$/.test(body.photoHash))throw new ApiError(400,'Válassz fotót, és jelöld a külön vásárlás jóváhagyását.');
    const hash=await tokenHash(body.portraitToken);
    if(!(await store.allowed('portrait:'+parent.id,8,now)))throw new ApiError(429,'Túl sok próbálkozás. Kérjük, próbáld később.');
    let row=await store.get(body.id);
    if(row&&(row.kind!=='portrait'||row.parentId!==parent.id||row.photoHash!==body.photoHash||row.tokenHash!==hash))throw new ApiError(409,'Ehhez a rendeléshez más fotó vagy teszt tartozik.');
    if(!row){row={id:body.id,kind:'portrait',parentId:parent.id,photoHash:body.photoHash,tokenHash:hash,status:'pending',createdAt:now,expiresAt:Math.min(parent.expiresAt,now+30*86400000),email:null,emailSent:false,consentAt:now,termsVersion:'2026-12-31',providerId:null};await store.insert(row);row=await store.get(body.id);if(row.tokenHash!==hash)throw new ApiError(409,'A rendelésazonosító már használatban van.');}
    if(row.status==='revoked'||row.expiresAt<now)throw new ApiError(410,'Ez az auraportré-rendelés már nem aktív.');
    if(row.status==='paid')return response({id:row.id,paid:true});
    if(!row.providerId){const payment=await paypal.create(row);row.providerId=payment.id;row.approval=payment.approval;await store.save(row);}
    return response({id:row.id,approvalUrl:row.approval});
   }
   let row=await authorizeReceipt(request,body.id,store,now);
   if(row.kind!=='portrait')throw new ApiError(403,'Ez nem auraportré-rendelés.');
   if(body.photoHash!==row.photoHash)throw new ApiError(403,'A vásárlás másik fotóhoz tartozik. Töltsd be az eredeti képet.');
   const parent=await store.get(row.parentId);
   if(!parent||parent.kind==='portrait'||parent.testId!=='aura'||parent.status!=='paid'||parent.expiresAt<now)throw new ApiError(403,'Az eredeti aurateszt hozzáférése már nem aktív.');
   if(!row.providerId)throw new ApiError(402,'Az auraportré fizetése még nem indult el.');
   if(url.pathname==='/api/portrait/capture')row=await reconcile(row,paypal,env,store,{capture:true});
   if(row.status!=='paid')throw new ApiError(402,'A megosztható kép a külön fizetés után nyílik meg.');
   const currentParent=await store.get(row.parentId);if(!currentParent||currentParent.status!=='paid'||currentParent.expiresAt<now)throw new ApiError(403,'Az eredeti aurateszt hozzáférése már nem aktív.');
   return response({entitlement:portraitEntitlement(row,currentParent)});
  }

  if(['/api/capture','/api/report','/api/email'].includes(url.pathname)){
   let row=await authorizeReceipt(request,body.id,store,now);
   if(row.kind==='portrait')throw new ApiError(403,'Az auraportré külön hozzáférést használ.');
   if(!row.providerId)throw new ApiError(402,'A fizetés még nem indult el.');
   if(url.pathname==='/api/capture')row=await reconcile(row,paypal,env,store,{capture:true});
   if(row.status!=='paid')throw new ApiError(402,'A kiértékelés sikeres fizetés után nyílik meg.');
   if(url.pathname==='/api/email'){
    if(row.emailSent)return response({sent:true});
    if(!emailValid(body.email))throw new ApiError(400,'Adj meg egy érvényes e-mail-címet.');
    if(!(await store.allowed('email:'+row.id,3,now)))throw new ApiError(429,'A küldést később próbálhatod újra.');
    row.email=body.email;await store.save(row);await deliverEmail(row,env,store,services.mailFetcher);return response({sent:true});
   }
   let emailStatus=row.emailSent?'sent':row.email?'pending':'not_requested';
   if(url.pathname==='/api/capture'&&row.email&&!row.emailSent){try{row=await deliverEmail(row,env,store,services.mailFetcher);emailStatus='sent';}catch{emailStatus='retry';}}
   return response({report:generateReport(row.testId,row.answers,{date:new Date(row.createdAt).toISOString().slice(0,10)}),emailStatus,expiresAt:row.expiresAt});
  }
  throw new ApiError(404,'Nem található.');
 }catch(error){return response({error:error instanceof ApiError?error.message:'A kérés most nem teljesíthető. Kérjük, próbáld újra.'},error instanceof ApiError?error.status:500);}
}
export function portraitEntitlement(row,parent){const r=generateReport('aura',parent.answers,{date:new Date(parent.createdAt).toISOString().slice(0,10)}),rank=r.colors.map((c,i)=>({...c,index:i})).sort((a,b)=>b.share-a.share||a.index-b.index),top=rank.slice(0,2);return {id:row.id,parentId:parent.id,photoHash:row.photoHash,verified:true,colors:r.colors,headline:'Az én aurám színvilága',caption:top.map(c=>c.name+' '+c.share+'%').join(' · ')+'. '+r.dimensions[rank[0].index].interpretation.split('. ')[0]+'.',disclaimer:'Szimbolikus aura a tesztválaszaim alapján.',brand:'ATLAS TECH · Belső Iránytű',expiresAt:row.expiresAt};}
export default {fetch:apiHandler,async scheduled(event,env){if(env.DB)await new D1Store(env.DB).cleanup(Date.now());}};
