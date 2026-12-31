import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {TESTS,validateAnswers} from '../../portfolio/apps/belso-iranytu/catalog.mjs';
import {toggleSelection} from '../../portfolio/apps/belso-iranytu/selection.mjs';
import {generateReport} from './report-engine.mjs';
import {downloadableHtml,reportMarkup,auraSvg} from '../../portfolio/apps/belso-iranytu/report-view.mjs';
import {apiHandler,validatePaidOrder,PayPalClient,publicConfig,ApiError,D1Store} from './worker.mjs';
const APP='https://atlas-ai-technologies.github.io/atlas-clear/portfolio/apps/belso-iranytu/';
const ORIGIN=new URL(APP).origin,API='https://api.example.test';
const ID='11111111-1111-4111-8111-111111111111',TOKEN='a'.repeat(64);
const answers=(id='personality',selected=['a'])=>Object.fromEntries(TESTS.find(t=>t.id===id).questions.map(q=>[q.id,selected]));
const env=()=>({DB:{},PAYMENTS_ENABLED:'true',LEGAL_APPROVED:'true',PAYPAL_ENV:'sandbox',PAYPAL_CLIENT_ID:'test-client',PAYPAL_CLIENT_SECRET:'never-real-test-secret',PAYPAL_MERCHANT_ID:'MERCHANT1',PAYPAL_WEBHOOK_ID:'WEBHOOK1',FRONTEND_URL:APP,SELLER_NAME:'Test merchant',SELLER_ADDRESS:'Test address',SELLER_EMAIL:'merchant@example.test',TERMS_URL:APP+'terms.html',PRIVACY_URL:APP+'privacy.html'});
class MemoryStore{
 rows=new Map();events=new Set();limits=new Map();
 async get(id){return structuredClone(this.rows.get(id)||null);}
 async insert(row){if(!this.rows.has(row.id))this.rows.set(row.id,{...structuredClone(row),_rev:0});}
 async save(row){const old=this.rows.get(row.id);if(!old||old._rev!==(row._rev??0))throw new ApiError(409,'Concurrent update');row._rev=(row._rev??0)+1;this.rows.set(row.id,structuredClone(row));}
 async byProvider(id){return structuredClone([...this.rows.values()].find(r=>r.providerId===id)||null);}
 async byCapture(id){return structuredClone([...this.rows.values()].find(r=>r.captureId===id)||null);}
 async allowed(key,limit){const n=(this.limits.get(key)||0)+1;this.limits.set(key,n);return n<=limit;}
 async eventSeen(id){return this.events.has(id);}
 async eventDone(id){this.events.add(id);}
}
function fixture(){
 const store=new MemoryStore();let phase='CREATED',createCalls=0,verify=true,override=null;
 const paypal={
  async create(row){createCalls++;return {id:'PAYPALORDER0001',approval:'https://www.sandbox.paypal.com/checkoutnow?token=PAYPALORDER0001'};},
  async get(id){const row=await store.byProvider(id);return override||{id,status:phase,purchase_units:[{custom_id:row.id,payee:{merchant_id:'MERCHANT1'},amount:{currency_code:'HUF',value:'490'},payments:{captures:phase==='COMPLETED'?[{id:'CAPTURE1',status:'COMPLETED',amount:{currency_code:'HUF',value:'490'}}]:[]}}]};},
  async capture(){phase='COMPLETED';},
  async verifyWebhook(){return verify;}
 };
 const call=async(path,body,options={})=>{const headers={'Content-Type':'application/json',Origin:options.origin??ORIGIN,Authorization:'Bearer '+(options.token??TOKEN),...options.headers};if(options.noOrigin)delete headers.Origin;const req=new Request(API+path,{method:options.method||'POST',headers,body:options.method==='GET'?undefined:JSON.stringify(body??{})});const res=await apiHandler(req,options.env||env(),{store,paypal,now:options.now??100000000});return {status:res.status,data:await res.json()};};
 const checkout=()=>call('/api/checkout',{id:ID,testId:'personality',answers:answers(),consent:true});
 return {store,paypal,call,checkout,setPhase:v=>phase=v,setVerify:v=>verify=v,setOverride:v=>override=v,createCalls:()=>createCalls};
}
test('four catalogs contain ten questions and four unique choices each',()=>{assert.equal(TESTS.length,4);for(const t of TESTS){assert.equal(t.questions.length,10);for(const q of t.questions){assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(o=>o.id)).size,4);assert(q.options.every(o=>o.weights.length===t.dimensions.length));}}});
test('selection supports two choices, removal and refuses a third',()=>{let a=toggleSelection([],'a');a=toggleSelection(a,'b');assert.deepEqual(a,['a','b']);assert.deepEqual(toggleSelection(a,'c'),a);assert.deepEqual(toggleSelection(a,'a'),['b']);});
test('validation rejects incomplete, duplicated, unknown or three choices',()=>{assert.throws(()=>validateAnswers('personality',{}));for(const selected of [['a','a'],['a','b','c'],['x']])assert.throws(()=>validateAnswers('personality',answers('personality',selected)));assert.throws(()=>validateAnswers('unknown',answers()));});
test('two choices are averaged rather than counted twice',()=>{const r=generateReport('personality',answers('personality',['a','c']));assert.deepEqual(r.dimensions.map(d=>d.score),[63,13,75]);});
test('all aura palettes sum to 100 and differ with answers',()=>{for(const choice of [['a'],['b'],['c'],['d'],['a','c']]){const r=generateReport('aura',answers('aura',choice));assert.equal(r.colors.reduce((s,c)=>s+c.share,0),100);assert(r.colors.every(c=>c.share>=0&&c.share<=100));}assert.notDeepEqual(generateReport('aura',answers('aura',['a'])).colors,generateReport('aura',answers('aura',['b'])).colors);});
test('reports cite selected answers and remain non-diagnostic',()=>{for(const t of TESTS){const r=generateReport(t.id,answers(t.id,['a','c']));assert.equal(r.advice.length,3);assert(r.limitations.includes('nem diagnózis'));assert(r.summary.length>250);assert(r.dimensions.every(d=>d.evidence.every(v=>t.questions.some(q=>q.options.some(o=>['a','c'].includes(o.id)&&o.text===v)))));}});
test('download is standalone HTML with escaped text and embedded aura',()=>{const r=generateReport('aura',answers('aura',['a','c']));r.title='<script>alert(1)</script>';const h=downloadableHtml(r);assert(h.includes('&lt;script&gt;'));assert(!h.includes('<script>'));assert(h.includes('<svg'));assert(h.includes('prefers-reduced-motion'));assert(h.includes('A saját színkeveréked'));});
test('public client never imports server report scoring or a paid URL bypass',async()=>{const js=await readFile(new URL('../../portfolio/apps/belso-iranytu/app-v2.mjs',import.meta.url),'utf8');assert(!js.includes('report-engine'));assert(!js.includes('generateReport('));assert(!js.includes("get('paid')"));});
test('public config never exposes a secret and stays locked without setup',()=>{const c=publicConfig({},new Request(API+'/api/config'));assert.equal(c.ready,false);assert(!JSON.stringify(c).includes('secret'));assert.equal(publicConfig({...env(),LEGAL_APPROVED:'false'},new Request(API)).ready,false);});
test('public preview is unavailable even with a demo parameter',async()=>{const f=fixture();const r=await f.call('/api/preview?demo=true',{testId:'personality',answers:answers()});assert.equal(r.status,404);assert(!r.data.report);});
test('local preview requires both loopback hostname and explicit opt-in',async()=>{const req=new Request('http://127.0.0.1/api/preview',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({testId:'aura',answers:answers('aura')})});const r=await apiHandler(req,{ALLOW_LOCAL_PREVIEW:'true',FRONTEND_URL:'http://127.0.0.1/'});assert.equal(r.status,200);assert((await r.json()).preview);});
test('unpaid report and forged client paid flag remain locked',async()=>{const f=fixture();await f.checkout();const r=await f.call('/api/report?paid=true',{id:ID,paid:true});assert.equal(r.status,402);assert(!r.data.report);});
test('checkout is idempotent and a changed answer snapshot is rejected',async()=>{const f=fixture();assert.equal((await f.checkout()).status,200);await f.checkout();assert.equal(f.createCalls(),1);const r=await f.call('/api/checkout',{id:ID,testId:'personality',answers:answers('personality',['b']),consent:true});assert.equal(r.status,409);});
test('wrong access token cannot retrieve a paid report',async()=>{const f=fixture();await f.checkout();f.setPhase('COMPLETED');await f.call('/api/capture',{id:ID});const r=await f.call('/api/report',{id:ID},{token:'b'.repeat(64)});assert.equal(r.status,403);assert(!r.data.report);});
test('approved payment is captured and a completed payment unlocks once',async()=>{const f=fixture();await f.checkout();f.setPhase('APPROVED');const r=await f.call('/api/capture',{id:ID});assert.equal(r.status,200);assert.equal(r.data.report.testId,'personality');assert.equal((await f.call('/api/capture',{id:ID})).status,200);assert.equal(f.createCalls(),1);});
test('created or cancelled order does not unlock',async()=>{const f=fixture();await f.checkout();const r=await f.call('/api/capture',{id:ID});assert.equal(r.status,402);assert(!r.data.report);});
test('wrong amount, currency, merchant, custom id or capture state cannot unlock',async()=>{const f=fixture();await f.checkout();f.setPhase('COMPLETED');const row=await f.store.get(ID),good=await f.paypal.get(row.providerId);for(const mutate of [o=>o.purchase_units[0].amount.value='1',o=>o.purchase_units[0].amount.currency_code='EUR',o=>o.purchase_units[0].payee.merchant_id='OTHER',o=>o.purchase_units[0].custom_id='other',o=>o.purchase_units[0].payments.captures[0].status='PENDING']){const bad=structuredClone(good);mutate(bad);assert.throws(()=>validatePaidOrder(bad,row,'MERCHANT1'));}});
test('refund webhook revokes access and repeats safely',async()=>{const f=fixture();await f.checkout();f.setPhase('COMPLETED');await f.call('/api/capture',{id:ID});const event={id:'EVENT1',event_type:'PAYMENT.CAPTURE.REFUNDED',resource:{id:'REFUND1',supplementary_data:{related_ids:{order_id:'PAYPALORDER0001',capture_id:'CAPTURE1'}}}};assert.equal((await f.call('/api/paypal/webhook',event,{noOrigin:true})).status,200);assert.equal((await f.call('/api/paypal/webhook',event,{noOrigin:true})).status,200);assert.equal((await f.call('/api/report',{id:ID})).status,402);assert.equal((await f.call('/api/capture',{id:ID})).status,403);});
test('unverified webhook cannot change the payment state',async()=>{const f=fixture();await f.checkout();f.setVerify(false);assert.equal((await f.call('/api/paypal/webhook',{id:'EVENT2',event_type:'PAYMENT.CAPTURE.COMPLETED',resource:{}},{noOrigin:true})).status,400);assert.equal((await f.store.get(ID)).status,'pending');});
test('expired report and foreign origin are rejected',async()=>{const f=fixture();await f.checkout();assert.equal((await f.call('/api/report',{id:ID},{now:100000000+31*86400000})).status,410);assert.equal((await f.call('/api/checkout',{}, {origin:'https://other.example'})).status,403);});
test('disabled payments do not prevent retrieval of already paid reports',async()=>{const f=fixture();await f.checkout();f.setPhase('COMPLETED');await f.call('/api/capture',{id:ID});const e={...env(),PAYMENTS_ENABLED:'false'};assert.equal((await f.call('/api/report',{id:ID},{env:e})).status,200);assert.equal((await f.call('/api/checkout',{}, {env:e})).status,503);});
test('oversized checkout request is rejected without creating an order',async()=>{const f=fixture();const r=await f.call('/api/checkout',{padding:'x'.repeat(20000)});assert.equal(r.status,413);assert.equal(f.createCalls(),0);});
test('unpaid email delivery is blocked',async()=>{const f=fixture();await f.checkout();assert.equal((await f.call('/api/email',{id:ID,email:'customer@example.test'})).status,402);});
test('PayPal order amount and receiver are server-owned, not browser values',async()=>{let seen;const client=new PayPalClient(env(),async(url,options)=>{if(url.endsWith('/oauth2/token'))return Response.json({access_token:'test-token'});seen=JSON.parse(options.body);return Response.json({id:'ORDER2',links:[{rel:'payer-action',href:'https://www.sandbox.paypal.com/checkoutnow?token=ORDER2'}]});});await client.create({id:ID,price:'1',currency:'EUR'});assert.equal(seen.purchase_units[0].amount.value,'490');assert.equal(seen.purchase_units[0].amount.currency_code,'HUF');assert.equal(seen.purchase_units[0].payee.merchant_id,'MERCHANT1');assert.equal(seen.payment_source.paypal.experience_context.shipping_preference,'NO_SHIPPING');});
test('D1 compare-and-swap refuses stale updates',async()=>{const fake={prepare(){return {bind(){return {async run(){return {meta:{changes:0}};}};}};}};const s=new D1Store(fake);await assert.rejects(()=>s.save({id:ID,_rev:1,expiresAt:1}),e=>e.status===409);});
