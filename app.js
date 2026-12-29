const $=q=>document.querySelector(q);
const icon=id=>'<img alt="" src="assets/'+id+'.svg">';
const names={nodejs:'Node.js',react:'React Native',php:'PHP',javascript:'JavaScript',bootstrap:'Bootstrap',flutter:'Flutter',java:'Java',spring:'Spring Boot',dotnetcore:'.NET',angular:'Angular',typescript:'TypeScript',postgresql:'PostgreSQL',dart:'Dart',git:'Git',figma:'Figma',n8n:'n8n',supabase:'Supabase',firebase:'Firebase',oracle:'Oracle',github:'GitHub'};
const logos=ids=>ids.split(' ').map(id=>'<span>'+icon(id)+names[id]+'</span>').join('');
$('#logos').innerHTML=logos('flutter angular dotnetcore java spring postgresql n8n');
$('#tools').innerHTML=[
 ['Backend','java spring dotnetcore','C#, ASP.NET Core, PHP, REST APIs, Spring Security, JWT, Dapper and Entity Framework Core'],
 ['Web & mobile','angular typescript flutter dart','Tailwind CSS, Angular Material, Provider, GetX, Hive and SQLite'],
 ['Data','oracle postgresql supabase firebase','PL/SQL, stored procedures, packages and database triggers'],
 ['Automation & tools','n8n git github figma','Gemini API, webhooks, AI agents, JUnit, Mockito, Maven and Swagger']
].map(([group,ids,more])=>'<article><h3>'+group+'</h3><div><div class="icons">'+logos(ids)+'</div><p>'+more+'</p></div></article>').join('');
const projects=[
 ['evora','EVORA','Smart ticketing & event planning','Graduation project · Feb – May 2026','I worked on the Flutter app and Dart Shelf backend with my graduation team. We connected event discovery, ticketing and organizer dashboards to Supabase and integrated Gemini to assist organizers with planning.','Flutter, Dart, Shelf, Supabase, Gemini API',3],
 ['eventora','Eventora','Events & workshop booking','Galaxy Training Center · Dec 2026','I built REST endpoints for event listings, registration and dashboard reports. I used Dapper to connect the API to Oracle and wrote PL/SQL packages and triggers to prevent duplicate bookings and keep seat counts accurate.','ASP.NET Core 8, Angular 17, Oracle PL/SQL, JWT',3,'Eventora'],
 ['edu','EduHub','Mobile learning platform','Team project · Jul – Nov 2025','I helped build EduHub’s Flutter screens and connected them to our PHP API. Students can browse course materials, join group chats and switch between light and dark themes.','Flutter, Dart, PHP, REST APIs',5,'eduhub'],
 ['game','Tic-Tac-Toe','Two-player mobile game','Mobile development · Jan 2026','I implemented win and draw detection, score tracking and board resets. Provider keeps the board and scores in sync as players take turns.','Flutter, Dart, Provider',2,'Tic-Tac-Toe'],
 ['agent','Telegram AI Sales Agent','Workflow automation','Automation · Aug 2026','I built an n8n workflow that looks up products and prices in Google Sheets, uses Gemini to answer Telegram questions in context and saves qualified leads to a spreadsheet CRM.','n8n, Telegram Bot API, Gemini, Google Sheets',0],
 ['afaq','AFAQ','University student toolkit','Solo mobile project','I built a Flutter app that helps students find course summaries and faculty contacts, and calculate their GPA. Firebase stores the shared data.','Flutter, Dart, Firebase',0],
 ['requests','Facility Maintenance','Maintenance request tracking','Mobile & backend development','A React Native app for reporting facility issues. Users can submit a request, check its status and update details such as the location and issue type. The ASP.NET Core backend connects to Oracle through Dapper.','React Native, TypeScript, ASP.NET Core, Oracle, Dapper',4],
 ['expense','Expense Tracker','Personal finance web app','Full-stack development','I built a web app for recording daily expenses and organizing them by category. The JavaScript interface sends updates to an Express API that stores the entries in PostgreSQL.','Node.js, Express, PostgreSQL, JavaScript, Bootstrap',0,'expense-tracker'],
 ['news','Mowthooq','Arabic news assistant','Arabic mobile app','The app accepts a news link or text in Arabic and sends it to a verification service. Readers can revisit previous searches, explore suggested questions and use the spelling tool.','Flutter, Dart, Firebase, REST API',0],
 ['tickets','Ticket-At','Event and ticket management','Flutter application','The app brings event creation, location details and ticket management together. It includes an organizer dashboard and a QR scanner screen.','Flutter, Dart, Supabase',6,'Ticket-At'],
];
function shot(id,i){return 'assets/'+id+i+'.webp'}
const layouts={
 evora:['mobile','flutter dart supabase','#84372a'],
 eventora:['web','angular dotnetcore oracle','#433e86'],
 edu:['mobile','flutter php dart','#6338a3'],
 requests:['mobile','react typescript dotnetcore','#09675a'],
 expense:['web','nodejs javascript postgresql','#176458','chart-no-axes-combined'],
 news:['mobile','flutter firebase','#285682','newspaper'],
 tickets:['mobile','flutter supabase','#08796e'],
 game:['mobile','flutter dart','#584883'],
 agent:['automation','n8n','#8a2c49','bot'],
 afaq:['mobile','flutter firebase','#225979','book-open'],
};
const catalog=Object.keys(layouts).map(id=>projects.find(p=>p[0]===id));
const dialog=$('dialog'),stage=$('#works'),bar=$('#steps');
let list=catalog,index=0;
const two=n=>String(n).padStart(2,'0');
const flow={
 expense:'Record  /  Categorize  /  Track',news:'مساعد الأخبار',agent:'Telegram  →  Gemini  →  Sheets',afaq:'Courses  /  Contacts  /  GPA'
};
function artwork(id,count,symbol){
 if(!count)return '<span class="graphic">'+icon(symbol)+'<span>'+flow[id]+'</span></span>';
 const frames=id==='eventora'?[0]:['edu','tickets'].includes(id)?[0,1,2]:[0,1];
 return frames.map(i=>'<img draggable="false" alt="" src="'+shot(id,i)+'">').join('');
}
function render(direction=1){
 const [id,title,subtitle,role,desc,tech,count,repo]=list[index];
 const [,stack,tint,symbol]=layouts[id];
 $('#position').textContent=two(index+1)+' / '+two(list.length);
 stage.innerHTML=`<div class="slide ${id}" style="--tint:${tint};--enter:${direction*38}px">
 <button class="art" aria-label="Open ${title} details">${artwork(id,count,symbol)}</button>
 <div class="copy"><small>${subtitle}</small><h3>${title}</h3><p>${desc}</p>
 <div class="badges">${logos(stack)}</div>
 <div class="links"><button class="more">${count?'View gallery':'Project details'} ${icon('arrow-up-right')}</button>
 ${repo?'<a href="https://github.com/Bashar9-d/'+repo+'" aria-label="'+title+' on GitHub">'+icon('github')+' GitHub</a>':''}</div></div></div>`;
 for(const [i,button] of [...bar.children].entries())button.setAttribute('aria-current',String(i===index));
}
function change(delta){
 if(list.length<2)return;
 index=(index+delta+list.length)%list.length;
 render(Math.sign(delta));
}
function selectGroup(group){
 list=catalog.filter(([id])=>group==='all'||layouts[id][0]===group);
 index=0;
 bar.innerHTML=list.map(([,title],i)=>`<button data-step="${i}" aria-label="Show ${title}" title="${title}"></button>`).join('');
 $('#prev').disabled=$('#next').disabled=list.length<2;
 render();
}
$('.filters').onclick=e=>{
 const target=e.target.closest('button');if(!target)return;
 for(const b of document.querySelectorAll('.filters button'))b.setAttribute('aria-pressed',b===target);
 selectGroup(target.dataset.group);
};
$('#prev').onclick=()=>change(-1);
$('#next').onclick=()=>change(1);
bar.onclick=e=>{const button=e.target.closest('button');if(button)change(Number(button.dataset.step)-index)};
$('#projects').addEventListener('keydown',e=>{
 if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
 e.preventDefault();
 if(stage.contains(document.activeElement))$('#carousel').focus({preventScroll:true});
 change(e.key==='ArrowRight'?1:-1);
});
function swipe(element,go,onTap){
 let start,block=false;
 element.addEventListener('pointerdown',e=>{
  block=false;
  if(e.isPrimary&&e.button===0&&!e.target.closest('a,.more'))start=[e.clientX,e.clientY];
 });
 element.addEventListener('pointercancel',()=>start=null);
 element.addEventListener('pointerleave',()=>start=null);
 element.addEventListener('pointerup',e=>{
  if(!start)return;
  const x=e.clientX-start[0],y=e.clientY-start[1];start=null;
  if(e.pointerType==='touch'&&Math.hypot(x,y)<9&&onTap&&e.target.closest('.art,.event-image')){
   block=true;
   onTap();
   return;
  }
  if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.4){block=true;go(x<0?1:-1)}
 });
 element.addEventListener('click',e=>{if(block&&e.detail){e.preventDefault();e.stopImmediatePropagation()}block=false},true);
}
swipe(stage,change,openProject);
selectGroup('all');
stage.onclick=e=>{
 if(e.target.closest('button'))openProject();
};
function openProject(){
 if(dialog.open)return;
 const [id,title,sub,role,desc,tech,count,repo]=list[index];
 $('#detail').innerHTML=`<small>${role}</small><h3 id="title">${title}</h3><p>${desc}</p><b>${tech}</b>${repo?'<a class="repo" href="https://github.com/Bashar9-d/'+repo+'">View on GitHub ↗</a>':''}${id==='eventora'?'<a class="repo" href="https://www.linkedin.com/feed/update/urn:li:ugcPost:7542868098014543872/">Project on LinkedIn ↗</a>':''}${count?'<div class="gallery"><button aria-label="Previous image">'+icon('arrow-left')+'</button><output></output><button aria-label="Next image">'+icon('arrow-right')+'</button></div><div class="frame"><img></div>':''}`;
 dialog.showModal();dialog.scrollTop=0;
 if(count){
 let i=0;
 function show(delta){
 i=(i+count+delta)%count;
 $('.frame img').src=shot(id,i);$('.frame img').alt=title+' screen '+(i+1);
 $('.gallery output').textContent=(i+1)+' / '+count;$('.frame').scrollTop=0;
 }
 $('.gallery button').onclick=()=>show(-1);$('.gallery button:last-child').onclick=()=>show(1);
 dialog.onkeydown=e=>{if(e.key==='ArrowRight')show(1);if(e.key==='ArrowLeft')show(-1)};
 swipe($('.frame'),show);show(0);
 }else dialog.onkeydown=null;
};
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('#courses').innerHTML=[
 ['English for Job Seekers','Amideast Jordan / Ministry of Youth','Dec 2026','120 hours of workplace English and communication practice.'],
 ['Automation and AI Agents using n8n','Robotna','Aug 2026','55 hours covering workflow automation, API integrations and prompt design.'],
 ['Mobile Applications Development using Flutter','DOT Jordan & UNICEF','Dec 2025','69 hours of Flutter fundamentals, widgets and mobile interface development.'],
 ['Mobile Training Program','Orange Digital Center / Coding School','Nov 2025','Flutter, Dart and API integration, culminating in the EduHub team project.'],
 ['Road to Oracle Certified Associate Certification','HTUx','May 2025','Java exam preparation covering objects, control structures and arrays.'],
 ['Data Structures and OOP with C++','Udemy','2024','Classes, inheritance, algorithms, lists, stacks and queues.']
].map(([title,org,date,description])=>`<details><summary>${icon('award')}<div>${title}<small>${org}</small></div><time>${date}</time>${icon('plus')}</summary><p>${description}</p></details>`).join('');
const menu=$('.menu');
function toggle(open){menu.setAttribute('aria-expanded',open);menu.innerHTML=icon(open?'x':'menu');$('#links').classList.toggle('open',open)}
menu.onclick=()=>toggle(!$('#links').classList.contains('open'));
$('header').addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}));
document.querySelectorAll('article,details').forEach(el=>observer.observe(el));

