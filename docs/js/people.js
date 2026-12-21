
const $=q=>document.querySelector(q),menu=$('#menu'),nav=$('nav'),theme=$('#theme');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
let light=false;const sun=theme.innerHTML;
theme.onclick=()=>{light=document.body.classList.toggle('light');theme.innerHTML=light?'☾':sun;theme.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');};


const groups=[...document.querySelectorAll('.group')],filters=[...document.querySelectorAll('.filters button')],search=$('#search');
let selected=0;
function render(){
 let total=0;const names=new Set();
 const q=search.value.trim().toLowerCase().replace(/dcm/g,'dynamic causal modelling').replace(/neuro ai/g,'neuroai');
 groups.forEach((g,i)=>{
 let hits=0;
 g.querySelectorAll('.member').forEach(m=>{
 m.hidden=!!((selected&&selected!==i+1)||!q.split(/ +/).every(w=>m.textContent.toLowerCase().includes(w)));
 if(!m.hidden){hits++;names.add(m.querySelector("h4").textContent)}
 });g.querySelectorAll('.subhead').forEach(h=>h.parentNode.hidden=!h.parentNode.querySelector('.member:not([hidden])'));g.hidden=!hits;total=names.size;
 });
 filters.forEach((b,i)=>b.setAttribute('aria-pressed',i===selected));
 $('#count').textContent=total?total+(total===1?' person':' people'):'No matches. Try a different name or interest.';
 $('#reset').hidden=!!total;
}
filters.forEach((b,i)=>b.onclick=()=>{selected=i;render()});
search.oninput=render;$('#reset').onclick=()=>{search.value='';selected=0;render();search.focus()};render();
