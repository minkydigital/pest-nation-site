/* ==========================================================================
   PEST NATION — site interactions
   Self-contained: inline icon set, nav, counters, tabs, accordion,
   scroll-reveal, and the "Perimeter Sweep" signature animation.
   ========================================================================== */

/* ---------------- Inline icon library ----------------
   Minimal line-icon set (24x24, stroke=currentColor) so the site has
   zero external icon dependency. Swap for Lucide/Font Awesome any time
   by replacing renderIcons() with a CDN icon-set call. */
const ICONS = {
  'shield-check': '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  'leaf': '<path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14z"/><path d="M5 19c0-4 2-8 6-10"/>',
  'target': '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".7" fill="currentColor"/>',
  'clipboard-check': '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3a1 1 0 011-1h4a1 1 0 011 1v1"/><path d="M9 13l2 2 4-4"/>',
  'users': '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.5" cy="9" r="2.3"/><path d="M15.7 14.2c2.5.4 4.3 2.6 4.3 5.3"/>',
  'tag': '<path d="M3 12l9-9h6a2 2 0 012 2v6l-9 9a2 2 0 01-2.8 0l-5.2-5.2a2 2 0 010-2.8z"/><circle cx="14.5" cy="9.5" r="1"/>',
  'search': '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
  'droplet': '<path d="M12 3s7 7.4 7 11.8A7 7 0 0112 22a7 7 0 01-7-7.2C5 10.4 12 3 12 3z"/>',
  'activity': '<path d="M3 12h4l2-7 4 14 2-7h6"/>',
  'award': '<circle cx="12" cy="8" r="5"/><path d="M8.2 12.5L7 21l5-2.4L17 21l-1.2-8.5"/>',
  'phone': '<path d="M5 4h4l1.6 4.2-2.1 1.6a12.5 12.5 0 006.7 6.7l1.6-2.1L21 16v4c0 1.1-.9 2-2 2C10.5 22 2 13.5 2 6c0-1.1.9-2 2-2z"/>',
  'mail': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/>',
  'map-pin': '<path d="M12 22s7-6.7 7-12a7 7 0 10-14 0c0 5.3 7 12 7 12z"/><circle cx="12" cy="10" r="2.4"/>',
  'graduation-cap': '<path d="M2 9l10-5 10 5-10 5-10-5z"/><path d="M6 11.3V15c0 1.5 2.7 3 6 3s6-1.5 6-3v-3.7"/>',
  'landmark': '<path d="M3 21h18"/><path d="M4 21V10M9 21V10M15 21V10M20 21V10"/><path d="M2 10l10-6 10 6"/>',
  'briefcase': '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2"/>',
  'meat': '<path d="M14 3c3 0 5 2 5 5 0 2-1 3-2 4l-6 6c-1 1-3 1-4 0s-1-3 0-4l6-6c1-1 2-2 4-2z"/><circle cx="7" cy="17" r="2.2"/>',
  'factory': '<path d="M3 21V11l5 3v-3l5 3V9l5 3v9H3z"/><path d="M7 21v-3.5M12 21v-3.5M17 21v-3.5"/>',
  'shopping-bag': '<path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 016 0v2"/>',
  'utensils': '<path d="M6 2v7a2 2 0 004 0V2M8 9v13"/><path d="M17 2c-1.7 0-3 2-3 5s1.3 5 3 5v10"/>',
  'concierge-bell': '<path d="M4 19h16"/><path d="M6 19a6 6 0 0112 0"/><path d="M12 7v6M9 7h6"/>',
  'house': '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/>',
  'wind': '<path d="M3 8h11a3 3 0 100-6"/><path d="M3 14h15a3 3 0 110 6"/><path d="M3 18h8"/>',
  'facebook': '<path d="M14 21v-7h3l.5-4H14V7.5a1.5 1.5 0 011.5-1.5H18V2.5h-2.5A4.5 4.5 0 0011 7v3H8v4h3v7z"/>',
  'instagram': '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor"/>',
  'linkedin': '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8.3" r="1.4" fill="currentColor"/><path d="M8 11.5v6"/><path d="M12 11.5v6"/><path d="M12 14.3a2.4 2.4 0 014.8 0v3.2"/>',
  'chevron-down': '<path d="M6 9l6 6 6-6"/>',
  'menu': '<path d="M4 6h16M4 12h16M4 18h16"/>',
  'x': '<path d="M6 6l12 12M18 6L6 18"/>',
  'arrow-up': '<path d="M12 19V5"/><path d="M6 11l6-6 6 6"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
  'sparkles': '<path d="M12 3l1.6 4.9L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.1z"/><path d="M19 15l.6 1.9L21 18l-1.9.6L19 21l-.6-1.9L16 18l1.9-.6z"/>',
  'whatsapp': '<path d="M20 12a8 8 0 01-11.6 7.1L4 20l.9-4.2A8 8 0 1120 12z"/><path d="M8.8 8.3c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .5.4.2.4.6 1.5.7 1.6.1.2.1.3 0 .5-.1.2-.2.3-.3.4l-.4.4c-.1.2-.3.3-.1.6.2.4.7 1.1 1.5 1.8.9.8 1.7 1.1 1.9 1.2.2.1.4.1.5-.1l.5-.6c.2-.2.4-.3.6-.2l1.4.7c.2.1.3.2.4.3 0 .2 0 .7-.3 1.2-.3.5-1.3 1-1.9 1-.5 0-1.7-.2-3.4-1.6-2-1.7-3.1-3.8-3.3-4.1-.2-.3-.9-1.3-.9-2.4 0-1.1.6-1.7.8-1.9z" fill="currentColor" stroke="none"/>'
};

