/* ══════════════════════════════════════════════════
   SALON FIX — Animation engine v2
   GSAP · ScrollTrigger · Lenis · SplitType · Swiper · WebGL
   ══════════════════════════════════════════════════ */
(() => {
'use strict';

const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = matchMedia('(hover:none),(pointer:coarse)').matches;
const isDesktop = () => innerWidth >= 1024;
gsap.registerPlugin(ScrollTrigger);
gsap.config({ nullTargetWarn:false });
const E = 'power3.out';

/* ═══════════ DATA ═══════════ */
const I = {
  scissors:'<path d="M6 4.5 18 18M18 4.5 6 18"/><circle cx="5" cy="19.5" r="2.4"/><circle cx="19" cy="19.5" r="2.4"/>',
  drop:'<path d="M12 2.7s6.2 6.6 6.2 11a6.2 6.2 0 1 1-12.4 0c0-4.4 6.2-11 6.2-11Z"/>',
  leaf:'<path d="M20 4C10 4 4 9 4 16v4h4c7 0 12-6 12-16Z"/><path d="M4 20 14 10"/>',
  razor:'<path d="M3 8h13l5-5v9H8Z"/><path d="M8 12v9M16 12v9"/>',
  face:'<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M8.6 15a4.6 4.6 0 0 0 6.8 0"/>',
  brush:'<path d="M15 3.5 20.5 9 10 19.5H4.5V14L15 3.5Z"/><path d="M13 5.5 18.5 11"/>',
  crown:'<path d="M3 17 5 6l4.5 5L12 4l2.5 7L19 6l2 11H3Z"/><path d="M3 20h18"/>',
  hand:'<path d="M8 12V5.5a1.7 1.7 0 1 1 3.4 0V11m0-1.5a1.7 1.7 0 1 1 3.4 0V12m0-1a1.7 1.7 0 1 1 3.4 0v5.5A5.5 5.5 0 0 1 12.8 22h-1a5.5 5.5 0 0 1-5.5-5.5V13a1.7 1.7 0 1 1 3.4 0"/>',
  foot:'<path d="M7.5 16c-1.5 2-.5 5 2.5 5s4-2 4-4-1-3.5-1-6 1-6-2-6-4 3-4 6 1.5 3 .5 5Z"/><circle cx="17.5" cy="6" r="1.4"/><circle cx="19.5" cy="9.5" r="1.2"/>',
  wave:'<path d="M3 8c2.5-3 6-3 9 0s6.5 3 9 0M3 14c2.5-3 6-3 9 0s6.5 3 9 0M3 20c2.5-3 6-3 9 0"/>',
  gem:'<path d="m6 3 6-.02L18 3l3 6-9 12L3 9Z"/><path d="M3 9h18M9 3l3 18M15 3l-3 18"/>',
  sparkle:'<path d="M12 3v18M3 12h18"/><path d="m6 6 12 12M18 6 6 18"/>',
  badge:'<path d="M12 2.5 15 8l6 .9-4.4 4.2 1.1 6L12 16.4 6.3 19l1.1-6L3 8.9 9 8Z"/>',
  shield:'<path d="M12 2.5 20 6v6c0 5-3.4 8.4-8 9.5-4.6-1.1-8-4.5-8-9.5V6Z"/><path d="m9 12 2 2 4-4"/>',
  tag:'<path d="M20.5 13.5 12 22 2.5 12.5V3.5h9L20.5 12Z"/><circle cx="7.5" cy="8" r="1.5"/>',
  cog:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
  heart:'<path d="M12 20.5S3.5 15 3.5 9.2A4.7 4.7 0 0 1 12 6.5a4.7 4.7 0 0 1 8.5 2.7C20.5 15 12 20.5 12 20.5Z"/>',
};
const sv = (p,c='h-6 w-6') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" class="${c}">${p}</svg>`;

const SERVICES = [
  ['Hair Styling','scissors','Blowouts, curls and event-ready finishes shaped to your face and hair type.','assets/img/about.jpg'],
  ['Hair Colouring','drop','Global colour, balayage, highlights and grey coverage using premium formulas.','assets/img/g1.jpg'],
  ['Hair Treatments','leaf','Keratin, protein and repair therapies that restore strength and shine.','assets/img/g5.jpg'],
  ['Hair Cutting','razor','Precision cuts for women, men and kids — consulted before a single snip.','assets/img/g6.jpg'],
  ['Facial Treatments','face','Deep-cleanse, brightening and hydration facials tailored to your skin.','assets/img/g3.jpg'],
  ['Makeup','brush','Day, party and photoshoot makeup with long-wear, HD-ready products.','assets/img/g7.jpg'],
  ['Bridal Makeup','crown','Complete bridal artistry, trials, draping and same-day touch-ups.','assets/img/g2.jpg'],
  ['Manicure','hand','Shaping, cuticle care, buffing and flawless polish or gel finishes.','assets/img/g4.jpg'],
  ['Pedicure','foot','Soothing soak, exfoliation and detailed nail work for lighter feet.','assets/img/g4.jpg'],
  ['Hair Wash','wave','Salon-grade cleanse, scalp massage and conditioning blow-dry.','assets/img/g5.jpg'],
  ['Hair Spa','gem','Steam, oil therapy and scalp treatment for deep nourishment.','assets/img/g5.jpg'],
  ['Beauty Treatments','sparkle','Threading, waxing, bleach and full grooming — done gently and cleanly.','assets/img/g8.jpg'],
];

const WHY = [
  ['Experienced Professionals','badge','A trained team with years behind the chair and a genuine eye for detail. Every stylist is continually retrained on current technique.'],
  ['Premium Products','gem','We use trusted professional brands that protect hair and skin health — never the cheapest shortcut on the shelf.'],
  ['Affordable Prices','tag','Honest, transparent pricing quoted before we begin. Luxury service without the luxury markup.'],
  ['Clean Environment','shield','Sanitised tools, fresh linens and a spotless salon, every single day. Hygiene is checked between every client.'],
  ['Modern Equipment','cog','Current-generation styling, colour and treatment technology for faster, gentler, longer-lasting results.'],
  ['Excellent Customer Service','heart','Unhurried consultations, honest advice and aftercare follow-up that keeps clients coming back for years.'],
];

const GALLERY = [
  ['assets/img/g1.jpg','Balayage & Highlights','Hair'],
  ['assets/img/g2.jpg','Bridal Artistry','Bridal'],
  ['assets/img/g3.jpg','Glow Facial','Skin'],
  ['assets/img/g4.jpg','Gold Manicure','Nails'],
  ['assets/img/g5.jpg','Hair Spa Ritual','Hair'],
  ['assets/img/g6.jpg','Precision Cut','Hair'],
  ['assets/img/g7.jpg','Editorial Makeup','Bridal'],
  ['assets/img/g8.jpg','The Product Bar','Salon'],
  ['assets/img/about.jpg','Signature Styling','Hair'],
  ['assets/img/after.jpg','Full Transformation','Bridal'],
  ['assets/img/hero.jpg','The Salon Floor','Salon'],
  ['assets/img/g3.jpg','Skin Therapy','Skin'],
];

const REVIEWS = [
  ['Nethmi Perera','Bridal Makeup','Absolutely stunning work on my wedding day. They did a trial, listened to every detail, and the makeup lasted 14 hours in Matara heat. I felt like the best version of myself.'],
  ['Sanduni Fernando','Hair Colouring','I was nervous about going lighter but they explained every step first. The balayage is exactly what I asked for and my hair still feels soft weeks later.'],
  ['Kasun Jayawardena','Hair Cutting','Cleanest salon in Matara and the cut is always sharp. Friendly staff, never rushed, and the price is very fair for the quality you get.'],
  ['Hiruni Silva','Hair Spa','The hair spa is pure relaxation — the scalp massage alone is worth it. My hair fall has visibly reduced after just a few sessions.'],
  ['Amaya Wickrama','Facial Treatments','My skin has never looked better. They actually assessed my skin instead of pushing a package. Genuinely caring service.'],
  ['Dilini Ranasinghe','Manicure & Pedicure','Beautiful, calm space and lovely staff. The pedicure was so detailed and the polish lasted far longer than anywhere else I have been.'],
];

const el = h => { const t=document.createElement('template'); t.innerHTML=h.trim(); return t.content.firstElementChild; };
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ═══════════ BUILD DOM ═══════════ */
// ticker
const tickWords = ['Hair Styling','Bridal Makeup','Hair Spa','Facials','Colouring','Manicure','Pedicure','Treatments'];
$('#tickerTrack').innerHTML = [...tickWords,...tickWords].map(w=>`<span>${w}</span><i>✦</i>`).join('');

// services list
const svcList = $('#svcList');
SERVICES.forEach(([name,ico,desc,img],i)=>{
  svcList.appendChild(el(`
    <div class="svc-row" data-img="${img}" data-name="${name}" data-cursor="Book" tabindex="0" role="button" aria-label="Book ${name}">
      <span class="idx">${String(i+1).padStart(2,'0')}</span>
      <h3 class="name flex-1">${name}</h3>
      <p class="desc">${desc}</p>
      <span class="go">${sv('<path d="M5 12h14M13 6l6 6-6 6"/>','h-4 w-4')}</span>
    </div>`));
});
// services grid
const svcGrid = $('#svcGrid');
SERVICES.forEach(([name,ico,desc],i)=>{
  svcGrid.appendChild(el(`
    <article class="svc-card" tabindex="0" data-cursor="Book">
      <span class="svc-num">${String(i+1).padStart(2,'0')}</span>
      <div class="svc-ico">${sv(I[ico])}</div>
      <h3 class="mt-6 font-display text-3xl font-light">${name}</h3>
      <p class="mt-3 text-sm leading-relaxed text-white/45">${desc}</p>
      <div class="mt-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-gold/80"><span>Book this</span>${sv('<path d="M5 12h14M13 6l6 6-6 6"/>','h-3.5 w-3.5')}</div>
    </article>`));
});

// about accordion
const ACC = [
  ['Professional beauty services','Twelve specialised services under one roof — hair, skin, nails and bridal — each delivered by a stylist trained in that discipline.'],
  ['Friendly, attentive staff','We consult before we start, explain what we recommend and why, and never upsell what your hair or skin does not need.'],
  ['A modern, comfortable salon','Contemporary interiors, private treatment areas, air conditioning and a calm atmosphere designed to slow the day down.'],
  ['Customer satisfaction, guaranteed','If something is not exactly right, tell us before you leave and we will fix it. That is where the name comes from.'],
];
const acc = $('#aboutAccordion');
ACC.forEach(([t,b],i)=>{
  acc.appendChild(el(`
    <div class="acc-item ${i===0?'open':''}">
      <div class="acc-head"><h3 class="acc-title">${t}</h3><span class="acc-plus"></span></div>
      <div class="acc-body"><p>${b}</p></div>
    </div>`));
});

// sticky stack (why)
const stack = $('#stackWrap');
WHY.forEach(([t,ico,d],i)=>{
  stack.appendChild(el(`
    <article class="stack-card" style="top:${12+i*1.6}vh; z-index:${i+1}">
      <div class="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-10">
        <div class="stack-ico shrink-0">${sv(I[ico],'h-7 w-7')}</div>
        <div class="flex-1">
          <p class="text-[10px] uppercase tracking-luxe text-gold/70">Reason ${String(i+1).padStart(2,'0')}</p>
          <h3 class="mt-3 font-display text-4xl font-light leading-[1.05] sm:text-5xl">${t}</h3>
          <p class="mt-4 max-w-xl text-sm leading-relaxed text-white/50 sm:text-base">${d}</p>
        </div>
        <span class="stack-num hidden shrink-0 sm:block">${String(i+1).padStart(2,'0')}</span>
      </div>
    </article>`));
});

// horizontal panels
const hTrack = $('#hTrack');
GALLERY.slice(0,8).forEach(([src,title,tag])=>{
  hTrack.appendChild(el(`
    <figure class="h-panel ring-1 ring-white/10">
      <img src="${src}" loading="lazy" decoding="async" alt="${title} at Salon Fix" />
      <figcaption class="cap"><p class="text-[10px] uppercase tracking-luxe text-gold/85">${tag}</p><p class="mt-2 font-display text-3xl font-light">${title}</p></figcaption>
    </figure>`));
});
hTrack.appendChild(el(`<div class="h-panel !w-[clamp(240px,60vw,420px)] grid place-items-center !shadow-none" style="background:linear-gradient(150deg,rgba(255,255,255,.06),transparent);border:1px solid rgba(255,255,255,.08)">
  <div class="text-center px-8"><p class="font-display text-4xl font-light">Come see it<br/><span class="italic text-gradient-gold">in person.</span></p>
  <a href="#contact" class="btn-gold mt-7" data-cursor="Book"><span>Book Appointment</span></a></div></div>`));
hTrack.appendChild(el(`<div class="w-[6vw] flex-none"></div>`));

// gallery filters
const cats = ['All',...new Set(GALLERY.map(g=>g[2]))];
$('#galFilters').innerHTML = cats.map((c,i)=>`<button class="fchip ${i===0?'active':''}" data-cat="${c}">${c}</button>`).join('');

// masonry
const mason = $('#masonry');
GALLERY.forEach(([src,title,tag],i)=>{
  mason.appendChild(el(`
    <figure class="m-item" data-index="${i}" data-cat="${tag}" data-cursor="View" tabindex="0" role="button" aria-label="Open ${title}">
      <img src="${src}" loading="lazy" decoding="async" alt="${title} — ${tag} at Salon Fix, Matara" />
      <figcaption class="m-cap"><p class="text-[10px] uppercase tracking-luxe text-gold">${tag}</p><p class="mt-1 font-display text-2xl">${title}</p></figcaption>
    </figure>`));
});

// reviews
const rTrack = $('#reviewTrack');
REVIEWS.forEach(([n,s,t])=>{
  rTrack.appendChild(el(`
    <div class="swiper-slide !w-[86vw] sm:!w-[430px]">
      <article class="review-card"><span class="quote-mark">”</span>
        <div class="flex gap-1 text-sm tracking-widest text-gold" aria-label="5 out of 5 stars">★★★★★</div>
        <p class="relative mt-5 text-[0.95rem] leading-relaxed text-white/65">${t}</p>
        <div class="mt-7 flex items-center gap-4 border-t border-white/10 pt-5">
          <span class="avatar" aria-hidden="true">${n[0]}</span>
          <span><span class="block text-white">${n}</span><span class="block text-xs text-gold/70">${s}</span></span>
        </div>
      </article>
    </div>`));
});

// service chips in form
$('#svcChips').innerHTML = SERVICES.map(s=>`<button type="button" class="schip" data-svc="${s[0]}">${s[0]}</button>`).join('');

// side dots
const SECTIONS = $$('section[data-name]');
$('#dots').innerHTML = SECTIONS.map((s,i)=>`<li><a href="#${s.id}" class="dot-link ${i===0?'active':''}" data-i="${i}" aria-label="${s.dataset.name}"><span>${s.dataset.name}</span></a></li>`).join('');

$('#year').textContent = new Date().getFullYear();

/* ═══════════ LENIS ═══════════ */
let lenis = null;
if(!REDUCED && typeof Lenis !== 'undefined'){
  lenis = new Lenis({ duration:1.15, easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)), smoothWheel:true, touchMultiplier:1.6 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));
  gsap.ticker.lagSmoothing(0);
}
const goTo = t => lenis ? lenis.scrollTo(t,{duration:1.4}) : $(t)?.scrollIntoView({behavior:'smooth'});
$$('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id=a.getAttribute('href'); if(id.length<2||!$(id)) return;
    e.preventDefault(); closeMenu(); goTo(id);
  });
});
$('#toTop').addEventListener('click',()=>goTo('#hero'));

