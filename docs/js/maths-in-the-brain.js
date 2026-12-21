
const $=q=>document.querySelector(q),menu=$('#menu'),nav=$('nav'),theme=$('#theme');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
let light=false;const sun=theme.innerHTML;
theme.onclick=()=>{light=document.body.classList.toggle('light');theme.innerHTML=light?'☾':sun;theme.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');};




const ratios=[...document.querySelectorAll('.ratios button')];
function plot(index){
 ratios.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
 const group=$('#curves');group.replaceChildren();
 for(let j=0;j<18;j++){
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');
 let d='';
 for(let k=0;k<=600;k++){
 const t=k*Math.PI/300,phase=j*.029;
 const x=(227-j*2.1)*Math.sin((index+3)*t+phase);
 const y=(207-j*2.1)*Math.sin((index+2)*t+.35);
 d+=(k?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);
 }
 path.setAttribute('d',d+'Z');path.setAttribute('opacity',.9-j*.025);group.append(path)
 }
 $('#curveTitle').textContent='Lissajous curves with a frequency ratio of '+ratios[index].textContent;
}
ratios.forEach((b,i)=>b.onclick=()=>plot(i));plot(0);
$('#copy').onclick=async()=>{
 const invite=['Maths in the Brain 2027','Friday 16 April 2027','Ian Potter Auditorium, University of Melbourne','','Please save the date. Abstract submission guidelines, deadlines and registration details will follow shortly.','The more brains, the better!'];
 if(location.protocol==='https:'&&!['localhost','127.0.0.1'].includes(location.hostname))invite.push('',location.origin+location.pathname);
 const text=invite.join('\n');
 try{await navigator.clipboard.writeText(text);$('#status').textContent='Invitation copied.'}
 catch{const field=$('#plain');field.hidden=false;field.value=text;field.select();$('#status').textContent='Select and copy the invitation below.'}
};
