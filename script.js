/* ===========================
   STARS — LOCK SCREEN
=========================== */
(function generateStars() {
  const container = document.getElementById('stars');
  for (let i = 0; i < 160; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    s.style.cssText = `
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      --dur:${1.5 + Math.random()*3}s;
      width:${Math.random()>0.7?3:2}px;
      height:${Math.random()>0.7?3:2}px;
      animation-delay:${Math.random()*4}s;
    `;
    container.appendChild(s);
  }
})();

/* ===========================
   SLIDE TO UNLOCK
=========================== */
(function slideToUnlock() {
  const thumb = document.getElementById('slide-thumb');
  const track = thumb.parentElement;
  const lockIcon = document.getElementById('lock-icon');
  const lockShackle = document.getElementById('lock-shackle');
  const lockScreen = document.getElementById('lock-screen');

  let isDragging = false, startX = 0, currentX = 0;
  const maxSlide = track.clientWidth - thumb.clientWidth - 12;

  function getEventX(e) {
    return e.touches ? e.touches[0].clientX : e.clientX;
  }

  function onStart(e) {
    isDragging = true;
    startX = getEventX(e);
    thumb.style.transition = 'none';
  }

  function onMove(e) {
    if (!isDragging) return;
    const dx = getEventX(e) - startX;
    currentX = Math.max(0, Math.min(dx, maxSlide));
    thumb.style.left = (6 + currentX) + 'px';

    // Animate shackle opening
    const progress = currentX / maxSlide;
    lockShackle.setAttribute('d',
      `M20 ${38 - progress*18} V${26 - progress*10} C20 10 60 10 60 ${26 - progress*10} V${38 - progress*18}`
    );
    lockIcon.style.filter = `drop-shadow(0 0 ${24 + progress*30}px #e91e8c)`;
  }

  function onEnd() {
    if (!isDragging) return;
    isDragging = false;
    const maxSlideNow = track.clientWidth - thumb.clientWidth - 12;
    if (currentX >= maxSlideNow * 0.75) {
      // UNLOCK!
      thumb.style.transition = 'left 0.3s ease';
      thumb.style.left = (maxSlideNow + 6) + 'px';
      lockIcon.classList.add('unlocked');
      setTimeout(triggerUnlock, 400);
    } else {
      thumb.style.transition = 'left 0.4s ease';
      thumb.style.left = '6px';
      currentX = 0;
      lockShackle.setAttribute('d', 'M20 38 V26 C20 10 60 10 60 26 V38');
    }
  }

  thumb.addEventListener('mousedown', onStart);
  thumb.addEventListener('touchstart', onStart, { passive: true });
  document.addEventListener('mousemove', onMove);
  document.addEventListener('touchmove', onMove, { passive: true });
  document.addEventListener('mouseup', onEnd);
  document.addEventListener('touchend', onEnd);
})();

/* ===========================
   UNLOCK TRANSITION
=========================== */
function triggerUnlock() {
  const lockScreen = document.getElementById('lock-screen');
  const mainSite = document.getElementById('main-site');
  lockScreen.classList.add('unlock-anim');
  setTimeout(() => {
    lockScreen.style.display = 'none';
    mainSite.classList.remove('hidden');
    initMain();
  }, 800);
}

/* ===========================
   MAIN SITE INIT
=========================== */
function initMain() {
  generateParticles();
  generateFloatingHearts();
  generateBouquet();
  initScrollReveal();
  startConfettiBurst();
  initMusic();
}

/* ===========================
   PARTICLES
=========================== */
function generateParticles() {
  const container = document.getElementById('particles');
  const colors = ['#ff4da6','#c084fc','#ffd700','#f9a8d4','#7c3aed'];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = 4 + Math.random() * 12;
    p.style.cssText = `
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      width:${size}px; height:${size}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      --dur:${4 + Math.random()*8}s;
      animation-delay:${Math.random()*6}s;
    `;
    container.appendChild(p);
  }
}

/* ===========================
   FLOATING HEARTS
=========================== */
function generateFloatingHearts() {
  const container = document.getElementById('floating-hearts');
  const emojis = ['💖','💕','💗','🌹','✨','💫','🌸','💝'];
  for (let i = 0; i < 18; i++) {
    const h = document.createElement('div');
    h.className = 'fheart';
    h.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    h.style.cssText = `
      left:${Math.random()*100}%;
      --dur:${6 + Math.random()*10}s;
      --sz:${0.8 + Math.random()*1.6}rem;
      animation-delay:${Math.random()*8}s;
    `;
    container.appendChild(h);
  }
}

/* ===========================
   BOUQUET
=========================== */
function generateBouquet() {
  const container = document.getElementById('bouquet');
  const flowers = [
    { emoji: '🌹', glow: '#e91e8c', stemH: '160px', sz: '2.8rem', delay: 0 },
    { emoji: '🌸', glow: '#f9a8d4', stemH: '120px', sz: '2.2rem', delay: 0.15 },
    { emoji: '🌹', glow: '#ff4da6', stemH: '185px', sz: '3rem',   delay: 0.3 },
    { emoji: '🌷', glow: '#c084fc', stemH: '140px', sz: '2.5rem', delay: 0.1 },
    { emoji: '🌹', glow: '#e91e8c', stemH: '200px', sz: '3.2rem', delay: 0.45 },
    { emoji: '🌸', glow: '#f9a8d4', stemH: '130px', sz: '2.4rem', delay: 0.2 },
    { emoji: '🌷', glow: '#ff4da6', stemH: '155px', sz: '2.6rem', delay: 0.35 },
    { emoji: '🌹', glow: '#ffd700', stemH: '175px', sz: '2.9rem', delay: 0.05 },
    { emoji: '🌸', glow: '#c084fc', stemH: '115px', sz: '2.1rem', delay: 0.5 },
  ];

  flowers.forEach((f, i) => {
    const div = document.createElement('div');
    div.className = 'flower';
    div.style.cssText = `--sz:${f.sz}; --glow:${f.glow}; --stemH:${f.stemH}; animation-delay:${f.delay + 0.5}s;`;
    div.innerHTML = `
      <div class="flower-head">${f.emoji}</div>
      <div class="flower-stem"></div>
    `;
    container.appendChild(div);
  });
}

