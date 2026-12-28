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

// 2. Continuous Non-Stop Background Music ("Dil Tu Jaan Tu")
const audio = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');

if (audio) audio.volume = 0.85;

function toggleMusic() {
  if (!audio) return;
  if (audio.paused) {
    audio.play().then(() => {
      musicBtn.textContent = '🔊 Dil Tu Jaan Tu';
    }).catch(() => {
      alert('Make sure your audio file in GitHub is named "song.mp3" (all lowercase).');
    });
  } else {
    audio.pause();
    musicBtn.textContent = '🔇 Music Paused';
  }
}

function startMusicAndEnter() {
  if (audio) {
    audio.play().then(() => {
      musicBtn.textContent = '🔊 Dil Tu Jaan Tu';
    }).catch(() => {});
  }
  document.getElementById('welcome-box').style.display = 'none';
  document.getElementById('hub-box').style.display = 'block';
  setTimeout(burstConfetti, 150);
}

// 3. Seamless Page Loader (Switches HTML files WITHOUT interrupting music!)
async function navigateSeamless(url, skipWelcome = false) {
  try {
    const response = await fetch(url);
    const htmlText = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlText, 'text/html');

    // Update page title & swap main content without touching <audio>
    document.title = doc.title;
    const currentMain = document.querySelector('main.container, section.container');
    const newMain = doc.querySelector('main.container');

    // Copy any page-specific <style> blocks (like the Heart Tree CSS on exit.html)
    document.querySelectorAll('style[data-page-style]').forEach(s => s.remove());
    doc.querySelectorAll('head style').forEach(styleTag => {
      const clonedStyle = document.createElement('style');
      clonedStyle.setAttribute('data-page-style', 'true');
      clonedStyle.textContent = styleTag.textContent;
      document.head.appendChild(clonedStyle);
    });

    if (currentMain && newMain) {
      currentMain.replaceWith(newMain);
      // If returning to index.html hub, skip the welcome screen
      if (skipWelcome && document.getElementById('welcome-box') && document.getElementById('hub-box')) {
        document.getElementById('welcome-box').style.display = 'none';
        document.getElementById('hub-box').style.display = 'block';
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    initPageFeatures();
  } catch (err) {
    // Fallback to normal navigation if needed
    window.location.href = url;
  }
}

// Intercept clicks on internal links (memories.html, favorites.html, letter.html, exit.html, index.html)
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href$=".html"]');
  if (!link) return;
  e.preventDefault();
  const targetUrl = link.getAttribute('href');
  const isReturningToHub = targetUrl === 'index.html' && link.classList.contains('btn-back');
  navigateSeamless(targetUrl, isReturningToHub);
});

// 4. Initialize Page-Specific Features (Countdown, Tabs, Letter Typing, Heart Tree)
let typingInterval;

function initPageFeatures() {
  clearInterval(typingInterval);

  // A. Countdown to January 4, 2027
  const countdownEl = document.getElementById('countdown');
  if (countdownEl) {
    const target = new Date('2027-01-04T00:00:00');
    const now = new Date();
    if (now.getMonth() === 0 && now.getDate() === 4) {
      countdownEl.textContent = "🎂 It's January 4! Happy 20th Tammu Didi & Aadi Bhaiya! 🎂";
    } else {
      const diff = target - now;
      if (diff <= 0) {
        countdownEl.textContent = "🎉 Celebrating Tammu Didi & Aadi Bhaiya's 20th Year! 🎉";
      } else {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        countdownEl.textContent = `⏳ ${d}d ${h}h ${m}m until January 4!`;
      }
    }
  }

  // B. Word-by-Word Self-Writing Letter -> Seamless Jump to exit.html
  const typedEl = document.getElementById('typed-letter');
  if (typedEl) {
    typedEl.textContent = '';
    const fullLetter = "Dear Tammu Didi & Aadi Bhaiya, Happy 20th Birthday! Turning 20 together on January 4 is such a huge milestone, and I feel so lucky to have the coolest twin duo as my older sister and brother. Thank you both for always guiding me, making me laugh endlessly, and having my back no matter what. May your 20s bring huge success, nonstop happiness, and every dream you wish for. Love you both forever! ❤️";
    const words = fullLetter.split(' ');
    let idx = 0;

    typingInterval = setInterval(() => {
      if (idx < words.length) {
        typedEl.textContent += (idx === 0 ? '' : ' ') + words[idx];
        idx++;
      } else {
        clearInterval(typingInterval);
        burstConfetti();
        const doneBox = document.getElementById('letter-done-actions');
        if (doneBox) doneBox.style.display = 'block';
        setTimeout(() => {
          navigateSeamless('exit.html');
        }, 2600);
      }
    }, 170);
  }

  // C. Heart Tree Finale Animation (exit.html)
  const leavesGroup = document.getElementById('heart-leaves');
  if (leavesGroup && leavesGroup.children.length === 0) {
    const palette = ['#e6396b', '#ff4d6d', '#ff758f', '#ff8fa3', '#ffb703', '#c9184a'];
    const points = [];
    for (let t = 0; t < Math.PI * 2; t += 0.14) {
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      [1.0, 0.72, 0.42].forEach((scale) => {
        points.push({
          x: 160 + hx * 6.3 * scale + (Math.random() - 0.5) * 6,
          y: 128 + hy * 6.1 * scale + (Math.random() - 0.5) * 6
        });
      });
    }
    points.sort((a, b) => b.y - a.y);

    points.forEach((pt, i) => {
      const size = 11 + (i % 4) * 2.5;
      const color = palette[i % palette.length];
      const delay = (1.6 + (i / points.length) * 2.6).toFixed(2);
      const heart = document.createElementNS('http://w3.org', 'path');
      const d = `M ${pt.x} ${pt.y + size * 0.3}
                 C ${pt.x} ${pt.y}, ${pt.x - size * 0.5} ${pt.y}, ${pt.x - size * 0.5} ${pt.y + size * 0.3}
                 C ${pt.x - size * 0.5} ${pt.y + size * 0.65}, ${pt.x} ${pt.y + size * 0.9}, ${pt.x} ${pt.y + size}
                 C ${pt.x} ${pt.y + size * 0.9}, ${pt.x + size * 0.5} ${pt.y + size * 0.65}, ${pt.x + size * 0.5} ${pt.y + size * 0.3}
                 C ${pt.x + size * 0.5} ${pt.y}, ${pt.x} ${pt.y}, ${pt.x} ${pt.y + size * 0.3} Z`;
      heart.setAttribute('d', d);
      heart.setAttribute('fill', color);
      heart.setAttribute('class', 'leaf-heart');
      heart.style.animationDelay = `${delay}s`;
      leavesGroup.appendChild(heart);
    });

    setTimeout(() => {
      const finalMsg = document.getElementById('final-message');
      if (finalMsg) finalMsg.classList.add('show');
      burstConfetti();
    }, 4400);
  }
}

// Global Tab & Hobby Helpers (so they work after seamless page swaps)
window.openPhotoTab = function(tabId, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  btn.classList.add('active');
};

window.switchFavTab = function(panelId, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(panelId).classList.add('active');
  btn.classList.add('active');
};

window.revealHobby = function(card, message) {
  card.classList.add('revealed');
  card.querySelector('.hobby-detail').textContent = message;
  burstConfetti();
};

// Run on initial load
initPageFeatures();