/* ═══════════ WebGL HERO ═══════════ */
let GL = null;
function initGL(){
  const cv = $('#glHero');
  if(REDUCED || !cv){ $('#heroFallback').style.opacity='1'; return; }
  GL = window.SalonGL && window.SalonGL.init(cv, 'assets/img/hero.jpg');
  if(!GL){ cv.style.display='none'; $('#heroFallback').style.opacity='1'; return; }
  ScrollTrigger.create({
    trigger:'#hero', start:'top top', end:'bottom top', scrub:true,
    onUpdate(s){ GL.setScroll(s.progress); }
  });
}

/* ═══════════ LOADER ═══════════ */
function runLoader(){
  const bar=$('#ldBar'), pct=$('#ldPct'), o={v:0};
  document.body.classList.add('locked'); lenis?.stop();
  const tl = gsap.timeline();
  tl.from('.ld-sub',{ y:'110%', duration:.8, ease:E })
    .from('.ld-title',{ y:'110%', duration:1.1, ease:E },'-=.6')
    .to('#ldWords',{ y:-24, duration:.5, ease:'power2.inOut', delay:.35 },'-=.4')
    .to('#ldWords',{ y:-48, duration:.5, ease:'power2.inOut', delay:.35 })
    .to('#ldWords',{ y:-72, duration:.5, ease:'power2.inOut', delay:.35 })
    .to(o,{ v:100, duration:2.4, ease:'power2.inOut', onUpdate(){
        const n=Math.round(o.v); bar.style.width=n+'%'; pct.textContent=String(n).padStart(3,'0');
      }},0.9)
    .to('#loader .absolute.inset-0.flex, #loader .absolute.inset-x-0',{ y:-30, opacity:0, duration:.6, ease:'power2.in' })
    .to('.ld-panel',{ yPercent:-100, duration:1.05, stagger:.07, ease:'power4.inOut' },'-=.35')
    .set('#loader',{ display:'none' })
    .add(()=>{ document.body.classList.remove('locked'); lenis?.start(); ScrollTrigger.refresh(); })
    .add(heroIntro,'-=.5');
}

