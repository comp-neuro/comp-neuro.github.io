
const $=q=>document.querySelector(q),menu=$('#menu'),nav=$('nav'),theme=$('#theme');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
let light=false;const sun=theme.innerHTML;
theme.onclick=()=>{light=document.body.classList.toggle('light');theme.innerHTML=light?'☾':sun;theme.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');};



const tiles=[...document.querySelectorAll('button.tile')],panels=tiles.map(t=>document.getElementById(t.getAttribute('aria-controls'))),mobile=matchMedia('(max-width:760px)');
function position(){panels.forEach((p,i)=>{if(mobile.matches)tiles[i].after(p);else $('#panels').append(p)})}
position();mobile.addEventListener('change',position);
function selectPanel(id,scroll){
 panels.forEach((p,i)=>{p.hidden=p.id!==id;tiles[i].setAttribute('aria-expanded',String(!p.hidden))});
 const i=panels.findIndex(p=>!p.hidden);
 if(i>=0&&scroll)(mobile.matches?tiles[i]:$('.tiles')).scrollIntoView({block:'start',behavior:'instant'})
}
tiles.forEach((b,i)=>b.onclick=()=>{
 const id=panels[i].hidden?panels[i].id:'';
 history.replaceState(null,'',id?'#'+id:location.pathname+location.search);
 selectPanel(id,mobile.matches&&!!id);
 if(id&&!mobile.matches&&panels[i].getBoundingClientRect().bottom>innerHeight)panels[i].scrollIntoView({block:'nearest'})
});
function deepLink(){selectPanel(location.hash.slice(1),true)}
window.addEventListener('hashchange',deepLink);
if(panels.some(p=>'#'+p.id===location.hash))window.addEventListener('load',deepLink);
const items=[...document.querySelectorAll('.resource')],topics=[...document.querySelectorAll('#topics button')],query=$('#query'),more=$('#more'),clear=$('#clear');
let topic='All',limit=8;
function draw(){
 const words=query.value.toLowerCase().trim().split(/\s+/);
 const hits=items.filter(el=>(topic==='All'||el.dataset.group===topic)&&words.every(w=>(el.dataset.group+' '+el.textContent).toLowerCase().includes(w)));
 const shown=hits.slice(0,limit);items.forEach(el=>el.hidden=!shown.includes(el));
 topics.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===topic)));
 $('#amount').textContent=hits.length?'Showing '+shown.length+' of '+hits.length+(hits.length===1?' resource':' resources'):'No matches. Try a different topic or search.';
 more.hidden=hits.length<=limit;clear.hidden=topic==='All'&&!query.value;
 return shown;
}
query.oninput=()=>{limit=8;draw()};
topics.forEach(b=>b.onclick=()=>{topic=b.textContent;limit=8;draw()});
clear.onclick=()=>{topic='All';query.value='';limit=8;draw();query.focus()};
more.onclick=()=>{const n=limit;limit+=8;draw()[n]?.querySelector('a').focus({preventScroll:true})};
draw();
