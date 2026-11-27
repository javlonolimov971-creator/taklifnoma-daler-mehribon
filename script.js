/**
 * Luxury Wedding Invitation Script
 * Bride & Groom: Daler & Mehribon | Date: 30-Noyabr, 14:00
 */

document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initAudioSystem();
  initEnvelopeIntro();
  initPetalsCanvas();
  initParallax();
  initScrollReveal();
  initRsvpForm();
  initWishesWall();
  initCalendarLinks();
});

/* ==========================================================================
   1. COUNTDOWN TIMER (30-Noyabr, 14:00)
   ========================================================================== */
function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');

  if (!daysEl) return;

  // Target date: November 30 at 14:00 (Tashkent Time UTC+5)
  const currentYear = new Date().getFullYear();
  let targetDate = new Date(`${currentYear}-11-30T14:00:00+05:00`).getTime();

  // If already passed in this year, set to upcoming November 30
  if (Date.now() > targetDate) {
    targetDate = new Date(`${currentYear + 1}-11-30T14:00:00+05:00`).getTime();
  }

  function update() {
    const now = Date.now();
    const distance = targetDate - now;

    if (distance < 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   2. LUXURY AUDIO PLAYER (Web Audio Harp Melody + HTML5 Audio fallback)
   ========================================================================== */
let audioCtx = null;
let melodyInterval = null;
let isAudioPlaying = false;

function initAudioSystem() {
  const audioBtn = document.getElementById('music-toggle');
  const audioElement = document.getElementById('wedding-audio');

  if (!audioBtn) return;

  // Gentle romantic piano & harp synthesizer loop using Web Audio API
  // Guarantees lush, beautiful acoustic wedding music works offline and without external host dependency!
  function playSyntheticMelody() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    // Romantic arpeggio sequence in F major / D minor / Bb / C (Pachelbel Canon style warmth)
    const notes = [
      349.23, 440.00, 523.25, 698.46, // F major
      329.63, 392.00, 523.25, 659.25, // C major / E
      293.66, 349.23, 440.00, 587.33, // D minor
      261.63, 329.63, 392.00, 523.25, // A minor
      233.08, 293.66, 349.23, 466.16, // Bb major
      174.61, 261.63, 349.23, 440.00, // F major
      233.08, 349.23, 466.16, 587.33, // Bb major
      261.63, 329.63, 392.00, 523.25  // C major
    ];

    let step = 0;
    const tempoMs = 380;

    function playNote(freq) {
      if (!isAudioPlaying || !audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      // Warm romantic timbre (sine + soft triangle blend)
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      // Low-pass filter for soft warm acoustic tone
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(350, audioCtx.currentTime + 1.4);

      // Delicate envelope (soft attack, slow release)
      const now = audioCtx.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 1.6);
    }

    melodyInterval = setInterval(() => {
      if (!isAudioPlaying) {
        clearInterval(melodyInterval);
        return;
      }
      playNote(notes[step % notes.length]);
      if (step % 4 === 0) {
        setTimeout(() => {
          if (isAudioPlaying) playNote(notes[step % notes.length] * 2);
        }, 120);
      }
      step++;
    }, tempoMs);
  }

  function startMusic() {
    if (isAudioPlaying) return;
    isAudioPlaying = true;
    audioBtn.classList.add('playing');

    if (audioElement && audioElement.getAttribute('src')) {
      audioElement.play().catch(() => {
        playSyntheticMelody();
      });
    } else {
      playSyntheticMelody();
    }
  }

  function pauseMusic() {
    isAudioPlaying = false;
    audioBtn.classList.remove('playing');
    if (audioElement) {
      audioElement.pause();
    }
    if (melodyInterval) {
      clearInterval(melodyInterval);
    }
  }

  audioBtn.addEventListener('click', () => {
    if (isAudioPlaying) {
      pauseMusic();
    } else {
      startMusic();
    }
  });

  const handleFirstInteraction = () => {
    const envScreen = document.getElementById('envelope-screen');
    if (envScreen && envScreen.classList.contains('opened') && !isAudioPlaying) {
      startMusic();
    }
    window.removeEventListener('scroll', handleFirstInteraction);
    window.removeEventListener('click', handleFirstInteraction);
  };

  window.addEventListener('scroll', handleFirstInteraction, { passive: true });
  window.addEventListener('click', handleFirstInteraction, { passive: true });

  window.weddingAudio = { start: startMusic, pause: pauseMusic };
}

/* ==========================================================================
   3. LUXURY ENVELOPE INTRO SCREEN
   ========================================================================== */
function initEnvelopeIntro() {
  const envScreen = document.getElementById('envelope-screen');
  const openBtn = document.getElementById('open-invitation-btn');
  const waxSeal = document.getElementById('wax-seal');

  if (!envScreen) return;

  function openEnvelope() {
    envScreen.classList.add('opened');
    
    if (window.weddingAudio) {
      window.weddingAudio.start();
    }

    if (window.confetti) {
      confetti({
        particleCount: 60,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#C5A059', '#F9E8B6', '#FFFFFF', '#D4AF37']
      });
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (openBtn) openBtn.addEventListener('click', openEnvelope);
  if (waxSeal) waxSeal.addEventListener('click', openEnvelope);
}

/* ==========================================================================
   4. GLIDING GOLDEN PETALS & DUST (CANVAS)
   ========================================================================== */
function initPetalsCanvas() {
  const canvas = document.getElementById('petals-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particleCount = window.innerWidth < 768 ? 20 : 38;
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 8 + 4,
      speedY: Math.random() * 0.8 + 0.3,
      speedX: Math.random() * 0.6 - 0.3,
      angle: Math.random() * Math.PI * 2,
      angularSpeed: (Math.random() - 0.5) * 0.02,
      opacity: Math.random() * 0.5 + 0.2,
      color: Math.random() > 0.4 ? '#C5A059' : '#FFFFFF',
      isGlitter: Math.random() > 0.6
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    for (let p of particles) {
      p.y += p.speedY;
      p.x += Math.sin(p.angle) * 0.5 + p.speedX;
      p.angle += p.angularSpeed;

      if (p.y > height + 20) {
        p.y = -20;
        p.x = Math.random() * width;
      }
      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.opacity;

      if (p.isGlitter) {
        ctx.fillStyle = '#EED9A4';
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.3, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    requestAnimationFrame(render);
  }

  render();
}

/* ==========================================================================
   5. PARALLAX EFFECT
   ========================================================================== */
function initParallax() {
  const parallaxItems = document.querySelectorAll('.parallax-item');
  if (!parallaxItems.length) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;
        parallaxItems.forEach(item => {
          const speed = parseFloat(item.dataset.speed || 0.15);
          item.style.transform = `translateY(${scrolled * speed}px)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ==========================================================================
   6. SCROLL REVEAL (AOS STAGGER ANIMATIONS)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('is-revealed');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   7. INTERACTIVE RSVP FORM & POP-UP
   ========================================================================== */
function initRsvpForm() {
  const form = document.getElementById('rsvp-form');
  const modal = document.getElementById('rsvp-modal');
  const closeBtn = document.getElementById('close-modal-btn');
  const modalGuestName = document.getElementById('modal-guest-name');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('rsvp-name').value.trim();
    const phone = document.getElementById('rsvp-phone').value.trim();
    const attendance = document.querySelector('input[name="attendance"]:checked')?.value || 'ha';
    const guestsCount = document.getElementById('rsvp-guests').value;
    const message = document.getElementById('rsvp-message').value.trim();

    if (!fullName) return;

    const savedResponses = JSON.parse(localStorage.getItem('wedding_rsvp_entries') || '[]');
    const newEntry = {
      name: fullName,
      phone: phone,
      attendance: attendance,
      guests: guestsCount,
      message: message,
      date: new Date().toLocaleDateString('uz-UZ')
    };
    savedResponses.push(newEntry);
    localStorage.setItem('wedding_rsvp_entries', JSON.stringify(savedResponses));

    if (modalGuestName) {
      modalGuestName.textContent = fullName;
    }

    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    if (window.confetti) {
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#C5A059', '#F9E8B6', '#FFFFFF', '#D4AF37', '#746E65']
      });
    }

    form.reset();
    initWishesWall();
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    });
  }
}

/* ==========================================================================
   8. WISHES WALL (TILAKLAR DEVORI)
   ========================================================================== */
function initWishesWall() {
  const wallContainer = document.getElementById('wishes-container');
  if (!wallContainer) return;

  const defaultWishes = [
    {
      name: "Akmal & Madina",
      message: "Daler va Mehribon! Baxtingiz bir umrlik, xonadoningiz doimo quvonch va fayzga to'la bo'lsin! 🕊️💍",
      date: "Kecha"
    },
    {
      name: "Sardorbek",
      message: "Do'stim Daler, chiroyli oila sohibi bo'lishing bilan tabriklayman! Qoshlaridek qora ko'zli shiringina farzandlar nasib etsin!",
      date: "Bugun"
    },
    {
      name: "Dilnoza opa",
      message: "Mehribon opa, go'zal kelinchak bo'lib borgan xonadoningizga baxt nuri olib kiring. Doim bir-biringizni ardoqlab yashanglar!",
      date: "Bugun"
    }
  ];

  const localEntries = JSON.parse(localStorage.getItem('wedding_rsvp_entries') || '[]');
  
  const userWishes = localEntries
    .filter(item => item.message && item.message.length > 2)
    .map(item => ({
      name: item.name,
      message: item.message,
      date: item.date || "Hozirgina"
    }));

  const allWishes = [...userWishes.reverse(), ...defaultWishes];

  wallContainer.innerHTML = allWishes.slice(0, 8).map(wish => `
    <div class="gold-card p-5 rounded-2xl border border-[#C5A059]/20 transition-all hover:scale-[1.02]">
      <div class="flex items-center justify-between mb-2">
        <h4 class="font-serif font-bold text-lg text-[#2A2724]">${escapeHtml(wish.name)}</h4>
        <span class="text-xs text-[#9A7736] tracking-wider uppercase">${escapeHtml(wish.date)}</span>
      </div>
      <p class="text-sm text-[#746E65] font-light italic leading-relaxed">"${escapeHtml(wish.message)}"</p>
    </div>
  `).join('');
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return String(text).replace(/[&<>"']/g, m => map[m]);
}

/* ==========================================================================
   9. CALENDAR GENERATOR (.ICS & GOOGLE CALENDAR)
   ========================================================================== */
function initCalendarLinks() {
  const googleBtn = document.getElementById('add-google-cal');
  const icsBtn = document.getElementById('download-ics');

  const title = encodeURIComponent("Daler & Mehribon - Nikoh To'yi");
  const details = encodeURIComponent("Sizni baxtli kunimizning guvohi bo'lishga taklif etamiz! To'y 30-Noyabr kuni soat 14:00 da boshlanadi.");
  const location = encodeURIComponent("Xo'jayduk qishlog'i, Urgut tumani, Samarqand viloyati (39.400759, 67.102968)");

  const now = new Date();
  let year = now.getFullYear();
  if (now > new Date(`${year}-11-30T14:00:00+05:00`)) year += 1;
  const startTime = `${year}1130T090000Z`;
  const endTime = `${year}1130T130000Z`;

  if (googleBtn) {
    const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startTime}/${endTime}&details=${details}&location=${location}`;
    googleBtn.setAttribute('href', googleUrl);
    googleBtn.setAttribute('target', '_blank');
  }

  if (icsBtn) {
    icsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Daler va Mehribon//To\'y Taklifnomasi//UZ',
        'BEGIN:VEVENT',
        `SUMMARY:Daler & Mehribon - Nikoh To'yi`,
        `DESCRIPTION:Sizni baxtli kunimizning guvohi bo'lishga taklif etamiz! To'y 30-Noyabr kuni soat 14:00 da boshlanadi.`,
        `LOCATION:Xo'jayduk qishlog'i, Urgut tumani, Samarqand viloyati (39.400759, 67.102968)`,
        `DTSTART:${startTime}`,
        `DTEND:${endTime}`,
        'STATUS:CONFIRMED',
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');

      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'Daler_Mehribon_Toy.ics');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }
}
