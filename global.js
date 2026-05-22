// ── CURSOR ──────────────────────────────────────────────
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursor-trail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  if (cursor) { cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; }
  spawnSparkle(mx, my);
});

function animTrail() {
  tx += (mx - tx) * 0.12;
  ty += (my - ty) * 0.12;
  if (trail) { trail.style.left = tx + 'px'; trail.style.top = ty + 'px'; }
  requestAnimationFrame(animTrail);
}
animTrail();

// ── SPARKLE TRAIL ────────────────────────────────────────
let lastSparkle = 0;
function spawnSparkle(x, y) {
  const now = Date.now();
  if (now - lastSparkle < 40) return;
  lastSparkle = now;
  const s = document.createElement('div');
  s.className = 'sparkle';
  const colors = ['#f472b6','#a855f7','#fbbf24','#e879f9','#818cf8'];
  s.style.cssText = `left:${x}px;top:${y}px;background:${colors[Math.floor(Math.random()*colors.length)]};--tx:${(Math.random()-0.5)*40}px;--ty:${(Math.random()-0.5)*40}px;`;
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 800);
}

// ── PARTICLES CANVAS ─────────────────────────────────────
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = Array.from({length: 80}, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.5,
    dx: (Math.random() - 0.5) * 0.3,
    dy: (Math.random() - 0.5) * 0.3,
    alpha: Math.random() * 0.5 + 0.15,
    color: Math.random() > 0.5 ? '#a855f7' : '#f472b6'
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width)  p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();

  window.addEventListener('resize', () => {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ── AUDIO PERSISTENCE ────────────────────────────────────
function initAudio() {
  const audio = document.getElementById('bg-audio');
  if (!audio) return;

  const savedTime    = sessionStorage.getItem('audioTime');
  const wasPlaying   = sessionStorage.getItem('audioPlaying') === 'true';

  if (savedTime) audio.currentTime = parseFloat(savedTime);
  audio.volume = 0;

  if (wasPlaying) {
    audio.play().then(() => fadeInAudio(audio)).catch(() => {});
  }

  window.addEventListener('beforeunload', () => {
    sessionStorage.setItem('audioTime',    audio.currentTime);
    sessionStorage.setItem('audioPlaying', !audio.paused);
  });

  // Wire up the music widget
  initMusicWidget(audio);
}

function fadeInAudio(audio) {
  let v = audio.volume;
  const iv = setInterval(() => {
    v = Math.min(v + 0.02, 0.4);
    audio.volume = v;
    if (v >= 0.4) clearInterval(iv);
  }, 80);
}

// ── LUXURY MUSIC WIDGET ──────────────────────────────────
function initMusicWidget(audio) {
  const widget = document.getElementById('music-widget');
  if (!widget) return;

  const playBtn  = widget.querySelector('#mw-play');
  const muteBtn  = widget.querySelector('#mw-mute');
  const bars     = widget.querySelectorAll('.eq-bar');

  let muted = false;
  let prevVol = 0.4;

  // Set initial icons
  muteBtn.innerHTML = muteOnIcon();
  playBtn.innerHTML = audio.paused
    ? `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`
    : `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;

  function setPlayState(playing) {
    playBtn.innerHTML = playing
      ? `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
    bars.forEach(b => b.style.animationPlayState = playing ? 'running' : 'paused');
  }

  playBtn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().then(() => fadeInAudio(audio));
    } else {
      audio.pause();
    }
  });

  muteBtn.addEventListener('click', () => {
    muted = !muted;
    if (muted) {
      prevVol = audio.volume;
      audio.volume = 0;
      muteBtn.innerHTML = muteOffIcon();
      muteBtn.style.color = 'rgba(244,114,182,0.4)';
    } else {
      audio.volume = prevVol || 0.4;
      muteBtn.innerHTML = muteOnIcon();
      muteBtn.style.color = '';
    }
  });

  audio.addEventListener('play',  () => setPlayState(true));
  audio.addEventListener('pause', () => setPlayState(false));

  // Init state
  setPlayState(!audio.paused);
}

function muteOnIcon()  { return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>`; }
function muteOffIcon() { return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>`; }

// ── SCROLL FADE IN ────────────────────────────────────────
function initScrollFade() {
  const els = document.querySelectorAll('.fade-in');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

// ── STARS BACKGROUND ─────────────────────────────────────
function createStars(container, count = 150) {
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 3 + 1;
    star.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;top:${Math.random()*100}%;
      animation-duration:${Math.random()*3+2}s;
      animation-delay:${Math.random()*4}s;
    `;
    container.appendChild(star);
  }
}

// ── FLOATING HEARTS ──────────────────────────────────────
function createHearts(container, count = 12) {
  const emojis = ['❤️','💜','🩷','✨','💫','🌸'];
  for (let i = 0; i < count; i++) {
    const h = document.createElement('div');
    h.className = 'heart';
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.cssText = `
      left:${Math.random()*100}%;
      animation-duration:${Math.random()*8+6}s;
      animation-delay:${Math.random()*6}s;
      font-size:${Math.random()*1+0.8}rem;
    `;
    container.appendChild(h);
  }
}

// ── INIT ALL ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initAudio();
  initScrollFade();
});
