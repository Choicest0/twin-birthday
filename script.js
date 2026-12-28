// 1. Load Real 3D Fluttering Paper Confetti Library
const confettiScript = document.createElement('script');
confettiScript.src = 'https://jsdelivr.net';
document.head.appendChild(confettiScript);

function burstConfetti() {
  if (typeof confetti === 'function') {
    confetti({
      particleCount: 75,
      angle: 60,
      spread: 65,
      origin: { x: 0, y: 0.72 },
      colors: ['#e6396b', '#ffb703', '#ff758f', '#8338ec', '#ffbe0b']
    });
    confetti({
      particleCount: 75,
      angle: 120,
      spread: 65,
      origin: { x: 1, y: 0.72 },
      colors: ['#e6396b', '#ffb703', '#ff758f', '#8338ec', '#ffbe0b']
    });
  }
}

// 2. Background Music ("Dil Tu Jaan Tu")
const audio = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');

if (audio && musicBtn) {
  audio.volume = 0.85;
  if (sessionStorage.getItem('musicPlaying') === 'true') {
    const savedTime = parseFloat(sessionStorage.getItem('musicTime') || '0');
    audio.currentTime = savedTime;
    audio.play().then(() => {
      musicBtn.textContent = '🔊 Dil Tu Jaan Tu';
    }).catch(() => {
      musicBtn.textContent = '▶️ Tap to Play Song';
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
      musicBtn.textContent = '🔊 Dil Tu Jaan Tu';
    }).catch(() => {
      alert('Make sure your audio file in GitHub is named "song.mp3" (all lowercase).');
    });
  } else {
    audio.pause();
    sessionStorage.setItem('musicPlaying', 'false');
    musicBtn.textContent = '🔇 Music Paused';
  }
}

function startMusicAndEnter() {
  if (audio) {
    audio.play().then(() => {
      sessionStorage.setItem('musicPlaying', 'true');
      musicBtn.textContent = '🔊 Dil Tu Jaan Tu';
    }).catch(() => {});
  }
  document.getElementById('welcome-box').style.display = 'none';
  document.getElementById('hub-box').style.display = 'block';
  setTimeout(burstConfetti, 150);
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

// 4. Word-by-Word Self-Writing Letter -> Auto-Jumps to Heart Tree Finale
const typedEl = document.getElementById('typed-letter');
if (typedEl) {
  const fullLetter = "Dear Tammu Didi & Aadi Bhaiya, Happy 20th Birthday! Turning 20 together on January 4 is such a huge milestone, and I feel so lucky to have the coolest twin duo as my older sister and brother. Thank you both for always guiding me, making me laugh endlessly, and having my back no matter what. May your 20s bring huge success, nonstop happiness, and every dream you wish for. Love you both forever! ❤️";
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
      // Automatically jump to the Heart Tree finale after 2.8 seconds
      setTimeout(() => {
        window.location.href = 'exit.html';
      }, 2800);
    }
  }, 170);
}