function heroIntro(){
  const tl = gsap.timeline();
  if(GL) tl.to({},{ duration:1.2, onUpdate(){ GL.setReveal(this.progress()); } },0);
  $$('.hero-line').forEach((n,i)=>{
    const s = new SplitType(n,{types:'chars'});
    tl.from(s.chars,{ yPercent:120, opacity:0, rotateX:-72, duration:1.2, stagger:.026, ease:E }, i*0.1);
  });
  tl.from('.hero-el',{ y:36, opacity:0, duration:1, stagger:.1, ease:E },'-=.85')
    .from('#nav',{ y:-70, opacity:0, duration:1, ease:E },'-=1.2')
    .from('#hero .float-shape',{ scale:.4, opacity:0, duration:1.5, stagger:.1, ease:E },'-=1.3')
    .from('.dot-link',{ x:20, opacity:0, duration:.6, stagger:.06, ease:E },'-=1');
}

/* ═══════════ SCROLL VELOCITY PHYSICS ═══════════ */
function velocityEffects(){
  const track = $('#tickerTrack');
  let base = -0.55, x = 0, dir = 1, vel = 0;
  ScrollTrigger.create({ onUpdate(s){ vel = s.getVelocity(); dir = s.direction; } });
  gsap.ticker.add(()=>{
    const boost = gsap.utils.clamp(-9, 9, vel/220);
    x += base + boost;
    const half = track.scrollWidth/2 || 1;
    if(x <= -half) x += half;
    if(x > 0) x -= half;
    track.style.transform = `translate3d(${x}px,0,0)`;
  });
  // skew on scroll
  if(!REDUCED){
    const skewTargets = '.m-item, .h-panel, .stack-card';
    let cur = 0;
    gsap.ticker.add(()=>{
      const target = gsap.utils.clamp(-4, 4, vel/900);
      cur += (target-cur)*0.08;
      if(Math.abs(cur) > 0.01) gsap.set(skewTargets,{ skewY:cur });
    });
  }
}

