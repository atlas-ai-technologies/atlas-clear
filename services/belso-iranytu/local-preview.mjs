import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,dirname,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {Readable} from 'node:stream';
import {apiHandler} from './worker.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../../portfolio/apps/belso-iranytu');
const port=Number(process.env.PORT||8787);if(!Number.isInteger(port)||port<1024||port>65535)throw new Error('Invalid local preview port');
const env={ALLOW_LOCAL_PREVIEW:'true',FRONTEND_URL:'http://127.0.0.1:'+port+'/',PAYMENTS_ENABLED:'false'};
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.png':'image/png','.json':'application/json'};
http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://127.0.0.1:'+port);
  if(url.pathname.startsWith('/api/')){
   const request=new Request(url,{method:req.method,headers:req.headers,...(!['GET','HEAD'].includes(req.method)?{body:Readable.toWeb(req),duplex:'half'}:{})});
   const response=await apiHandler(request,env);res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));return;
  }
  const rel=decodeURIComponent(url.pathname)==='/'?'index.html':decodeURIComponent(url.pathname).slice(1),path=resolve(root,rel);
  if(!path.startsWith(root+sep)){res.writeHead(403);res.end('Forbidden');return;}
  const bytes=await readFile(path);res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream','Cache-Control':'no-store'});res.end(bytes);
 }catch{res.writeHead(404);res.end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log('Internal preview, no real payments: http://127.0.0.1:'+port));
