
const $=q=>document.querySelector(q),menu=$('#menu'),nav=$('nav'),theme=$('#theme');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
$('#about').onclick=()=>$('dialog').showModal();
const canvas=$('canvas'),ctx=canvas.getContext('2d'),buttons=document.querySelectorAll('.switch button');
const draw=makeBrain(ctx,brainMesh),HOME={yaw:-.26,pitch:.21},view={...HOME,mode:0,light:false};
const KEYS=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'],reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clampPitch=p=>Math.max(-1.57,Math.min(1.57,p));
// A flick keeps its momentum and coasts to rest, keys and Home glide on a critically damped spring
// (no overshoot), and a view or theme switch cross-fades. With reduced motion it all happens at once.
const spring=(x,v,t,dt)=>{const e=Math.exp(-14*dt),d=x-t,c=v+14*d;return[t+(d+c*dt)*e,(v-14*c*dt)*e]};
let drag=null,vel=[0,0],target=null,fade=null,frame=0,last=0,rest=0,exactId=0,worker=null;
const moving=()=>!!(target||vel[0]||vel[1]||fade);
function paint(exact){
 exactId++;draw(view,!exact);
 if(fade){const k=Math.min(1,(performance.now()-fade.start)/420);ctx.globalAlpha=1-k*k*(3-2*k);ctx.drawImage(fade.from,0,0);ctx.globalAlpha=1;if(k>=1)fade=null}
}
function step(now){
 frame=0;const dt=Math.min(.05,(now-last)/1000||.016);last=now;
 if(drag){paint(false);clearTimeout(rest);rest=setTimeout(requestExact,150);return}
 if(target){
 [view.yaw,vel[0]]=spring(view.yaw,vel[0],target.yaw,dt);[view.pitch,vel[1]]=spring(view.pitch,vel[1],target.pitch,dt);
 if(Math.abs(view.yaw-target.yaw)+Math.abs(view.pitch-target.pitch)<1e-4&&Math.hypot(...vel)<1e-3){view.yaw=target.yaw;view.pitch=target.pitch;target=null;vel=[0,0]}
 }else{const k=Math.exp(-4.2*dt);view.yaw+=vel[0]*dt;view.pitch=clampPitch(view.pitch+vel[1]*dt);vel=[vel[0]*k,vel[1]*k];if(Math.hypot(...vel)<.02)vel=[0,0]}
 paint(false);
 if(moving())request();else{last=0;requestExact()}
}
function request(){if(frame)return;if(!last)last=performance.now();frame=requestAnimationFrame(step)}
// The exact frame is drawn by the worker and pasted in 1:1; any newer frame makes it stale (exactId).
function requestExact(){const id=++exactId;if(worker)worker.postMessage({id,view:{...view}});else{draw(view,false);exactId=id}}
if(window.Worker&&window.OffscreenCanvas)try{
 worker=new Worker('js/brain-worker.js');
 worker.onmessage=e=>{const{id,bitmap}=e.data;if(id===exactId){ctx.clearRect(0,0,1200,930);ctx.drawImage(bitmap,0,0)}bitmap.close()};
 worker.onerror=()=>{worker.terminate();worker=null;if(!drag&&!moving())requestExact()};
}catch(e){worker=null}
function crossFade(change){
 if(reduced.matches){change();return request()}
 const from=document.createElement('canvas');from.width=1200;from.height=930;from.getContext('2d').drawImage(canvas,0,0);
 change();fade={from,start:performance.now()};request();
}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);target=null;vel=[0,0];drag={x:e.clientX,y:e.clientY,yaw:view.yaw,pitch:view.pitch,s:[[e.timeStamp,view.yaw,view.pitch]]}};
canvas.onpointermove=e=>{
 if(!drag)return;
 view.yaw=drag.yaw+(e.clientX-drag.x)*5/canvas.clientWidth;view.pitch=clampPitch(drag.pitch+(e.clientY-drag.y)*4/canvas.clientWidth);
 drag.s.push([e.timeStamp,view.yaw,view.pitch]);while(drag.s.length>2&&e.timeStamp-drag.s[0][0]>90)drag.s.shift();request();
};
canvas.onlostpointercapture=e=>{
 if(!drag)return;const s=drag.s,a=s[0],b=s[s.length-1],dt=(b[0]-a[0])/1000;drag=null;clearTimeout(rest);
 if(!reduced.matches&&dt>0&&e.timeStamp-b[0]<=90)vel=[(b[1]-a[1])/dt,(b[2]-a[2])/dt];
 request();
};
canvas.onkeydown=e=>{
 if(!KEYS.includes(e.key))return;e.preventDefault();const b=target||view;
 const next=e.key==='Home'?{...HOME}:{yaw:b.yaw+.15*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),pitch:b.pitch+.15*((e.key==='ArrowDown')-(e.key==='ArrowUp'))};
 if(reduced.matches){view.yaw=next.yaw;view.pitch=next.pitch;target=null}else target=next;
 request();
};
buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(t=>t.setAttribute('aria-pressed',t===b));if(view.mode!==i)crossFade(()=>view.mode=i)});
const sun=theme.innerHTML;
theme.onclick=()=>{const light=document.body.classList.toggle('light');theme.innerHTML=light?'☾':sun;theme.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');crossFade(()=>view.light=light)};
draw(view,false);