/* ═══════════ PROGRESS · NAV · DOTS ═══════════ */
function chrome(){
  const prog=$('#prog'), navInner=$('#navInner');
  ScrollTrigger.create({ start:0, end:'max', onUpdate(s){ gsap.set(prog,{width:(s.progress*100)+'%'}); } });
  ScrollTrigger.create({ start:'top -60', onToggle(s){ navInner.classList.toggle('scrolled',s.isActive); } });
  // hide nav down / show up
  let last=0;
  ScrollTrigger.create({ start:'top -200', end:'max', onUpdate(s){
    const y = s.scroll();
    if(Math.abs(y-last) < 8) return;
    gsap.to('#nav',{ y: y>last ? -120 : 0, duration:.6, ease:E });
    last = y;
  }});
  // mobile CTA
  ScrollTrigger.create({ trigger:'#manifesto', start:'top 80%',
    onEnter(){ gsap.to('#mobileCta',{y:0,duration:.7,ease:E}); },
    onLeaveBack(){ gsap.to('#mobileCta',{y:96,duration:.5,ease:E}); }
  });
  ScrollTrigger.create({ trigger:'footer', start:'top 90%',
    onEnter(){ gsap.to('#mobileCta',{y:96,duration:.5,ease:E}); },
    onLeaveBack(){ gsap.to('#mobileCta',{y:0,duration:.6,ease:E}); }
  });

  const idx=$('#secIdx'), nm=$('#secName');
  SECTIONS.forEach((sec,i)=>{
    const link = $(`.nav-link[href="#${sec.id}"]`);
    ScrollTrigger.create({ trigger:sec, start:'top 50%', end:'bottom 50%', onToggle(s){
      if(!s.isActive) return;
      link?.classList.add('active');
      $$('.dot-link').forEach(d=>d.classList.toggle('active', +d.dataset.i===i));
      idx.textContent = String(i+1).padStart(2,'0');
      nm.textContent = sec.dataset.name;
    },
    onLeave(){ link?.classList.remove('active'); }, onLeaveBack(){ link?.classList.remove('active'); }});
  });
}

/* ═══════════ MOBILE MENU ═══════════ */
const menu=$('#mobileMenu'), menuBtn=$('#menuBtn');
function openMenu(){
  menu.classList.remove('hidden'); menuBtn.setAttribute('aria-expanded','true'); lenis?.stop();
  gsap.fromTo(menu,{opacity:0},{opacity:1,duration:.4});
  gsap.fromTo('.m-link',{y:40,opacity:0},{y:0,opacity:1,duration:.7,stagger:.055,ease:E,delay:.1});
}
function closeMenu(){
  if(menu.classList.contains('hidden')) return;
  menuBtn.setAttribute('aria-expanded','false'); lenis?.start();
  gsap.to(menu,{opacity:0,duration:.35,onComplete:()=>menu.classList.add('hidden')});
}
menuBtn.addEventListener('click',openMenu);
$('#menuClose').addEventListener('click',closeMenu);
$$('.m-link').forEach(a=>a.addEventListener('click',closeMenu));

