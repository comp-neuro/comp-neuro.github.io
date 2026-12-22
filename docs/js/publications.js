
const $=q=>document.querySelector(q),menu=$('#menu'),nav=$('nav'),theme=$('#theme');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
let light=false;const sun=theme.innerHTML;
theme.onclick=()=>{light=document.body.classList.toggle('light');theme.innerHTML=light?'☾':sun;theme.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');};



const year=$('#year'),find=$('#find'),sort=$('#sort'),list=$('#list'),hint=$('#hint');
let tab=0,area=0;
function make(tag,parent,txt,cls){
 const el=document.createElement(tag);if(txt)el.textContent=txt;if(cls)el.className=cls;parent.append(el);return el
}
function tabs(container,labels,change){
 labels.forEach((label,i)=>make('button',$(container),label).onclick=()=>{change(i);show()})
}
tabs('#tabs',['All','Selected papers','Peer-reviewed','Accepted & in press','Preprints','Special issues'],i=>{tab=i;area=0});
tabs('#subjects',['All areas','Brain network models','NeuroAI','Psychedelics'],i=>area=i);
const years=[...new Set(papers.map(r=>r[0]))];
years.forEach(y=>year.add(new Option(y,y)));
const totals=years.map(y=>papers.filter(r=>r[0]===y).length);
years.slice().reverse().forEach(y=>{
 const n=totals[years.indexOf(y)],b=make('button',$('#bars'),String(n));
 b.dataset.year=y;b.title=y+', '+n+(n===1?' entry':' entries');b.setAttribute('aria-label',b.title);
 make('i',b).style.height=(79*n/Math.max(...totals))+'%';
 b.onmouseenter=b.onfocus=()=>hint.textContent=b.title;
 b.onmouseleave=b.onblur=()=>hint.textContent=year.value||'Select a year to filter';
 b.onclick=()=>{year.value=year.value===y?'':y;show()}
});
function normal(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function link(parent,url,label){let a=make('a',parent,label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
const metricIds={"https://doi.org/10.1101/2024.04.03.587831": "10.1101/2024.04.03.587831", "https://arxiv.org/abs/2506.18314": "arxiv:2506.18314", "https://arxiv.org/abs/2508.06980": "arxiv:2508.06980", "https://doi.org/10.1145/3767308.3836431": "10.1145/3767308.3836431", "https://doi.org/10.1016/j.neubiorev.2026.106933": "10.1016/j.neubiorev.2026.106933", "https://doi.org/10.1038/s41586-026-10910-z": "10.1038/s41586-026-10910-z", "https://doi.org/10.1186/s12871-026-04064-8": "10.1186/s12871-026-04064-8", "https://doi.org/10.1038/s42003-026-10721-y": "10.1038/s42003-026-10721-y", "https://doi.org/10.1038/s41597-026-07312-1": "10.1038/s41597-026-07312-1", "https://doi.org/10.1098/rsta.2024.0533": "10.1098/rsta.2024.0533", "https://doi.org/10.1098/2026.0222": "10.1098/2026.0222", "https://doi.org/10.52294/001c.158926": "10.52294/001c.158926", "https://doi.org/10.1109/TMI.2026.3684491": "10.1109/TMI.2026.3684491", "https://doi.org/10.1038/s41467-026-71830-0": "10.1038/s41467-026-71830-0", "https://doi.org/10.1016/j.cmpb.2026.109250": "10.1016/j.cmpb.2026.109250", "https://doi.org/10.1002/mds.70160": "10.1002/mds.70160", "https://ieeexplore.ieee.org/abstract/document/11515300/": "10.1109/isbi61048.2026.11515300", "https://doi.org/10.64898/2026.12.11.773181": "10.64898/2026.12.11.773181", "https://doi.org/10.64898/2026.12.11.773293": "10.64898/2026.12.11.773293", "https://doi.org/10.64898/2026.10.06.757155": "10.64898/2026.10.06.757155", "https://doi.org/10.64898/2026.10.06.757069": "10.64898/2026.10.06.757069", "https://doi.org/10.48550/arXiv.2606.22813": "arxiv:2606.22813", "https://doi.org/10.48550/arXiv.2605.02675": "arxiv:2605.02675", "https://www.biorxiv.org/content/10.1101/2025.08.04.668558v2": "10.1101/2025.08.04.668558", "https://movementdisorders.onlinelibrary.wiley.com/doi/10.1002/mds.70075": "10.1002/mds.70075", "https://doi.org/10.1162/NECO.a.39": "10.1162/NECO.a.39", "https://onlinelibrary.wiley.com/doi/10.1002/hbm.70285": "10.1002/hbm.70285", "https://spj.science.org/doi/10.34133/cbsystems.0336": "10.34133/cbsystems.0336", "https://doi.org/10.1002/mds.30232": "10.1002/mds.30232", "https://doi.org/10.1177/13872877251344325": "10.1177/13872877251344325", "https://doi.org/10.21105/joss.08103": "10.21105/joss.08103", "https://doi.org/10.1016/j.conctc.2025.101515": "10.1016/j.conctc.2025.101515", "https://doi.org/10.1093/cercor/bhaf071": "10.1093/cercor/bhaf071", "https://doi.org/10.1038/s41467-025-58176-9": "10.1038/s41467-025-58176-9", "https://doi.org/10.1016/j.xinn.2024.100758": "10.1016/j.xinn.2024.100758", "https://doi.org/10.1002/mds.30109": "10.1002/mds.30109", "https://doi.org/10.1162/neco_a_01738": "10.1162/neco_a_01738", "https://doi.org/10.1038/s41583-024-00881-3": "10.1038/s41583-024-00881-3", "https://doi.org/10.1089/neu.2024.0301": "10.1089/neu.2024.0301", "https://doi.org/10.1038/s41380-024-02632-3": "10.1038/s41380-024-02632-3", "https://www.medrxiv.org/content/10.1101/2025.10.07.25337510v1": "10.1101/2025.10.07.25337510", "https://www.biorxiv.org/content/10.1101/2025.09.25.678149v1": "10.1101/2025.09.25.678149", "https://doi.org/10.1101/2025.09.07.674759": "10.1101/2025.09.07.674759", "https://www.biorxiv.org/content/10.1101/2025.08.18.671000v1": "10.1101/2025.08.18.671000", "https://www.biorxiv.org/content/10.1101/2025.06.19.660638v1": "10.1101/2025.06.19.660638", "https://www.medrxiv.org/content/10.1101/2025.06.24.25330245v1": "10.1101/2025.06.24.25330245", "https://arxiv.org/abs/2505.17962": "arxiv:2505.17962", "https://doi.org/10.1038/s41562-024-01939-z": "10.1038/s41562-024-01939-z", "https://doi.org/10.1016/j.nicl.2024.103650": "10.1016/j.nicl.2024.103650", "https://doi.org/10.1016/j.xinn.2024.100658": "10.1016/j.xinn.2024.100658", "https://doi.org/10.1038/s44220-024-00259-5": "10.1038/s44220-024-00259-5", "https://www.mdpi.com/1099-4300/26/6/484": "10.3390/e26060484", "https://doi.org/10.1093/braincomms/fcae235": "10.1093/braincomms/fcae235", "https://doi.org/10.1016/j.eswa.2024.124315": "10.1016/j.eswa.2024.124315", "https://doi.org/10.24963/ijcai.2024/592": "10.24963/ijcai.2024/592", "https://doi.org/10.1016/j.tics.2024.01.010": "10.1016/j.tics.2024.01.010", "https://doi.org/10.1016/j.nicl.2024.103585": "10.1016/j.nicl.2024.103585", "https://doi.org/10.1016/j.biopsych.2024.01.002": "10.1016/j.biopsych.2024.01.002", "https://www.sciencedirect.com/science/article/pii/S245190222300191X": "10.1016/j.bpsc.2023.07.010", "https://arxiv.org/abs/2306.13429": "arxiv:2306.13429", "https://www.sciencedirect.com/science/article/pii/S2213158223002474": "10.1016/j.nicl.2023.103556", "https://www.biorxiv.org/content/10.1101/2024.04.02.587489v1": "10.1101/2024.04.02.587489", "https://doi.org/10.1038/s41380-023-02159-z": "10.1038/s41380-023-02159-z", "https://onlinelibrary.wiley.com/doi/full/10.1111/ene.15918": "10.1111/ene.15918", "https://doi.org/10.1162/netn_a_00323": "10.1162/netn_a_00323", "https://royalsocietypublishing.org/doi/10.1098/rsfs.2023.0015": "10.1098/rsfs.2023.0015", "https://doi.org/10.1002/hbm.26251": "10.1002/hbm.26251", "https://academic.oup.com/braincomms/article/5/1/fcac329/6895901": "10.1093/braincomms/fcac329", "https://www.sciencedirect.com/science/article/pii/S0006322322014469": "10.1016/j.biopsych.2022.07.013", "https://academic.oup.com/brain/article/146/1/372/6517518": "10.1093/brain/awac018", "https://www.cell.com/neuron/fulltext/S0896-6273(23)00112-5": "10.1016/j.neuron.2023.02.008", "https://www.cell.com/neuron/fulltext/S0896-6273(22)00806-6": "10.1016/j.neuron.2022.09.001", "https://www.sciencedirect.com/science/article/pii/S0010482522007569": "10.1016/j.compbiomed.2022.106043", "https://doi.org/10.1124/pharmrev.121.000508": "10.1124/pharmrev.121.000508", "https://link.springer.com/article/10.1007/s11517-022-02633-w": "10.1007/s11517-022-02633-w", "https://www.nature.com/articles/s41598-022-16799-8": "10.1038/s41598-022-16799-8", "https://www.nature.com/articles/s41467-022-29775-7": "10.1038/s41467-022-29775-7", "https://www.biorxiv.org/content/10.1101/2021.06.22.449523v1": "10.1162/netn_a_00266", "https://www.cambridge.org/core/journals/psychological-medicine/article/effective-connectivity-during-face-processing-in-major-depression-distinguishing-markers-of-pathology-risk-and-resilience/E8480832ECC540B45E6CA8C942CFD0ED": "10.1017/s0033291722000824", "https://www.frontiersin.org/articles/10.3389/fnins.2022.827400/full": "10.3389/fnins.2022.827400", "https://www.nature.com/articles/s41386-021-01214-z": "10.1038/s41386-021-01214-z", "https://academic.oup.com/brain/article/145/3/991/6388031": "10.1093/brain/awab367", "https://ieeexplore.ieee.org/document/9599660": "10.1109/tnsre.2021.3125023", "https://www.nature.com/articles/s41598-021-02079-4": "10.1038/s41598-021-02079-4", "https://www.sciencedirect.com/science/article/pii/S1053811921009083": "10.1016/j.neuroimage.2021.118635", "https://www.nature.com/articles/s41366-021-00918-y": "10.1038/s41366-021-00918-y", "https://www.nature.com/articles/s42003-021-02447-w": "10.1038/s42003-021-02447-w", "https://movementdisorders.onlinelibrary.wiley.com/doi/10.1002/mds.28650": "10.1002/mds.28650", "https://www.mitpressjournals.org/doi/abs/10.1162/netn_a_00175": "10.1162/netn_a_00175", "https://journals.sagepub.com/doi/10.1177/11795735211015076": "10.1177/11795735211015076", "https://wellcomeopenresearch.org/articles/5-103/v3": "10.12688/wellcomeopenres.15986.3", "https://ieeexplore.ieee.org/document/9139257": "10.1109/rbme.2020.3008792", "https://elifesciences.org/articles/60673": "10.7554/eLife.60673", "https://www.nature.com/articles/s41598-020-72847-1": "10.1038/s41598-020-72847-1", "https://wellcomeopenresearch.org/articles/5-204/v2": "10.12688/wellcomeopenres.16253.2", "https://ieeexplore.ieee.org/document/9184922": "10.1109/tai.2020.3020521", "https://wellcomeopenresearch.org/articles/5-89/v2": "10.12688/wellcomeopenres.15881.2", "https://www.mitpressjournals.org/doi/full/10.1162/netn_a_00150": "10.1162/netn_a_00150", "https://www.frontiersin.org/articles/10.3389/fneur.2020.00299/full": "10.3389/fneur.2020.00299", "https://www.sciencedirect.com/science/article/pii/S1053811920300823": "10.1016/j.neuroimage.2020.116595", "https://www.mitpressjournals.org/doi/full/10.1162/netn_a_00116": "10.1162/netn_a_00116", "https://advances.sciencemag.org/content/6/5/eaay2739": "10.1126/sciadv.aay2739", "https://www.sciencedirect.com/science/article/pii/S1053811919310262": "10.1016/j.neuroimage.2019.116435", "https://www.sciencedirect.com/science/article/pii/S0022519319304588": "10.1016/j.jtbi.2019.110089", "https://www.nature.com/articles/s41467-019-12201-w": "10.1038/s41467-019-12201-w", "https://www.sciencedirect.com/science/article/pii/S1053811919306585": "10.1016/j.neuroimage.2019.116070", "https://www.sciencedirect.com/science/article/pii/S1053811919305221": "10.1016/j.neuroimage.2019.06.031", "https://www.pnas.org/content/116/7/2743": "10.1073/pnas.1815129116", "https://www.sciencedirect.com/science/article/pii/S1053811919300552": "10.1016/j.neuroimage.2019.01.055", "https://www.nature.com/articles/s41598-019-38801-6": "10.1038/s41598-019-38801-6", "https://www.sciencedirect.com/science/article/pii/S1053811918321359": "10.1016/j.neuroimage.2018.11.054", "https://www.sciencedirect.com/science/article/pii/S1053811917301568": "10.1016/j.neuroimage.2017.02.045", "https://www.sciencedirect.com/science/article/pii/S1053811918307511": "10.1016/j.neuroimage.2018.08.053", "https://www.sciencedirect.com/science/article/pii/S0165027018301328": "10.1016/j.jneumeth.2018.05.002", "https://academic.oup.com/brain/article/141/7/2156/4998819": "10.1093/brain/awy122", "https://academic.oup.com/cercor/article/28/2/726/4637602": "10.1093/cercor/bhx307", "https://www.sciencedirect.com/science/article/pii/S221315821730311X": "10.1016/j.nicl.2017.12.006", "https://linkinghub.elsevier.com/retrieve/pii/S0006322317321297": "10.1016/j.biopsych.2017.10.019", "https://www.sciencedirect.com/science/article/pii/S1053811917309606": "10.1016/j.neuroimage.2017.11.033", "https://link.springer.com/chapter/10.1007%2F978-3-030-00931-1_61": "10.1007/978-3-030-00931-1_61", "https://www.frontiersin.org/articles/10.3389/fneur.2017.00346/full": "10.3389/fneur.2017.00346", "https://doi.org/10.1162/NETN_a_00015": "10.1162/NETN_a_00015", "https://insight.jci.org/articles/view/92641": "10.1172/jci.insight.92641", "https://www.sciencedirect.com/science/article/pii/S105381191730201X": "10.1016/j.neuroimage.2017.02.090", "https://academic.oup.com/brain/article/140/4/1158/3052231": "10.1093/brain/awx022", "https://onlinelibrary.wiley.com/doi/10.1002/hbm.23527": "10.1002/hbm.23527", "https://onlinelibrary.wiley.com/doi/full/10.1002/acn3.384": "10.1002/acn3.384", "https://ieeexplore.ieee.org/document/7461023": "10.1109/msp.2015.2482121", "https://www.frontiersin.org/articles/10.3389/fnhum.2016.00195/full": "10.3389/fnhum.2016.00195", "https://www.jneurosci.org/content/36/11/3115.full": "10.1523/jneurosci.2733-15.2016", "https://www.sciencedirect.com/science/article/pii/S105381191501037X": "10.1016/j.neuroimage.2015.11.015", "https://www.sciencedirect.com/science/article/pii/S2352396415300967": "10.1016/j.ebiom.2015.08.002", "https://academic.oup.com/brain/article/138/11/3327/331512": "10.1093/brain/awv259", "https://www.sciencedirect.com/science/article/pii/S1053811914009446": "10.1016/j.neuroimage.2014.11.027", "https://onlinelibrary.wiley.com/doi/abs/10.1002/ett.2649": "10.1002/ett.2649", "https://ieeexplore.ieee.org/document/6658128": "10.1109/ngmast.2013.47", "https://ieeexplore.ieee.org/document/6253216": "10.1109/tcomm.2012.072612.110686", "https://onlinelibrary.wiley.com/doi/abs/10.1002/ett.1506": "10.1002/ett.1506", "https://ieeexplore.ieee.org/document/5374079": "10.1109/twc.2010.01.090649", "https://jwcn-eurasipjournals.springeropen.com/articles/10.1155/2010/835498": "10.1155/2010/835498", "https://ieeexplore.ieee.org/document/5506749": "10.1109/wcnc.2010.5506749", "https://ieeexplore.ieee.org/document/5378710": "10.1109/vetecf.2009.5378710", "https://ieeexplore.ieee.org/document/5199498": "10.1109/icc.2009.5199498", "https://ieeexplore.ieee.org/document/4699832": "10.1109/pimrc.2008.4699832", "https://ieeexplore.ieee.org/document/4602578": "10.1109/sibircon.2008.4602578", "https://ieeexplore.ieee.org/document/10521849": "10.1109/tai.2024.3397292", "https://iwaiworkshop.github.io/": "arxiv:2108.12245", "https://www.sciencedirect.com/science/article/pii/S1053811914004212": "10.1016/j.neuroimage.2014.05.056", "https://www.sciencedirect.com/science/article/pii/S1053811913012135": "10.1016/j.neuroimage.2013.12.009", "https://www.sciencedirect.com/science/article/pii/S1874490714000731": "10.1016/j.phycom.2014.09.004", "https://ieeexplore.ieee.org/document/6125415": "10.1109/iswcs.2011.6125415", "https://ieeexplore.ieee.org/document/6125355": "10.1109/iswcs.2011.6125355"};
const metrics=new Map();
const nearby=new IntersectionObserver(entries=>{
 let changed=false;
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting||!target.isConnected)continue;
  nearby.unobserve(target);
  const badge=target.querySelector('.metric>span');
  if(!badge||badge.classList.contains('altmetric-embed'))continue;
  badge.classList.add('altmetric-embed');changed=true;
 }
 if(changed)window._altmetric_embed_init?.();
},{rootMargin:'350px'});
function attachMetric(actions,url){
 const id=metricIds[url];if(!id)return;
 if(!metrics.has(id)){
  const box=document.createElement('div');box.className='metric';
  const badge=make('span',box);
  if(id.startsWith('arxiv:'))badge.dataset.arxivId=id.slice(6);
  else badge.dataset.doi=id;
  Object.assign(badge.dataset,{badgeType:'donut',hideNoMentions:'true',linkTarget:'_blank'});
  metrics.set(id,box);
 }
 actions.append(metrics.get(id));nearby.observe(actions);
}
function show(){nearby.disconnect();
 $('#subjects').hidden=tab!==1;
 for(const [id,val] of [['#tabs',tab],['#subjects',area]])[...$(id).children].forEach((b,i)=>b.setAttribute('aria-pressed',i===val));
 for(const b of $('#bars').children)b.setAttribute('aria-pressed',year.value===b.dataset.year);
 hint.textContent=year.value||'Select a year to filter';
 const terms=normal(find.value).split(' ');
 const hits=papers.filter(([y,k,t,a,v,u,g,cy])=>{
 if(year.value&&year.value!==y)return false;
 if(tab===1&&(!g||area&&g!==area))return false;
 if(tab>1&&(k==='Accepted'?'In press':k)!==['','','Paper','In press','Preprint','Special issue'][tab])return false;
 const s=normal([y,cy,t,a,v,u,k].join(' ')).replaceAll('dynamic causal modelling','dynamic causal modelling dcm').replaceAll('dynamic causal modeling','dynamic causal modeling dcm');
 return terms.every(w=>s.includes(w))
 });
 $('#clear').hidden=!(find.value||tab||year.value||sort.selectedIndex);
 $('#results').textContent=hits.length?hits.length+(hits.length===1?' entry':' entries'):'No matches. Try another search.';
 list.replaceChildren();
 for(const y of sort.selectedIndex?years.slice().reverse():years){
 const rows=hits.filter(r=>r[0]===y);if(!rows.length)continue;
 const group=make('div',list,'','yr');make('h2',group,y);const entries=make('div',group);
 for(const [,k,t,a,v,u,,cy] of rows){
 const art=make('article',entries,'','entry'),info=make('div',art),venue=make('div',info,'','venue');
 if(k!=='Paper')make('em',venue,k);
 venue.append(v+(cy?", "+cy+" citation":""));link(make('h3',info),u,t);if(u==='https://arxiv.org/abs/2506.18314'){
 const authors=make('p',info,'','byauthors');
 a.split(', ').forEach((name,index)=>{
 if(index)authors.append(', ');
 const [first,last]=name.replace('*','').split(' ');
 link(authors,'https://arxiv.org/search/q-bio?searchtype=author&query='+last+',+'+first[0],name.replace('*',''));
 if(name.endsWith('*'))authors.append('*');
 });
 }else make('p',info,a);
 const joint=a.split(', ').filter(name=>name.endsWith('*')).map(name=>name.slice(0,-1));
 if(joint.length===2)make('p',info,'* '+joint.join(' and ')+' contributed equally.');
 const actions=make('div',art,'','actions');
 link(actions,u,(u.includes('openreview.net')?'OpenReview':u.includes('arxiv.org')?'arXiv':k==='Special issue'?'View issue':k==='Preprint'||u.includes('10.1101/')?'Preprint':u.includes('neurips.cc')?'NeurIPS':'Read paper')).className='out';
 attachMetric(actions,u);
 const copy=make('button',actions,'Copy citation');copy.setAttribute('aria-live','polite');
 copy.onclick=async()=>{
 const citation=a.replaceAll('*','').replace(/\.$/,'')+'. ('+(cy||y)+'). '+t+(/[.?!]$/.test(t)?' ':'. ')+v+(k==='In press'?' (in press)':k==='Accepted'?' (accepted)':'')+'. '+u;
 try{await navigator.clipboard.writeText(citation);copy.textContent='Copied';setTimeout(()=>copy.textContent='Copy citation',1800)}
 catch{const field=info.querySelector('textarea')||make('textarea',info);field.value=citation;field.readOnly=true;field.setAttribute('aria-label','Citation to copy');field.focus();field.select();field.onblur=()=>field.remove()}
 };
 }
 }
}
find.oninput=year.onchange=sort.onchange=show;
$('#clear').onclick=()=>{tab=area=sort.selectedIndex=0;year.value=find.value='';show();find.focus()};
show();