// Local files have separate origins in Chrome. Use the embedded CV for offline downloads.
if(location.protocol==='file:'){
 const cv=document.createElement('script');
 cv.src='assets/local-cv.js';
 document.head.append(cv);
}

const hero=$('.hero'),orbit=$('.orbit');
const motion=matchMedia('(prefers-reduced-motion: no-preference) and (pointer:fine)');
function moveOrbit(x,y){
 orbit.style.setProperty('--dx',x+'px');
 orbit.style.setProperty('--dy',y+'px');
}
hero.addEventListener('pointermove',e=>{
 if(!motion.matches)return;
 const bounds=hero.getBoundingClientRect();
 moveOrbit((e.clientX/bounds.width-.5)*16,((e.clientY-bounds.top)/bounds.height-.5)*14);
});
hero.addEventListener('pointerleave',()=>moveOrbit(0,0));

// Link each specialty to its slide, including on a fresh visit.
function followProject(){
 if(!location.hash.startsWith('#project-'))return;
 const id=location.hash.slice(9);
 const target=catalog.findIndex(project=>project[0]===id);
 if(target<0)return;
 $('.filters [data-group="all"]').click();
 if(target)change(target);
 $('#carousel').focus({preventScroll:true});
 $('#projects').scrollIntoView();
}
window.addEventListener('hashchange',followProject);
document.addEventListener('click',event=>{
 const link=event.target.closest('a');
 if(link&&link.hash===location.hash){event.preventDefault();followProject()}
});
if(location.hash.startsWith('#project-'))window.addEventListener('load',followProject);