/* ═══════════ TEXT REVEALS ═══════════ */
function textReveals(){
  $$('.split-words').forEach(n=>{
    const s = new SplitType(n,{types:'words,chars'});
    gsap.from(s.chars,{ scrollTrigger:{trigger:n,start:'top 88%'}, yPercent:112, opacity:0, rotateX:-55, duration:1, stagger:.017, ease:E });
  });
  $$('.reveal-up').forEach(n=>gsap.from(n,{ scrollTrigger:{trigger:n,start:'top 90%'}, y:38, opacity:0, duration:1, ease:E }));
  $$('.stagger-item').forEach((n,i)=>gsap.from(n,{ scrollTrigger:{trigger:n,start:'top 92%'}, y:44, opacity:0, scale:.97, duration:.9, ease:E, delay:(i%4)*.06 }));

  // manifesto word-by-word scrub
  const mt = $('#manifestoText');
  if(mt){
    const s = new SplitType(mt,{types:'words'});
    gsap.to(s.words,{
      color:'#ffffff', stagger:1, ease:'none',
      scrollTrigger:{ trigger:mt, start:'top 78%', end:'bottom 55%', scrub:.6 }
    });
  }
}

/* ═══════════ IMAGE REVEALS + PARALLAX ═══════════ */
function visuals(){
  $$('.mask-reveal').forEach(n=>gsap.to(n,{ scrollTrigger:{trigger:n,start:'top 85%'}, clipPath:'inset(0 0 0% 0)', duration:1.5, ease:'power4.inOut' }));
  $$('[data-img-zoom]').forEach(i=>gsap.fromTo(i,{scale:1.28},{ scrollTrigger:{trigger:i,start:'top 90%'}, scale:1.02, duration:2, ease:'power3.out' }));

  $$('#masonry .m-item').forEach((n,i)=>{
    gsap.from(n,{ scrollTrigger:{trigger:n,start:'top 94%'}, y:70, opacity:0, scale:.96, duration:1.1, ease:E });
    if(!isTouch) gsap.to(n.querySelector('img'),{ scrollTrigger:{trigger:n,start:'top bottom',end:'bottom top',scrub:1.4}, yPercent:(i%3===0?-6:i%3===1?5:-3), ease:'none' });
  });

  gsap.to('#auraA',{ scrollTrigger:{start:0,end:'max',scrub:2}, y:-340, x:120, ease:'none' });
  gsap.to('#auraB',{ scrollTrigger:{start:0,end:'max',scrub:2.4}, y:-540, x:-160, ease:'none' });
  gsap.to('#auraC',{ scrollTrigger:{start:0,end:'max',scrub:1.6}, y:-780, ease:'none' });

  gsap.to('#hero .float-shape',{ scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:1.2}, y:-160, opacity:0, ease:'none' });

  // footer wordmark
  gsap.from('#footWord',{ scrollTrigger:{trigger:'footer',start:'top 85%'}, y:80, opacity:0, duration:1.4, ease:E });
  gsap.to('#footWord',{ scrollTrigger:{trigger:'footer',start:'top bottom',end:'bottom bottom',scrub:1}, letterSpacing:'0.06em', ease:'none' });
}

