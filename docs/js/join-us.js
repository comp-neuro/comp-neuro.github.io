
const $=q=>document.querySelector(q),menu=$('#menu'),nav=$('nav'),theme=$('#theme');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
let light=false;const sun=theme.innerHTML;
theme.onclick=()=>{light=document.body.classList.toggle('light');theme.innerHTML=light?'☾':sun;theme.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');};




const roles=[...document.querySelectorAll('#roles button')],guides=[...document.querySelectorAll('#guides>div')],interest=$('#interest');
const subjects=['PhD supervision','Honours or master’s project','Research position','Research collaboration'];
const intros=['I’m interested in pursuing a PhD in your lab.','I’m exploring a student research project with your lab.','I’m writing to enquire about research roles in your lab.','I’d like to discuss a potential research collaboration.'];
let current=0;
function choose(i){
 current=i;
 roles.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 guides.forEach((g,j)=>g.hidden=i!==j);
 const subject=subjects[i]+(interest.selectedIndex?' – '+interest.value:'');
 const body='Dear Adeel,\n\n'+intros[i]+'\n\n';
 $('#draft').href='mailto:adeel.razi@monash.edu?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 $('#draft').textContent=['Enquire about a PhD','Enquire about a project','Enquire about research roles','Discuss a collaboration'][i];
}
roles.forEach((b,i)=>b.onclick=()=>choose(i));
interest.onchange=()=>choose(current);choose(0);
