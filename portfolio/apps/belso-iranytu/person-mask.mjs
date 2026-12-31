// Person/background separation only. Aura colors always come from the questionnaire.
const VERSION='0.10.14';
const CDN=`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${VERSION}`;
const MODEL='https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/1/selfie_segmenter.tflite';
let modelPromise;
async function getModel(){
 if(!modelPromise)modelPromise=(async()=>{
  const {FilesetResolver,ImageSegmenter}=await import(`${CDN}/vision_bundle.mjs`);
  const files=await FilesetResolver.forVisionTasks(`${CDN}/wasm`);
  return ImageSegmenter.createFromOptions(files,{baseOptions:{modelAssetPath:MODEL,delegate:'CPU'},runningMode:'IMAGE',outputCategoryMask:false,outputConfidenceMasks:true});
 })().catch(error=>{modelPromise=null;throw error;});
 return modelPromise;
}
export function extractPersonMask(confidence,width,height){
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<3||height<3||width*height>4000000||confidence.length!==width*height)throw new Error('Érvénytelen körvonaladat.');
 const n=width*height,visited=new Uint8Array(n),queue=new Int32Array(n);let largest=[];
 for(let start=0;start<n;start++){
  if(visited[start]||!(confidence[start]>=.55))continue;
  let head=0,tail=1;queue[0]=start;visited[start]=1;
  while(head<tail){const k=queue[head++],x=k%width;for(const j of [x>0?k-1:-1,x<width-1?k+1:-1,k-width,k+width])if(j>=0&&j<n&&!visited[j]&&confidence[j]>=.55){visited[j]=1;queue[tail++]=j;}}
  if(tail>largest.length)largest=Array.from(queue.subarray(0,tail));
 }
 const coverage=largest.length/n;
 if(coverage<.025||coverage>.96)throw new Error('Nem találtunk jól elkülönülő alakot. Próbálj egy világosabb, egyszemélyes fotót, vagy válassz kézi körvonalat.');
 const binary=new Uint8Array(n);for(const k of largest)binary[k]=1;
 const rgba=new Uint8ClampedArray(n*4),edge=[];let minX=width,minY=height,maxX=0,maxY=0;
 const sample=(x,y)=>x<0||y<0||x>=width||y>=height?0:binary[y*width+x];
 for(const k of largest){const x=k%width,y=Math.floor(k/width);minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);rgba[k*4]=rgba[k*4+1]=rgba[k*4+2]=255;rgba[k*4+3]=255;
  // Skip the edge of a cropped photograph: no artificial flame along its frame.
  if(x<2||y<2||x>=width-2||y>=height-2)continue;
  if(sample(x-1,y)&&sample(x+1,y)&&sample(x,y-1)&&sample(x,y+1))continue;
  let nx=0,ny=0;for(let d=-2;d<=2;d++){nx+=sample(x-2,y+d)-sample(x+2,y+d);ny+=sample(x+d,y-2)-sample(x+d,y+2);}
  const length=Math.hypot(nx,ny)||1;edge.push({x:(x+.5)/width,y:(y+.5)/height,nx:nx/length,ny:ny/length});
 }
 if(edge.length<10)throw new Error('A körvonal nem elég részletes. Próbálj másik fotót.');
 const step=Math.max(1,Math.ceil(edge.length/220));
 return {rgba,width,height,edge:edge.filter((_,i)=>i%step===0),bounds:{x:minX/width,y:minY/height,width:(maxX-minX+1)/width,height:(maxY-minY+1)/height},coverage};
}
export async function segmentPerson(image){
 // Copy before asynchronous loading, so replacing/deleting a photo is safe.
 const input=document.createElement('canvas'),ratio=Math.min(1,768/Math.max(image.width,image.height));input.width=Math.round(image.width*ratio);input.height=Math.round(image.height*ratio);input.getContext('2d').drawImage(image,0,0,input.width,input.height);
 let timer;
 try{
  const model=await Promise.race([getModel(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Az automatikus körvonal betöltése túl sokáig tart. Próbáld újra, vagy válassz kézi körvonalat.')),35000);})]);
  let data;model.segment(input,result=>{const masks=result.confidenceMasks;if(!masks?.length)throw new Error('Nem készült körvonal.');const mask=masks.length===1?masks[0]:masks[1];data=extractPersonMask(mask.getAsFloat32Array(),mask.width,mask.height);});
  const mask=document.createElement('canvas');mask.width=data.width;mask.height=data.height;mask.getContext('2d').putImageData(new ImageData(data.rgba,data.width,data.height),0,0);return {mask,edge:data.edge,bounds:data.bounds};
 }catch(error){if(error.message?.startsWith('Nem ')||error.message?.startsWith('A körvonal')||error.message?.startsWith('Az automatikus'))throw error;throw new Error('Az automatikus körvonal most nem tölthető be. Próbáld újra, vagy válassz kézi körvonalat.',{cause:error});}finally{clearTimeout(timer);input.width=1;input.height=1;}
}