/* ===========================
   GIFT OPEN
=========================== */
window.openGift = function(n) {
  const card = document.getElementById('gift' + n);
  if (card.classList.contains('opened')) return;
  card.classList.add('opened');
  burstMini(card);
};

function burstMini(el) {
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const emojis = ['✨','💫','🎉','💖','🌟'];
  for (let i = 0; i < 14; i++) {
    const span = document.createElement('span');
    span.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    span.style.cssText = `
      position:fixed; left:${cx}px; top:${cy}px;
      font-size:${1 + Math.random()}rem;
      pointer-events:none; z-index:9999;
      transition: all 0.8s ease;
    `;
    document.body.appendChild(span);
    requestAnimationFrame(() => {
      const angle = Math.random() * 360;
      const dist  = 60 + Math.random() * 120;
      const rad   = angle * Math.PI / 180;
      span.style.transform = `translate(${Math.cos(rad)*dist}px, ${Math.sin(rad)*dist}px)`;
      span.style.opacity = '0';
    });
    setTimeout(() => span.remove(), 900);
  }
}

/* ===========================
   CANDLES / CAKE
=========================== */
window.blowCandles = function() {
  const btn = document.getElementById('blow-btn');
  if (btn.classList.contains('done')) return;

  const flames = document.querySelectorAll('.flame');
  flames.forEach((f, i) => {
    setTimeout(() => {
      f.classList.add('out');
    }, i * 180);
  });

  setTimeout(() => {
    btn.classList.add('done');
    btn.textContent = '🎂 Wish Made!';
    const wish = document.getElementById('wish-made');
    wish.textContent = '🌟 Your wish is sent to the universe, Amina! 🌟';
    wish.classList.add('show');
    startConfettiBurst(true);
  }, 1200);
};

/* ===========================
   CONFETTI
=========================== */
let confettiAnimId;

function startConfettiBurst(sustained = false) {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#ff4da6','#ffd700','#c084fc','#f9a8d4','#7c3aed','#ff9800','#00e5ff'];
  const pieces = [];
  const count = sustained ? 200 : 120;

  for (let i = 0; i < count; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 200,
      w: 8 + Math.random() * 8,
      h: 4 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 6,
      vx: (Math.random() - 0.5) * 3,
      vy: 2 + Math.random() * 5,
      alpha: 1,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
    });
  }

  cancelAnimationFrame(confettiAnimId);

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = 0;
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.rotSpeed;
      if (p.y > canvas.height + 20) {
        if (sustained) { p.y = -20; p.x = Math.random() * canvas.width; }
        else           { p.alpha = 0; }
      }
      if (p.alpha <= 0) return;
      alive++;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color;
      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    });

    if (alive > 0 || sustained) confettiAnimId = requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();

  if (!sustained) setTimeout(() => { cancelAnimationFrame(confettiAnimId); ctx.clearRect(0, 0, canvas.width, canvas.height); }, 5000);
}

window.addEventListener('resize', () => {
  const canvas = document.getElementById('confetti-canvas');
  if (canvas) { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
});

/* ===========================
   SCROLL REVEAL
=========================== */
function initScrollReveal() {
  const sections = document.querySelectorAll('section, .gift-card, .wish-card');
  sections.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach(el => observer.observe(el));
}

/* ===========================
   AMBIENT MUSIC (optional)
=========================== */
function initMusic() {
  // Soft ambient birthday music via Web Audio API
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    // Play "Happy Birthday" melody notes (simple approximation)
    const notes = [
      261.6, 261.6, 293.7, 261.6, 349.2, 329.6,  // Happy Birthday to you
      261.6, 261.6, 293.7, 261.6, 392.0, 349.2,  // Happy Birthday to you
      261.6, 261.6, 523.3, 440.0, 349.2, 329.6, 293.7, // Happy Birthday dear Amina
      466.2, 466.2, 440.0, 349.2, 392.0, 349.2   // Happy Birthday to you
    ];
    const durations = [
      0.3,0.1,0.4,0.4,0.4,0.8,
      0.3,0.1,0.4,0.4,0.4,0.8,
      0.3,0.1,0.4,0.4,0.4,0.4,0.8,
      0.3,0.1,0.4,0.4,0.4,0.8
    ];

    let time = ctx.currentTime + 0.5;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.08, time + 0.04);
      gain.gain.setValueAtTime(0.08, time + durations[i] - 0.05);
      gain.gain.linearRampToValueAtTime(0, time + durations[i]);
      osc.start(time);
      osc.stop(time + durations[i]);
      time += durations[i] + 0.05;
    });
  } catch(e) { /* audio not available */ }
}

/* ===========================
   TYPEWRITER for cake wish
=========================== */
function typeWriter(el, text, speed = 45) {
  let i = 0;
  el.textContent = '';
  const interval = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, speed);
}
