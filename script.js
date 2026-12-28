// 1. Floating Hearts & Snowflakes
const particleBox = document.getElementById('particles');
if (particleBox) {
  const icons = ['💖', '❄️', '✨', '🎂', '🐧'];
  for (let i = 0; i < 20; i++) {
    const el = document.createElement('span');
    el.className = 'particle';
    el.textContent = icons[i % icons.length];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.animationDuration = (6 + Math.random() * 6) + 's';
    el.style.animationDelay = (Math.random() * 5) + 's';
    particleBox.appendChild(el);
  }
}

// 2. Background Music ("Dil Tu Jaan Tu")
const audio = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');

if (audio && musicBtn) {
  // Resume playback across pages if user already started music
  if (sessionStorage.getItem('musicPlaying') === 'true') {
    const savedTime = parseFloat(sessionStorage.getItem('musicTime') || '0');
    audio.currentTime = savedTime;
    audio.play().then(() => {
      musicBtn.textContent = '🔊 Dil Tu Jaan Tu (Playing)';
    }).catch(() => {});
  }

  setInterval(() => {
    if (!audio.paused) {
      sessionStorage.setItem('musicTime', audio.currentTime);
    }
  }, 500);
}

function toggleMusic() {
  if (!audio) return;
  if (audio.paused) {
    audio.play().then(() => {
      sessionStorage.setItem('musicPlaying', 'true');
      musicBtn.textContent = '🔊 Dil Tu Jaan Tu (Playing)';
    }).catch(() => {
      alert('Upload song.mp3 to your GitHub repository to hear the song!');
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

// 3. Countdown to January 4, 2027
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

// 4. Word-by-Word Self-Writing Letter (Runs on letter.html)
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
    }
  }, 170);
}

// 5. Confetti Celebration
function burstConfetti() {
  const emojis = ['🎂', '💖', '🐧', '2️⃣0️⃣', '✨'];
  for (let i = 0; i < 34; i++) {
    const drop = document.createElement('span');
    drop.textContent = emojis[i % emojis.length];
    Object.assign(drop.style, {
      position: 'fixed',
      left: Math.random() * 100 + 'vw',
      top: '-25px',
      fontSize: '22px',
      pointerEvents: 'none',
      zIndex: 999,
      transition: 'transform 1.6s ease-out, opacity 1.6s ease-out'
    });
    document.body.appendChild(drop);
    requestAnimationFrame(() => {
      drop.style.transform = `translateY(${window.innerHeight + 60}px) rotate(${Math.random() * 360}deg)`;
      drop.style.opacity = '0';
    });
    setTimeout(() => drop.remove(), 1700);
  }
}
