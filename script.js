/* ============================================================
   NAGARAJAN P — HI-TECH PORTFOLIO SCRIPT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------------- Loader ---------------- */
  const loader = document.getElementById('loader');
  const loaderFill = document.getElementById('loaderFill');
  const loaderText = document.getElementById('loaderText');
  let progress = 0;
  const loadMsgs = ['BOOTING INTERFACE', 'SYNCING PROFILE', 'LOADING ASSETS', 'ACCESS GRANTED'];
  let msgIdx = 0;
  document.body.style.overflow = 'hidden';
  const loadInterval = setInterval(() => {
    progress += Math.random() * 18 + 8;
    if (progress >= 100) {
      progress = 100;
      loaderFill.style.width = '100%';
      loaderText.innerHTML = 'ACCESS GRANTED<span class="dots">...</span>';
      clearInterval(loadInterval);
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
        startTypingSequence();
      }, 500);
      return;
    }
    loaderFill.style.width = progress + '%';
    msgIdx = Math.min(loadMsgs.length - 2, Math.floor(progress / 30));
    loaderText.innerHTML = loadMsgs[msgIdx] + '<span class="dots">...</span>';
  }, 260);

  /* ---------------- Tech Grid Canvas (drifting circuit nodes) ---------------- */
  const gridCanvas = document.getElementById('gridCanvas');
  const gctx = gridCanvas.getContext('2d');
  let gW, gH, nodes;

  function setupGrid(){
    gW = gridCanvas.width = window.innerWidth;
    gH = gridCanvas.height = window.innerHeight;
    const count = Math.min(38, Math.floor((gW * gH) / 42000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * gW,
      y: Math.random() * gH,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3
    }));
  }
  setupGrid();

  function drawGrid(){
    gctx.clearRect(0, 0, gW, gH);
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0) n.x = gW; if (n.x > gW) n.x = 0;
      if (n.y < 0) n.y = gH; if (n.y > gH) n.y = 0;
    });
    for (let i = 0; i < nodes.length; i++){
      for (let j = i + 1; j < nodes.length; j++){
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140){
          gctx.strokeStyle = `rgba(0,217,255,${0.14 * (1 - dist / 140)})`;
          gctx.lineWidth = 1;
          gctx.beginPath();
          gctx.moveTo(nodes[i].x, nodes[i].y);
          gctx.lineTo(nodes[j].x, nodes[j].y);
          gctx.stroke();
        }
      }
    }
    nodes.forEach(n => {
      gctx.beginPath();
      gctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
      gctx.fillStyle = 'rgba(0,217,255,0.5)';
      gctx.shadowColor = '#00d9ff';
      gctx.shadowBlur = 4;
      gctx.fill();
    });
    requestAnimationFrame(drawGrid);
  }
  requestAnimationFrame(drawGrid);

  /* ---------------- Particle Field ---------------- */
  const particleCanvas = document.getElementById('particleCanvas');
  const pctx = particleCanvas.getContext('2d');
  let pW, pH, particles = [];

  function setupParticles(){
    pW = particleCanvas.width = window.innerWidth;
    pH = particleCanvas.height = window.innerHeight;
    const count = Math.min(42, Math.floor((pW * pH) / 36000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * pW,
      y: Math.random() * pH,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.4 + 0.12
    }));
  }
  setupParticles();

  function drawParticles(){
    pctx.clearRect(0, 0, pW, pH);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = pW; if (p.x > pW) p.x = 0;
      if (p.y < 0) p.y = pH; if (p.y > pH) p.y = 0;
      pctx.beginPath();
      pctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      pctx.fillStyle = `rgba(120,190,255,${p.alpha})`;
      pctx.shadowColor = '#00d9ff';
      pctx.shadowBlur = 4;
      pctx.fill();
    });
    requestAnimationFrame(drawParticles);
  }
  requestAnimationFrame(drawParticles);

  window.addEventListener('resize', () => {
    setupGrid();
    setupParticles();
  });

  /* ---------------- Bubble Cursor ---------------- */
  const cursorCore = document.getElementById('cursorCore');
  const bubbleLayer = document.getElementById('bubbleLayer');
  let lastBubble = 0;

  if (window.matchMedia('(min-width: 901px)').matches){
    window.addEventListener('mousemove', e => {
      cursorCore.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;

      const now = performance.now();
      if (now - lastBubble > 28){
        lastBubble = now;
        spawnBubble(e.clientX, e.clientY);
      }
    });

    document.addEventListener('mousedown', () => {
      cursorCore.classList.add('hovering');
      for (let i = 0; i < 6; i++){
        setTimeout(() => spawnBubble(
          parseFloat(cursorCore.style.transform.match(/translate\(([-\d.]+)px/)[1]) || 0,
          0, true
        ), i * 30);
      }
    });
    document.addEventListener('mouseup', () => cursorCore.classList.remove('hovering'));

    document.querySelectorAll('a, button, [data-tilt], .glass-card').forEach(el => {
      el.addEventListener('mouseenter', () => cursorCore.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursorCore.classList.remove('hovering'));
    });
  }

  function spawnBubble(x, y){
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    const size = Math.random() * 14 + 6;
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    bubble.style.left = x + 'px';
    bubble.style.top = y + 'px';
    bubble.style.setProperty('--drift', (Math.random() * 40 - 20) + 'px');
    bubbleLayer.appendChild(bubble);
    setTimeout(() => bubble.remove(), 820);
  }

  /* ---------------- Scroll Progress + Navbar ---------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-menu a');
  const sections = document.querySelectorAll('.section[id]');

  function onScroll(){
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = (scrollTop / docHeight * 100) + '%';
    navbar.classList.toggle('scrolled', scrollTop > 40);

    let current = 'home';
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom >= 120) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Mobile Menu ---------------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  /* ---------------- Scroll Reveal ---------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  /* ---------------- Magnetic Buttons ---------------- */
  document.querySelectorAll('[data-magnetic]').forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0,0)';
    });
  });

  /* ---------------- Ripple Effect on Buttons ---------------- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e){
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------------- Certificate Flip ---------------- */
  const certCards = document.querySelectorAll('[data-cert-flip]');
  certCards.forEach(card => {
    card.addEventListener('click', (e) => {
      const isFlipped = card.classList.contains('flipped');
      // Closing (either via the ✕ or tapping the flipped card again) always
      // returns this card to its original front-facing position.
      if (e.target.closest('[data-cert-close]') || isFlipped) {
        card.classList.remove('flipped');
        return;
      }
      // Opening a new card flips the others back first.
      certCards.forEach(c => c.classList.remove('flipped'));
      card.classList.add('flipped');
    });
  });

  /* ---------------- 3D Tilt on Cards ---------------- */
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  /* ---------------- Typing Animation (Terminal) ---------------- */
  function typeText(el, text, speed, cb){
    let i = 0;
    el.textContent = '';
    (function tick(){
      if (i < text.length){
        el.textContent += text.charAt(i);
        i++;
        setTimeout(tick, speed);
      } else if (cb) cb();
    })();
  }

  function startTypingSequence(){
    const nameEl = document.getElementById('typedName');
    const roleEl = document.getElementById('typedRole');
    typeText(nameEl, 'NAGARAJAN P', 60, () => {
      setTimeout(() => {
        typeText(roleEl, 'AI & Data Science Engineer', 45);
      }, 300);
    });
  }

  document.documentElement.style.scrollPaddingTop = '76px';

});