function renderIcons(){
  document.querySelectorAll('[data-icon]').forEach(el=>{
    const name = el.getAttribute('data-icon');
    const inner = ICONS[name];
    if(!inner) return;
    el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+inner+'</svg>';
  });
}

/* ---------------- Nav ---------------- */
function initNav(){
  const nav = document.getElementById('siteNav');
  const burger = document.getElementById('navBurger');
  const links = document.getElementById('navLinks');
  window.addEventListener('scroll', ()=>{
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
  if(burger){
    burger.addEventListener('click', ()=>{
      const open = links.classList.toggle('mobile-open');
      burger.setAttribute('aria-expanded', open ? 'true':'false');
    });
    links.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>links.classList.remove('mobile-open')));
  }
}

/* ---------------- Animated stat counters ---------------- */
function initCounters(){
  const counters = document.querySelectorAll('[data-count]');
  if(!counters.length) return;
  const animate = (el)=>{
    const target = parseInt(el.getAttribute('data-count'),10);
    const suffix = el.getAttribute('data-suffix') || '';
    const dur = 1400;
    const start = performance.now();
    function tick(now){
      const p = Math.min(1,(now-start)/dur);
      const eased = 1 - Math.pow(1-p, 3);
      el.textContent = Math.round(eased*target) + suffix;
      if(p<1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ animate(e.target); io.unobserve(e.target); }
    });
  }, { threshold:.6 });
  counters.forEach(c=>io.observe(c));
}

/* ---------------- Scroll reveal ---------------- */
function initReveal(){
  const items = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold:.15, rootMargin:'0px 0px -60px 0px' });
  items.forEach(i=>io.observe(i));
}

/* ---------------- Services tabs ---------------- */
function initTabs(){
  const btns = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.svc-panel');
  btns.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      btns.forEach(b=>b.classList.remove('active'));
      panels.forEach(p=>p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.target).classList.add('active');
    });
  });
}

/* ---------------- FAQ accordion ---------------- */
function initFaq(){
  document.querySelectorAll('.faq-item').forEach(item=>{
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', ()=>{
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(o=>{
        o.classList.remove('open');
        o.querySelector('.faq-a').style.maxHeight = null;
      });
      if(!isOpen){
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });
}

/* ---------------- Back to top ---------------- */
function initToTop(){
  const btn = document.getElementById('toTop');
  window.addEventListener('scroll', ()=>{
    btn.classList.toggle('show', window.scrollY > 700);
  });
  btn.addEventListener('click', ()=> window.scrollTo({ top:0, behavior:'smooth' }));
}

/* ---------------- Contact form → opens a pre-filled email ----------------
   No backend / form service: this builds a mailto: link from the fields
   and hands off to the visitor's own email app. They still have to hit
   Send themselves — nothing is sent automatically from the site. */
function initForm(){
  const form = document.getElementById('contactForm');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('fname').value.trim();
    const phone = document.getElementById('fphone').value.trim();
    const email = document.getElementById('femail').value.trim();
    const service = document.getElementById('fservice').value;
    const msg = document.getElementById('fmsg').value.trim();

    const subject = `Inspection request — ${service}`;
    const body =
`Name: ${name}
Phone: ${phone}
Email: ${email}
Service needed: ${service}

Message:
${msg || '(no message added)'}`;

    const mailtoLink = 'mailto:info.pestnation@gmail.com'
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(body);

    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Opening your email app…';
    btn.disabled = true;
    window.location.href = mailtoLink;
    setTimeout(()=>{ btn.textContent = original; btn.disabled = false; }, 2200);
  });
}

