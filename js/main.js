/* ==========================================================================
   JMD'S TRAVEL & TOURS — main.js
   ========================================================================== */
(function(){
  "use strict";

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* ------------------------------------------------------------------
     0. DATA
  ------------------------------------------------------------------ */
  const DESTINATIONS = [
    { code:"JMD-101", name:"Tokyo & Osaka", place:"Japan", dur:"5D4N", pkg:"Signature", status:"ON TIME",
      price:"₱54,900", c1:"#141c33", c2:"#0a0e1c",
      desc:"Neon crossings, quiet temples, and bullet trains between the two. Cherry blossoms optional, ramen mandatory.",
      hi:["Round-trip international airfare","4-star hotel in Shinjuku + Osaka","Airport transfers & JR Pass add-on","Licensed English-speaking guide"] },
    { code:"JMD-202", name:"Seoul", place:"Korea", dur:"4D3N", pkg:"Classic", status:"BOARDING",
      price:"₱38,500", c1:"#1a1530", c2:"#0a0e1c",
      desc:"Palace courtyards by day, Hongdae neon by night. K-culture, street food crawls, and skincare shopping included.",
      hi:["Round-trip international airfare","Hotel in Myeongdong","Half-day Nami Island tour","Airport pickup & drop-off"] },
    { code:"JMD-303", name:"Singapore", place:"Singapore", dur:"4D3N", pkg:"Premium", status:"ON TIME",
      price:"₱42,900", c1:"#0f2233", c2:"#0a0e1c",
      desc:"Gardens by the Bay after dark, hawker-centre feasts, and a skyline that looks unreal from the infinity pool.",
      hi:["Round-trip international airfare","4-star hotel near Marina Bay","Universal Studios day pass","Night Safari add-on available"] },
    { code:"JMD-404", name:"Boracay", place:"Philippines", dur:"3D2N", pkg:"Classic", status:"FEW SEATS LEFT",
      price:"₱12,900", c1:"#0e2438", c2:"#08111c",
      desc:"White Beach at golden hour, island-hopping by paraw, and sunset sailing that never gets old.",
      hi:["Round-trip domestic airfare","Beachfront hotel, Station 2","Island hopping tour","Land transfers included"] },
    { code:"JMD-505", name:"Palawan", place:"Philippines", dur:"4D3N", pkg:"Signature", status:"ON TIME",
      price:"₱19,500", c1:"#0a2530", c2:"#08111c",
      desc:"El Nido lagoons by kayak, Coron shipwreck dives, and limestone cliffs that make every photo look staged.",
      hi:["Round-trip domestic airfare","Island-hopping Tours A & C","Beachfront resort stay","Free-flowing lunch on the boat"] },
    { code:"JMD-606", name:"Cebu", place:"Philippines", dur:"3D2N", pkg:"Classic", status:"BOARDING",
      price:"₱10,900", c1:"#152230", c2:"#08111c",
      desc:"Whale sharks at sunrise, waterfall canyoneering by noon, lechon by dinner. Cebu does not slow down.",
      hi:["Round-trip domestic airfare","Hotel in Cebu City","Oslob & Kawasan day tour","Land transfers included"] },
  ];

  const PACKAGES = [
    { route:"MNL → NRT/KIX", title:"Japan Discovery, 5D4N", desc:"Tokyo neon to Osaka street food, connected by rail.", tags:["Flights","Hotel","Guide"], price:"54,900" },
    { route:"MNL → ICN", title:"Seoul City Escape, 4D3N", desc:"Palaces, K-BBQ, and a full day at Nami Island.", tags:["Flights","Hotel","Tour"], price:"38,500" },
    { route:"MNL → SIN", title:"Singapore Skyline, 4D3N", desc:"Marina Bay views and a full day at Universal Studios.", tags:["Flights","Hotel","Theme Park"], price:"42,900" },
    { route:"MNL → MPH", title:"Boracay Beach Reset, 3D2N", desc:"White Beach, island hopping, sunset sailing.", tags:["Flights","Beachfront","Island Hop"], price:"12,900" },
    { route:"MNL → PPS", title:"Palawan Lagoons, 4D3N", desc:"El Nido and Coron's best-known island routes.", tags:["Flights","Resort","2 Tours"], price:"19,500" },
    { route:"MNL → CEB", title:"Cebu South Adventure, 3D2N", desc:"Whale sharks, canyoneering, and lechon, all in one loop.", tags:["Flights","Hotel","Day Tour"], price:"10,900" },
  ];

  const SERVICES = [
    { name:"Hotel Bookings", d:"Curated 3 to 5-star stays near where you actually want to be, not just near the airport." },
    { name:"Airport Transfers", d:"Private vans and shared shuttles booked ahead, so nobody's circling arrivals looking for you." },
    { name:"Visa Assistance", d:"Document checklists and appointment help for Japan, Korea, and Schengen applications." },
    { name:"Tour Guides", d:"Licensed local guides who know which lookout point is worth the climb." },
    { name:"Travel Insurance", d:"Coverage add-ons for medical, delays, and lost baggage, priced per trip." },
    { name:"Custom Itineraries", d:"Tell us the vibe, we build the day-by-day — flights, stays, and transfers included." },
  ];

  const QUOTES = [
    { q:"The El Nido lagoon tour alone was worth the whole trip. JMD'S handled every transfer perfectly.", n:"Carla M.", r:"Palawan, 2024" },
    { q:"First time booking Japan through an agency and it was smoother than doing it myself.", n:"Enzo R.", r:"Tokyo & Osaka, 2024" },
    { q:"Our Seoul itinerary felt custom-built, not copy-pasted from a brochure.", n:"Bea L.", r:"Seoul, 2023" },
    { q:"Whale shark tour pickup was on time at 4am. That's when I knew this team was serious.", n:"Miguel S.", r:"Cebu, 2024" },
    { q:"Singapore hotel location was unbeatable — five minutes from Marina Bay.", n:"Trisha A.", r:"Singapore, 2023" },
    { q:"Boracay island hopping guide knew every hidden cove. Booking again next year.", n:"Diego P.", r:"Boracay, 2024" },
  ];

  /* ------------------------------------------------------------------
     1. RUNWAY TAKEOFF INTRO
  ------------------------------------------------------------------ */
  function buildStars(){
    const wrap = document.getElementById('introStars');
    let html='';
    for(let i=0;i<80;i++){
      const x = Math.random()*100, y = Math.random()*55, d = (Math.random()*2+2).toFixed(2);
      html += `<span style="left:${x}%; top:${y}%; animation-duration:${d}s; animation-delay:${(Math.random()*2).toFixed(2)}s;"></span>`;
    }
    wrap.innerHTML = html;
  }
  buildStars();

  function buildClouds(){
    const wrap = document.getElementById('introClouds');
    let html='';
    for(let i=0;i<6;i++){
      const size = Math.random()*220+140;
      const top = Math.random()*40+20;
      html += `<div class="cloud-puff" style="width:${size}px;height:${size*0.6}px; top:${top}%; left:${Math.random()*100}%;"></div>`;
    }
    wrap.innerHTML = html;
    return wrap.querySelectorAll('.cloud-puff');
  }

  function runIntro(){
    const intro = document.getElementById('intro');
    const fill = document.getElementById('introFill');
    const status = document.getElementById('introStatus');
    const plane = document.getElementById('introPlane');
    const runway = document.getElementById('runway');
    const clouds = buildClouds();

    const tl = gsap.timeline({
      onComplete(){
        gsap.to(intro,{ autoAlpha:0, duration:1, ease:'power2.out', onComplete(){ intro.style.display='none'; playHeroIntro(); }});
      }
    });

    tl.to(fill,{ width:'38%', duration:1.1, ease:'power1.in' });
    tl.to(plane,{ x:0, duration:1.1, ease:'power1.in' },"<");

    tl.to(status,{ text:"CLEARED FOR TAKEOFF", duration:.3 }, "-=0.2");
    tl.to(fill,{ width:'75%', duration:.9, ease:'power2.in' }, "<");
    tl.to(plane,{ y:-10, duration:.9, ease:'power1.in' }, "<");
    tl.to(runway,{ scale:1.4, duration:.9, ease:'power1.in' }, "<");

    tl.to(plane,{ y:-260, x: 40, rotate:-18, scale:0.9, duration:1.3, ease:'power2.in' });
    tl.to(runway,{ y:200, autoAlpha:0, duration:1, ease:'power2.in' }, "<0.1");
    tl.to(fill,{ width:'100%', duration:.6 }, "<");
    tl.to(status,{ text:"JMD'S TRAVEL & TOURS — WHEELS UP", duration:.3 }, "<");

    tl.to(clouds,{ opacity:1, duration:.5, stagger:0.05 }, "-=0.9");
    tl.to(clouds,{ y: -80, x:()=> (Math.random()-0.5)*200, duration:1.6, stagger:0.04, ease:'power1.out' }, "<");
    tl.to(plane,{ opacity:0, duration:.5 }, "-=0.6");
    tl.to('.intro-board', { autoAlpha:0, y:-20, duration:.5 }, "-=1");
  }

  function playHeroIntro(){
    const tl = gsap.timeline();
    tl.from('.nav', { y:-30, autoAlpha:0, duration:.8, ease:'power3.out' });
    tl.from('.scene-eyebrow', { autoAlpha:0, x:-16, duration:.6 }, "-=0.4");
    tl.from('.hero-title .line', { yPercent:110, duration:1, ease:'power4.out', stagger:0.12 }, "-=0.3");
    tl.from('.hero-sub', { autoAlpha:0, y:20, duration:.8 }, "-=0.5");
    tl.from('.hero-actions .btn', { autoAlpha:0, y:16, duration:.6, stagger:0.1 }, "-=0.5");
    tl.from('.strip-item', { autoAlpha:0, y:16, duration:.6, stagger:0.1, onComplete: animateCounters }, "-=0.4");
    tl.from('.scroll-cue', { autoAlpha:0, duration:.6 }, "-=0.3");
  }

  function animateCounters(){
    document.querySelectorAll('.num[data-count]').forEach(el=>{
      const target = parseFloat(el.dataset.count);
      const obj = { v:0 };
      gsap.to(obj,{ v:target, duration:1.6, ease:'power2.out', onUpdate(){ el.textContent = Math.round(obj.v); }});
    });
  }

  /* ------------------------------------------------------------------
     2. CUSTOM CURSOR
  ------------------------------------------------------------------ */
  if(!reduceMotion && window.matchMedia('(min-width:861px)').matches){
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    let mx=innerWidth/2,my=innerHeight/2, rx=mx, ry=my;
    window.addEventListener('mousemove', e=>{ mx=e.clientX; my=e.clientY; dot.style.transform=`translate(${mx}px,${my}px) translate(-50%,-50%)`; });
    (function loop(){ rx += (mx-rx)*0.16; ry += (my-ry)*0.16; ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', e=>{
      if(e.target.closest('a,button,[data-magnetic],.board-row,.route-node')) ring.classList.add('big');
    });
    document.addEventListener('mouseout', e=>{
      if(e.target.closest('a,button,[data-magnetic],.board-row,.route-node')) ring.classList.remove('big');
    });
  }

  /* ------------------------------------------------------------------
     3. MAGNETIC BUTTONS
  ------------------------------------------------------------------ */
  if(!reduceMotion){
    document.querySelectorAll('[data-magnetic]').forEach(el=>{
      el.addEventListener('mousemove', e=>{
        const b = el.getBoundingClientRect();
        const relX = e.clientX - b.left - b.width/2;
        const relY = e.clientY - b.top - b.height/2;
        gsap.to(el, { x:relX*0.3, y:relY*0.45, duration:.4, ease:'power2.out' });
      });
      el.addEventListener('mouseleave', ()=> gsap.to(el, { x:0, y:0, duration:.5, ease:'elastic.out(1,0.4)' }));
    });
  }

  /* ------------------------------------------------------------------
     4. SKY CANVAS — drifting clouds + stars parallax
  ------------------------------------------------------------------ */
  (function sky(){
    const canvas = document.getElementById('sky-canvas');
    const ctx = canvas.getContext('2d');
    let w,h, stars=[], mouse={x:innerWidth/2,y:innerHeight/2};
    function resize(){ w=canvas.width=innerWidth; h=canvas.height=innerHeight; }
    resize(); window.addEventListener('resize', resize);
    window.addEventListener('mousemove', e=>{ mouse.x=e.clientX; mouse.y=e.clientY; });

    const COUNT = reduceMotion ? 0 : (innerWidth < 700 ? 50 : 120);
    for(let i=0;i<COUNT;i++){
      stars.push({ x:Math.random()*w, y:Math.random()*h, r:Math.random()*1.4+0.3, depth:Math.random()*0.6+0.2, tw:Math.random()*Math.PI*2, hue: Math.random()>0.6 ? '255,182,72' : '95,212,255' });
    }
    function tick(){
      ctx.clearRect(0,0,w,h);
      stars.forEach(s=>{
        s.tw += 0.018;
        const dx = (mouse.x - w/2) * s.depth * 0.015;
        const dy = (mouse.y - h/2) * s.depth * 0.015;
        const alpha = (Math.sin(s.tw)*0.3+0.45) * s.depth;
        ctx.beginPath(); ctx.arc(s.x+dx, s.y+dy, s.r, 0, Math.PI*2);
        ctx.fillStyle = `rgba(${s.hue},${alpha})`; ctx.fill();
      });
      requestAnimationFrame(tick);
    }
    tick();
  })();

  /* ------------------------------------------------------------------
     5. NAV
  ------------------------------------------------------------------ */
  const siteNav = document.getElementById('siteNav');
  window.addEventListener('scroll', ()=> siteNav.classList.toggle('scrolled', window.scrollY > 40));
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', ()=>{ burger.classList.toggle('open'); mobileMenu.classList.toggle('open'); });
  mobileMenu.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=>{ mobileMenu.classList.remove('open'); burger.classList.remove('open'); }));

  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const id = a.getAttribute('href');
      if(id.length<2) return;
      const target = document.querySelector(id);
      if(!target) return;
      e.preventDefault();
      const panel = document.querySelector('.wipe-panel');
      gsap.timeline()
        .to(panel,{ scaleX:1, duration:.4, ease:'power3.inOut' })
        .call(()=> target.scrollIntoView({ behavior:'auto' }))
        .to(panel,{ scaleX:0, duration:.45, ease:'power3.inOut', delay:.05, transformOrigin:'right' });
    });
  });

  /* ------------------------------------------------------------------
     6. SCROLL REVEALS
  ------------------------------------------------------------------ */
  function reveal(selector, opts={}){
    document.querySelectorAll(selector).forEach((el,i)=>{
      gsap.fromTo(el, { autoAlpha:0, y:50 }, {
        autoAlpha:1, y:0, duration:0.9, ease:'power3.out',
        delay: opts.stagger ? i*opts.stagger : 0,
        scrollTrigger:{ trigger:el, start:'top 88%', toggleActions:'play none none reverse' }
      });
    });
  }
  reveal('.scene-eyebrow'); reveal('.scene-title'); reveal('.scene-lede');
  reveal('.board'); reveal('.boarding-pass', { stagger:0.08 }); reveal('.service-tile', { stagger:0.06 });

  /* ------------------------------------------------------------------
     7. DEPARTURE BOARD — split-flap build
  ------------------------------------------------------------------ */
  const statusClass = s => s==="ON TIME" ? "status-ontime" : s==="BOARDING" ? "status-boarding" : "status-few";
  const boardRows = document.getElementById('boardRows');
  boardRows.innerHTML = DESTINATIONS.map((d,i) => `
    <div class="board-row" data-idx="${i}">
      <span class="board-flight flap" data-final="${d.code}"></span>
      <span class="board-dest"><span class="flap" data-final="${d.name.toUpperCase()}"></span><span class="sub">${d.place}</span></span>
      <span class="hide-sm flap" data-final="${d.dur}"></span>
      <span class="hide-sm flap" data-final="${d.pkg.toUpperCase()}"></span>
      <span class="board-status ${statusClass(d.status)}">${d.status}</span>
    </div>
  `).join('');

  const FLAP_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 &/-";
  function splitFlapAnimate(el, delay=0){
    const final = el.dataset.final;
    let frame = 0;
    const totalFrames = 10;
    setTimeout(()=>{
      const iv = setInterval(()=>{
        frame++;
        if(frame >= totalFrames){
          el.textContent = final;
          clearInterval(iv);
          return;
        }
        el.textContent = final.split('').map((ch,i)=>{
          if(ch === ' ') return ' ';
          if(frame > totalFrames - 3 && Math.random() > 0.5) return ch;
          return FLAP_CHARS[Math.floor(Math.random()*FLAP_CHARS.length)];
        }).join('');
      }, 40);
    }, delay);
  }

  const boardEl = document.getElementById('board');
  let boardAnimated = false;
  ScrollTrigger.create({
    trigger: boardEl, start:'top 80%',
    onEnter(){
      if(boardAnimated) return;
      boardAnimated = true;
      document.querySelectorAll('.flap').forEach((el,i)=> splitFlapAnimate(el, i*90));
    }
  });

  /* destination overlay */
  const destOverlay = document.getElementById('destOverlay');
  document.getElementById('destClose').addEventListener('click', ()=> destOverlay.classList.remove('show'));
  destOverlay.addEventListener('click', e=>{ if(e.target === destOverlay) destOverlay.classList.remove('show'); });

  function skylineSVG(seed){
    // simple generative skyline silhouette based on seed for variety
    let rnd = seed*9301+49297;
    const rand = ()=>{ rnd = (rnd*9301+49297)%233280; return rnd/233280; };
    let x=0, path=`M0,220 `;
    while(x < 600){
      const w = 20+rand()*40;
      const h = 40+rand()*130;
      path += `L${x},${220-h} L${x+w},${220-h} `;
      x += w;
    }
    path += `L600,220 Z`;
    return `<path d="${path}" fill="rgba(255,255,255,0.06)"></path>
      <circle cx="500" cy="50" r="34" fill="rgba(255,210,138,0.5)"></circle>`;
  }

  document.querySelectorAll('.board-row').forEach(row=>{
    row.addEventListener('click', ()=>{
      const d = DESTINATIONS[+row.dataset.idx];
      document.getElementById('destFlightNo').textContent = d.code + ' · ' + d.place.toUpperCase();
      document.getElementById('destName').textContent = d.name;
      document.getElementById('destDesc').textContent = d.desc;
      document.getElementById('destPrice').textContent = d.price;
      document.getElementById('destHighlights').innerHTML = d.hi.map(h=>`<li>${h}</li>`).join('');
      document.getElementById('destSkyline').innerHTML = skylineSVG(row.dataset.idx*7+3);
      document.getElementById('destVisual').style.setProperty('--dc1', d.c1);
      document.getElementById('destVisual').style.setProperty('--dc2', d.c2);
      destOverlay.classList.add('show');
    });
  });

  /* ------------------------------------------------------------------
     8. RADAR / ROUTE MAP
  ------------------------------------------------------------------ */
  (function buildRadar(){
    const svg = document.getElementById('radarSVG');
    const cx=400, cy=400, hubR=26;
    const nodeR = 300;
    let defs = `<defs><radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffd28a" stop-opacity="0.6"/><stop offset="100%" stop-color="#ffd28a" stop-opacity="0"/></radialGradient></defs>`;
    let rings = [140,220,300].map(r=>`<circle class="radar-ring" cx="${cx}" cy="${cy}" r="${r}"></circle>`).join('');
    let gridLines='';
    for(let a=0;a<360;a+=30){
      const rad = a*Math.PI/180;
      gridLines += `<line x1="${cx}" y1="${cy}" x2="${cx+340*Math.cos(rad)}" y2="${cy+340*Math.sin(rad)}" stroke="rgba(237,240,247,0.04)"></line>`;
    }

    let nodesHTML='', pathsHTML='', labelsHTML='';
    const n = DESTINATIONS.length;
    DESTINATIONS.forEach((d,i)=>{
      const angle = (-90 + (360/n)*i) * Math.PI/180;
      const x = cx + nodeR*Math.cos(angle);
      const y = cy + nodeR*Math.sin(angle);
      const midx = cx + (nodeR*0.55)*Math.cos(angle) + (Math.random()-0.5)*40;
      const midy = cy + (nodeR*0.55)*Math.sin(angle) + (Math.random()-0.5)*40;
      pathsHTML += `<path id="route-${i}" class="route-path" d="M${cx},${cy} Q${midx},${midy} ${x},${y}"></path>`;
      nodesHTML += `<circle class="route-node" data-idx="${i}" cx="${x}" cy="${y}" r="9"></circle>`;
      const lx = cx + (nodeR+26)*Math.cos(angle);
      const ly = cy + (nodeR+26)*Math.sin(angle);
      labelsHTML += `<text class="route-label" x="${lx}" y="${ly}" text-anchor="middle">${d.place.toUpperCase()}</text>`;
    });

    svg.innerHTML = `${defs}
      <circle cx="${cx}" cy="${cy}" r="120" fill="url(#hubGlow)"></circle>
      ${gridLines}${rings}${pathsHTML}
      <circle class="route-node hub" cx="${cx}" cy="${cy}" r="14"></circle>
      <text class="route-label hub-label" x="${cx}" y="${cy+34}" text-anchor="middle">MANILA</text>
      ${nodesHTML}${labelsHTML}
      <circle class="route-plane" r="4"></circle>`;

    // hover -> highlight
    svg.querySelectorAll('.route-node[data-idx]').forEach(node=>{
      const idx = node.dataset.idx;
      const path = svg.querySelector(`#route-${idx}`);
      node.addEventListener('mouseenter', ()=>{ gsap.to(path,{ opacity:1, strokeWidth:2.4, duration:.3 }); });
      node.addEventListener('mouseleave', ()=>{ gsap.to(path,{ opacity:.55, strokeWidth:1.4, duration:.3 }); });
      node.addEventListener('click', ()=>{
        document.querySelector(`.board-row[data-idx="${idx}"]`)?.dispatchEvent(new Event('click'));
      });
    });

    // animate a plane dot travelling along a random route continuously
    if(!reduceMotion){
      const planeDot = svg.querySelector('.route-plane');
      let currentPath = 0;
      function flyRoute(){
        const path = svg.querySelector(`#route-${currentPath}`);
        const len = path.getTotalLength();
        const obj = { t:0 };
        gsap.to(obj,{ t:1, duration:2.4, ease:'power1.inOut', onUpdate(){
          const pt = path.getPointAtLength(obj.t*len);
          planeDot.setAttribute('cx', pt.x); planeDot.setAttribute('cy', pt.y);
        }, onComplete(){
          currentPath = (currentPath+1) % DESTINATIONS.length;
          setTimeout(flyRoute, 400);
        }});
      }
      flyRoute();
    }
  })();

  /* ------------------------------------------------------------------
     9. PACKAGES — BOARDING PASSES
  ------------------------------------------------------------------ */
  const passGrid = document.getElementById('passGrid');
  passGrid.innerHTML = PACKAGES.map(p => `
    <article class="boarding-pass">
      <div class="bp-main">
        <div class="bp-route"><span class="plane-ico">✈</span> ${p.route}</div>
        <div class="bp-title">${p.title}</div>
        <div class="bp-desc">${p.desc}</div>
        <div class="bp-tags">${p.tags.map(t=>`<span class="bp-tag">${t}</span>`).join('')}</div>
      </div>
      <div class="bp-stub">
        <div class="bp-price">₱${p.price}<span class="per">per pax</span></div>
        <div class="bp-book">BOOK NOW</div>
      </div>
    </article>
  `).join('');

  /* ------------------------------------------------------------------
     10. SERVICES GRID
  ------------------------------------------------------------------ */
  const ICONS = [
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 12h18M3 12l4-6h10l4 6M3 12l4 6h10l4-6"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M8 13h3"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19h16M6 19V9l6-5 6 5v10M10 19v-5h4v5"/></svg>`
  ];
  document.getElementById('servicesGrid').innerHTML = SERVICES.map((s,i)=>`
    <div class="service-tile">
      <div class="service-icon">${ICONS[i % ICONS.length]}</div>
      <h3>${s.name}</h3>
      <p>${s.d}</p>
    </div>
  `).join('');

  /* ------------------------------------------------------------------
     11. FLIGHT LOG MARQUEE
  ------------------------------------------------------------------ */
  function quoteCardHTML(item){
    const initials = item.n.split(' ').map(s=>s[0]).join('');
    const hue = Math.floor(Math.random()*360);
    return `<div class="quote-card">
      <p>"${item.q}"</p>
      <div class="quote-who">
        <div class="quote-avatar" style="background:hsl(${hue},60%,55%)">${initials}</div>
        <div><div class="quote-name">${item.n}</div><div class="quote-role">${item.r}</div></div>
      </div>
    </div>`;
  }
  const setA = QUOTES.slice(0,3), setB = QUOTES.slice(3,6);
  document.querySelector('#marquee1 .marquee-track').innerHTML = setA.map(quoteCardHTML).join('') + setA.map(quoteCardHTML).join('');
  document.querySelector('#marquee2 .marquee-track').innerHTML = setB.map(quoteCardHTML).join('') + setB.map(quoteCardHTML).join('');

  /* ------------------------------------------------------------------
     12. FOOTER YEAR
  ------------------------------------------------------------------ */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------
     13. EASTER EGGS
  ------------------------------------------------------------------ */
  const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let progress = 0;
  const fc = document.getElementById('firstclass');
  document.getElementById('fcClose').addEventListener('click', ()=> fc.classList.remove('show'));
  window.addEventListener('keydown', e=>{
    progress = (e.key === konami[progress]) ? progress+1 : (e.key === konami[0] ? 1 : 0);
    if(progress === konami.length){ fc.classList.add('show'); progress = 0; }
  });

  let logoClicks = 0;
  document.getElementById('navLogo').addEventListener('click', e=>{
    logoClicks++;
    if(logoClicks >= 5){
      e.preventDefault(); logoClicks = 0;
      gsap.timeline()
        .to('body', { filter:'brightness(2.5) contrast(1.4)', duration:.06 })
        .to('body', { filter:'none', duration:.06 })
        .to('body', { filter:'sepia(1) hue-rotate(180deg)', duration:.05 }, "+=0.1")
        .to('body', { filter:'none', duration:.05 });
      fc.classList.add('show');
    }
  });

  console.log('%c JMD\'S TRAVEL & TOURS ', 'background:#ffb648;color:#241705;font-family:monospace;font-size:14px;padding:4px 8px;border-radius:4px;');
  console.log('%cChecking the cockpit, are we? Try ↑↑↓↓←→←→BA for an upgrade.', 'color:#5fd4ff;font-family:monospace;');

  window.addEventListener('load', ()=> ScrollTrigger.refresh());

  /* KICK OFF */
  runIntro();

})();
