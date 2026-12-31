// Volumetric aura: one turbulent field shared by every flame and color.
const RGB=[[255,196,0],[105,255,72],[0,222,255],[173,60,255],[255,33,143],[255,107,19]];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const hash=(x,y)=>{const a=Math.sin(x*127.1+y*311.7)*43758.5453;return a-Math.floor(a);};
function noise(x,y){const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),a=hash(ix,iy),b=hash(ix+1,iy),c=hash(ix,iy+1),d=hash(ix+1,iy+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
function turbulence(x,y){return .57*noise(x,y)+.28*noise(x*2.03+12,y*2.03+7)+.15*noise(x*4.09,y*4.09);}
export function distanceField(alpha,width,height){
 if(width<2||height<2||alpha.length!==width*height)throw new Error('Invalid aura mask');
 const dist=new Float32Array(alpha.length),nearest=new Int32Array(alpha.length);dist.fill(1e6);nearest.fill(-1);
 for(let i=0;i<alpha.length;i++)if(alpha[i]>.4){dist[i]=0;nearest[i]=i;}
 function update(i,j,cost){if(j>=0&&j<dist.length&&dist[j]+cost<dist[i]){dist[i]=dist[j]+cost;nearest[i]=nearest[j];}}
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){const i=y*width+x;if(x)update(i,i-1,1);if(y){update(i,i-width,1);if(x)update(i,i-width-1,1.4142);if(x<width-1)update(i,i-width+1,1.4142);}}
 for(let y=height-1;y>=0;y--)for(let x=width-1;x>=0;x--){const i=y*width+x;if(x<width-1)update(i,i+1,1);if(y<height-1){update(i,i+width,1);if(x)update(i,i+width-1,1.4142);if(x<width-1)update(i,i+width+1,1.4142);}}
 return {dist,nearest,width,height};
}
export function mixedColor(colors,u){
 const active=colors.map((c,i)=>({rgb:RGB[i]||RGB[0],share:Math.max(0,Number(c.share)||0)})).filter(c=>c.share>0),total=active.reduce((a,c)=>a+c.share,0);
 if(!total)return RGB[0];if(active.length===1)return active[0].rgb;u=((u%1)+1)%1;let p=0;
 for(let i=0;i<active.length;i++){const c=active[i],span=c.share/total;if(u<p+span||i===active.length-1){const t=(u-p)/span,next=active[(i+1)%active.length].rgb,mix=clamp((t-.35)/.65);return c.rgb.map((v,k)=>v*(1-mix)+next[k]*mix);}p+=span;}
 return RGB[0];
}
export function firePixels(field,colors,intensity=1,phase=0){
 const {dist,nearest,width:w,height:h}=field,data=new Uint8ClampedArray(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=y*w+x;if(nearest[i]<0||dist[i]===0)continue;
  const n=turbulence(x*.032+phase*.21,y*.021+phase*.42),warp=(n-.5)*23*intensity,lift=(10+20*turbulence(x*.026,y*.036+phase*.3))*intensity;
  const sx=Math.round(clamp(x+warp,0,w-1)),sy=Math.round(clamp(y+lift,0,h-1)),d=Math.min(dist[i],dist[sy*w+sx]+3),reach=(10+25*n)*intensity;
  const v=clamp(1-d/reach);if(v<=0)continue;
  const filaments=turbulence(x*.105+warp*.028,y*.026+phase*.65),strands=.5+.5*Math.sin(x*.65+y*.1+noise(x*.04,y*.055+phase*.3)*9),density=clamp((v-(1-filaments)*.52)*1.8)*(.3+.7*Math.pow(strands,2)),rim=Math.exp(-dist[i]/1.8);
  const u=x/w*.48+y/h*.28+(n-.5)*.8+phase*.015,color=mixedColor(colors,u),hot=clamp(rim*.12+Math.pow(v,3)*Math.pow(strands,6)*.35);
  for(let k=0;k<3;k++)data[i*4+k]=clamp(color[k]*(.8+.4*v)+(255-color[k])*hot,0,255);
  data[i*4+3]=255*clamp(density*.85+rim*.12);
 }
 return data;
}
export function paintFire(ctx,mask,colors,{W=1080,H=1130,intensity=1,phase=0,resolution=1}={}){
 const w=300,h=Math.round(w*H/W),c=document.createElement('canvas');c.width=w;c.height=h;const cctx=c.getContext('2d',{willReadFrequently:true});cctx.drawImage(mask,0,0,w,h);const pixels=cctx.getImageData(0,0,w,h).data,alpha=new Float32Array(w*h);for(let i=0;i<alpha.length;i++)alpha[i]=pixels[i*4+3]/255;
 const field=distanceField(alpha,w,h),rgba=firePixels(field,colors,intensity,phase);cctx.putImageData(new ImageData(rgba,w,h),0,0);
 ctx.save();ctx.globalCompositeOperation='screen';ctx.filter=`blur(${18*resolution}px)`;ctx.globalAlpha=.22;ctx.drawImage(c,0,0,W,H);ctx.filter='none';ctx.globalAlpha=.9;ctx.drawImage(c,0,0,W,H);ctx.restore();return c;
}

export function paintFlameVeils(ctx,edge,colors,{intensity=1,phase=0,resolution=1}={}){
 ctx.save();ctx.globalCompositeOperation='source-over';ctx.filter=`blur(${1.3*resolution}px)`;
 const skip=Math.max(1,Math.ceil(edge.length/115));
 for(let i=0;i<edge.length;i+=skip){
  const p=edge[i],seed=hash(i,7),length=(30+seed*125)*intensity,width=3+hash(i,3)*10,sway=Math.sin(i*1.67+phase)*25,tx=p.x+p.nx*length*.35+sway,ty=p.y+p.ny*length*.2-length*1.1;
  const rgb=mixedColor(colors,p.x/1080*.65+p.y/1130*.25+(seed-.5)*.8),next=mixedColor(colors,p.x/1080*.65+p.y/1130*.25+.1+(seed-.5)*.8),color=rgb.map(Math.round).join(','),color2=next.map(Math.round).join(',');
  const g=ctx.createLinearGradient(p.x,p.y,tx,ty);g.addColorStop(0,`rgba(${color},.12)`);g.addColorStop(.24,`rgba(${color},.62)`);g.addColorStop(.65,`rgba(${color2},.35)`);g.addColorStop(1,`rgba(${color2},0)`);
  ctx.fillStyle=g;ctx.shadowColor=`rgb(${color})`;ctx.shadowBlur=22*resolution;
  ctx.beginPath();ctx.moveTo(p.x-p.ny*width,p.y+p.nx*width);ctx.bezierCurveTo(p.x+p.nx*length*.3-p.ny*width*1.4,p.y+p.ny*length*.2-length*.15,tx-24,ty+length*.4,tx,ty);ctx.bezierCurveTo(tx+10,ty+length*.4,p.x+p.nx*length*.3+p.ny*width,p.y+p.ny*length*.2-length*.16,p.x+p.ny*width,p.y-p.nx*width);ctx.closePath();ctx.fill();
 }
 ctx.restore();
}