/* ==========================================================================
   Signature element — "Perimeter Sweep"
   A radial wave sweeps from the hero badge; specks (abstracted pest
   presence) dissolve into light as the wave passes; the badge settles
   into a standing "Protected zone" seal. Plays once when the hero
   enters view, respects prefers-reduced-motion.
   ========================================================================== */
function initSweep(){
  const stage = document.querySelector('.hero');
  const badgeWrap = document.getElementById('sweepBadge');
  const ring = document.getElementById('sweepRing');
  if(!stage || !badgeWrap || !ring) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SPECK_COUNT = 14;
  let specks = [];
  let played = false;

  function originPoint(){
    const stageRect = stage.getBoundingClientRect();
    const badgeRect = badgeWrap.getBoundingClientRect();
    return {
      x: badgeRect.left - stageRect.left + badgeRect.width/2,
      y: badgeRect.top - stageRect.top + badgeRect.height/2
    };
  }

  function clearSpecks(){ specks.forEach(s=>s.el.remove()); specks = []; }

  function buildSpecks(){
    clearSpecks();
    for(let i=0;i<SPECK_COUNT;i++){
      const el = document.createElement('div');
      el.className = 'sweep-speck';
      const x = 6 + Math.random()*68; // keep clear of the copy block on the left
      const y = 12 + Math.random()*70;
      el.style.left = x+'%';
      el.style.top = y+'%';
      stage.appendChild(el);
      specks.push({ el, xPct:x, yPct:y, dissolved:false });
    }
  }

  function distanceFromOrigin(xPct,yPct){
    const r = stage.getBoundingClientRect();
    const o = originPoint();
    return Math.hypot(r.width*(xPct/100)-o.x, r.height*(yPct/100)-o.y);
  }

  function maxDistance(){
    const r = stage.getBoundingClientRect();
    const o = originPoint();
    const corners = [[0,0],[r.width,0],[0,r.height],[r.width,r.height]];
    return Math.max(...corners.map(c=>Math.hypot(c[0]-o.x,c[1]-o.y)));
  }

  function spawnParticles(xPct,yPct){
    for(let i=0;i<5;i++){
      const p = document.createElement('div');
      p.className = 'sweep-particle';
      p.style.left = xPct+'%';
      p.style.top = yPct+'%';
      stage.appendChild(p);
      const angle = Math.random()*Math.PI*2;
      const dist = 14 + Math.random()*22;
      const dx = Math.cos(angle)*dist;
      const dy = Math.sin(angle)*dist - 18;
      p.animate([
        { transform:'translate(0,0) scale(.6)', opacity:0 },
        { transform:`translate(${dx*0.4}px,${dy*0.4}px) scale(1)`, opacity:1, offset:.25 },
        { transform:`translate(${dx}px,${dy}px) scale(.3)`, opacity:0 }
      ], { duration: 900+Math.random()*400, easing:'cubic-bezier(.2,.7,.3,1)' });
      setTimeout(()=>p.remove(), 1400);
    }
  }

  function run(){
    if(reduced){ badgeWrap.classList.add('protected'); return; }
    buildSpecks();
    badgeWrap.classList.remove('protected');
    const o = originPoint();
    ring.style.left = o.x+'px';
    ring.style.top = o.y+'px';
    ring.classList.remove('run');
    void ring.offsetWidth;
    ring.classList.add('run');

    const DUR = 2100;
    const maxD = maxDistance();
    specks.forEach(s=>{
      const d = distanceFromOrigin(s.xPct, s.yPct);
      const delay = (d/maxD) * (DUR*0.72);
      setTimeout(()=>{
        if(s.dissolved) return;
        s.dissolved = true;
        spawnParticles(s.xPct, s.yPct);
        s.el.animate([
          { opacity:.85, transform:'scale(1)' },
          { opacity:0, transform:'scale(.2)' }
        ], { duration:380, easing:'ease-out', fill:'forwards' });
      }, delay);
    });
    setTimeout(()=> badgeWrap.classList.add('protected'), DUR+150);
  }

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting && !played){
        played = true;
        setTimeout(run, 500);
        io.disconnect();
      }
    });
  }, { threshold:.4 });
  io.observe(stage);
}

/* ---------------- Init ---------------- */
document.addEventListener('DOMContentLoaded', ()=>{
  renderIcons();
  initNav();
  initCounters();
  initReveal();
  initTabs();
  initFaq();
  initToTop();
  initForm();
  initSweep();
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();
});
