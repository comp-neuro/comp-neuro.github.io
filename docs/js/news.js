
const $=q=>document.querySelector(q),menu=$('#menu'),nav=$('nav'),theme=$('#theme');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
let light=false;const sun=theme.innerHTML;
theme.onclick=()=>{light=document.body.classList.toggle('light');theme.innerHTML=light?'☾':sun;theme.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');};



const features=[...document.querySelectorAll('.feature')],buttons=[...document.querySelectorAll('#picker button')];
function pick(id){
 if(!buttons.some(b=>b.dataset.id===id))return;
 features.forEach(f=>{f.hidden=f.id!==id;if(f.hidden)f.querySelector('video')?.pause()});
 buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id))
}
buttons.forEach(b=>b.onclick=()=>{pick(b.dataset.id);history.replaceState(null,'','#'+b.dataset.id)});
function jump(id){pick(id);$('#highlights').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}
document.querySelectorAll('#stream a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();history.pushState(null,'',a.hash);jump(a.hash.slice(1))});
window.addEventListener('hashchange',()=>pick(location.hash.slice(1)||'symphony'));
pick(location.hash.slice(1)||'symphony');
const updates=[...document.querySelectorAll('.update')],cats=[...document.querySelectorAll('#cats button')],period=$('#period'),more=$('#more'),reset=$('#resetnews');
for(const y of new Set(updates.map(u=>u.dataset.year)))period.add(new Option(y,y));
let category='All',limit=6;
function draw(){
 const hits=updates.filter(u=>(!period.value||period.value===u.dataset.year)&&(category==='All'||category===u.dataset.category||(category==='People'&&u.dataset.category==='Awards')));
 updates.forEach(u=>u.hidden=!hits.slice(0,limit).includes(u));
 cats.forEach(b=>b.setAttribute('aria-pressed',b.textContent===category));
 $('#total').textContent=hits.length?'Showing '+Math.min(limit,hits.length)+' of '+hits.length+(hits.length===1?' update':' updates'):'No updates for this selection.';
 more.hidden=hits.length<=limit;reset.hidden=category==='All'&&!period.value
}
cats.forEach(b=>b.onclick=()=>{category=b.textContent;limit=6;draw()});
period.onchange=()=>{limit=6;draw()};
reset.onclick=()=>{category='All';period.value='';limit=6;draw();cats[0].focus()};
$('#allnews').onclick=()=>{category='All';period.value='';limit=updates.length;draw();$('#updates').scrollIntoView()};
more.onclick=()=>{limit+=6;draw();const first=document.querySelectorAll('.update:not([hidden])')[limit-6];if(first){first.tabIndex=-1;first.focus({preventScroll:true})}};
draw();
