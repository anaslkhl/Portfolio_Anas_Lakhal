import {useEffect,useRef,useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
gsap.registerPlugin(ScrollTrigger)

const NAV=[['About','I','about'],['Work','II','projects'],['Skills','III','skills'],['Experience','IV','experience'],['Contact','V','contact']] as const
const logo=(s:string,c:string)=>`https://cdn.simpleicons.org/${s}/${c}`
const DOMAINS:Record<string,{name:string,desc:string,items:[string,string,string,string][]}>={
 Backend:{name:'Backend Development',desc:'Server-side systems, REST contracts and role-aware workflows — Java Spring and PHP Laravel.',items:[['Java','Core language','openjdk','ED8B00'],['Spring Boot','Enterprise backend','springboot','6DB33F'],['Spring Core','IoC · MVC · Services','spring','6DB33F'],['PHP','Server runtime','php','777BB4'],['Laravel','Full-featured PHP','laravel','FF2D20'],['REST APIs & RBAC','Security & contracts','shield','0E7C7B']]},
 Frontend:{name:'Frontend Development',desc:'Responsive interfaces with Angular and React, typed with TypeScript.',items:[['Angular','SPA framework','angular','DD0031'],['React','UI library','react','087EA4'],['TypeScript','Typed JavaScript','typescript','3178C6'],['Vue.js','Progressive UI','vuedotjs','4FC08D'],['Tailwind CSS','Utility styling','tailwindcss','06B6D4'],['JavaScript','Web language','javascript','B7A600']]},
 Database:{name:'Database',desc:'Relational modelling, migrations and prepared queries.',items:[['PostgreSQL','Relational DB','postgresql','4169E1'],['MySQL','Relational DB','mysql','4479A1'],['Hibernate','ORM · JPA','hibernate','59666C'],['SQL','Query language','databricks','0E7C7B']]},
 DevOps:{name:'DevOps',desc:'Containers, version control and delivery pipelines.',items:[['Docker','Containers','docker','2496ED'],['Git','Version control','git','F05032'],['GitHub','Collaboration','github','16281F'],['Maven','Java builds','apachemaven','C71A36'],['Jenkins','CI/CD','jenkins','D24939'],['Jira','Agile tracking','jira','0052CC']]},
 'Architecture & Tools':{name:'Architecture & Tools',desc:'Clean architecture, security and AI integration.',items:[['Keycloak','IAM · OIDC','keycloak','4D4D4D'],['Spring AI','LLM integration','spring','6DB33F'],['Swagger','OpenAPI docs','swagger','5B8C00'],['Postman','API testing','postman','FF6C37'],['AWS','Cloud','amazonwebservices','FF9900'],['JUnit 5','Testing','junit5','25A162']]}
}
type P={name:string,desc:string,stack:string[],href?:string,kind:string,cat:string[],feat:string,metric:string}
const PROJECTS:P[]=[
 {name:'Covoiturage',desc:'A Spring Boot REST API for interurban carpooling with ordered stops, segment reservations and pricing.',stack:['Java 21','Spring Boot','Spring Data JPA'],kind:'Trajets · Réservations',cat:['Java'],feat:'Rechercher un trajet',metric:'Ordered stops · Segment pricing'},
 {name:'ClinikManagement',desc:'Admin, doctor and patient workflows with auth filters and sessions.',stack:['Java EE','Servlets','JSP','PostgreSQL'],kind:'Clinique · Rôles',cat:['Java'],feat:'Activité de la clinique',metric:'Admin · Doctor · Patient'},
 {name:'CloudCall',desc:'Web call-center for managing and tracking customer interactions.',stack:['Laravel','PHP','MySQL','JavaScript'],kind:'Call center',cat:['Laravel'],feat:'Suivi des interactions',metric:'Call center · Tracking'},
 {name:'KIT Support Hub',desc:'Support platform for robotic solutions: ticketing, knowledge base, forum, reviews and an AI assistant agent built by Anas with RAG.',stack:['Laravel','React','PostgreSQL','Docker'],href:'https://github.com/anaslkhl/kit-support-hub',kind:'Support · AI / RAG',cat:['Laravel','AI'],feat:'Support intelligent',metric:'Ticketing · RAG agent'},
 {name:'EasyColoc',desc:'Shared housing expense ledger with real-time balance calculation — who owes what to whom.',stack:['Laravel','PHP','MySQL','Tailwind CSS'],href:'https://github.com/anaslkhl/EasyColoc',kind:'Colocation · Dépenses',cat:['Laravel'],feat:'Qui doit quoi à qui',metric:'Expense ledger · Balances'},
 {name:'GreenTech Solution',desc:'E-commerce catalog with search and filters, back-office CRUD and RBAC.',stack:['Laravel','Blade','MySQL'],href:'https://github.com/anaslkhl/GreenTech-Solutions',kind:'E-commerce',cat:['Laravel'],feat:'Catalogue e-commerce',metric:'Search · Filters · RBAC'},
 {name:'ApexMercato',desc:'Esports player, coach, team, contract and transfer management with PDO prepared statements.',stack:['PHP OOP','PostgreSQL','Bootstrap'],href:'https://github.com/anaslkhl/ApexMercato',kind:'Esports · Transferts',cat:['Laravel'],feat:'Gestion des équipes',metric:'Contracts · Transfers'},
]
const PROFILE=[
 ['01 / PROFILE','Teamwork','Synchronized Execution','Aligning backend contracts, frontend states and shared decisions so every contributor moves in the same direction.'],
 ['02 / PROFILE','Leadership','Architectural Clarity','Taking initiative on structure and trade-offs, then translating them into milestones the team can actually ship.'],
 ['03 / PROFILE','Autonomy','Commit to Production','Researching, deciding, testing and shipping independently when the specification is incomplete. Covoiturage and KIT Support Hub were built end-to-end.'],
]

export default function App(){
 const [active,setActive]=useState('about');const [domain,setDomain]=useState('Backend');const [idx,setIdx]=useState(0);const [filter,setFilter]=useState('All');const root=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  let lenis:Lenis|undefined,raf=0
  if(!reduced){lenis=new Lenis({duration:1.05});const loop=(t:number)=>{lenis?.raf(t);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);lenis.on('scroll',ScrollTrigger.update)}
  const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:'-40% 0px -55%'})
  document.querySelectorAll('section[id]').forEach(s=>obs.observe(s))
  const robs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');robs.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>robs.observe(el))
  let ctx:gsap.Context|undefined
  if(!reduced){ctx=gsap.context(()=>{
    gsap.utils.toArray<HTMLElement>('.parallax').forEach(el=>gsap.to(el,{yPercent:Number(el.dataset.speed||-8),ease:'none',scrollTrigger:{trigger:el.closest('section'),start:'top bottom',end:'bottom top',scrub:true}}))
    gsap.to('.flow-path',{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'#about',start:'top 75%',end:'center center',scrub:true}})
    if(document.documentElement.classList.contains('hero-intro')){
      document.documentElement.classList.add('hero-ready')
      const card=root.current!.querySelector<HTMLElement>('.hero-card')!
      const portrait=root.current!.querySelector<HTMLElement>('.hero-portrait')!
      const index=document.querySelector<HTMLElement>('.index')!
      const centerOffset=()=>Math.round(window.innerWidth/2-(card.offsetLeft+card.offsetWidth/2))
      gsap.set(portrait,{autoAlpha:0,x:90,scale:.985})
      gsap.set(index,{autoAlpha:0,x:-36})
      const entry=gsap.timeline({defaults:{ease:'power3.out'}})
        .fromTo('.topbar',{autoAlpha:0,y:-24},{autoAlpha:1,y:0,duration:1.4},0)
        .fromTo('.hero-circles',{autoAlpha:0,scale:.94},{autoAlpha:1,scale:1,duration:2.4},0)
        .fromTo(card,{autoAlpha:0,x:centerOffset(),y:52,scale:.98},{autoAlpha:1,y:0,scale:1,duration:2.1,overwrite:'auto'},.15)
        .fromTo(card.children,{autoAlpha:0,y:26},{autoAlpha:1,y:0,duration:1.25,stagger:.16,overwrite:'auto'},.55)
      const float=gsap.to(card,{y:-7,duration:3.2,delay:2.6,yoyo:true,repeat:-1,ease:'sine.inOut'})
      const reveal=gsap.timeline({paused:true})
        .fromTo(card,{x:()=>centerOffset(),y:0,scale:1,autoAlpha:1},{x:0,y:0,scale:1,autoAlpha:1,ease:'power2.inOut',immediateRender:false},0)
        .to(portrait,{autoAlpha:()=>window.innerWidth<=900?.32:1,x:0,scale:1,ease:'power2.out'},.08)
        .to(index,{autoAlpha:1,x:0,ease:'power2.out'},.18)
        .fromTo('.hero-circles',{scale:.92,opacity:.55},{scale:1,opacity:1,ease:'none',immediateRender:false},0)
      ScrollTrigger.create({trigger:'#hero',start:'top top',end:'+=80%',pin:true,anticipatePin:1,invalidateOnRefresh:true,onUpdate:self=>{if(window.scrollY>40){entry.progress(1);float.kill()}reveal.progress(self.progress)}})
    }
  },root)}
  return()=>{obs.disconnect();robs.disconnect();ctx?.revert();cancelAnimationFrame(raf);lenis?.destroy()}
 },[])
 const go=(id:string)=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'})
 const list=filter==='All'?PROJECTS:PROJECTS.filter(p=>p.cat.includes(filter));const cur=list[Math.min(idx,list.length-1)]
 const prev=()=>setIdx((idx+list.length-1)%list.length),next=()=>setIdx((idx+1)%list.length)
 const order=[list[(idx+list.length-1)%list.length],cur,list[(idx+1)%list.length]]
 return <div ref={root} className="site">
  <header className="topbar"><button onClick={()=>go('hero')}><b>Anas Lakhal</b><span>PORTFOLIO '26</span></button><nav><button onClick={()=>go('projects')}>Work</button><button onClick={()=>go('about')}>About</button><button onClick={()=>go('contact')}>Contact</button><span>EN / FR</span></nav></header>
  <aside className="index"><div className="selected">Selected<br/><em>work</em><br/>2025-26</div><nav>{NAV.map(([n,r,id])=><button key={id} className={active===id?'on':''} onClick={()=>go(id)}><span>{n}</span><i>{r}</i></button>)}</nav></aside>

  <section id="hero" className="hero">
   <div className="hero-circles parallax" data-speed="-6" aria-hidden="true"/>
   <div className="hero-card">
    <h1>ANAS<br/><em>builds</em><span className="hero-title-line">full stack web applications</span></h1>
    <p className="hero-name">Anas Lakhal</p>
    <p>Full Stack Developer &amp; AI Integrator in Morocco. Web applications, frontend / backend — clean code, scalable architecture, production-grade delivery.</p>
    <div className="hero-index">{NAV.map(([n,r,id])=><button key={id} onClick={()=>go(id)}><b>{n}</b><i>{r}</i></button>)}</div>
    <div className="row"><button className="btn" onClick={()=>go('about')}>ENTER MY WORLD →</button><span className="avail">AVAILABLE FEB 2027</span></div>
   </div>
   <img className="hero-portrait" src="/images/hero-suit.webp" alt="Anas Lakhal in a suit" fetchPriority="high"/>
   <div className="torn to-about"/>
  </section>

  <section id="about" className="about">
   <div className="wrap about-grid">
    <div className="reveal"><p className="label">01 — ABOUT / DOSSIER 01</p><h2>About</h2>
     <p className="serif"><span className="drop">F</span>ull stack developer based in Morocco, building complete web applications and scalable backend solutions — Java &amp; Spring Boot APIs to Angular and React interfaces, with PHP &amp; Laravel, REST APIs, authentication and relational databases.</p>
     <div className="pills">{['Java','Spring Boot','Angular','Laravel','React'].map(x=><span key={x}>{x}</span>)}</div>
     <div className="row"><div className="stats"><b>UM6P</b><small>YouCode</small><b>7 projects</b><small>Feb 2027</small></div><a className="btn" href="/Anas-Lakhal-CV.pdf" download>Download CV ↓</a></div>
    </div>
    <div className="about-photo reveal">
     <svg className="circles orbit" viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="285"/><circle className="orbit-dash" cx="300" cy="300" r="252"/><circle cx="300" cy="300" r="225"/><circle cx="300" cy="300" r="165"/><circle className="orbit-dot" cx="300" cy="15" r="9"/><circle className="orbit-dot small" cx="525" cy="300" r="7"/><circle className="orbit-dot small" cx="300" cy="465" r="6"/></svg>
     <svg className="flow" viewBox="0 0 600 600" aria-hidden="true"><path className="flow-path" d="M95 430 C60 300 150 120 300 80 C450 40 560 180 535 330 C515 455 390 545 260 530" fill="none"/></svg>
     <div className="about-portrait"><img src="/images/about-black.webp" alt="Anas Lakhal in a black shirt" loading="lazy"/></div>
     <div className="about-side"><b>ANAS<br/>LAKHAL</b><span>FULL STACK DEVELOPER</span><p>Location<br/><strong>Morocco</strong></p><p>Formation<br/><strong>YouCode · UM6P</strong></p><p>Focus<br/><strong>Web Applications</strong></p></div>
    </div>
   </div><div className="torn to-spec"/>
  </section>

  <section id="skills" className="section spec"><div className="wrap">
   <p className="label reveal">02 — TECHNICAL ARSENAL</p><h2 className="reveal">Specializations</h2><p className="sub reveal">Switch domains or click any technology to inspect production usage.</p>
   <div className="tabs reveal">{Object.keys(DOMAINS).map((d,i)=><button key={d} className={domain===d?'on':''} onClick={()=>setDomain(d)}>0{i+1} {d}</button>)}</div>
   <div key={domain} className="panel reveal in spec-panel"><h3>{DOMAINS[domain].name}</h3><p>{DOMAINS[domain].desc}</p>
    <div className="tech-grid">{DOMAINS[domain].items.map(([n,d,s,c],i)=><article key={n} className="tech" style={{animationDelay:`${0.18+i*0.11}s`}}><img src={logo(s,c)} alt={`${n} logo`} loading="lazy" width="42" height="42"/><div><b>{n}</b><small>{d}</small></div></article>)}</div>
   </div></div><div className="torn light"/></section>

  <section className="section profile"><div className="wrap">
   <p className="label reveal">PERSONAL STRENGTHS</p><h2 className="reveal">Psychological<br/><em>Profile</em></h2><p className="sub reveal">The cognitive habits, ownership mindset, and collaborative rhythm I bring to every engineering team.</p>
   <div className="cards3">{PROFILE.map(([l,t,s,d])=><article key={t} className="card reveal"><small>{l}</small><span className="dot"/><h3>{t}</h3><b className="teal">{s}</b><p>{d}</p></article>)}</div>
   <p className="quote reveal">« Le code propre est la meilleure des défenses — chaque ligne est un indice, chaque fonction une piste. »</p>
  </div><div className="torn to-exp"/></section>

  <section id="experience" className="section exp"><div className="wrap exp-wrap">
   <p className="label reveal">04 — PROFESSIONAL JOURNEY</p><h2 className="reveal exp-title"><span className="prof">Professional</span><br/><span className="teal">Experience</span></h2>
   <p className="sub reveal exp-sub">Where engineering knowledge becomes practical experience, real systems, and delivered solutions.</p>
   <div className="timeline">
    <div className="exp-line" aria-hidden="true"><i/><i/><i/></div>
    <article className="card dark reveal exp-kit"><h3>Key Intelligent Technology</h3><div className="exp-role"><b>Full-Stack Intern · Technopark, Casablanca</b><small className="date-badge">MAY — JULY 2026</small></div><p className="kit-label">KIT SUPPORT HUB</p><p>Support platform for robotic solutions: ticketing, KB &amp; AI help. Ticketing &amp; support workflows with role-based access (Sanctum), REST API backend and PostgreSQL database design, knowledge base, forum, reviews, and an AI assistant agent built by Anas integrating RAG.</p><div className="pills">{['Laravel','React','PostgreSQL','Docker','AI / RAG'].map(x=><span key={x}>{x}</span>)}</div></article>
    <article className="card reveal exp-youcode"><h3>YouCode | UM6P</h3><b className="exp-youcode-role">Full-Stack Development · 2nd year · Youssoufia</b><small className="exp-date">2025 — PRESENT</small><p>Project-based full-stack training: Java, Spring Boot, Angular, databases and software architecture.</p><div className="pills">{['Java','Spring Boot','Angular','Laravel','React'].map(x=><span key={x}>{x}</span>)}</div></article>
    <div className="next reveal exp-next"><b>Your Next Chapter — available February 2027</b><span>Open to internship, pré-embauche and junior opportunities.</span></div>
   </div>
  </div><div className="torn to-projects"/></section>

  <section id="projects" className="section projects">
   <svg className="skyline" viewBox="0 0 1600 420" preserveAspectRatio="none" aria-hidden="true">{Array.from({length:22},(_,i)=>{const x=i*74,w=58,h=190+((i*53)%170);return <g key={i}><rect x={x} y={420-h} width={w} height={h} fill={i%3?'#9A8B7A':'#8A7C6B'}/>{Array.from({length:14},(_,j)=><rect key={j} x={x+8+((j*17+i*7)%42)} y={420-h+18+((j*29)%(h-50))} width="7" height="10" fill="#F0643C" opacity=".85"/>)}</g>})}</svg>
   <div className="wrap projects-wrap">
   <p className="label reveal proj-label">02 — FEATURED PROJECTS</p><h2 className="reveal center proj-title">Projets</h2>
   <div className="proj-filters reveal" role="tablist" aria-label="Project filters">{['All','Java','Laravel','AI'].map(f=><button key={f} role="tab" aria-selected={filter===f} className={filter===f?'on':''} onClick={()=>{setFilter(f);setIdx(0)}}>{f}</button>)}<span className="proj-index">{String(Math.min(idx,list.length-1)+1).padStart(2,'0')} / {String(list.length).padStart(2,'0')} — {cur.name}</span></div>
   <div className="coverflow reveal" tabIndex={0} onKeyDown={e=>{if(e.key==='ArrowLeft')prev();if(e.key==='ArrowRight')next()}}>
    {order.map((p,i)=>i===1?
     <article key={p.name} className="proj centre">
      <div className="app-head"><b>{p.name}</b><span>{p.kind}</span><span className="app-action">Rechercher</span></div>
      <div className="app-panels"><div className="app-panel"><small>VOTRE PROCHAIN TRAJET</small><em>{p.feat}</em></div>
      <div className="app-panel diagram"><svg viewBox="0 0 320 190" aria-hidden="true"><path d="M20 40 C90 150 230 150 300 40"/><path d="M20 75 C90 180 230 180 300 75"/><path d="M20 110 C90 205 230 205 300 110"/></svg></div></div>
      <h3>{p.name}</h3><p>{p.desc}</p><p className="proj-metric">{p.metric}</p>
      <div className="proj-foot"><div className="pills blue">{p.stack.slice(0,3).map(x=><span key={x}>{x}</span>)}</div>
      {p.href?<a className="voir" href={p.href} target="_blank" rel="noreferrer">Voir le projet <span>→</span></a>:<span className="voir">Voir le projet <span>→</span></span>}</div>
     </article>:
     <article key={p.name} className={`proj side ${i===0?'left':'right'}`} onClick={()=>i===0?prev():next()} title={p.name}>
      <h3>{p.name}</h3><em className="side-feat">{p.feat}</em>
      <svg className="side-diagram" viewBox="0 0 300 150" aria-hidden="true"><path d="M15 120 C80 30 150 140 215 55 S275 35 290 70"/><circle cx="95" cy="82" r="6"/><circle cx="215" cy="55" r="6"/></svg>
      <p className="proj-metric">{p.metric}</p><h3 className="side-bottom">{p.name}</h3>
     </article>)}
   </div>
   <div className="controls"><button onClick={prev} aria-label="Previous project">←</button><div>{list.map((p,i)=><button key={p.name} aria-label={p.name} className={i===idx?'on':''} onClick={()=>setIdx(i)}/>)}</div><button onClick={next} aria-label="Next project">→</button></div>
  </div><div className="torn to-academic"/></section>

  <section className="section academic"><div className="wrap">
   <p className="label reveal">PARCOURS SCOLAIRE</p><h2 className="reveal">Academic<br/><em>Background</em></h2>
   <div className="edu">
    {[['EDU-01','YouCode | UM6P','2025 · EN COURS · CAMPUS YOUSSOUFIA','Développement Web Full Stack — 2ème année','Java, Spring Boot, Angular, bases de données, architecture logicielle.'],
      ['EDU-02','1337 Coding School','07/2024 · PISCINE','Piscine 1337 Coding School','One month intensive: C, algorithms, problem solving, debugging.'],
      ['EDU-03','Parcours scolaire','2023 · 2024','Baccalauréat — Sciences de la Vie et de la Terre (SVT)','SVT · Sciences · Bac']].map(([l,t,m,s,d])=><article key={l} className="card reveal"><small>{l}</small><div><h3>{t}</h3><span>{m}</span></div><div><b>{s}</b><p>{d}</p></div></article>)}
   </div>
   <p className="sub reveal">Certifications: Introduction to Java — SoloLearn · Prompt Engineering — SoloLearn</p>
  </div><div className="torn to-contact"/></section>

  <section id="contact" className="contact"><div className="wrap contact-grid">
   <div className="reveal"><p className="label mint">06 — CANAL DE COMMUNICATION</p><h2>CONTACT <span>— OPEN</span></h2><p>Open to new opportunities, collaborations and interesting projects.</p>
    <div className="links">
     <a href="mailto:anas.lakhal1986@gmail.com"><small>AVAILABILITY</small><b>February 2027 — Internship &amp; Junior Roles</b><i>→</i></a>
     <a href="mailto:anas.lakhal1986@gmail.com"><small>EMAIL</small><b>anas.lakhal1986@gmail.com</b><i>→</i></a>
     <a href="https://github.com/anaslkhl" target="_blank" rel="noreferrer"><small>GITHUB</small><b>github.com/anaslkhl</b><i>→</i></a>
     <a href="https://www.linkedin.com/in/anas-lakhal-682a3a2b2/" target="_blank" rel="noreferrer"><small>LINKEDIN</small><b>linkedin.com/in/anas-lakhal</b><i>→</i></a>
     <a href="tel:+212664060379"><small>PHONE · YOUSSOUFIA, MOROCCO</small><b>+212 6 64 06 03 79</b><i>→</i></a>
    </div></div>
   <form className="form reveal" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);location.href=`mailto:anas.lakhal1986@gmail.com?subject=${encodeURIComponent(String(f.get('subject')||'Portfolio contact'))}&body=${encodeURIComponent(String(f.get('message')||''))}`}}>
    <h3>Send a message</h3><small>TO: ANAS LAKHAL</small>
    <label>01 — NAME<input name="name" placeholder="Your name" required/></label>
    <label>02 — EMAIL<input name="email" type="email" placeholder="your.email@example.com" required/></label>
    <label>03 — SUBJECT<input name="subject" placeholder="Subject of transmission"/></label>
    <label>04 — MESSAGE<textarea name="message" placeholder="Write your message..." rows={4} required/></label>
    <button className="btn">Send message →</button>
   </form>
  </div><footer>© 2026 Anas Lakhal · Youssoufia, Morocco · Available February 2027</footer></section>
 </div>
}
