(function () {
  'use strict';
  const P = window.PROFILE, S = window.SECTIONS;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Static content ---------- */
  $('#heroName').textContent = P.name; $('#heroRole').textContent = P.title + ' · ' + P.year;
  $('#fName').textContent = P.name; $('#fRole').textContent = P.title;
  $('#fullName').textContent = P.fullName; $('#aboutRole').textContent = P.title;
  $('#portrait').src = P.portrait; $('#intro').textContent = P.intro;
  $('#navlinks').innerHTML = ['about'].concat(S.map(s => s.id)).map(id => `<a href="#${id}">${id === 'about' ? 'About' : S.find(s => s.id === id).title}</a>`).join('') + '<a href="#contact">Contact</a>';
  $('#contactLinks').innerHTML = `<a class="pill" href="mailto:${P.email}">${P.email}</a>` + P.links.map(l => `<a class="pill" href="${l.href}" target="_blank" rel="noreferrer">${l.label}</a>`).join('');
  const nl = $('#navlinks'), mb = $('#menuBtn');
  function menu(open) { nl.classList.toggle('open', open); mb.setAttribute('aria-expanded', open); mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); document.body.style.overflow = open ? 'hidden' : ''; }
  mb.onclick = () => menu(!nl.classList.contains('open'));
  nl.addEventListener('click', e => { if (e.target.tagName === 'A') menu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
  addEventListener('resize', () => { if (innerWidth > 800) menu(false); });
  $('#toTop').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  /* ---------- Hero title (letters) ---------- */
  const h1 = $('#heroTitle');
  'PORTFOLIO'.split('').forEach(c => h1.appendChild(el('span', '', c)));
  gsap.from('#heroTitle span', { yPercent: 120, opacity: 0, rotateX: -80, stagger: .07, duration: .9, ease: 'power4.out', delay: .2 });
  gsap.to('.tag', { opacity: 1, duration: 1, delay: 1.4 });

  /* ---------- Cursor glow ---------- */
  if (!matchMedia('(pointer:coarse)').matches)
    addEventListener('mousemove', e => gsap.to('#glow', { x: e.clientX, y: e.clientY, duration: .5 }));
  else $('#glow').remove();

  /* ---------- 3D tilt helper ---------- */
  function tilt(node, max) {
    max = max || 12; node.classList.add('tilt');
    node.addEventListener('mousemove', e => { const b = node.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
      node.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg) scale(1.03)`; });
    node.addEventListener('mouseleave', () => node.style.transform = '');
  }

  /* ---------- Index cards ---------- */
  const ig = $('#indexGrid');
  S.forEach(s => { const b = el('button', 'icard', `<img src="${s.items[0].image}" alt=""><span><b>${s.no}</b>${s.title}</span>`);
    b.setAttribute('aria-label', 'Go to ' + s.title); b.onclick = () => document.getElementById(s.id).scrollIntoView({ behavior: 'smooth' }); tilt(b, 20); ig.appendChild(b); });

  /* ---------- Skills ---------- */
  P.skills.forEach(k => { const d = el('div', 'skill', `<div><span>${k.name}</span><span class="neon">${k.level}%</span></div><div class="bar"><i></i></div>`); $('#skills').appendChild(d);
    gsap.to($('i', d), { width: k.level + '%', duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: d, start: 'top 90%' } }); });

  /* ---------- Lightbox ---------- */
  const lb = $('#lb'); let cur = [], idx = 0;
  function show(i) { idx = (i + cur.length) % cur.length; const it = cur[idx];
    $('#lbImg').src = it.image; $('#lbImg').alt = it.title; $('#lbTitle').textContent = it.title; $('#lbCat').textContent = it.category; $('#lbDesc').textContent = it.description || ''; }
  function openLb(items, i) { cur = items; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbClose').focus(); gsap.from('#lbImg', { scale: .9, opacity: 0, rotateY: 20, duration: .5 }); }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; }
  $('#lbClose').onclick = closeLb; $('#lbPrev').onclick = () => show(idx - 1); $('#lbNext').onclick = () => show(idx + 1);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); });

  /* ---------- Gallery sections ---------- */
  function card(it, items, i) {
    const b = el('button', 'card', `<img src="${it.image}" alt="${it.title}" loading="lazy"><span class="cap"><b>${it.title}</b>${it.category}</span>`);
    b.setAttribute('aria-label', 'Open ' + it.title); b.onclick = () => openLb(items, i);
    b.querySelector('img').onerror = function () { this.replaceWith(el('div', '', 'Add image: ' + it.image)); };
    tilt(b, 10); return b;
  }
  const main = $('#sections');
  S.forEach(s => {
    const sec = el('section', 'wrap'); sec.id = s.id;
    sec.innerHTML = `<h2 class="title"><small>${s.no}</small>${s.title}</h2>`;
    const box = el('div', { grid: 'grid', showcase: 'showcase', horizontal: 'hscroll', typography: 'typo' }[s.layout] || 'grid');
    s.items.forEach((it, i) => box.appendChild(card(it, s.items, i)));
    sec.appendChild(box); main.appendChild(sec);
    gsap.from(sec.querySelector('.title'), { y: 40, opacity: 0, duration: .9, scrollTrigger: { trigger: sec, start: 'top 80%' } });
    const cards = box.querySelectorAll('.card');
    if (s.layout === 'typography') gsap.from(cards, { clipPath: 'inset(0 100% 0 0)', stagger: .15, duration: .9, scrollTrigger: { trigger: box, start: 'top 80%' } });
    else if (s.layout === 'showcase') cards.forEach((c, i) => { gsap.fromTo(c, { rotateY: -25, y: 60 }, { rotateY: 25, y: -60, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.to(c, { yPercent: -4, repeat: -1, yoyo: true, duration: 3 + i, ease: 'sine.inOut' }); });
    else gsap.from(cards, { y: 50, opacity: 0, stagger: .1, duration: .8, scrollTrigger: { trigger: box, start: 'top 85%' } });
  });

  /* ---------- Thank-you reveal ---------- */
  gsap.from('.thanks h2', { scale: .8, opacity: 0, duration: 1, scrollTrigger: { trigger: '.thanks', start: 'top 70%' } });

  /* ---------- Three.js hero object ---------- */
  const cv = $('#hero3d'), r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, 1, .1, 100); cam.position.z = 7;
  const g = new THREE.Group(); sc.add(g);
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.3, .38, 200, 32), new THREE.MeshStandardMaterial({ color: 0x0c0c0c, metalness: 1, roughness: .2, emissive: 0x0a1a00 }));
  const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(2.4, 1), new THREE.MeshBasicMaterial({ color: 0xb6ff2e, wireframe: true, transparent: true, opacity: .35 }));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.9, .015, 8, 160), new THREE.MeshBasicMaterial({ color: 0xffffff })); ring.rotation.x = 1.2;
  g.add(knot, wire, ring);
  const pos = new Float32Array(900).map(() => (Math.random() - .5) * 12), pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); sc.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xb6ff2e, size: .03 })));
  sc.add(new THREE.AmbientLight(0xffffff, .5));
  const l1 = new THREE.PointLight(0xb6ff2e, 1.6, 30); l1.position.set(3, 3, 4); const l2 = new THREE.PointLight(0xffffff, 1.2, 30); l2.position.set(-4, -2, 3); sc.add(l1, l2);
  function resize() { const w = cv.clientWidth, h = cv.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.position.z = cam.aspect < 1 ? 7 + (1 / cam.aspect - 1) * 4.5 : 7; cam.updateProjectionMatrix(); }
  resize(); addEventListener('resize', resize);
  let mx = 0, my = 0, t = 0, visible = true;
  addEventListener('mousemove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  new IntersectionObserver(en => visible = en[0].isIntersecting).observe(cv);
  (function loop() { requestAnimationFrame(loop); if (!visible) return; if (!reduce) t += .01;
    g.rotation.y += (mx * 1.2 + t - g.rotation.y) * .05; g.rotation.x += (my * .8 - g.rotation.x) * .05;
    knot.rotation.z = t; wire.rotation.y = -t * .6; g.position.y = Math.sin(t * 2) * .15; r.render(sc, cam); })();
})();
