
const $=q=>document.querySelector(q),menu=$('#menu'),nav=$('nav'),theme=$('#theme');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
let light=false;
const sun=theme.innerHTML;
theme.onclick=()=>{light=document.body.classList.toggle('light');theme.innerHTML=light?'☾':sun;theme.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode')};


const selectors=document.querySelectorAll('.colours select');
function colour(value){document.body.dataset.colour=value;selectors.forEach(el=>el.value=value)}
selectors.forEach(el=>el.onchange=()=>colour(el.value));colour('dark');
const all=q=>[...document.querySelectorAll(q)];
all('.tabs button').forEach(b=>b.onclick=()=>{
 const gallery=b.closest('.gallery');
 gallery.querySelectorAll('button[aria-pressed]').forEach(t=>t.setAttribute('aria-pressed',t===b));
 gallery.querySelectorAll('.panel').forEach(el=>{el.hidden=el.id!==b.getAttribute('aria-controls');if(el.hidden)el.querySelector('video')?.pause()})
});
const box=$('#zoom'),large=$('#large'),photo=$('#large img');
let scale=0;
function resize(n){scale=Math.max(0,Math.min(5,n));large.classList.toggle('full',scale>0);large.style.setProperty('--size',100+scale*70+'%');$('#minus').disabled=!scale;$('#plus').disabled=scale===5;if(!scale)large.scrollTo(0,0)}
all('.frame button').forEach(b=>b.onclick=()=>{
 const img=b.querySelector('img');photo.src=img.src;photo.alt=img.alt;
 $('#title').textContent=b.closest('.gallery').querySelector('[aria-pressed=true]').textContent;
 box.showModal();resize(0);document.body.style.overflow='hidden'
});
box.onclose=()=>document.body.style.overflow='';
$('#plus').onclick=()=>resize(scale+1);$('#minus').onclick=()=>resize(scale-1);$('#fit').onclick=()=>resize(0);$('#close').onclick=()=>box.close();
function mark(){let current=all('section').filter(s=>s.getBoundingClientRect().top<innerHeight*.42).pop();all('.jump a').forEach(a=>a.classList.toggle('on',!!current&&a.hash==='#'+current.id))}
addEventListener('scroll',mark,{passive:true});mark();
