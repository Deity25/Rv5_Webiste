'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const paths={
 arrow:'M3 12h17m-7-7 7 7-7 7',up:'M5 19 19 5M6 5h13v13',down:'M12 3v18m-7-7 7 7 7-7',back:'M21 12H4l7-7m-7 7 7 7',right:'m9 5 7 7-7 7',more:'m6 9 6 6 6-6',plus:'M5 12h14M12 5v14',close:'M5 5l14 14m0-14L5 19',menu:'M2 7h20M2 17h20',
 search:'M19 10.6A8.3 8.3 0 1 1 2.4 10.6a8.3 8.3 0 0 1 16.6 0ZM17 17l5 5',play:'M7 4.5 19 12 7 19.5Z',pause:'M8 5h2v14H8zM15 5h2v14h-2z',
 Earth:'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0ZM2 12h20M12 2c6.5 5 6.5 15 0 20-6.5-5-6.5-15 0-20ZM4 6q8 4 16 0M4 18q8-4 16 0',
 Water:'M1 8q2.75-3 5.5 0t5.5 0 5.5 0 5.5 0M1 13q2.75-3 5.5 0t5.5 0 5.5 0 5.5 0M1 18q2.75-3 5.5 0t5.5 0 5.5 0 5.5 0',
 Air:'M2 9h8a3.5 3.5 0 1 0-3.5-3.5M1 12h17.7a3.4 3.4 0 1 0-3.4-3.4M4 15h9a3.2 3.2 0 1 1-3.2 3.2',
 Space:'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM4 12C-7 23 13 14 20 9q5-5-2-3M3 18q4 3 16-3',
 Life:'M4 18C1 5 15 7 21 2c0 9-1 21-15 18M2 22 16 10m-6 5v-4m-1 5 5 .25',
 Intelligence:'M5 5h14v14H5zM9 9h6v6H9zM8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3M19 8h3m-3 4h3m-3 4h3',
 atom:'M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM22 12a10 4.2 0 1 1-20 0 10 4.2 0 0 1 20 0ZM17 3.34a10 4.2-60 1 1-10 17.32A10 4.2-60 1 1 17 3.34ZM17 20.66a10 4.2 60 1 1-10-17.32 10 4.2 60 1 1 10 17.32Z',
 mail:'M2 5h20v14H2zM2 6l10 8L22 6',linkedin:'M5 9v10M5 5h.01M10 19V9m0 5c0-6 9-7 9 0v5'
};
const icon=k=>`<svg class="ic ${k}" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`;
const esc=x=>String(x??'').replace(/[&<>'"]/g,z=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[z]));
const pad=n=>String(n).padStart(2,'0'), pic=(im,alt='',eager=false)=>`<img loading="${eager?'eager':'lazy'}" src="media/${im}.webp" alt="${esc(alt)}">`;
const route=(...p)=>'#/'+p.map(v=>encodeURIComponent(v)).join('/');
const link=(href,title,cls='cta',i='arrow')=>`<a class="${cls}" href="${href}">${title}${i?icon(i):''}</a>`;
const btn=(action,i,lab,cls='round')=>`<button type="button" class="${cls}" data-do="${action}" aria-label="${lab}" title="${lab}">${icon(i)}</button>`;
const eyebrow=t=>`<div class="eyebrow">${t}</div>`;
const brand=`<a class="brand" aria-label="Rv5 UKSAG home" href="#/">${pic('rv5','',true)}<span>Rv5 <b>UKSAG</b></span></a>`;
const all=Object.values(fields),topics=[], groups=['Earth','Water','Air','Space','Life','Intelligence'],main=$('main'),panel=$('#panel'),shade=$('#shade'),find=$('#search');
for (const f of all)for(const [a,sp] of Object.entries(f.groups))for(const [b,ts] of Object.entries(sp))for(const t of ts)topics.push([f.id,a,b,t]);
const firm='https://www.linkedin.com/company/rv5-uksag/', founderLink='https://www.linkedin.com/in/gaurishankar-vhadle-1540732ab/',mail='contact.rv5hq@gmail.com';
const tech=['robotics','ai','cloud','silicon','space','industry'];
const about=[['Our company','about'],['Founder & CEO','founder'],['Our vision','vision'],['Culture & heritage','industries/heritage'],['Control Center','contact']];
const pages=[['Industries','industries'],['Technology','technology'],['Services','services'],['Innovation','innovation'],['Careers','careers'],['About','about']];
const services=[
 ['design','UI/UX design','Websites, mobile products and enterprise dashboards shaped around real tasks.','User flows · Wireframes · UI system · Developer handoff','Which product or screens should we design, and who will use them?','design'],
 ['research','User research','Find out what people need before deciding what to build.','Research plan · Interviews · Findings · Recommendations','What decision will the research inform? Who could take part?','3'],
 ['review','Design review','Review a digital journey from the first screen to the final confirmation.','Annotated screens · Usability findings · Accessibility observations','Which journey should we review? Include a public URL if helpful.','laptop'],
 ['testing','Prototype testing','Observe how people use a working prototype and identify the points where they hesitate.','Task script · Observations · Prioritised improvements','What task should participants be able to complete?','phone']
];
const products=[
 ['phone','Rv5 Phone','A camera and field notebook in one. Keep an inscription, a translation and a spoken memory together.','Capture','People could attach a recording to the original image and choose who can read the transcript.'],
 ['laptop','Rv5 Laptop','A portable desk for field research. Compare recordings, drawings and source notes side by side.','Study','A local project folder would preserve each version until the next opportunity to connect.'],
 ['watch','Rv5 Watch','A quiet companion for reading, fieldwork and travel, with a physical crown for setting a focus interval.','Focus','A subtle vibration would mark the end of a session without disturbing the room.'],
 ['mobility','Vyom GT','A grand touring concept for the road between the city and the coast.','Travel','See how road, ferry and rail connections fit together in the Rv5 Travel study.']
];
const projects=[
 ['skill','Skill Trust Graph','laptop','Follow a skill back to a project, its evidence and a mentor’s feedback.'],
 ['travel','Rv5 Travel','mobility','Compare travel times for a route that crosses land and water.'],
 ['nexus','Nexus ERP','7','Issue supplies from a campus workshop and follow the stock movement.'],
 ['martanda','Martanda Bhairava','6','See how permission shapes a community archive.'],
 ['learning','Learning path','gurukul','Choose a course and explore your next activity.'],
 ['history','India through time','park','Look at history through architecture, scripts and public journeys.'],
 ['material','Materials catalogue','ore','Compare sample prices for different quantities of raw materials.']
];
const photo=(f,a='',b='',t='')=>{
 const p=[a,b,t].join(' ');
 if(/Skin|dermatology/i.test(p))return 'skin';
 if(/brain|neurology|neurosurgery/i.test(p))return 'brain';
 if(/zippers/i.test(p))return 'zipper';
 if(/manipulation|dexterous|finger joints/i.test(p))return 'dexterity';
 if(/polar|antarct|arctic/i.test(p))return 'polar';
 if(/(?:aviation|airport|aircraft|air )/i.test(p))return 'flight';
 if(/petroleum|natural gas/.test(p.toLowerCase()))return 'oil';
 if(/ornaments|jewellery/i.test(p))return 'luxury';
 if(/temples|martanda|monuments/i.test(p))return '6';
 if(/subsea|submers|ferrie|marine transit/i.test(p))return 'ocean';
 if(/orbital transport/i.test(p))return 'space';
 if(/tunnel transport|rail & road/i.test(p))return 'city';
 if(/watches/i.test(p))return 'watch';
 if(/universities|research labs/i.test(p))return 'campus';
 if(/everyday objects/i.test(p)&&!t)return 'zipper';
 if(/laptop/i.test(p))return 'laptop';
 if(/phone/i.test(p))return 'phone';
 if(/science parks/i.test(p))return 'park';
 if(f.id==='health'&&a&&!/heart|cardio/i.test(p))return /clinical/i.test(p)?'8':'3';
 return f.img;
};
const dropdown=['industries','technology','about'];
const titleLink=(name,key)=>`<a href="#/${key}">${name}${icon('up')}</a>`;
$('header').innerHTML=brand+`<nav aria-label="Main">${pages.map(([label,key])=>dropdown.includes(key)?`<button data-toggle="${key}" aria-expanded="false">${label}${icon('more')}</button>`:`<a href="#/${key}">${label}</a>`).join('')}</nav><div class="tools">${btn('search','search','Search Rv5','bare')}<i></i>${link('#/contact','Contact','cta contact','up')}<button class="bare mobile" data-toggle="mobile" aria-label="Menu" aria-expanded="false">${icon('menu')}</button></div>`;
$('footer').innerHTML=`<div class="footerlinks"><div>${brand}<p>Anantam Atikramya<br>Beyond Every Horizon</p><button class="replay" data-do="intro">${icon('play')} Replay intro</button></div><div><b>Explore</b>${pages.slice(0,4).map(([n,k])=>link('#/'+k,n,'','')).join('')}</div><div><b>Company</b>${[...about.slice(0,3),pages[4]].map(([n,k])=>link('#/'+k,n,'','')).join('')}</div><div><b>Connect</b>${link('#/contact','Control Center','','')+link('mailto:'+mail,mail,'','')+link(firm,'LinkedIn','','up')}</div></div><div class="legal"><span>© 2026 Rv5 UKSAG</span><a href="#/privacy">Privacy & credits</a><button data-do="top">Back to top ↑</button></div>`;
let openNav='',navTrigger,selection=[],current=[],cleanup=[],slidesIndex=0;
function closeNav(focus=false){
 panel.hidden=shade.hidden=true;document.body.classList.remove('openNav');
 $$('[data-toggle]').forEach(e=>e.setAttribute('aria-expanded','false'));
 if(focus)navTrigger?.focus(); openNav='';
}
function showPanel(key,trigger){
 if(key===openNav){closeNav(true);return}
 closeNav();openNav=key;navTrigger=trigger;trigger.setAttribute('aria-expanded','true');
 panel.hidden=shade.hidden=false;document.body.classList.add('openNav');panel.className=key;
 const heading=key==='mobile'?'Menu':key==='about'?'About Rv5':key==='technology'?'Technology':'Industries';
 panel.innerHTML=`<div class="panelhead">${key==='mobile'?'<strong>Menu</strong>':link('#/'+key,'Explore '+heading,'inline')}${btn('close','close','Close menu','bare')}</div><div class="menuBody"></div>`;
 if(key==='industries'){
  const x=Object.hasOwn(fields,current[1])?fields[current[1]]:fields.robotics;selection=validPath(current.slice(1))?current.slice(1,4):[x.id];
  $('.menuBody',panel).innerHTML=`<div class="tree">${['Industry','Discipline','Specialty','Subject'].map((e,i)=>`<div><small>${e}</small><div id="col${i}" class="column"></div></div>`).join('')}</div><div class="navPreview"></div>`;
  tree(0);
  for (const b of $$('[data-level][aria-pressed=true]',panel))b.parentNode.scrollTop=Math.max(0,b.offsetTop-b.parentNode.offsetTop-50);
 }else if(key==='technology')$('.menuBody',panel).innerHTML=tech.map(k=>`<a class="techline" href="#/industries/${k}">${pic(fields[k].img)}${fields[k].short}${icon('up')}</a>`).join('');
 else $('.menuBody',panel).innerHTML=(key==='mobile'?[...pages,['Our vision','vision'],['Founder & CEO','founder'],['Control Center','contact']]:about).map(([n,k])=>titleLink(n,k)).join('');
}
function tree(from){
 const f=fields[selection[0]];
 const a=f.groups,b=a[selection[1]]||Object.values(a)[0];
 if(!a[selection[1]])selection[1]=Object.keys(a)[0];
 if(!b[selection[2]])selection[2]=Object.keys(b)[0];
 const vals=[Object.keys(fields),Object.keys(a),Object.keys(b),b[selection[2]]];
 for(let i=from;i<4;i++){
  const col=$('#col'+i);col.innerHTML=vals[i].map(v=>i===3?link(route('industries',...selection.slice(0,3),v),v,'branch','up'):`<button class="branch" data-level="${i}" data-value="${esc(v)}" aria-pressed="${v===selection[i]}">${i?v:fields[v].short}${icon('right')}</button>`).join('');
  if(i>0)col.insertAdjacentHTML('beforeend',link(route('industries',...selection.slice(0,i)),'Overview','see'));
 }
 $('.navPreview').innerHTML=`${pic(photo(f,...selection.slice(1)))}<h3>${f.short}</h3>${link(route('industries',f.id),'Open industry','inline')}`;
}
function setTree(b){
 const i=+b.dataset.level;
 selection=selection.slice(0,i).concat(b.dataset.value);
 $$('.branch',b.parentElement).forEach(z=>z.setAttribute('aria-pressed',String(z===b)));tree(i+1)
}
function invitation(text='Have a question for Rv5?',url='#/contact',label='Get in touch'){
 return `<section class="invitation row"><h2>${text}</h2>${link(url,label,'cta','up')}</section>`
}
function cover(tag,h,p,img,action='',pos=''){
 return `<section class="cover ${pos}"><div>${eyebrow(tag)}<h1>${h}</h1><p>${p}</p>${action}</div>${img?pic(img,'',true):''}</section>`;
}
function blockTitle(tag,h,extra=''){return `<div class="row sectitle"><div>${eyebrow(tag)}<h2>${h}</h2></div>${extra}</div>`}
function card(f){
 return `<a href="#/industries/${f.id}" class="card ${f.id}"><div class="photo">${pic(f.img)}</div><span>${f.short}${icon('up')}</span></a>`
}
function grid(ids){return `<div class="cards">${ids.map(k=>card(fields[k])).join('')}</div>`}
const slides=[
 ['horizon','From atoms<br>to the <em>cosmos.</em>','Rv5 brings education, design and research together to explore how people learn, build and live.','Explore industries','industries','Humanoid robotics','industries/robotics'],
 ['space','A classroom<br>in <em>orbit.</em>','Follow an Earth observation from a satellite in space to a student’s desk in India.','Explore space','industries/space','Space & astronomy','industries/space'],
 ['ocean','Below the<br><em>surface.</em>','Explore the sea through research submersibles, the ecosystems they encounter and a virtual dive.','Explore oceans','industries/water','Ocean exploration','industries/water'],
 ['silicon','The world<br>in a <em>chip.</em>','Trace the connections between semiconductor design, robotics and the devices we carry.','Explore silicon','industries/silicon','Rv5 Silicon','industries/silicon'],
 ['gurukul','Learning<br>for <em>life.</em>','From a teacher’s voice in the Gurukul to independent research in a lab, discover our vision for education.','Explore education','industries/education','Education vision','industries/education']
];
function home(){
 return `<section class="hero" aria-label="Featured stories"><div id="frames"></div><div class="herofoot"><div class="slidebuttons">${btn('previous','back','Previous slide')}${btn('next','arrow','Next slide')}<div class="indicators">${slides.map((s,i)=>`<button data-slide="${i}" aria-label="Show ${s[5]}"></button>`).join('')}</div></div><div id="feature"></div></div></section>
 <nav class="ribbon" aria-label="Explore by theme">${groups.map(g=>`<a href="${route('industries','theme',g)}">${icon(g)}<span>${g}</span></a>`).join('')}</nav>
 <section class="section highlights">${blockTitle('Our universe','Explore industries',link('#/industries','All 22 industries','inline'))}<div class="tabs" id="spot">${['Featured','Technology','Planet','People'].map((t,i)=>`<button data-spot="${i}" aria-pressed="${!i}">${t}</button>`).join('')}</div><div id="featured">${grid(spotlights[0])}</div></section>
 <section class="world split"><div>${eyebrow('Our vision')}<h2>From India<br>to the universe.</h2><p>Rv5 began with a question about education. How could a lesson connect the small things we make to the much larger world they belong to?</p>${link('#/vision','Discover our vision','cta white')}</div><div class="globe"><canvas id="planet" tabindex="0" aria-label="Globe. Drag or use the arrow keys to rotate."></canvas><button id="spin">Pause rotation</button></div></section>
 ${designLab()}
 <section class="section aligned">${blockTitle('What we do today','Design & research',link('#/services','Explore services','inline'))}<div class="split statement">${pic('design','Reviewing a product interface')}<div><p>We help organisations understand their users and turn research into websites, apps and working prototypes.</p>${services.map(([k,n])=>link('#/services/'+k,n,'line','up')).join('')}</div></div></section>
 ${founder(false)}${invitation('Find your field at Rv5.','#/careers','Explore career paths')}`
}
const spotlights=[['health','ai','robotics','space','mobility','earth','cloud','water'],['silicon','cloud','ai','robotics','industry','media','finance','consumer'],['earth','water','air','space','energy','environment','food','architecture'],['education','health','heritage','society','consumer','travel','finance','media']];
function slide(i){
 slidesIndex=(i+slides.length)%slides.length;
 const [im,h,p,n,url,label,to]=slides[slidesIndex], target=$('#frames'),prev=$('.frame:not(.leaving)',target);
 if(prev){prev.classList.add('leaving');prev.setAttribute('inert','');setTimeout(()=>prev.remove(),580)}
 $('.hero').classList.toggle('night',!!slidesIndex);
 target.insertAdjacentHTML('beforeend',`<article class="frame ${slidesIndex?'deep':'dawn'}">${pic(im,'',true)}<div class="heroText">${eyebrow('One vision. Infinite possibilities.')}<h1>${h}</h1><p>${p}</p><div class="buttons">${link('#/'+url,n,'cta','arrow')}<button class="watch" data-do="story"><span>${icon('play')}</span>Our story</button></div></div></article>`);
 $('#feature').innerHTML=link('#/'+to,label,'pin','up');
 $$('[data-slide]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===slidesIndex)))
}
function designLab(){
 return `<section class="lab section">${blockTitle('Innovation lab','Designed by Rv5',link('#/innovation','Visit innovation','inline'))}<div class="product"><div class="productArt"></div><div><div class="tabs">${products.map(([k,n],i)=>`<button data-product="${i}">${n.replace('Rv5 ','')}</button>`).join('')}</div><div id="spec"></div></div></div></section>`
}
function model(i){
 const [im,n,d]=products[i];$('.productArt').innerHTML=pic(im,n,true);
 $('#spec').innerHTML=`<small>Product concept · 0${i+1}</small><h2>${n}</h2><p>${d}</p>${link(route('product',im),'Explore concept','inline')}`;
 $$('[data-product]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
}
function founder(full=true){
 const h=full?'h1':'h2';
 return `<section class="founder"><div>${eyebrow('Founder & CEO')}<${h}>Gaurishankar<br><em>Vhadle</em></${h}><p>Gaurishankar named Rv5 in honour of Rajshri Vhadle and five sisters. His earliest projects explored how students learn and how technology can carry a story forward.</p>${full?link(founderLink,'Connect on LinkedIn','cta white','up'):link('#/founder','Meet our founder','cta white')}</div></section>`
}

const norm=t=>String(t).toLowerCase().replace(/\btires?\b|\btyres\b/g,'tyre').replace(/\b(automotive|automobile|automobiles)\b/g,'cars').replace(/[^a-z0-9]+/g,' ').trim();
const match=(t,q)=>q.split(' ').every(v=>norm(t).includes(v));
const names=path=>[fields[path[0]].short,...path.slice(1)];
function results(term,out,category='',global=false){
 const q=norm(term),shown=[];
 if(global){
  for(const [n,k] of [...pages,...about,['Gaurishankar Vhadle · Founder & CEO','founder'],...services.map(([k,n])=>[n,'services/'+k]),...products.map(([k,n])=>[n,'product/'+k]),...projects.map(([k,n])=>[n,'project/'+k])]){
   if((q?match(n,q):shown.length<7)&&!shown.some(s=>s[0]==='#/'+k))shown.push(['#/'+k,n])
  }
 }
 if(q){
  for(const f of all.filter(f=>!category||category===f.cat)){
   if(match(f.name+' '+f.short,q))shown.push([route('industries',f.id),f.name]);
   for(const [a,bs] of Object.entries(f.groups)){
    if(match(a,q))shown.push([route('industries',f.id,a),f.short+' › '+a]);
    for(const b of Object.keys(bs))if(match(b,q))shown.push([route('industries',f.id,a,b),f.short+' › '+a+' › '+b])
   }
  }
  for(const path of topics){
   const f=fields[path[0]],name=names(path).join(' › ');
   if((!category||category===f.cat)&&match(f.name+' '+name,q))shown.push([route('industries',...path),name])
  }
 }
 out.innerHTML=`<small>${!q?'Quick links':shown.length?shown.length+' result'+(shown.length===1?'':'s'):'No matches. Try a different subject or theme.'}</small>`;
 let n=0;
 function more(){
  out.insertAdjacentHTML('beforeend',shown.slice(n,n+18).map(([u,v])=>link(u,esc(v),'line','up')).join(''));n+=18;
  if(shown.length>n){const b=document.createElement('button');b.className='inline';b.textContent='Show more results';b.onclick=()=>{b.remove();more()};out.append(b)}
 } more();
}
function search(){
 closeNav();find.innerHTML=`<div class="row">${eyebrow('Search Rv5')+btn('closefind','close','Close search','bare')}</div><label class="finder">${icon('search')}<input autofocus type="search" placeholder="Search industries, projects and people" aria-label="Search the site"></label><div class="results"></div>`;
 const inp=$('input',find);inp.oninput=()=>results(inp.value,$('.results',find),'',true);inp.oninput();find.showModal();inp.focus()
}
function directory(cat=''){
 return `<section class="section directory"><div class="row titlebar"><div>${eyebrow('Our universe')}<h1>${cat||'All industries'}</h1></div><label class="finder">${icon('search')}<input id="query" type="search" aria-label="Find an industry or subject" placeholder="Search ${topics.length} subjects"></label></div>
 <div class="tabs categories">${['',...groups].map(g=>`<a href="${g?route('industries','theme',g):'#/industries'}" aria-current="${g===cat}">${g||'All industries'}</a>`).join('')}</div>
 <p class="smallcopy">Our long-term research and design interests. See <a href="#/services">Services</a> for work you can commission today.</p>
 <div class="results" hidden></div><div class="cards">${all.filter(f=>!cat||cat===f.cat).map(card).join('')}</div></section>${invitation('Explore careers by industry.','#/careers','Career explorer')}`
}
function breadcrumbs(path){
 return `<nav class="crumbs" aria-label="Breadcrumb"><a href="#/industries">Industries</a>${names(path).map((n,i)=>icon('right')+(i===path.length-1?`<span>${n}</span>`:link(route('industries',...path.slice(0,i+1)),n,'',''))).join('')}</nav>`
}
function validPath(p){
 const f=fields[p[0]];if(!Object.hasOwn(fields,p[0])||p.length>4)return false;
 const [id,a,b,t]=p;
 return (!a||Object.hasOwn(f.groups,a))&&(!b||Object.hasOwn(f.groups[a],b))&&(!t||f.groups[a]?.[b]?.includes(t))
}
function industry(path){
 if(!validPath(path))return missing();
 const [id,a,b,t]=path,f=fields[id],g=f.groups, entries= t?[]:b?g[a][b]:Object.keys(a?g[a]:g);
 const h=t||b||a||f.name,tag=t?'Subject':b?'Specialty':a?'Discipline':'Industry vision';
 const text=t?connections(path):b?f.ideas[b]:a?`${f.title} Explore how ${a.toLowerCase()} fits into our vision for ${f.short.toLowerCase()}.`:f.body;
 const part=`<section class="section area">${blockTitle(f.short,t?'Related subjects':b?'Choose a subject':a?'Choose a specialty':'Explore disciplines',link(route('careers',...path),'Explore careers','inline'))}<div class="branches">${(t?g[a][b].filter(x=>x!==t):entries).map((v,i)=>{
 const tail=t?[id,a,b,v]:path.concat(v);
 const count=b?'':a?g[a][v].length+' subjects':Object.keys(g[v]).length+' specialties';
 return `<a href="${route('industries',...tail)}"><small>${pad(i+1)}</small><div>${v}${count?'<p>'+count+'</p>':''}</div>${icon('up')}</a>`}).join('')}</div></section>`;
 return breadcrumbs(path)+cover(tag+' · '+f.short,h,text,photo(f,a,b,t),link(t?route('careers',...path):'#panel-start',t?'Explore career paths':'Explore '+(b?'subjects':a?'specialties':'disciplines'),'cta',t?'arrow':'down'),id)+
 `<div id="panel-start"></div>`+(!t?part:'')+fieldStudy(f,path)+(t?part:'')+
 `<section class="section">${blockTitle('Across Rv5','Connected fields') }<div class="cards three">${f.links.map(k=>card(fields[k])).join('')}</div></section>`+invitation('Have an idea for '+f.short.toLowerCase()+'?',route('contact','partner',...path),'Discuss a project')
}
function connections(path){
 const t=path[3];
 const notes={
 'Dexterous hands':'Compare a fingertip’s path as it changes from an open palm to a gentle grip.',
 'Bipedal walking':'Explore how each step alternates between one point of support and two.',
 'Epidermis':'A teaching model could separate the outer layer of skin from the layers beneath it.',
 'Brain':'A digital atlas could pair a labelled three-dimensional view with an accessible text description.',
 'Copper':'Follow one specimen from field notes to its place inside a circuit board.',
 'IaaS':'Compare renting computing infrastructure with managing the same hardware on site.',
 'PaaS':'Map the tools a team would use to deploy and monitor a shared application.',
 'SaaS':'Study how people join a hosted application and manage shared work.',
 'Pins':'Compare a pin’s head, shaft and point at different scales.',
 'Zippers':'Follow the slider as it brings two rows of teeth together.',
 'Tyre air filling':'Map the steps in finding an available air station on a trip.',
 'Nataraja':'The ring of flames around the dancer gives a circular frame to a moment of movement.'
 };
 if(notes[t])return notes[t];
 const [id,a,b]=path;
 return 'Project idea for '+t+' · '+fields[id].ideas[b]
}
function dive(path){
 const flecks=Array.from({length:55},(_,i)=>`<i style="left:${i*71%100}%;top:${i*i*61%130-15}%;--z:${0.3+(i%7)/6};--d:${i%4+1}px"></i>`).join('');
 return `<section class="section split fieldstudy abyss">
 <div class="studyart underwater">${pic('ocean','Rv5 submersible concept in a fictional underwater canyon')}<div class="depthveil"></div><div class="plankton" aria-hidden="true">${flecks}</div><div class="gauge" aria-hidden="true"></div><span id="metres">10 m</span></div>
 <div>${eyebrow('Virtual dive · Illustrated concept')}<h2>Into the blue</h2><p>Move the depth slider to explore a fictional underwater canyon as the light changes.</p>
 <label for="dive">Depth below the surface</label><input id="dive" type="range" min="10" step="10" max="1200" value="10" aria-valuetext="10 metres">
 <p id="logbook" aria-live="polite">Sunlit reef · Look for the orange coral on the right.</p>
 ${link(route('contact','partner',...path),'Discuss an ocean project','inline')}</div></section>`
}
function descend(e){
 const v=Number(e.target.value),a=$('.underwater');
 a.style.setProperty('--depth',String((v-10)/1190));$('#metres').textContent=v.toLocaleString('en-IN')+' m';e.target.setAttribute('aria-valuetext',v+' metres');
 const text=v<140?'Sunlit reef · Look for the orange coral on the right.':v<600?'The descent · The walls of the canyon disappear into shadow.':v<990?'Into the twilight · Follow the beams in front of the submersible.':'Night dive · Imagine recording the drifting specks lit by the lamps.';
 if($('#logbook').textContent!==text)$('#logbook').textContent=text
}
function fieldStudy(f,path){
 if(f.id==='water'&&path[1]!=='Freshwater')return dive(path);
 let mode=f.id;
 if(mode==='earth'&&path[1]==='Polar regions')mode='polar';
 const skin=path[2]==='Skin',head=mode==='health'&&photo(f,...path.slice(1))==='brain';
 const stories={
 space:['space','From orbit to India','A coastline from above','Follow a proposed lesson from a space mission to the geography classroom.'],
 silicon:['silicon','Rv5 Silicon','Inside a device','Trace a photograph from the camera to the screen of a phone.'],
 architecture:['campus','Architecture study','From drawing to campus','Move between a line study and the finished architectural concept.'],
 polar:['polar','Polar field notes',path[2]?path[2]+' in focus':'Life at the poles','A polar research journal could bring photographs, coordinates and observations from a field trip into one place.'],
 heritage:['dancer','Living traditions','The rhythm of creation','Study the circle of flames, the lifted foot and the balance of the bronze. The artwork is a contemporary interpretation of Nataraja.'],
 health:skin?['skin','Anatomy study','Beneath the surface','Select a layer to see its location on an illustrative model.']:head?['brain','Anatomy study','A map of the brain','Explore how a teaching atlas could move between a whole organ and its fine detail.']:['heart','Anatomy study','Inside the heart','Explore an example of how a learner could examine the shape and structure of an organ.'],
 robotics:['horizon','Design study','A closer look at the humanoid','Explore three features of a proposed Rv5 learning companion.'],
 cloud:['cloud','Rv5 Cloud','From device to data centre','Follow a field note through a sample cloud workflow.']
 };
 const [im,tag,h,p]=stories[mode]||[photo(f,...path.slice(1)),'Research direction',f.title,f.body];
 const list={
  space:[['Orbit','A satellite records a view of a coastline for a class to study.'],['Ground','An archive keeps the image alongside its date, scale and observation details.'],['Classroom','Students trace the outline of the coast, then compare it with a second image taken years later.']],
  silicon:[['Capture','A camera sensor turns incoming light into a grid of electrical signals.'],['Process','An image processor uses those readings to build a colour picture.'],['Display','A display controller sends the picture to the screen, where you can zoom in on a single detail.']],
  robotics:[['Vision','A depth camera could locate the object a learner points towards.'],['Listening','A visible indicator would show when voice input is active.'],['Touch','Pressure sensors would help the hand adjust its grip on different objects.']],
  cloud:[['Device','Field notes remain on the device when a connection drops.'],['Sync','After reconnection a queue checks which revisions need review.'],['Archive','The shared archive keeps the approved revision and its source together.']],
  health:path[2]==='Skin'?[['Epidermis','Explore the outer surface of the skin.'],['Dermis','Locate hair follicles and supporting tissue in the illustration.'],['Hypodermis','Compare the tissue beneath the skin with the layers above it.']]:head?[['Overview','Begin with a side view and note the shape of the whole brain.'],['Detail','Look closely at the repeating folds of the surface.'],['Study','Sketch a shape you recognise and compare it with a labelled atlas.']]:[['Overview','Start with the complete shape of the heart.'],['Detail','Compare the paths of the vessels at the top of the model.'],['Study','Switch to the anatomy directory for a closer look at the other systems.']]
 }[mode];
 const custom=({education:['project','learning'],mobility:['project','travel'],ai:['project','nexus'],earth:['project','material'],heritage:['project','martanda'],consumer:['innovation'],industry:['project','material'],silicon:['innovation']})[mode];
 const isSkin=mode==='health'&&skin;
 const phase=isSkin?Math.max(0,list.findIndex(x=>x[0]===path[3])):0;
 return `<section class="section split fieldstudy ${mode}" data-phase="${phase}"><div class="studyart">${isSkin?pic('skin','Illustrative skin layers')+'<i class="layerFocus"></i>':pic(im)}${mode==='architecture'?'<div class="drawing"></div>':''}${mode==='robotics'?'<i class="beacon"></i>':''}</div><div>${eyebrow(tag)}<h2>${h}</h2><p>${p===f.body&&path.length===1?f.task:p}</p>
 ${mode==='architecture'?'<label>Drawing to concept<input aria-label="Drawing to concept" id="reveal" type="range" min="0" max="100" value="53"></label>':''}
 ${list?`<div class="tabs details">${list.map(([label,note],i)=>`<button data-step="${i}" data-note="${esc(note)}" aria-pressed="${i===phase}">${label}</button>`).join('')}</div><p id="detail" aria-live="polite">${list[phase][1]}</p>`:''}
 ${custom?link(route(...custom),custom.length===1?'Explore product studies':'Open interactive study','inline'):link(route('contact','partner',...path),'Discuss this direction','inline')}</div></section>`
}
function career(path){
 if(!validPath(path))path=['robotics'];
 return cover('Careers at Rv5','Find your field.','Explore possible career paths by industry and subject. These are examples for career planning. There are no advertised vacancies.','3')+`<section class="section split formpage career"><div><h2>Career explorer</h2><div id="selects" data-initial="${esc(JSON.stringify(path))}"></div><button class="inline" data-do="resetcareer">Reset choices</button></div><div id="paths" aria-live="polite"></div></section>`+invitation('Talk to our team.','#/contact/careers','Career enquiries')
}
function selectBlock(n,label,opts,value){
 return `<label>${label}<select name="${n}">${opts.map(o=>{const [v,t]=Array.isArray(o)?o:[o,o];return `<option value="${esc(v)}" ${v===value?'selected':''}>${esc(t)}</option>`}).join('')}</select></label>`
}
function setCareer(path,focus=-1){
 const [id,a,b,t]=path,f=fields[id],s=$('#selects');
 s.innerHTML=selectBlock('industry','Industry',all.map(d=>[d.id,d.name]),id)+selectBlock('area','Discipline',[['','All disciplines'],...Object.keys(f.groups)],a)+(a?selectBlock('specialty','Specialty',[['','All specialties'],...Object.keys(f.groups[a])],b):'')+(b?selectBlock('topic','Subject',[['','All subjects'],...f.groups[a][b]],t):'');
 $$('select',s).forEach((el,i)=>el.onchange=()=>{
  const next=path.slice(0,i);if(el.value)next.push(el.value);
  history.replaceState(null,'',route('careers',...next));current=['careers',...next];setCareer(next,i)
 });
 if(focus>=0)$$('select',s)[focus]?.focus({preventScroll:true});
 const title=t||b||a||f.short;
 const challenge=b?f.ideas[b]:f.task;
 const approaches=['Make a small prototype, explain how it works and document what you would change after a test.','Observe one person completing a task. Map where the experience breaks down and propose a change.','Frame a research question, compare two sources and describe the limits of your evidence.'];
 $('#paths').innerHTML=`${eyebrow('Illustrative paths')}<h2>${title}</h2><p>Portfolio challenge</p><p>${challenge}${t?' Use <strong>'+t+'</strong> as your example and explain what you would test first.':''}</p>${f.roles.map((n,i)=>`<details><summary>${n}${icon('plus')}</summary><p>${approaches[i]}</p>${link(route('contact','careers',...path)+'?role='+i,'Express interest','inline')}</details>`).join('')}${link(route('industries',...path),'Explore '+title,'inline')}`
}
function servicesPage(key){
 const s=services.find(x=>x[0]===key);
 if(s)return cover('Services',s[1],s[2],s[5],link('#/contact/'+key,'Start a brief'))+`<section class="section">${blockTitle('How we work','Project stages')}<div class="steps">${['Understand the task','Make and test','Review together'].map((v,i)=>`<div><small>0${i+1}</small><h3>${v}</h3><p>${[s[4],'We agree on an example journey, try it with the people it serves and document the points of friction.','Review the findings and agree on what to change next.'][i]}</p></div>`).join('')}</div><h3>What you receive</h3><p>${s[3]}</p>${link('#/services','All services','inline')}</section>`+invitation('Tell us about your project.','#/contact/'+key,'Start a brief');
 return cover('Services','Design & research.','We work with organisations on digital experiences, from an initial research question to a tested interface.','design',link('#/contact/design','Start a project'))+`<section class="section">${blockTitle('Available today','Work with Rv5')}${services.map(([k,n,d,l],i)=>`<article class="service"><small>0${i+1}</small><div><h3>${n}</h3>${link('#/services/'+k,'How it works','inline')}</div><div><p>${d}</p><b>${l}</b></div>${link('#/contact/'+k,'Start a brief','cta soft','up')}</article>`).join('')}</section>`+invitation();
}
function founderPage(){return founder()+`<section class="section split editorial"><div>${eyebrow('Gaurishankar Vhadle')}<h2>How the work began.</h2></div><div><p>As a BTech student, Gaurishankar built a learning dashboard, an interactive history of India and a materials catalogue. Each started with the same design question. When people face a lot of information, how can a screen help them decide what to do next?</p><p>That question now shapes Rv5’s design and research work. His longer-term ambition is a place where learners can return at any age, from the first stories they hear at home to independent research.</p>${link('#/innovation','Explore the projects','inline')}</div></section>`+invitation('Contact the founder.','#/contact/founder','Write to Rv5')}
function aboutPage(vision=false){
 return cover(vision?'Our vision':'About Rv5 UKSAG',vision?'From India to the universe.':'A family name.<br>A shared purpose.',vision?'One vision. Infinite possibilities. We want learners to follow an idea across disciplines, from the material in a chip to the world seen from orbit.':'Rv5 UKSAG is an Indian design and research venture founded by Gaurishankar Vhadle. Our name honours Rajshri Vhadle and five sisters.',vision?'space':'campus',link(vision?'#/industries':'#/founder',vision?'Explore industries':'Meet our founder'))+
 `<section class="section split editorial"><div>${eyebrow('Beyond Every Horizon')}<h2>Anantam Atikramya</h2></div><div><p>Education comes first at Rv5. Our idea for Rv5 Gnyana Vishwavidhyalaya brings the Gurukul, the library and the laboratory into one lifelong learning community.</p><p>Our current services are digital product design and user research. The industries, future campus and product studies show our longer-term interests.</p>${link('#/industries/education','Explore the education vision','inline')}</div></section>`+
 (vision?fieldStudy(fields.heritage,['heritage']):founder(false))+invitation()
}


function innovation(){
 return designLab()+`<section class="section studies">${blockTitle('Project lab','Try our projects')}<p>Interactive studies and BTech projects, rebuilt with sample data. Refresh the page to start again.</p><div class="projectList">${projects.map(([k,n,im,d])=>`<a href="#/project/${k}">${pic(im)}<div><h3>${n}</h3><p>${d}</p></div>${icon('up')}</a>`).join('')}</div></section>`+invitation()
}
function product(key){
 const i=products.findIndex(x=>x[0]===key);if(i===-1)return missing();
 const [im,n,p,h,desc]=products[i],next=products[(i+1)%products.length];
 return `<section class="section split object"><div>${eyebrow('Unreleased design concept')}<h1>${n}</h1><p>${p}</p>${link('#/innovation','All concepts','inline')}</div>${pic(im,n,true)}</section>
 <section class="section split editorial"><h2>${h}.</h2><div><p>${desc}</p>${link(i===3?'#/project/travel':'#/industries/silicon',i===3?'Try Rv5 Travel':'Explore electronics','inline')}</div></section>`+invitation('Next concept','#/product/'+next[0],next[1])
}
function demo(k){
 const i=projects.findIndex(x=>x[0]===k);if(i<0)return missing();
 const [,n,im,d]=projects[i],next=projects[(i+1)%projects.length];
 return `<section class="section split formpage demo"><div>${eyebrow('Project lab · Sample data')}<h1>${n}</h1><p>${d}</p>${pic(im)}${link('#/innovation','All projects','inline')}</div><div class="box" id="study"></div></section>`+invitation('Next project','#/project/'+next[0],next[1])
}
function initDemo(k){
 const box=$('#study'), dropdown=(l,o)=>selectBlock(l,l,o), action=(k,n)=>`<button class="cta soft" id="${k}">${n}</button>`,check=(v)=>`<label class="check"><input type="checkbox">${v}</label>`;
 const components={
  skill:dropdown('Skill',['Interface design','Field research','Data analysis'])+check('Share mentor feedback'),
  travel:dropdown('Start',['Car · 45 min','Train · 30 min'])+dropdown('Crossing',['Ferry · 35 min','Coastal bus · 60 min'])+dropdown('Final connection',['Shuttle · 20 min','Metro · 15 min']),
  nexus:dropdown('Stock item',['Drawing kits','Sensor modules','Paper packs'])+'<label>Quantity<input type="number" value="3" min="1" step="1"></label>',
  martanda:dropdown('Source',['Courtyard drawing','Oral account','Compare both'])+check('Contributor permits a public excerpt'),
  learning:dropdown('Study path',['Vedic oral traditions','Indian architecture','Astronomy']),
  history:dropdown('Choose a period',['Maurya Empire','Chola dynasty','Indian independence movement']),
  material:dropdown('Material',['Azurite crystals','Bauxite','Asphalt'])+'<label>Weight in kilograms<input type="range" value="5" min="1" max="50"></label>'
 };
 box.innerHTML=components[k]+'<output aria-live="polite"></output>'+(k==='nexus'?action('issue','Issue stock')+action('undo','Undo last issue')+'<ol></ol>':k==='learning'?action('advance','Complete step')+action('restart','Reset'):'')+'<p class="fine">This demonstration uses illustrative data. Changes stay on this page.</p>';
 const inventory=[12,20,8],history=[],done=[0,0,0],task=[['Listen to a verse','Mark repeated phrases','Reflect on the rhythm'],['Sketch a courtyard','Compare two arches','Write a caption'],['Observe the sky','Find a constellation','Record three nights']];
 const input=$('input',box),selects=$$('select',box),sel=()=>selects[0].selectedIndex;
 function refresh(){
  const [a,b,c]=selects.map(s=>s.selectedIndex);let r='';
  if(k==='skill')r=['Learning dashboard\nMobile flow and lesson prototype','Coastal transfer study\nField notes and route map','Workshop inventory\nStock movement chart'][a]+'\n\n'+(input.checked?['Mentor comment — The next lesson is visible without scrolling.','Mentor comment — The map reveals a confusing turn.','Mentor comment — The data accounts for returned items.'][a]:'Mentor feedback is private.');
  if(k==='travel'){const m=[45,30][a]+[35,60][b]+[20,15][c]+20;r=selects.map(s=>s.selectedOptions[0].text.split(' ·')[0]).join(' → ')+'\n'+Math.floor(m/60)+' h '+m%60+' min, including two 10-minute transfers.'}
  if(k==='nexus'){
   const q=input.valueAsNumber,ok=Number.isInteger(q)&&q>0&&q<=inventory[a];
   r=inventory[a]+' available\n'+(ok?(inventory[a]-q)+' after this issue':'Enter a quantity within stock.');
   $('#issue').disabled=!ok;$('#undo').disabled=!history.length;
   $('ol',box).innerHTML=history.map(x=>'<li>'+x.name+' · '+x.q+' issued</li>').join('')
  }
  if(k==='martanda')r=(a!==1?'Drawing — an entrance faces east.\n':'')+(a!==0?(input.checked?'Oral account — a visitor remembers the north gate on festival days.':'Oral account — excerpt withheld.'):'')+'\n\nFictional sources for an archive design study.';
  if(k==='learning'){r=done[a]+' of 3 complete\n'+(task[a][done[a]]||'All activities complete.');$('#advance').disabled=done[a]===3}
  if(k==='history')r=['Ashoka’s inscriptions\nWho could read a message carved on a pillar?','Thanjavur\nWhat would a ground plan miss about a walk through a temple courtyard?','The Salt March\nTrace the journey from Sabarmati to Dandi on a map.'][a];
  if(k==='material'){const price=[850,35,48][a];r=input.value+' kg × ₹'+price+'\nIllustrative estimate · ₹'+(input.value*price).toLocaleString('en-IN')}
  $('output',box).textContent=r
 }
 box.oninput=refresh;
 if(k==='nexus'){
  $('#issue').onclick=()=>{const i=sel(),q=input.valueAsNumber;inventory[i]-=q;history.push({i,q,name:selects[0].value});refresh()};
  $('#undo').onclick=()=>{const {i,q}=history.pop();inventory[i]+=q;selects[0].selectedIndex=i;refresh()}
 }
 if(k==='learning'){$('#advance').onclick=()=>{done[sel()]++;refresh()};$('#restart').onclick=()=>{done[sel()]=0;refresh()}}
 refresh()
}
const contactOptions=[['general','General enquiry','How can we help?'],...services.map(s=>[s[0],s[1],s[4]]),['partner','Partnership or research','What would you like to explore together?'],['careers','Career interest','What are your interests? Add a public portfolio link if you wish.'],['founder','Founder’s office','What would you like to ask Gaurishankar?'],['community','Community initiatives','Which community and initiative would you like to discuss?']];
function contact(path){
 const k=path[0],tail=path.slice(1),f=fields[tail[0]],role=new URLSearchParams(location.hash.split('?')[1]).get('role');
 const interest=validPath(tail)?names(tail).join(' › ')+(k==='careers'&&/^[012]$/.test(role)&&f.roles[role]?' · '+f.roles[role]:''):'';
 return `<section class="section split formpage"><div>${eyebrow('Contact Rv5')}<h1>Control Center</h1><p>Start a conversation with Rv5 UKSAG.</p>
 <div class="address">${link('mailto:'+mail,mail,'inline','mail')+link('mailto:careers@rv5.in','careers@rv5.in','inline','mail')+link(firm,'Company LinkedIn','inline','up')+link(founderLink,'Founder LinkedIn','inline','up')}</div>${pic('control','Control Center design concept')}</div>
 <form class="box" id="brief" method="dialog"><h2>Start an enquiry</h2>${selectBlock('topic','Topic',contactOptions,k)}
 <label>Area of interest<input name="interest" maxlength="240" value="${esc(interest)}" placeholder="Optional industry, subject or role"></label>
 <label>Name or organisation<input name="person" autocomplete="name" maxlength="90" required pattern=".*\\S.*"></label>
 <label><span id="prompt"></span><textarea rows="4" required name="note" maxlength="1100"></textarea></label>
 <button class="cta" type="submit">Review message ${icon('arrow')}</button>
 <p class="fine">This creates a draft in your browser. You decide when to send it from your email app.</p>
 <div id="review" hidden><label>Draft for <strong id="to"></strong><textarea rows="8" readonly></textarea></label><div class="buttons"><a href="mailto:${mail}" class="cta">Open email app</a><button type="button" class="inline" id="copy">Copy draft</button></div><p role="status"></p></div></form></section>`
}
function brief(){
 const f=$('#brief'),s=f.elements.topic,review=$('#review'),out=$('textarea',review);
 const prompt=()=>{$('#prompt').textContent=contactOptions.find(o=>o[0]===s.value)[2];review.hidden=true;f.elements.note.setCustomValidity('')};
 f.oninput=prompt;prompt();
 f.onsubmit=e=>{
  e.preventDefault();
  const {person,interest,note}=f.elements;if(!note.value.trim()){note.setCustomValidity('Enter a short message.');note.reportValidity();return}
  const topic=s.selectedOptions[0].text,addr=s.value==='careers'?'careers@rv5.in':mail;
  $('#to').textContent=addr;
  out.value='Hello Rv5 UKSAG,\n\n'+topic+' from '+person.value.trim()+(interest.value.trim()?'\n'+interest.value.trim():'')+'\n\n'+note.value.trim();
  $('a',review).href='mailto:'+addr+'?subject='+encodeURIComponent('Rv5 · '+topic)+'&body='+encodeURIComponent(out.value);review.hidden=false;$('[role=status]').textContent='';out.focus();review.scrollIntoView({block:'nearest'})
 };
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(out.value);$('[role=status]').textContent='Copied.'}catch{out.select();$('[role=status]').textContent='Use Copy to copy the selected draft.'}}
}
function privacy(){
 return `<section class="section docs"><h1>Privacy & credits</h1><h3>Using this site</h3><p>Search, interactive examples and enquiry drafts run on your device. Your browser may keep your navigation choices in its history. The opening sequence uses session storage to remember that you have seen it. The site includes no analytics scripts. A hosting provider may log visits.</p><h3>Getting in touch</h3><p>Opening an email draft transfers the contents to your chosen mail app. You choose whether to send it. Please leave sensitive information out of enquiries. External links, including LinkedIn, follow their own privacy practices.</p><h3>About the work</h3><p>Digital design and research are the services currently presented for commission. The 22 industries describe the Rv5 vision. Product, facility and research imagery includes AI-generated concepts. Career examples are illustrative.</p><h3>Credits</h3><p>Rv5 supplied the emblem and founder portrait. Globe outlines use public-domain <a href="https://www.naturalearthdata.com/">Natural Earth</a> data. DM Sans is included under the SIL Open Font License.</p></section>`
}
const missing=()=>`<section class="section"><h1>Page not found</h1>${link('#/','Return home')}</section>`;
function render(){
 const start=document.activeElement!==document.body;
 cleanup.splice(0).forEach(fn=>fn());closeNav();if(find.open)find.close();if($('#movie').open)$('#movie').close();
 try{current=location.hash.replace(/^#\/?/,'').split('?')[0].split('/').filter(Boolean).map(decodeURIComponent)}catch{current=['missing']}
 const [k,...path]=current;
 const key=path[0];let content;
 switch(k){
  case undefined:content=home();break;
  case 'industries':content=!key?directory():key==='theme'&&groups.includes(path[1])?directory(path[1]):industry(path);break;
  case 'technology':content=cover('Technology','Intelligent systems.','Explore the connections between a chip, a cloud platform and a machine that can sense its surroundings.','mind',link('#/industries/ai','Explore software & AI'))+`<section class="section">${blockTitle('Technology directions','Explore the fields')}<div class="cards three">${tech.map(v=>card(fields[v])).join('')}</div></section>`+designLab()+invitation();break;
  case 'services':content=servicesPage(key);break;
  case 'founder':content=founderPage();break;
  case 'about':case 'vision':content=aboutPage(k==='vision');break;
  case 'careers':content=career(path);break;
  case 'innovation':content=innovation();break;
  case 'product':content=product(key);break;
  case 'project':content=demo(key);break;
  case 'contact':content=contact(path);break;
  case 'privacy':content=privacy();break;
  default:content=missing()
 }
 main.className='view-'+(k||'home');main.innerHTML=content;if(k==='innovation'){$('.lab h2').outerHTML='<h1>Designed by Rv5</h1>'}
 if(!k){
  slide(0);cleanup.push(spinningGlobe($('#planet')));
  let touch;$('.hero').ontouchstart=e=>touch=e.touches[0];$('.hero').ontouchend=e=>{if(!touch)return;const dx=touch.clientX-e.changedTouches[0].clientX;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(touch.clientY-e.changedTouches[0].clientY))slide(slidesIndex+Math.sign(dx))}
 }
 if($('.product'))model(0);
 if($('#query')){
  const input=$('#query');input.oninput=()=>{const q=norm(input.value);$('.directory .cards').hidden=!!q;$('.directory .results').hidden=!q;if(q)results(q,$('.directory .results'),path[1])}
 }
 if($('#selects'))setCareer(JSON.parse($('#selects').dataset.initial));
 if($('#study'))initDemo(key);if($('#brief'))brief();
 if($('#dive'))$('#dive').oninput=descend;
 if($('#reveal'))$('#reveal').oninput=e=>$('.drawing').style.width=(100-e.target.value)+'%';
 document.title=(!k?'From atoms to the cosmos':($('h1',main)||$('h2',main))?.innerText.replace(/\n/g,' '))+' — Rv5 UKSAG';
 $$('header nav>*').forEach(n=>n.classList.toggle('current',(n.dataset.toggle||n.getAttribute('href')?.slice(2))===k));
 window.scrollTo({top:0,behavior:'instant'});if(start)main.focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');
 if(e.target===shade)closeNav();
 if(!b)return;
 if(b.matches('a')){
  if(b.getAttribute('href')==='#content'){e.preventDefault();main.focus();return}if(b.getAttribute('href')==='#panel-start'){e.preventDefault();$('#panel-start').scrollIntoView({behavior:reduced?'instant':'smooth'});return}
  if(find.open)find.close();closeNav();
  if(b.hash&&b.hash===location.hash){e.preventDefault();window.scrollTo({top:0,behavior:'instant'})}
 }
 const d=b.dataset;
 if(d.toggle)showPanel(d.toggle,b);
 if(d.level!==undefined)setTree(b);
 if(d.slide!==undefined)slide(+d.slide);
 if(d.spot!==undefined){$$('[data-spot]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));$('#featured').innerHTML=grid(spotlights[d.spot])}
 if(d.product!==undefined)model(+d.product);
 if(d.step!==undefined){$$('[data-step]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));$('.fieldstudy').dataset.phase=d.step;$('#detail').textContent=d.note}
 switch(d.do){
  case 'previous':slide(slidesIndex-1);break;
  case 'next':slide(slidesIndex+1);break;
  case 'search':search();break;
  case 'closefind':find.close();break;
  case 'close':closeNav(true);break;
  case 'top':window.scrollTo({top:0,behavior:reduced?'instant':'smooth'});break;
  case 'story':playStory();break;
  case 'intro':closeNav();window.scrollTo({top:0,behavior:'instant'});intro(true);break;
  case 'resetcareer':history.replaceState(null,'','#/careers');setCareer(['robotics']);break;
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(openNav)closeNav(true);if(!$('#opening').hidden)$('#skipintro').click()}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!$('dialog[open]')){e.preventDefault();search()}
 if(!$('#opening').hidden&&e.key==='Tab'){e.preventDefault();$('#skipintro').focus();return}if(openNav&&e.key==='Tab'){
  const items=$$('a,button',panel),i=items.indexOf(document.activeElement);
  if(i<0||(!e.shiftKey&&i===items.length-1)||(e.shiftKey&&i===0)){e.preventDefault();items[e.shiftKey?items.length-1:0].focus()}
 }
});
find.onclick=e=>{if(e.target===find){const a=find.getBoundingClientRect();if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)find.close()}};
window.addEventListener('hashchange',render);
window.addEventListener('resize',()=>{if(openNav==='mobile'&&innerWidth>995)closeNav()});
render();if(!current.length)intro(false);

