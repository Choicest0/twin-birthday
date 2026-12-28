// 1. Floating Ambient Sparkles
const particleBox = document.getElementById('particles');
if (particleBox) {
  const icons = ['✨', '❄️', '💖', '🌸', '⭐'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('span');
    el.className = 'particle';
    el.textContent = icons[i % icons.length];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.animationDuration = (7 + Math.random() * 6) + 's';
    el.style.animationDelay = (Math.random() * 5) + 's';
    particleBox.appendChild(el);
  }
}

// 2. Real Physics Confetti Cannon (Replaces plain emoji drops)
const confettiCanvas = document.createElement('canvas');
confettiCanvas.id = 'confetti-canvas';
document.body.appendChild(confettiCanvas);
const ctx = confettiCanvas.getContext('2d');
let confettiPieces = [];

function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function burstConfetti() {
  const colors = ['#ff4d6d', '#ffbe0b', '#00bbf9', '#00f5d4', '#9b5de5', '#ff758f'];
  // Fire 110 paper ribbons from left and right bottom corners
  for (let i = 0; i < 110; i++) {
    const fromLeft = i % 2 === 0;
    confettiPieces.push({
      x: fromLeft ? 0 : confettiCanvas.width,
      y: confettiCanvas.height * 0.75,
      vx: fromLeft ? (4 + Math.random() * 9) : -(4 + Math.random() * 9),
      vy: -(10 + Math.random() * 11),
      size: 7 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 12,
      gravity: 0.32,
      drag: 0.985,
      opacity: 1
    });
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces.forEach((p, idx) => {
    p.vx *= p.drag;
    p.vy += p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.rotSpeed;
    if (p.y > confettiCanvas.height) p.opacity -= 0.04;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.globalAlpha = Math.max(0, p.opacity);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();

    if (p.opacity <= 0) confettiPieces.splice(idx, 1);
  });
  requestAnimationFrame(animateConfetti);
}
animateConfetti();

// 3. Background Music ("Dil Tu Jaan Tu")
const audio = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');

if (audio && musicBtn) {
  audio.volume = 0.85;
  if (sessionStorage.getItem('musicPlaying') === 'true') {
    const savedTime = parseFloat(sessionStorage.getItem('musicTime') || '0');
    audio.currentTime = savedTime;
    audio.play().then(() => {
      musicBtn.textContent = '🔊 Dil Tu Jaan Tu (Playing)';
    }).catch(() => {
      musicBtn.textContent = '▶️ Tap to Resume Song';
    });
  }
  setInterval(() => {
    if (!audio.paused) sessionStorage.setItem('musicTime', audio.currentTime);
  }, 500);
}

function toggleMusic() {
  if (!audio) return;
  if (audio.paused) {
    audio.play().then(() => {
      sessionStorage.setItem('musicPlaying', 'true');
      musicBtn.textContent = '🔊 Dil Tu Jaan Tu (Playing)';
    }).catch(() => {
      alert('Make sure your audio file in GitHub is named "song.mp3" (all lowercase).');
    });
  } else {
    audio.pause();
    sessionStorage.setItem('musicPlaying', 'false');
    musicBtn.textContent = '🔇 Dil Tu Jaan Tu (Paused)';
  }
}

function startMusicAndEnter() {
  if (audio) {
    audio.play().then(() => {
      sessionStorage.setItem('musicPlaying', 'true');
      musicBtn.textContent = '🔊 Dil Tu Jaan Tu (Playing)';
    }).catch(() => {});
  }
  document.getElementById('welcome-box').style.display = 'none';
  document.getElementById('hub-box').style.display = 'block';
  burstConfetti();
}

// 4. Countdown to January 4, 2027
const countdownEl = document.getElementById('countdown');
if (countdownEl) {
  function updateClock() {
    const target = new Date('2027-01-04T00:00:00');
    const now = new Date();
    if (now.getMonth() === 0 && now.getDate() === 4) {
      countdownEl.textContent = "🎂 It's January 4! Happy 20th Tammu Didi & Aadi Bhaiya! 🎂";
      return;
    }
    const diff = target - now;
    if (diff <= 0) {
      countdownEl.textContent = "🎉 Celebrating Tammu Didi & Aadi Bhaiya's 20th Year! 🎉";
      return;
    }
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    countdownEl.textContent = `⏳ ${d}d ${h}h ${m}m until January 4!`;
  }
  updateClock();
  setInterval(updateClock, 60000);
}

// 5. Word-by-Word Self-Writing Letter
const typedEl = document.getElementById('typed-letter');
if (typedEl) {
  const fullLetter = "Dear Tammu Didi & Aadi Bhaiya, Happy 20th Birthday! 🎉 Turning 20 together on January 4 is such a huge milestone, and I feel so lucky to have the coolest twin duo as my older sister and brother. Thank you both for always guiding me, making me laugh endlessly, and having my back no matter what. May your 20s bring huge success, nonstop happiness, and every dream you wish for. Love you both forever! ❤️";
  const words = fullLetter.split(' ');
  let idx = 0;

  const writer = setInterval(() => {
    if (idx < words.length) {
      typedEl.textContent += (idx === 0 ? '' : ' ') + words[idx];
      idx++;
    } else {
      clearInterval(writer);
      burstConfetti();
      const doneBox = document.getElementById('letter-done-actions');
      if (doneBox) doneBox.style.display = 'block';
    }
  }, 170);
}