let copyTimer;
$('#copy-email').onclick=async()=>{
 const label=$('#copy-email span'),link=$('.email');
 const email=link.getAttribute('href').slice(7);
 let copied=false;
 try{await navigator.clipboard.writeText(email);copied=true}
 catch{
  const range=document.createRange(),selection=window.getSelection();
  range.setStart(link.firstChild,0);range.setEnd(link.firstChild,email.length);
  selection.removeAllRanges();selection.addRange(range);
  try{copied=document.execCommand('copy')}catch{}
  if(copied)selection.removeAllRanges();
 }
 label.textContent=copied?'Copied!':'Email selected';
 clearTimeout(copyTimer);
 copyTimer=setTimeout(()=>label.textContent='Copy email',2400);
};

$('[data-photo="graduation"]').onclick=()=>openAlbum('Class of 2026 · Al al-Bayt University',['graduation']);

function openAlbum(title,images,at=0){
 if(dialog.open)return;
 const many=images.length>1;
 $('#detail').innerHTML='<h3 id="title"></h3><div class="album"><img draggable="false" class="full-photo"></div>'+
 (many?'<div class="gallery"><button aria-label="Previous photo">'+icon('arrow-left')+'</button><output></output><button aria-label="Next photo">'+icon('arrow-right')+'</button></div>':'');
 $('#title').textContent=title;
 function step(delta){
  at=(at+images.length+delta)%images.length;
  const img=$('.full-photo');
  img.src='assets/'+images[at]+'.webp';
  img.alt=title+' · '+(at+1);
  if(many)$('.gallery output').textContent=two(at+1)+' / '+two(images.length);
 }
 dialog.onkeydown=null;
 if(many){
  $('.gallery button').onclick=()=>step(-1);
  $('.gallery button:last-child').onclick=()=>step(1);
  dialog.onkeydown=e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)};
  swipe($('.album'),step);
 }
 step(0);
 dialog.showModal();dialog.scrollTop=0;
}

