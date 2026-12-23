
const $=q=>document.querySelector(q),menu=$('#menu'),nav=$('nav'),theme=$('#theme');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
$('#about').onclick=()=>$('dialog').showModal();
const canvas=$('canvas'),ctx=canvas.getContext('2d'),buttons=document.querySelectorAll('.switch button');
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
const v=new Int16Array(decode(brainMesh[0])),f=new Uint16Array(decode(brainMesh[1]));
const n=v.length/4,X=new Float32Array(n),Y=X.slice(),Z=X.slice(),L=X.slice();
let yaw=-.26,pitch=.21,mode=0,light=false,drag=null,seed=23;
const rand=()=> (seed=seed*16807%2147483647)/2147483647;
const nodes=[];
for(let i=0;i<n;i++)if(v[i*4+3]<-120&&rand()<.023)nodes.push(i);
const arcs=nodes.map(i=>[i,nodes[Math.floor(rand()*nodes.length)],rand()*190]);
const dust=Array.from({length:850},()=>[rand()*1200,rand()*920,rand()*2]);
// While the cortex moves, each triangle is closed with lineTo: the browser's closePath() costs about 50 ms a
// frame on this mesh. Once it stops, one exact frame with closePath() is drawn, so the resting picture is unchanged.
function draw(moving){
 const c=Math.cos(yaw),s=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 ctx.clearRect(0,0,1200,930);
 const g=ctx.createLinearGradient(70,250,1100,640);
 (light?['#8e233c','#b74f25','#996334','#09665a']:['#ff8475','#ffb483','#ffdfad','#7be1cf']).forEach((color,i)=>g.addColorStop(i/3,color));
 ctx.fillStyle=ctx.strokeStyle=g;
 for(const [x,y,r] of dust){ctx.globalAlpha=Math.max(0,.58-((x-600)/770)**2-((y-460)/600)**2);ctx.fillRect(x,y,r*1.5,r*1.5)}
 for(let i=0;i<n;i++){
 let k=i*4,x=v[k],y=v[k+1],z=v[k+2],d=z*c-x*s;
 X[i]=600+.575*(x*c+z*s);Y[i]=435+.575*(y*cp+d*sp);Z[i]=(d*cp-y*sp)/700;
 L[i]=Math.max(.045,Math.min(1,(.56-v[k+3]/580)*(.58+.64*Z[i])));
 }
 ctx.lineWidth=1.25;
 for(let layer=0;layer<6;layer++){
 ctx.beginPath();
 for(let k=0;k<f.length;k+=9){
 const a=f[k],b=f[k+1],d=f[k+2];
 if(Math.floor(L[a]*5.99)!==layer)continue;
 ctx.moveTo(X[a],Y[a]);ctx.lineTo(X[b],Y[b]);ctx.lineTo(X[d],Y[d]);if(moving)ctx.lineTo(X[a],Y[a]);else ctx.closePath();
 }
 ctx.globalAlpha=[.015,.044,.10,.18,.27,.43][layer];ctx.stroke();
 if(mode===2){ctx.globalAlpha=.2+layer*.13;ctx.lineWidth=3;ctx.stroke();ctx.lineWidth=1.05}
 }
 for(let layer=0;layer<8;layer++){
 ctx.beginPath();ctx.globalAlpha=(layer+.45)/8;
 for(let i=0;i<n;i++){
 if(Math.floor(L[i]*7.99)!==layer)continue;
 let r=1.5+L[i]*2.8;if(moving)ctx.fillRect(X[i]-r/2,Y[i]-r/2,r,r);else ctx.rect(X[i]-r/2,Y[i]-r/2,r,r)
 }
 if(!moving)ctx.fill()
 }
 if(mode===0){
 for(let [a,b,h] of arcs){
 if(Z[a]<.08||Z[b]<-.2)continue;
 let x=X[a],y=Y[a],u=X[b],w=Y[b];
 ctx.globalAlpha=.46+Z[a]*.52;ctx.lineWidth=2.1;
 ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((x+u)*.5,(y+w)*.5-h,u,w);ctx.stroke();
 }
 }
 if(mode!==2)for(let i of nodes){
 if(Z[i]<.1)continue;
 let x=X[i],y=Y[i],r=mode?35+60*Math.cos(i)**2:13+14*Z[i];
 let glow=ctx.createRadialGradient(x,y,0,x,y,r);
 let col=mode?'255,68,97':x<680?'255,120,55':'74,239,210';
 glow.addColorStop(0,'rgba('+col+',1)');glow.addColorStop(1,'rgba('+col+',0)');
 ctx.globalAlpha=.95;ctx.fillStyle=glow;ctx.fillRect(x-r,y-r,2*r,2*r);
 ctx.fillStyle=light?'#53172a':'#fff';ctx.beginPath();ctx.arc(x,y,2.5+Z[i]*4,0,7);ctx.fill()
 }
 ctx.globalAlpha=1;
}
let pending=false,rest=0;
function update(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;draw(true);clearTimeout(rest);rest=setTimeout(()=>requestAnimationFrame(()=>draw()),150)})}}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
canvas.onpointermove=e=>{if(drag){yaw=drag[2]+(e.clientX-drag[0])*5/canvas.clientWidth;pitch=Math.max(-1.57,Math.min(1.57,drag[3]+(e.clientY-drag[1])*4/canvas.clientWidth));update()}};
canvas.onlostpointercapture=()=>drag=null;
canvas.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;e.preventDefault();if(e.key==='Home'){yaw=-.26;pitch=.21}else{yaw+=.15*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));pitch+=.15*((e.key==='ArrowDown')-(e.key==='ArrowUp'))}update()};
buttons.forEach((b,i)=>b.onclick=()=>{mode=i;buttons.forEach(t=>t.setAttribute('aria-pressed',t===b));update()});
const sun=theme.innerHTML;
theme.onclick=()=>{light=document.body.classList.toggle('light');theme.innerHTML=light?'☾':sun;theme.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');update()};
draw();
