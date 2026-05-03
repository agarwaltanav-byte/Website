/* ================================================================
   UCL India · script.js
   ================================================================ */
(function () {
  'use strict';

  /* ── Preloader ─────────────────────────────────────────────── */
  document.body.classList.add('loading');
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('preloader').classList.add('done');
      document.body.classList.remove('loading');
    }, 1600);
  });

  /* ── Custom Cursor ──────────────────────────────────────────── */
  const cursor = document.getElementById('cursor');
  let cx = -100, cy = -100, tx = -100, ty = -100;

  document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });

  function animCursor() {
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    cursor.style.left = cx + 'px';
    cursor.style.top  = cy + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();

  document.querySelectorAll('a,button,.ltab,.bfact,.tcard,.bp__tab-btn,.bp-tab-btn').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });

  /* ── Scroll Progress ──────────────────────────────────────── */
  const prog = document.getElementById('scrollProg');
  function updateProg() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = (window.scrollY / max * 100) + '%';
  }

  /* ── Navbar ──────────────────────────────────────────────── */
  const nav    = document.getElementById('nav');
  const burger = document.getElementById('navBurger');
  const links  = document.getElementById('navLinks');

  function onScroll() {
    nav.classList.toggle('stuck', window.scrollY > 50);
    document.getElementById('backTop').classList.toggle('show', window.scrollY > 600);
    updateProg();
    const el = document.elementFromPoint(window.innerWidth / 2, 80);
    const isDark = el && (el.closest('.brand-page') || el.closest('.contact-section') || el.closest('.footer') || el.closest('.bp-hero'));
    cursor.classList.toggle('dark', !!isDark);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* ── Mobile Nav Dropdown Toggle ─────────────────────────── */
  document.querySelectorAll('.nav__item').forEach(item => {
    const toggler = item.querySelector('.nav__link');
    const dropdown = item.querySelector('.nav__dropdown');
    if (!toggler || !dropdown) return;
    toggler.addEventListener('click', e => {
      if (window.innerWidth > 768) return;
      e.preventDefault();
      const isOpen = item.classList.toggle('dd-open');
      toggler.setAttribute('aria-expanded', isOpen);
    });
  });

  /* ── Smooth Scroll ───────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
    });
  });

  /* ── Brand Page In-View Animation ───────────────────────── */
  const brandObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        brandObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.brand-page').forEach(p => brandObserver.observe(p));

  /* ── Leadership Tabs ─────────────────────────────────────── */
  document.querySelectorAll('.ltab').forEach(t => {
    t.addEventListener('click', () => {
      if (t.classList.contains('active')) return;
      document.querySelectorAll('.ltab').forEach(x => {
        x.classList.remove('active'); x.setAttribute('aria-selected', 'false');
      });
      t.classList.add('active'); t.setAttribute('aria-selected', 'true');
      const name = t.dataset.ltab;
      const next = document.getElementById('lpanel-' + name);
      document.querySelectorAll('.lpanel').forEach(p => {
        if (p !== next) {
          p.style.opacity = '0';
          p.style.transform = 'translateY(10px)';
          setTimeout(() => p.classList.add('hidden'), 160);
        }
      });
      if (next) {
        next.classList.remove('hidden');
        next.style.opacity = '0';
        next.style.transform = 'translateY(10px)';
        requestAnimationFrame(() => {
          next.style.transition = 'opacity 260ms cubic-bezier(.22,1,.36,1), transform 260ms cubic-bezier(.22,1,.36,1)';
          requestAnimationFrame(() => {
            next.style.opacity = '1';
            next.style.transform = 'none';
          });
        });
      }
    });
  });

  /* ── Brand Detail Tabs (landing page .bp__tab-btn) ───────── */
  document.querySelectorAll('.bp__tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('active')) return;
      const brand = btn.dataset.brand;
      const tab   = btn.dataset.tab;
      document.querySelectorAll(`.bp__tab-btn[data-brand="${brand}"]`).forEach(b => {
        b.classList.remove('active'); b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active'); btn.setAttribute('aria-selected', 'true');
      const panels = document.querySelectorAll(`[id^="${brand}-"]`);
      panels.forEach(p => {
        if (p.id !== `${brand}-${tab}`) {
          p.style.opacity = '0'; p.style.transform = 'translateY(8px)';
          setTimeout(() => p.classList.remove('active'), 180);
        }
      });
      const next = document.getElementById(`${brand}-${tab}`);
      if (next) {
        next.style.opacity = '0'; next.style.transform = 'translateY(8px)';
        next.classList.add('active');
        requestAnimationFrame(() => {
          next.style.transition = 'opacity 240ms cubic-bezier(.22,1,.36,1), transform 240ms cubic-bezier(.22,1,.36,1)';
          requestAnimationFrame(() => { next.style.opacity = '1'; next.style.transform = 'none'; });
        });
      }
    });
  });

  /* ── Brand Page Tabs (individual pages .bp-tab-btn) ─────── */
  document.querySelectorAll('.bp-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('active')) return;
      const tab = btn.dataset.tab;
      const outer = btn.closest('.bp-tab-outer');
      if (!outer) return;
      outer.querySelectorAll('.bp-tab-btn').forEach(b => {
        b.classList.remove('active'); b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active'); btn.setAttribute('aria-selected', 'true');
      const area = outer.nextElementSibling;
      if (!area) return;
      area.querySelectorAll('.bp-panel').forEach(p => {
        if (p.id !== 'panel-' + tab) {
          p.style.opacity = '0'; p.style.transform = 'translateY(8px)';
          setTimeout(() => p.classList.remove('active'), 180);
        }
      });
      const next = document.getElementById('panel-' + tab);
      if (next) {
        next.style.opacity = '0'; next.style.transform = 'translateY(8px)';
        next.classList.add('active');
        requestAnimationFrame(() => {
          next.style.transition = 'opacity 240ms cubic-bezier(.22,1,.36,1), transform 240ms cubic-bezier(.22,1,.36,1)';
          requestAnimationFrame(() => { next.style.opacity = '1'; next.style.transform = 'none'; });
        });
      }
    });
  });

  /* ── Reveal on Scroll ────────────────────────────────────── */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

  /* ── Counter Animation ───────────────────────────────────── */
  function animateCount(el) {
    const target = parseInt(el.dataset.t, 10);
    if (isNaN(target) || target === 0) { el.textContent = '0'; return; }
    const dur = target > 500 ? 2400 : target > 50 ? 1800 : 1200;
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.floor(eased * target).toLocaleString('en-IN');
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString('en-IN');
    };
    requestAnimationFrame(tick);
  }
  const countObserver = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { animateCount(e.target); countObserver.unobserve(e.target); } });
  }, { threshold: 0.5 });
  document.querySelectorAll('.cnt').forEach(el => countObserver.observe(el));

  /* ── Magnetic Buttons ────────────────────────────────────── */
  document.querySelectorAll('.mag-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const mx = e.clientX - r.left - r.width / 2;
      const my = e.clientY - r.top - r.height / 2;
      btn.style.transition = 'transform 120ms linear';
      btn.style.transform = `translate(${mx * 0.22}px,${my * 0.22}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transition = 'transform 360ms cubic-bezier(.34,1.56,.64,1)';
      btn.style.transform = '';
    });
  });

  /* ── Parallax Orbs ───────────────────────────────────────── */
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    document.querySelectorAll('.bp__orb, .bp__blob').forEach(orb => {
      const section = orb.closest('.brand-page');
      if (!section) return;
      const off = (y - section.offsetTop) * 0.05;
      orb.style.transform = `translateY(${off}px)`;
    });
  }, { passive: true });

  /* ── Jobs Filter ─────────────────────────────────────────── */
  const filterBtns = document.querySelectorAll('.jobs-filter__btn');
  const jobCards   = document.querySelectorAll('.job-card');

  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const dept = btn.dataset.dept;
        jobCards.forEach((card, i) => {
          const show = dept === 'all' || card.dataset.dept === dept;
          card.style.transition = `opacity 220ms ease ${i * 30}ms, transform 220ms cubic-bezier(.22,1,.36,1) ${i * 30}ms`;
          if (show) {
            card.style.display = '';
            requestAnimationFrame(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; });
          } else {
            card.style.opacity = '0'; card.style.transform = 'translateY(10px)';
            setTimeout(() => { card.style.display = 'none'; }, 220 + i * 30);
          }
        });
      });
    });
  }

  /* ── Three.js Hero U Mark ────────────────────────────────── */
  const heroCanvas = document.getElementById('heroCanvas');
  if (heroCanvas && window.THREE) {
    (function initHero3D() {
      const renderer = new THREE.WebGLRenderer({ canvas: heroCanvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(heroCanvas.offsetWidth, heroCanvas.offsetHeight);
      const scene  = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, heroCanvas.offsetWidth / heroCanvas.offsetHeight, 0.1, 100);
      camera.position.set(0, 0, 10);
      const OW = 2.0, IW = 1.25, H = 3.0, D = 0.55;
      const shape = new THREE.Shape();
      shape.moveTo(-OW, H); shape.lineTo(-OW, 0);
      shape.quadraticCurveTo(-OW, -OW, 0, -OW);
      shape.quadraticCurveTo(OW, -OW, OW, 0); shape.lineTo(OW, H);
      shape.lineTo(OW - (OW - IW), H); shape.lineTo(OW - (OW - IW), 0);
      shape.quadraticCurveTo(IW, -IW, 0, -IW);
      shape.quadraticCurveTo(-IW, -IW, -IW, 0); shape.lineTo(-IW, H);
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth: D, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.04, bevelSegments: 4 });
      geo.center();
      const mat = new THREE.MeshStandardMaterial({ color: 0x00AEEF, metalness: 0.35, roughness: 0.45, transparent: true, opacity: 0.22 });
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);
      scene.add(new THREE.AmbientLight(0xffffff, 0.6));
      const dir = new THREE.DirectionalLight(0x00AEEF, 2.2); dir.position.set(3, 5, 5); scene.add(dir);
      const rim = new THREE.DirectionalLight(0x003087, 1.0); rim.position.set(-4, -2, -3); scene.add(rim);
      const gc2 = document.createElement('canvas'); gc2.width = gc2.height = 128;
      const gctx = gc2.getContext('2d');
      const gr = gctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, 'rgba(0,174,239,.55)'); gr.addColorStop(1, 'rgba(0,174,239,0)');
      gctx.fillStyle = gr; gctx.fillRect(0, 0, 128, 128);
      const glowTex = new THREE.CanvasTexture(gc2);
      const glowMat = new THREE.SpriteMaterial({ map: glowTex, transparent: true, blending: THREE.AdditiveBlending, opacity: 0.45 });
      const glow = new THREE.Sprite(glowMat); glow.scale.set(10, 10, 1); scene.add(glow);
      function onResize() {
        const w = heroCanvas.offsetWidth, h = heroCanvas.offsetHeight;
        renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
      }
      window.addEventListener('resize', onResize);
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let frameId;
      function render(t) {
        frameId = requestAnimationFrame(render);
        if (!prefersReduced) { mesh.rotation.y = t * 0.0004; mesh.rotation.x = Math.sin(t * 0.0002) * 0.12; }
        renderer.render(scene, camera);
      }
      render(0);
      const heroSection = heroCanvas.closest('section');
      if (heroSection) {
        const canvasObs = new IntersectionObserver(entries => {
          if (entries[0].isIntersecting) { if (!frameId) render(0); }
          else { cancelAnimationFrame(frameId); frameId = null; }
        });
        canvasObs.observe(heroSection);
      }
    })();
  }

  /* ── Chart.js Financial Charts ───────────────────────────── */
  const revenueCanvas = document.getElementById('revenueChart');
  const brandCanvas   = document.getElementById('brandChart');
  if ((revenueCanvas || brandCanvas) && window.Chart) {
    Chart.defaults.font.family = "'Inter', sans-serif";
    const teal = '#00AEEF', navy = '#003087', teal2 = 'rgba(0,174,239,.15)';
    if (revenueCanvas) {
      const revenueObs = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return;
        revenueObs.disconnect();
        new Chart(revenueCanvas, {
          type: 'bar',
          data: { labels: ['FY20','FY21','FY22','FY23','FY24'], datasets: [{ label: 'Revenue (₹ Cr)', data: [185,240,330,430,550], backgroundColor: [teal2,teal2,teal2,teal2,teal], borderColor: teal, borderWidth: 1.5, borderRadius: 6, borderSkipped: false }] },
          options: { responsive: true, animation: { duration: 1200, easing: 'easeOutQuart' }, plugins: { legend: { display: false }, tooltip: { backgroundColor: navy, titleColor: '#fff', bodyColor: 'rgba(255,255,255,.75)', padding: 12, cornerRadius: 8, callbacks: { label: ctx => ` ₹${ctx.parsed.y} Cr` } } }, scales: { x: { grid: { display: false }, ticks: { color: '#888', font: { size: 12 } } }, y: { grid: { color: 'rgba(0,0,0,.05)' }, ticks: { color: '#888', font: { size: 12 }, callback: v => '₹' + v }, beginAtZero: true } } }
        });
      }, { threshold: 0.4 });
      revenueObs.observe(revenueCanvas);
    }
    if (brandCanvas) {
      const brandObs = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return;
        brandObs.disconnect();
        new Chart(brandCanvas, {
          type: 'doughnut',
          data: { labels: ['AGARO','LuvLap','DiSano','KareIn','Evereve'], datasets: [{ data: [38,27,18,11,6], backgroundColor: ['#00AEEF','#003087','#0074C8','#00C9A7','#6C47FF'], borderWidth: 0, hoverOffset: 10 }] },
          options: { responsive: true, cutout: '68%', animation: { duration: 1200, easing: 'easeOutQuart' }, plugins: { legend: { position: 'right', labels: { color: '#444', font: { size: 12 }, padding: 16, usePointStyle: true, pointStyleWidth: 10 } }, tooltip: { backgroundColor: navy, titleColor: '#fff', bodyColor: 'rgba(255,255,255,.75)', padding: 12, cornerRadius: 8, callbacks: { label: ctx => ` ${ctx.parsed}% of revenue` } } } }
        });
      }, { threshold: 0.4 });
      brandObs.observe(brandCanvas);
    }
  }

  /* ── Contact Form ────────────────────────────────────────── */
  const form   = document.getElementById('cform');
  const formOk = document.getElementById('cformOk');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (form) {
    function validateField(f) {
      const val = f.value.trim();
      let ok = true;
      if (f.hasAttribute('required') && !val) ok = false;
      else if (f.type === 'email' && val && !emailRe.test(val)) ok = false;
      else if (f.tagName === 'TEXTAREA' && f.minLength > 0 && val.length < f.minLength) ok = false;
      f.closest('.cfield').classList.toggle('has-err', !ok);
      return ok;
    }
    form.querySelectorAll('input,textarea,select').forEach(f => {
      f.addEventListener('blur', () => validateField(f));
      f.addEventListener('input', () => { if (f.closest('.cfield').classList.contains('has-err')) validateField(f); });
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      let allOk = true;
      form.querySelectorAll('input[required],textarea[required],select[required]').forEach(f => { if (!validateField(f)) allOk = false; });
      if (!allOk) { form.querySelector('.has-err input,.has-err textarea,.has-err select')?.focus(); return; }
      const btn = form.querySelector('button[type="submit"]');
      const btxt = btn.querySelector('.btxt'), bld = btn.querySelector('.bload');
      btn.disabled = true; btxt.hidden = true; bld.hidden = false;
      setTimeout(() => {
        form.reset(); formOk.hidden = false;
        btn.disabled = false; btxt.hidden = false; bld.hidden = true;
        setTimeout(() => { formOk.hidden = true; }, 6000);
      }, 1200);
    });
  }

  /* ── Back to Top ─────────────────────────────────────────── */
  document.getElementById('backTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

})();
