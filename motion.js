'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function galaxy(canvas){
 const c=canvas.getContext('2d'),w=innerWidth,h=innerHeight,r=Math.min(1.5,devicePixelRatio),tau=Math.PI*2;
 canvas.width=w*r;canvas.height=h*r;c.scale(r,r);
 const stars=Array.from({length:Math.min(1500,Math.ceil(w*h/500))},()=>[Math.random()*tau,Math.random()**.65,Math.random()*.8+.25,Math.random()*2]);
 const constellations=Array.from({length:2900},(_,i)=>{
  const d=Math.random()**.65*1.2,a=tau/4*(i%4)+d*3.1+(Math.random()-.5)*.65;
  return [Math.cos(a)*d,Math.sin(a)*d*.42+(Math.random()-.5)*.14,Math.random(),Math.random()*1.15]
 });
 let raf,start=performance.now();
 const draw=now=>{
  const t=Math.min(1,(now-start)/2000);
  c.clearRect(0,0,w,h);c.save();c.translate(w*.5,h*.48);c.rotate(-.25+t*.1);
  for(const [a,b,v,q] of stars){
   const d=b*(1+t*.19)*Math.hypot(w,h)*.62;
   c.fillStyle=q>1.6?'#ffdb9d':'#f4fcff';c.globalAlpha=.62+Math.sin(7*t+q*9)*.36;
   c.fillRect(Math.cos(a)*d,Math.sin(a)*d,v*1.65,v*1.65)
  }
  c.scale(1+t*.11,1+t*.11);
  const scale=Math.min(w*1.15,h*1.7)*.45;
  for(const [x,y,a,b] of constellations){
   c.globalAlpha=a*.72;c.fillStyle=b>.96?'#ffcf93':'#a9d7ff';
   c.fillRect(x*scale,y*scale,b+0.22,b+0.22)
  }
  c.restore();raf=requestAnimationFrame(draw)
 };
 draw(start);return ()=>cancelAnimationFrame(raf)
}
function intro(manual){
 if(!manual){
  if(reduced)return;
  try{if(sessionStorage.getItem('rv5-intro'))return;sessionStorage.setItem('rv5-intro','1')}catch{}
 }
 const cover=$('#opening'),mark=$('#mark'),target=$('header .brand img'),label=$('.motto');
 if(!cover.hidden||!mark.animate)return;
 cover.hidden=false;document.body.classList.add('intro');
 const a=mark.getBoundingClientRect(),b=target.getBoundingClientRect(),scale=b.width/a.width;
 const end=`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(${scale})`;
 const total=reduced?1200:2020,delay=reduced?0:970;
 const stop=reduced?()=>{}:galaxy($('canvas',cover)),anims=[];
 function play(el,frames,o){const anim=el.animate(frames,{duration:total,fill:'forwards',...o});anims.push(anim);return anim}
 play($('.sky'),[{opacity:1,offset:0},{opacity:1,offset:.52},{opacity:0,offset:.95},{opacity:0}],{});
 play(label,[{opacity:0},{opacity:1,offset:.18},{opacity:1,offset:.44},{opacity:0,offset:.62},{opacity:0}],{});
 if(!reduced)play(mark,[{transform:'translate(0,0) scale(1)'},{transform:end}],{delay,duration:total-delay-90,easing:'cubic-bezier(.68,.01,.19,1)'});
 play(target,[{opacity:0},{opacity:0,offset:.95},{opacity:1}],{});
 let timer;
 function finish(){
  clearTimeout(timer);stop();cover.hidden=true;document.body.classList.remove('intro');anims.forEach(x=>x.cancel());window.removeEventListener('resize',finish);window.removeEventListener('hashchange',finish);
 }
 $('#skipintro').onclick=finish;timer=setTimeout(finish,total);
 window.addEventListener('resize',finish);window.addEventListener('hashchange',finish);
}
function spinningGlobe(canvas){
 const ctx=canvas.getContext('2d'),tau=Math.PI*2;
 const points=[];let angle=-1.38,drag=null,on=!reduced,visible=false,last=0,af;
 for(let j=0;j<land.length;j+=2){
  const x=(land[j]-720)*tau/1440,y=(land[j+1]-360)*tau/1440;
  points.push([Math.sin(x)*Math.cos(y),Math.sin(y),Math.cos(x)*Math.cos(y)])
 }
 const india= [Math.sin(1.36)*Math.cos(.36),-Math.sin(.36),Math.cos(1.36)*Math.cos(.36)];
 const others=[[52,0],[-20,133],[1,104],[35,139],[38,-122],[-33,18]].map(([lat,lon])=>{lat*=-tau/360;lon*=tau/360;return [Math.sin(lon)*Math.cos(lat),Math.sin(lat),Math.cos(lon)*Math.cos(lat)]});
 function render(){
  const side=Math.max(1,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)));
  if(canvas.width!==side||canvas.height!==side)canvas.width=canvas.height=side;
  const sc=side/600,s=Math.sin(angle),c=Math.cos(angle),r=227;
  function project([a,b,d]){const z=d*c-a*s;return [(a*c+d*s)*r,(b*.94+z*.341)*r,z*.94-b*.341]}
  ctx.setTransform(sc,0,0,sc,300*sc,300*sc);ctx.clearRect(-300,-300,600,600);ctx.save();ctx.rotate(-.21);
  const gradient=ctx.createRadialGradient(-70,-130,8,-16,-18,278);
  gradient.addColorStop(0,'#2851a8');gradient.addColorStop(.75,'#0a255e');gradient.addColorStop(1,'#041136');
  ctx.fillStyle=gradient;ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.shadowColor='#458bfa88';ctx.shadowBlur=28*sc;ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle='#c8e7ff96';ctx.lineWidth=.9;ctx.stroke();
  const colors=['#2e5eab','#4582d1','#5aa3ff','#7cbcff','#acd5ff','#cce9ff'];
  for(const v of points){const [x,y,z]=project(v);if(z<0)continue;ctx.fillStyle=colors[Math.min(5,Math.floor(z*6))];ctx.beginPath();ctx.arc(x,y,1+z*1.47,0,tau);ctx.fill()}
  const [ix,iy,iz]=project(india);
  if(iz>0){
   for(const p of others){
    const [x,y,z]=project(p);if(z<0)continue;
    const cx=(ix+x)*.58,cy=(iy+y)*.5-Math.hypot(ix-x,iy-y)*.32;
    ctx.strokeStyle='#f3ce87b3';ctx.beginPath();ctx.moveTo(ix,iy);ctx.quadraticCurveTo(cx,cy,x,y);ctx.stroke();
    ctx.fillStyle='#fed485';ctx.beginPath();ctx.arc(x,y,3.2,0,tau);ctx.fill()
   }
   ctx.fillStyle='#fff2b9';ctx.shadowColor='#ffc752';ctx.shadowBlur=13*sc;ctx.beginPath();ctx.arc(ix,iy,6,0,tau);ctx.fill();ctx.shadowBlur=0;
  }
  ctx.restore();
  for(const i of [1,-1]){
   ctx.save();ctx.rotate(i*.49);ctx.strokeStyle='#bbcfff66';ctx.lineWidth=.95;ctx.beginPath();ctx.ellipse(0,0,294,93,0,0,Math.PI);ctx.stroke();ctx.globalCompositeOperation='destination-over';ctx.beginPath();ctx.ellipse(0,0,294,93,0,Math.PI,tau);ctx.stroke();
   const k=angle*i*4+1;ctx.fillStyle='#f1c36c';ctx.beginPath();ctx.arc(294*Math.cos(k),93*Math.sin(k),4.7,0,tau);ctx.fill();ctx.restore()
  }
 }
 const control=$('#spin');
 function tick(t){
  if(!on||!visible||drag!==null)return;
  if(t-last>33){angle+=Math.min(60,t-last)*.00012;last=t;render()}
  af=requestAnimationFrame(tick)
 }
 function resume(){cancelAnimationFrame(af);render();if(visible&&on)af=requestAnimationFrame(tick);control.textContent=on?'Pause rotation':'Rotate globe'}
 const io=new IntersectionObserver(es=>{visible=es[0].isIntersecting;resume()});io.observe(canvas);
 const ro=new ResizeObserver(render);ro.observe(canvas);control.onclick=()=>{on=!on;resume()};
 canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag!==null){angle+=(e.clientX-drag)*.009;drag=e.clientX;render()}};
 canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;resume()};
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.28:.28;render()}};
 resume();return ()=>{visible=false;cancelAnimationFrame(af);ro.disconnect();io.disconnect()}
}
function playStory(){
 const el=$('#movie');
 el.innerHTML=btn('closefilm','close','Close story')+'<video aria-label="Rv5 UKSAG. From atoms to the cosmos. Silent, captioned film." src="media/story.mp4" controls playsinline autoplay muted poster="media/horizon.webp"></video>';
 el.showModal();const vid=$('video',el);$('button',el).onclick=()=>el.close();
 el.onclose=()=>{vid.pause();el.replaceChildren()};vid.play().catch(()=>{})
}