const communityEvents=[
 ['Al-Awael University Fair','Student guidance · August 2025','I helped Tawjihi students compare IT majors before applying to university. My teammates and I talked with them about what they would study and which jobs each degree could lead to.',['awael'],'https://www.instagram.com/basharshaqour/p/DNQkuQMttua/'],
 ['Flutter with Al3ahed Team','Workshop instructor · July 3, 2025','I led an online workshop for students getting started in mobile development. We covered how to begin with Flutter, what to learn next and common challenges for beginners.',['ahed'],'https://www.instagram.com/al3ahed0/p/DLh_pnxsZWs/'],
 ['Children’s Diabetes Festival','Community participant · June 19, 2025','I joined the Fatafeet Al-Sukkar Association at Prince Mohammad Youth City for a community festival for children living with diabetes.',['festival'],'https://www.instagram.com/basharshaqour/p/DLNFBaHNjT-/'],
 ['IEEE NextGen TechX','Flutter instructor · May 2025','I led a hands-on Flutter workshop for BTEC students at Al Hassad International Schools in Amman with the IEEE Computer Society chapter at Al al-Bayt University.',['hassad2','hassad0','hassad1','hassad3','hassad4','speaker'],'7325890767204331520'],
 ['Nawwirni & Jami’iyyoun','Volunteer trainer · September 2025','I taught two introductory workshops on mobile development. We walked through Dart examples and explored how one Flutter codebase can run on different platforms.',['workshop0','workshop1','workshop2']]
];
const competitions=[
 ['Line Following Robot Competition','1st place · Al al-Bayt University','I learned Arduino from scratch to build and program a robot that could follow a marked path. After repeated tests and adjustments, I won first place.',['robot3','robot0','robot1','robot2','robot4','appreciation'],'7309900576564170752'],
 ['Mafraq AI Hackathon','2nd place · 2025','Our team, PyBlaze, placed second among more than 100 teams. We presented NOOR AI, an assistant that uses sign language tools to help Deaf users communicate.',['mafraq0','noor'],'7388629670289821697'],
 ['Ramadan Programming Marathon','3rd place · March 2025','I solved all 26 problems in the Al3ahed Team programming marathon, finishing third in a field of 77 participants.',['ramadan0'],'7313983485646438400'],
 ['IEEE Jordan AI Modeling Hackathon','6th place · May 2025','I competed with PyBlaze at Al-Ahliyya Amman University. Our team finished sixth among 52 university teams from across Jordan.',['ieee0','ieee1','ieee2'],'7334120208342700032'],
 ['JCPC','Honorable mention · November 2024','I represented Al al-Bayt University with The Perfect Solution at the Jordanian Collegiate Programming Contest. We worked together on algorithmic problems under time pressure.',['jcpc3','jcpc1','jcpc2','jcpc4','jcpc0'],'7313247444341850112'],
 ['CodeScape','Participant · 2025','My teammate and I tackled three rounds covering algorithmic problem solving, SQL queries and programming in Ruby.',['codescape0','codescape2','codescape3','codescape1','codescape4'],'7358135575112998914'],
 ['Build with AI Hackathon','Team PyBlaze · 2025','In 24 hours, we developed Noor, an accessibility app for blind and Deaf users. Our team explored text recognition, speech and sign language tools.',['build1','build0','build2','buildai'],'7377999836681379840'],
 ['Tech3arabi Hackathon','Team PyBlaze · September 2025','We spent 24 hours building Mowthooq, an Arabic news assistant that helps readers check claims in articles and links.',['tech0'],'7370053915410706432']
];
function createReel(id,items){
 const root=$('#'+id+' .reel'),find=q=>root.querySelector(q);
 root.innerHTML=`<div class="controls"><span class="event-count"></span><button aria-label="Previous event">${icon('arrow-left')}</button><button aria-label="Next event">${icon('arrow-right')}</button></div>
 <div class="event-stage" aria-live="polite" aria-atomic="true"></div>
 <div class="event-steps" role="group" aria-label="Choose an event">${items.map(([name],i)=>'<button data-i="'+i+'" title="'+name+'" aria-label="Show '+name+'"></button>').join('')}</div>`;
 const panel=find('.event-stage');
 let index=0;
 function album(i=0){openAlbum(items[index][0],items[index][3],i)}
 function move(n){
  index=(index+items.length+n)%items.length;
  const [title,role,summary,pics,post]=items[index];
  const instagram=post?.startsWith('https://www.instagram.com/');
  const network=instagram?'Instagram':'LinkedIn';
  const url=instagram?post:post?'https://www.linkedin.com/feed/update/urn:li:activity:'+post+'/':'';
  find('.event-count').textContent=two(index+1)+' / '+two(items.length);
  panel.innerHTML=`<div class="slide" style="--enter:${n<0?-35:35}px">
  <button class="event-image" style="--cover:url('assets/${pics[0]}.webp')" aria-label="Enlarge ${title}"><img draggable="false" src="assets/${pics[0]}.webp" alt="${title}"><span>${post?(pics.length===1?'View image':pics.length+' images'):'Workshop illustrations'}</span></button>
  <div class="copy"><small>${role}</small><h3>${title}</h3><p>${summary}</p>
  ${pics.length>1?'<div class="miniatures">'+pics.map((pic,i)=>'<button aria-label="Open image '+(i+1)+'" data-photo-index="'+i+'"><img draggable="false" alt="" src="assets/'+pic+'.webp"></button>').join('')+'</div>':''}
  <div class="links"><button class="more">${pics.length>1?'View gallery':'View image'} ${icon('arrow-up-right')}</button>
  ${url?'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+icon(network.toLowerCase())+' '+network+' ↗</a>':'<small>From my Flutter slides</small>'}</div></div></div>`;
  root.querySelectorAll('[data-i]').forEach((b,i)=>b.setAttribute('aria-current',i===index));
 }
 find('.controls button').onclick=()=>move(-1);
 find('.controls button:last-child').onclick=()=>move(1);
 find('.event-steps').onclick=e=>{const b=e.target.closest('button');if(b)move(Number(b.dataset.i)-index)};
 panel.onclick=e=>{const button=e.target.closest('button');if(button)album(Number(button.dataset.photoIndex||0))};
 root.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();if(panel.contains(document.activeElement))root.focus({preventScroll:true});
  move(e.key==='ArrowRight'?1:-1);
 });
 swipe(panel,move,()=>album());
 move(0);
}
createReel('community',communityEvents);
createReel('awards',competitions);
