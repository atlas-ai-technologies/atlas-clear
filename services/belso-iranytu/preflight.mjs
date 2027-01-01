import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
export async function inspectProduction(base,{fetcher=fetch}={}){
 const url=new URL(base);if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash)throw new Error('Publikus HTTPS API-origin szükséges, hozzáférési kód nélkül.');
 const frontend='https://atlas-ai-technologies.github.io',checks=[];
 async function request(path,method='GET'){return fetcher(new URL(path,url),{method,headers:{Origin:frontend,...(method==='OPTIONS'?{'Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'authorization,content-type'}:{})},signal:AbortSignal.timeout(20000)});}
 const health=await request('/healthz'),h=await health.json();checks.push({name:'https_database',ok:health.ok&&h.database===true});
 const config=await request('/api/config'),c=await config.json();checks.push({name:'frontend_cors',ok:config.ok&&config.headers.get('access-control-allow-origin')===frontend});
 checks.push({name:'report_price_490_huf',ok:c.price?.value==='490'&&c.price?.currency==='HUF'});
 checks.push({name:'portrait_price_490_huf',ok:c.portraitPrice?.value==='490'&&c.portraitPrice?.currency==='HUF'});
 const options=await request('/api/checkout','OPTIONS');checks.push({name:'payment_preflight',ok:options.status===204&&options.headers.get('access-control-allow-origin')===frontend});
 const fake=await fetcher(new URL('/api/report?paid=true',url),{method:'POST',headers:{Origin:frontend,'Content-Type':'application/json'},body:JSON.stringify({id:'11111111-1111-4111-8111-111111111111',paid:true}),signal:AbortSignal.timeout(20000)});let denied={};try{denied=await fake.json();}catch{}checks.push({name:'unpaid_result_locked',ok:([401,403,404,410].includes(fake.status)||(!c.ready&&fake.status===503))&&typeof denied.error==='string'&&!denied.report});
 return {apiOrigin:url.origin,technicalReady:checks.every(c=>c.ok),paymentsActive:c.ready===true,liveMode:c.sandbox===false,emailReady:c.emailReady===true,readyForPromotion:checks.every(c=>c.ok)&&c.ready===true&&c.sandbox===false,checks};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{const defaults=JSON.parse(await readFile(new URL('./deployment.json',import.meta.url),'utf8')),report=await inspectProduction(defaults.api_origin);console.log(JSON.stringify(report,null,2));if(!report.technicalReady||(process.argv.includes('--expect-live')&&!report.readyForPromotion))process.exitCode=1;}
 catch(error){console.error('Az élesítési ellenőrzés nem sikerült: '+error.message);process.exitCode=1;}
}