/* ═══════════ SERVICES INTERACTION ═══════════ */
function services(){
  const rows = $$('.svc-row');
  rows.forEach((r,i)=>{
    gsap.from(r,{ scrollTrigger:{trigger:r,start:'top 94%'}, y:48, opacity:0, duration:.9, ease:E, delay:(i%4)*.04 });
    r.addEventListener('click',()=>{
      const chip = $(`.schip[data-svc="${r.dataset.name}"]`);
      if(chip){ $$('.schip').forEach(c=>c.classList.remove('active')); chip.classList.add('active'); }
      goTo('#contact');
    });
    r.addEventListener('keydown',e=>{ if(e.key==='Enter') r.click(); });
  });

  // hover preview follow
  if(!isTouch){
    const prev=$('#svcPreview'), pImg=$('#svcPreviewImg');
    const xTo=gsap.quickTo(prev,'x',{duration:.6,ease:'power3'}), yTo=gsap.quickTo(prev,'y',{duration:.6,ease:'power3'});
    let shown=false;
    rows.forEach(r=>{
      r.addEventListener('pointerenter',()=>{
        if(!isDesktop()) return;
        pImg.src=r.dataset.img; shown=true;
        gsap.to(prev,{opacity:1,scale:1,duration:.5,ease:E});
      });
      r.addEventListener('pointerleave',()=>{ shown=false; gsap.to(prev,{opacity:0,scale:.9,duration:.4,ease:E}); });
    });
    addEventListener('pointermove',e=>{ if(shown){ xTo(e.clientX+30); yTo(e.clientY-170); } },{passive:true});
  }

  // list / grid toggle
  const vList=$('#viewList'), vGrid=$('#viewGrid');
  const setView = grid => {
    vGrid.classList.toggle('active',grid); vList.classList.toggle('active',!grid);
    vGrid.setAttribute('aria-selected',grid); vList.setAttribute('aria-selected',!grid);
    $('#svcGrid').classList.toggle('hidden',!grid); $('#svcGrid').classList.toggle('grid',grid);
    $('#svcList').classList.toggle('hidden',grid);
    if(grid) gsap.fromTo('#svcGrid .svc-card',{y:40,opacity:0,scale:.96},{y:0,opacity:1,scale:1,duration:.8,stagger:.05,ease:E});
    else gsap.fromTo('.svc-row',{y:26,opacity:0},{y:0,opacity:1,duration:.6,stagger:.03,ease:E});
    ScrollTrigger.refresh();
  };
  vGrid.addEventListener('click',()=>setView(true));
  vList.addEventListener('click',()=>setView(false));

  // spotlight
  if(!isTouch) $$('.svc-card').forEach(c=>{
    c.addEventListener('pointermove',e=>{ const r=c.getBoundingClientRect();
      c.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
      c.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%'); });
    c.addEventListener('click',()=>goTo('#contact'));
  });
}

/* ═══════════ ACCORDION ═══════════ */
function accordion(){
  const items = $$('.acc-item');
  const setOpen = (item,open) => {
    const body = item.querySelector('.acc-body');
    item.classList.toggle('open',open);
    gsap.to(body,{ height: open ? body.scrollHeight : 0, duration:.65, ease:'power3.inOut' });
  };
  items.forEach((it,i)=>{
    const body = it.querySelector('.acc-body');
    if(i===0) gsap.set(body,{height:'auto'});
    it.addEventListener('click',()=>{
      const willOpen = !it.classList.contains('open');
      items.forEach(o=>{ if(o!==it) setOpen(o,false); });
      setOpen(it,willOpen);
    });
    gsap.from(it,{ scrollTrigger:{trigger:it,start:'top 93%'}, y:26, opacity:0, duration:.8, ease:E, delay:i*.06 });
  });
}

/* ═══════════ STICKY STACK ═══════════ */
function stackCards(){
  if(REDUCED) return;
  const cards = $$('.stack-card');
  cards.forEach((c,i)=>{
    gsap.from(c,{ scrollTrigger:{trigger:c,start:'top 92%'}, y:60, opacity:0, duration:.9, ease:E });
    if(i < cards.length-1){
      gsap.to(c,{
        scale:.93, opacity:.45, filter:'blur(2px)', ease:'none',
        scrollTrigger:{ trigger:cards[i+1], start:'top 80%', end:'top 20%', scrub:.7 }
      });
    }
  });
}

/* ═══════════ HORIZONTAL SCROLL ═══════════ */
function horizontal(){
  const track=$('#hTrack'), pin=$('#hPin'), bar=$('#hBar');
  if(!track) return;
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  if(dist() <= 0) return;
  gsap.to(track,{
    x:()=>-dist(), ease:'none',
    scrollTrigger:{
      trigger:pin, start:'top top', end:()=>'+='+dist(),
      pin:true, scrub:1, invalidateOnRefresh:true, anticipatePin:1,
      onUpdate(s){ if(bar) bar.style.width=(s.progress*100)+'%'; }
    }
  });
  gsap.from('.h-panel',{ scrollTrigger:{trigger:pin,start:'top 80%'}, y:60, opacity:0, duration:1, stagger:.06, ease:E });
}

/* ═══════════ BEFORE / AFTER ═══════════ */
function beforeAfter(){
  const wrap=$('#ba'), clip=$('#baClip'), before=$('#baBefore'), handle=$('#baHandle');
  if(!wrap) return;
  const set = p => {
    p = gsap.utils.clamp(3, 97, p);
    clip.style.width = p+'%';
    before.style.width = wrap.offsetWidth+'px';
    handle.style.left = p+'%';
  };
  const posFromEvent = e => {
    const r = wrap.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
    return (x/r.width)*100;
  };
  let dragging=false;
  const start=e=>{ dragging=true; lenis?.stop(); set(posFromEvent(e)); };
  const move =e=>{ if(dragging){ set(posFromEvent(e)); } };
  const end  =()=>{ dragging=false; lenis?.start(); };
  wrap.addEventListener('pointerdown',start);
  addEventListener('pointermove',move,{passive:true});
  addEventListener('pointerup',end);
  wrap.addEventListener('pointermove',e=>{ if(!dragging && !isTouch) set(posFromEvent(e)); });
  addEventListener('resize',()=>set(parseFloat(clip.style.width)||50));
  set(50);
  // animated sweep on enter
  ScrollTrigger.create({ trigger:wrap, start:'top 70%', once:true, onEnter(){
    const o={v:85};
    gsap.to(o,{ v:45, duration:1.8, ease:'power3.inOut', delay:.5, onUpdate(){ set(o.v); } });
  }});
}

/* ═══════════ GALLERY FILTER + LIGHTBOX ═══════════ */
function gallery(){
  $$('.fchip').forEach(chip=>{
    chip.addEventListener('click',()=>{
      $$('.fchip').forEach(c=>c.classList.remove('active')); chip.classList.add('active');
      const cat = chip.dataset.cat;
      $$('.m-item').forEach(it=>{
        const show = cat==='All' || it.dataset.cat===cat;
        it.classList.toggle('dim',!show);
        gsap.to(it,{ scale: show?1:.97, duration:.5, ease:E });
      });
    });
  });

  const lb=$('#lightbox'), img=$('#lightboxImg'), cap=$('#lbCap');
  let idx=0;
  const show = i => {
    idx=(i+GALLERY.length)%GALLERY.length;
    img.src=GALLERY[idx][0]; img.alt=GALLERY[idx][1];
    cap.textContent=`${GALLERY[idx][1]} · ${GALLERY[idx][2]}`;
    gsap.fromTo(img,{scale:.92,opacity:0,y:16},{scale:1,opacity:1,y:0,duration:.6,ease:E});
  };
  const open = i => { lb.classList.remove('hidden'); lb.classList.add('flex'); lenis?.stop(); show(i); gsap.fromTo(lb,{opacity:0},{opacity:1,duration:.35}); };
  const close = () => gsap.to(lb,{opacity:0,duration:.3,onComplete(){ lb.classList.add('hidden'); lb.classList.remove('flex'); lenis?.start(); }});
  $$('.m-item').forEach(f=>{
    f.addEventListener('click',()=>open(+f.dataset.index));
    f.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(+f.dataset.index); } });
  });
  $('#lbClose').addEventListener('click',close);
  $('#lbPrev').addEventListener('click',e=>{e.stopPropagation();show(idx-1);});
  $('#lbNext').addEventListener('click',e=>{e.stopPropagation();show(idx+1);});
  lb.addEventListener('click',e=>{ if(e.target===lb) close(); });
  addEventListener('keydown',e=>{
    if(lb.classList.contains('hidden')) return;
    if(e.key==='Escape') close();
    if(e.key==='ArrowLeft') show(idx-1);
    if(e.key==='ArrowRight') show(idx+1);
  });
}

