import paymentWorker,{apiHandler,D1Store,publicConfig} from './worker.mjs';
const FRONTEND='https://atlas-ai-technologies.github.io/atlas-clear/portfolio/apps/belso-iranytu/';
const safeEnv=env=>({FRONTEND_URL:FRONTEND,PAYMENTS_ENABLED:'false',LEGAL_APPROVED:'false',PAYPAL_ENV:'sandbox',...env});
const headers={'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'"};
let lastCleanup=0;
export default {
 async fetch(request,bindings,ctx){
  const env=safeEnv(bindings),url=new URL(request.url);
  // Expiry is enforced by every receipt lookup. Opportunistic cleanup supplements
  // the scheduled handler; production scheduling is an activation requirement.
  if(url.pathname!=='/healthz'&&env.DB&&Date.now()-lastCleanup>3600000){lastCleanup=Date.now();ctx?.waitUntil?.(new D1Store(env.DB).cleanup(Date.now()).catch(()=>{lastCleanup=0;}));}
  if(url.pathname==='/healthz'&&request.method==='GET'){
   let database=false,maintenance=false;try{if(env.DB){await new D1Store(env.DB).cleanup(Date.now());maintenance=true;lastCleanup=Date.now();}database=!!(await env.DB?.prepare('SELECT 1 AS ok FROM sqlite_master WHERE type = ? AND name = ?').bind('table','assessments').first())?.ok;}catch{}
   return Response.json({service:'atlas-belso-iranytu-payments',database,maintenance,ready:publicConfig(env,request).ready},{status:database?200:503,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
  }
  if(url.pathname==='/robots.txt')return new Response('User-agent: *\nDisallow: /\n',{headers:{'Content-Type':'text/plain'}});
  if(url.pathname==='/'&&request.method==='GET')return new Response(`<!doctype html><html lang="hu"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ATLAS TECH · Fizetési szolgáltatás</title><style>body{margin:0;background:radial-gradient(ellipse at top right,#6b0a7f55,transparent 65%),#0a0815;color:#fff;font:17px/1.7 system-ui,sans-serif}main{max-width:720px;margin:12vh auto;padding:32px}.brand{color:#00eaff;font-weight:800;letter-spacing:3px}h1{font-size:clamp(30px,6vw,48px);line-height:1.15}p{color:#ddd3e8}a{display:inline-block;padding:13px 20px;background:linear-gradient(100deg,#ffdf00,#ff4aa6);color:#160819;border-radius:12px;font-weight:750;text-decoration:none}.status{border:1px solid #ac39bd;border-radius:16px;padding:20px}</style><main><p class="brand">ATLAS TECH</p><h1>A Belső Iránytű fizetési szolgáltatása</h1><p class="status">${publicConfig(env,request).ready?'A szolgáltatás a tesztoldalról indítható.':'A szolgáltatás előkészítés alatt áll. Jelenleg nem fogad fizetést.'}</p><p>Egy teszt részletes kiértékelése 490 Ft. Az auraportré külön választható extra: +490 Ft / kép.</p><a href="${FRONTEND}">Vissza a tesztekhez</a></main></html>`,{headers});
  return apiHandler(request,env);
 },
 async scheduled(event,env,ctx){return paymentWorker.scheduled(event,safeEnv(env),ctx);}
};