/* ═══════════ COUNTERS ═══════════ */
function counters(){
  $$('[data-count]').forEach(n=>{
    const target=parseFloat(n.dataset.count), suffix=n.dataset.suffix||'', o={v:0};
    ScrollTrigger.create({ trigger:n, start:'top 88%', once:true, onEnter(){
      gsap.to(o,{ v:target, duration:2.2, ease:'power2.out',
        onUpdate(){ n.textContent=Math.round(o.v).toLocaleString()+suffix; },
        onComplete(){ n.textContent=target.toLocaleString()+suffix; } });
    }});
  });
  $$('.stat-item').forEach((n,i)=>gsap.from(n,{ scrollTrigger:{trigger:'#stats',start:'top 82%'}, y:60, opacity:0, duration:1, ease:E, delay:i*.1 }));
}

/* ═══════════ SWIPER ═══════════ */
function reviews(){
  new Swiper('.reviewSwiper',{
    slidesPerView:'auto', spaceBetween:24, loop:true, grabCursor:true, speed:900,
    autoplay:{ delay:3400, disableOnInteraction:false, pauseOnMouseEnter:true },
    pagination:{ el:'.swiper-pagination', clickable:true },
  });
  gsap.from('.reviewSwiper',{ scrollTrigger:{trigger:'#reviews',start:'top 80%'}, y:60, opacity:0, duration:1.1, ease:E });
}

/* ═══════════ PARTICLES ═══════════ */
function particles(){
  const cv=$('#particles'); if(!cv||REDUCED) return;
  const ctx=cv.getContext('2d'); let w,h,parts,raf;
  const DPR=Math.min(devicePixelRatio||1,1.6);
  const N=()=>Math.min(64,Math.round(innerWidth/24));
  function resize(){
    w=cv.width=innerWidth*DPR; h=cv.height=innerHeight*DPR;
    cv.style.width=innerWidth+'px'; cv.style.height=innerHeight+'px';
    parts=Array.from({length:N()},()=>({x:Math.random()*w,y:Math.random()*h,r:(Math.random()*1.5+.4)*DPR,
      vy:-(Math.random()*.2+.05)*DPR, vx:(Math.random()-.5)*.13*DPR, a:Math.random()*.5+.15, p:Math.random()*6.28}));
  }
  function loop(){
    ctx.clearRect(0,0,w,h);
    for(const s of parts){
      s.y+=s.vy; s.x+=s.vx+Math.sin(s.p+=.008)*.15*DPR;
      if(s.y<-10){ s.y=h+10; s.x=Math.random()*w; }
      const g=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r*4);
      g.addColorStop(0,`rgba(240,220,180,${s.a})`); g.addColorStop(1,'rgba(212,175,106,0)');
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(s.x,s.y,s.r*4,0,6.283); ctx.fill();
    }
    raf=requestAnimationFrame(loop);
  }
  resize(); loop();
  addEventListener('resize',()=>{cancelAnimationFrame(raf);resize();loop();},{passive:true});
  document.addEventListener('visibilitychange',()=>{ document.hidden?cancelAnimationFrame(raf):loop(); });
}

/* ═══════════ CURSOR + MAGNETIC ═══════════ */
function cursor(){
  if(isTouch) return;
  const dot=$('#cDot'), ring=$('#cRing'), label=$('#cLabel');
  const xD=gsap.quickTo(dot,'x',{duration:.1,ease:'power3'}), yD=gsap.quickTo(dot,'y',{duration:.1,ease:'power3'});
  const xR=gsap.quickTo(ring,'x',{duration:.5,ease:'power3'}), yR=gsap.quickTo(ring,'y',{duration:.5,ease:'power3'});
  addEventListener('pointermove',e=>{ xD(e.clientX); yD(e.clientY); xR(e.clientX); yR(e.clientY); },{passive:true});
  const T='a,button,.svc-row,.svc-card,.m-item,.stack-card,input,textarea,[data-cursor]';
  document.addEventListener('pointerover',e=>{
    const t=e.target.closest(T); if(!t) return;
    ring.classList.add('hovered');
    const l = t.dataset.cursor || '';
    label.textContent = l; ring.classList.toggle('drag', l==='Drag');
  });
  document.addEventListener('pointerout',e=>{
    if(e.target.closest(T) && !e.relatedTarget?.closest(T)){ ring.classList.remove('hovered','drag'); label.textContent=''; }
  });
  document.addEventListener('pointerdown',()=>gsap.to(ring,{scale:.85,duration:.2}));
  document.addEventListener('pointerup',()=>gsap.to(ring,{scale:1,duration:.3}));

  $$('.magnetic').forEach(m=>{
    m.addEventListener('pointermove',e=>{ const r=m.getBoundingClientRect();
      gsap.to(m,{ x:(e.clientX-r.left-r.width/2)*.32, y:(e.clientY-r.top-r.height/2)*.32, duration:.5, ease:'power3.out' }); });
    m.addEventListener('pointerleave',()=>gsap.to(m,{x:0,y:0,duration:.8,ease:'elastic.out(1,.4)'}));
  });
}

/* ═══════════ OPEN / CLOSED BADGE ═══════════ */
function openBadge(){
  const b=$('#openBadge'); if(!b) return;
  // Sri Lanka = UTC+5:30
  const now = new Date();
  const lk = new Date(now.getTime() + (now.getTimezoneOffset()*60000) + (5.5*3600000));
  const mins = lk.getHours()*60 + lk.getMinutes();
  const open = mins >= 510 && mins < 1200; // 8:30 – 20:00
  b.textContent = open ? '● Open Now' : '● Closed';
  b.style.color = open ? '#9ee0b8' : 'rgba(255,255,255,.5)';
  b.style.borderColor = open ? 'rgba(158,224,184,.35)' : 'rgba(255,255,255,.15)';
  b.style.background = open ? 'rgba(158,224,184,.08)' : 'rgba(255,255,255,.04)';
}

/* ═══════════ FORM (2-step) ═══════════ */
function form(){
  const f=$('#bookingForm'), status=$('#formStatus'), label=$('#submitLabel');
  const s1=$('#step1'), s2=$('#step2');
  const rules={
    name:v=>v.trim().length>1||'Please enter your name.',
    phone:v=>/^[\d\s+()-]{7,}$/.test(v.trim())||'Please enter a valid phone number.',
    email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())||'Please enter a valid email address.',
    message:v=>v.trim().length>4||'Tell us which service you need.',
  };
  const validate = inp => {
    const fld=inp.closest('.field'), res=rules[inp.name](inp.value), ok=res===true;
    fld.classList.toggle('invalid',!ok);
    fld.querySelector('[data-err]').textContent = ok?'':res;
    return ok;
  };
  f.querySelectorAll('input,textarea').forEach(i=>{
    i.addEventListener('blur',()=>validate(i));
    i.addEventListener('input',()=>{ if(i.closest('.field').classList.contains('invalid')) validate(i); });
  });

  $$('.schip').forEach(c=>c.addEventListener('click',()=>{
    $$('.schip').forEach(o=>o.classList.remove('active')); c.classList.add('active');
    const msg=$('#f-msg');
    if(!msg.value.trim()) msg.value = `I'd like to book ${c.dataset.svc}. `;
    msg.focus();
  }));

  const toStep = n => {
    const fwd = n===2;
    gsap.to(fwd?s1:s2,{ x:fwd?-30:30, opacity:0, duration:.35, ease:'power2.in', onComplete(){
      (fwd?s1:s2).classList.add('hidden'); (fwd?s2:s1).classList.remove('hidden');
      gsap.fromTo(fwd?s2:s1,{x:fwd?30:-30,opacity:0},{x:0,opacity:1,duration:.5,ease:E});
    }});
    $('#stepBar1').classList.toggle('active',!fwd);
    $('#stepBar2').classList.toggle('active',fwd);
    $('#stepLabel').textContent = `Step ${n} of 2`;
  };
  $('#nextStep').addEventListener('click',()=>{
    const ok = ['#f-name','#f-phone','#f-email'].map(s=>validate($(s))).every(Boolean);
    if(!ok){ gsap.fromTo(s1,{x:-8},{x:0,duration:.5,ease:'elastic.out(1,.35)'}); return; }
    toStep(2);
  });
  $('#prevStep').addEventListener('click',()=>toStep(1));

  f.addEventListener('submit',e=>{
    e.preventDefault();
    const ok=[...f.querySelectorAll('input,textarea')].map(validate).every(Boolean);
    if(!ok){ gsap.fromTo(f,{x:-8},{x:0,duration:.5,ease:'elastic.out(1,.35)'}); return; }
    label.textContent='Sending…';
    setTimeout(()=>{
      label.textContent='Request Sent ✓';
      status.textContent='Thank you! We’ll confirm your appointment shortly. For urgent bookings call +94 712 488 888.';
      gsap.to(status,{opacity:1,duration:.5});
      confetti();
      f.reset(); $$('.schip').forEach(c=>c.classList.remove('active'));
      setTimeout(()=>{ label.textContent='Send Request'; gsap.to(status,{opacity:0,duration:.5}); toStep(1); },6000);
    },1200);
  });
}

/* gold spark burst on submit */
function confetti(){
  if(REDUCED) return;
  const host=$('#bookingForm').getBoundingClientRect();
  for(let i=0;i<26;i++){
    const s=document.createElement('span');
    s.style.cssText=`position:fixed;left:${host.left+host.width/2}px;top:${host.top+host.height/2}px;width:5px;height:5px;border-radius:99px;background:${i%2?'#f0dcb4':'#d4af6a'};pointer-events:none;z-index:9990;box-shadow:0 0 10px rgba(212,175,106,.8)`;
    document.body.appendChild(s);
    gsap.to(s,{ x:gsap.utils.random(-220,220), y:gsap.utils.random(-260,120), opacity:0, scale:gsap.utils.random(.4,1.6),
      duration:gsap.utils.random(.9,1.7), ease:'power3.out', onComplete:()=>s.remove() });
  }
}

/* ═══════════ SECTION FADES ═══════════ */
function sectionFades(){
  $$('section').forEach(sec=>{
    if(['hero','showcase','rituals'].includes(sec.id)) return;
    gsap.fromTo(sec,{opacity:.35},{ opacity:1, ease:'none',
      scrollTrigger:{ trigger:sec, start:'top 92%', end:'top 55%', scrub:.8 } });
  });
}

/* ═══════════ INIT ═══════════ */
function init(){
  initGL();
  chrome();
  textReveals();
  visuals();
  services();
  accordion();
  stackCards();
  beforeAfter();
  gallery();
  counters();
  reviews();
  particles();
  cursor();
  openBadge();
  form();
  sectionFades();
  velocityEffects();
  requestAnimationFrame(()=>{ horizontal(); ScrollTrigger.refresh(); });
  addEventListener('load',()=>ScrollTrigger.refresh());
  let rt; addEventListener('resize',()=>{ clearTimeout(rt); rt=setTimeout(()=>ScrollTrigger.refresh(),250); },{passive:true});

  if(REDUCED){ $('#loader').style.display='none'; gsap.set('.hero-el',{clearProps:'all'}); }
  else runLoader();
}
document.readyState==='loading' ? document.addEventListener('DOMContentLoaded',init) : init();

})();
