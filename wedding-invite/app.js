window.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  const scrollCue = document.getElementById('scrollCue');
  const archWrapper = document.querySelector('.arch-wrapper');
  const mandalaWrapper = document.getElementById('mandalaWrapper');
  const lanternBokeh = document.querySelector('.lantern-bokeh');
  const lanternLeft = document.getElementById('lanternLeft');
  const lanternRight = document.getElementById('lanternRight');

  const ganeshaInvocation = document.getElementById('ganeshaInvocation');
  const parentsBride = document.getElementById('parentsBride');
  const inviteLine = document.getElementById('inviteLine');
  const brideName = document.getElementById('brideName');
  const connectorAmp = document.getElementById('connectorAmp');
  const groomName = document.getElementById('groomName');
  const parentsGroom = document.getElementById('parentsGroom');
  const filigreeDivider = document.getElementById('filigreeDivider');
  const eventLead = document.getElementById('eventLead');
  const dateTime = document.getElementById('dateTime');
  const venue = document.getElementById('venue');
  const heroActionButtons = document.getElementById('heroActionButtons');
  const progressBar = document.getElementById('progressBar');
  const toast = document.getElementById('toast');

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.style.display = 'block';
    setTimeout(() => {
      toast.style.display = 'none';
    }, 2800);
  }

  gsap.set(archWrapper, { yPercent: 25, scale: 0.88, opacity: 0 });
  gsap.set(mandalaWrapper, { scale: 0.6, opacity: 0 });
  gsap.set(lanternLeft, { y: -180, opacity: 0 });
  gsap.set(lanternRight, { y: -180, opacity: 0 });

  gsap.set(ganeshaInvocation, { y: 15, opacity: 0 });
  gsap.set(parentsBride, { y: 20, opacity: 0 });
  gsap.set(inviteLine, { y: 20, opacity: 0 });
  gsap.set(brideName, { x: -35, opacity: 0 });
  gsap.set(connectorAmp, { scale: 0.4, opacity: 0 });
  gsap.set(groomName, { x: 35, opacity: 0 });
  gsap.set(parentsGroom, { y: 20, opacity: 0 });
  gsap.set(filigreeDivider, { scale: 0.5, opacity: 0 });
  gsap.set(eventLead, { y: 18, opacity: 0 });
  gsap.set(dateTime, { y: 18, opacity: 0 });
  gsap.set(venue, { y: 18, opacity: 0 });
  gsap.set(heroActionButtons, { y: 18, opacity: 0 });

  let currentScrollVelocity = 0;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.scroll-track',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.2,
      onUpdate: (self) => {
        currentScrollVelocity = self.getVelocity() / 300;
        if (progressBar) {
          progressBar.style.width = (self.progress * 100) + '%';
        }
      }
    }
  });

  tl.to(scrollCue, { opacity: 0, duration: 0.08, ease: 'power1.out' }, 0)
    .to(archWrapper, { yPercent: 0, scale: 1, opacity: 1, duration: 0.25, ease: 'power2.out' }, 0)
    .to(mandalaWrapper, { scale: 1, opacity: 0.12, duration: 0.25, ease: 'power2.out' }, 0)
    .to(lanternBokeh, { y: -50, duration: 0.35, ease: 'none' }, 0)

    .to(lanternLeft, { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out' }, 0.22)
    .to(lanternRight, { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out' }, 0.26)

    .to(ganeshaInvocation, { y: 0, opacity: 1, duration: 0.18, ease: 'power2.out' }, 0.40)
    .to(parentsBride, { y: 0, opacity: 1, duration: 0.18, ease: 'power2.out' }, 0.45)
    .to(inviteLine, { y: 0, opacity: 1, duration: 0.18, ease: 'power2.out' }, 0.48)
    .to(brideName, { x: 0, opacity: 1, duration: 0.22, ease: 'power2.out' }, 0.52)
    .to(connectorAmp, { scale: 1, opacity: 1, duration: 0.20, ease: 'back.out(1.5)' }, 0.55)
    .to(groomName, { x: 0, opacity: 1, duration: 0.22, ease: 'power2.out' }, 0.58)
    .to(parentsGroom, { y: 0, opacity: 1, duration: 0.18, ease: 'power2.out' }, 0.62)
    .to(filigreeDivider, { scale: 1, opacity: 0.75, duration: 0.18, ease: 'power2.out' }, 0.65)

    .to(eventLead, { y: 0, opacity: 1, duration: 0.15, ease: 'power2.out' }, 0.70)
    .to(dateTime, { y: 0, opacity: 1, duration: 0.16, ease: 'power2.out' }, 0.75)
    .to(venue, { y: 0, opacity: 1, duration: 0.16, ease: 'power2.out' }, 0.80)
    .to(heroActionButtons, { y: 0, opacity: 1, duration: 0.16, ease: 'power2.out' }, 0.84)
    .to(lanternLeft, { y: -12, duration: 0.30, ease: 'none' }, 0.70)
    .to(lanternRight, { y: -12, duration: 0.30, ease: 'none' }, 0.70);

  let mouseX = 0;
  let mouseY = 0;
  let targetTiltX = 0;
  let targetTiltY = 0;

  window.addEventListener('mousemove', (e) => {
    targetTiltX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
    targetTiltY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
  });

  function updateParallaxTilt() {
    mouseX += (targetTiltX - mouseX) * 0.08;
    mouseY += (targetTiltY - mouseY) * 0.08;

    gsap.set([lanternLeft, lanternRight], {
      xPercent: mouseX * 1.4,
      yPercent: mouseY * 1.4,
      overwrite: 'auto'
    });

    gsap.set([lanternLeft, lanternRight], {
      xPercent: mouseX * 1.4,
      yPercent: mouseY * 1.4,
      overwrite: 'auto'
    });

    gsap.set(mandalaWrapper, {
      xPercent: mouseX * 0.6,
      yPercent: mouseY * 0.6,
      overwrite: 'auto'
    });

    requestAnimationFrame(updateParallaxTilt);
  }
  updateParallaxTilt();

  const canvas = document.getElementById('petalCanvas');
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth * window.devicePixelRatio;
    canvas.height = window.innerHeight * window.devicePixelRatio;
    ctx.resetTransform();
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const petalImages = [new Image(), new Image()];
  petalImages[0].src = 'assets/petal-1.png';
  petalImages[1].src = 'assets/petal-2.png';

  const PETAL_COUNT = 16;
  const petals = [];

  for (let i = 0; i < PETAL_COUNT; i++) {
    petals.push({
      img: petalImages[i % 2],
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 14 + Math.random() * 14,
      vx: (Math.random() - 0.5) * 0.22,
      vy: 0.20 + Math.random() * 0.28,
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 0.45,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.008 + Math.random() * 0.012,
      opacity: 0.65 + Math.random() * 0.3
    });
  }

  function triggerFlowerShower() {
    petals.forEach((p) => {
      p.y = -Math.random() * 200;
      p.x = Math.random() * window.innerWidth;
      p.vy = 1.2 + Math.random() * 1.5;
      p.size = 20 + Math.random() * 14;
      p.opacity = 1;
    });
    showToast('🌸 Auspicious Marigold Petal Shower!');
  }

  const flowerShowerBtn = document.getElementById('flowerShowerBtn');
  if (flowerShowerBtn) {
    flowerShowerBtn.addEventListener('click', triggerFlowerShower);
  }

  function renderPetals() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    ctx.clearRect(0, 0, w, h);

    const boost = Math.min(1.0, Math.abs(currentScrollVelocity) * 0.2);
    currentScrollVelocity *= 0.95;

    petals.forEach((p) => {
      p.swayPhase += p.swaySpeed;
      const swayX = Math.sin(p.swayPhase) * 0.42;

      p.x += p.vx + swayX;
      p.y += p.vy + boost;
      p.rotation += p.vRot;

      if (p.y > h + 30) {
        p.y = -30;
        p.x = Math.random() * w;
      }
      if (p.x < -30) p.x = w + 20;
      if (p.x > w + 30) p.x = -20;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;

      if (p.img.complete && p.img.naturalWidth > 0) {
        ctx.drawImage(p.img, -p.size / 2, -p.size / 2, p.size, p.size);
      }
      ctx.restore();
    });

    requestAnimationFrame(renderPetals);
  }
  renderPetals();

  const weddingAudio = document.getElementById('weddingAudio');
  const musicPlayerPill = document.getElementById('musicPlayerPill');
  const musicDiscIcon = document.getElementById('musicDiscIcon');
  const musicTitle = document.getElementById('musicTitle');
  const musicSub = document.getElementById('musicSub');
  let isPlaying = false;
  let userMuted = false;

  function setMusicPlayingState(playing) {
    isPlaying = playing;
    if (musicDiscIcon) {
      if (playing) {
        musicDiscIcon.classList.add('spinning');
        musicDiscIcon.textContent = '🎵';
      } else {
        musicDiscIcon.classList.remove('spinning');
        musicDiscIcon.textContent = '🔇';
      }
    }
    if (musicTitle) {
      musicTitle.textContent = playing ? 'Apna Bana Le 🎵' : 'Play Music';
    }
    if (musicSub) {
      musicSub.textContent = 'Arijit Singh • Bhediya';
    }
  }

  if (weddingAudio) {
    weddingAudio.addEventListener('play', () => setMusicPlayingState(true));
    weddingAudio.addEventListener('pause', () => setMusicPlayingState(false));
    weddingAudio.addEventListener('ended', () => setMusicPlayingState(false));
  }

  function startAudio() {
    if (weddingAudio && !isPlaying && !userMuted) {
      weddingAudio.play().then(() => {
        setMusicPlayingState(true);
      }).catch(() => {});
    }
  }

  startAudio();

  const handleFirstGesture = () => {
    if (!userMuted) {
      startAudio();
    }
    cleanupGestureListeners();
  };

  const cleanupGestureListeners = () => {
    window.removeEventListener('click', handleFirstGesture);
    window.removeEventListener('scroll', handleFirstGesture);
    window.removeEventListener('touchstart', handleFirstGesture);
    window.removeEventListener('keydown', handleFirstGesture);
    window.removeEventListener('wheel', handleFirstGesture);
  };

  window.addEventListener('click', handleFirstGesture);
  window.addEventListener('scroll', handleFirstGesture);
  window.addEventListener('touchstart', handleFirstGesture);
  window.addEventListener('keydown', handleFirstGesture);
  window.addEventListener('wheel', handleFirstGesture);

  if (musicPlayerPill && weddingAudio) {
    musicPlayerPill.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!weddingAudio.paused) {
        userMuted = true;
        weddingAudio.pause();
        setMusicPlayingState(false);
        showToast('Music Paused ⏸');
      } else {
        userMuted = false;
        weddingAudio.play().then(() => {
          setMusicPlayingState(true);
          showToast('Playing Apna Bana Le 🎵');
        }).catch(() => {
          showToast('Click anywhere on the screen to enable audio');
        });
      }
    });
  }

  const galleryBgSlides = document.querySelectorAll('.sticky-gallery-bg-slide');
  const galleryFgSlides = document.querySelectorAll('.sticky-gallery-fg-slide');
  const galleryPips = document.querySelectorAll('.sticky-gallery-pip');
  const galleryPrevBtn = document.getElementById('galleryPrevBtn');
  const galleryNextBtn = document.getElementById('galleryNextBtn');
  let currentGalleryIdx = 0;

  function setGalleryActiveSlide(idx) {
    const count = galleryFgSlides.length;
    if (count === 0) return;
    currentGalleryIdx = Math.max(0, Math.min(count - 1, idx));
    galleryBgSlides.forEach((s, i) => s.classList.toggle('active', i === currentGalleryIdx));
    galleryFgSlides.forEach((s, i) => s.classList.toggle('active', i === currentGalleryIdx));
    galleryPips.forEach((p, i) => p.classList.toggle('active', i === currentGalleryIdx));
    if (galleryPrevBtn) galleryPrevBtn.style.display = currentGalleryIdx > 0 ? 'flex' : 'none';
    if (galleryNextBtn) galleryNextBtn.style.display = currentGalleryIdx < count - 1 ? 'flex' : 'none';
  }

  function scrollToGallerySlide(idx) {
    const track = document.getElementById('moments');
    if (track) {
      const trackTop = track.offsetTop;
      const trackHeight = track.offsetHeight - window.innerHeight;
      const targetScroll = trackTop + (idx / (galleryFgSlides.length - 1)) * trackHeight;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  }

  ScrollTrigger.create({
    trigger: '#moments',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      const count = galleryFgSlides.length;
      if (count === 0) return;
      const idx = Math.min(Math.floor(self.progress * count), count - 1);
      setGalleryActiveSlide(idx);
    }
  });

  if (galleryPrevBtn) {
    galleryPrevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      scrollToGallerySlide(currentGalleryIdx - 1);
    });
  }

  if (galleryNextBtn) {
    galleryNextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      scrollToGallerySlide(currentGalleryIdx + 1);
    });
  }

  galleryPips.forEach((pip, idx) => {
    pip.addEventListener('click', (e) => {
      e.stopPropagation();
      scrollToGallerySlide(idx);
    });
  });

  galleryFgSlides.forEach((slide) => {
    slide.addEventListener('click', () => {
      openRomanticLightbox(
        slide.dataset.title,
        slide.dataset.sub,
        slide.dataset.desc,
        slide.dataset.src
      );
    });
  });

  const romanticModal = document.getElementById('romanticModal');
  const closeRomanticModal = document.getElementById('closeRomanticModal');
  const modalPhotoImg = document.getElementById('modalPhotoImg');
  const modalPhotoTitle = document.getElementById('modalPhotoTitle');
  const modalPhotoSub = document.getElementById('modalPhotoSub');
  const modalPhotoDesc = document.getElementById('modalPhotoDesc');

  function openRomanticLightbox(title, sub, desc, src) {
    if (modalPhotoImg) modalPhotoImg.src = src || '';
    if (modalPhotoTitle) modalPhotoTitle.textContent = title || '';
    if (modalPhotoSub) modalPhotoSub.textContent = sub || '';
    if (modalPhotoDesc) modalPhotoDesc.textContent = desc || '';
    if (romanticModal) romanticModal.style.display = 'flex';
  }

  if (closeRomanticModal && romanticModal) {
    closeRomanticModal.addEventListener('click', () => {
      romanticModal.style.display = 'none';
    });
  }

  if (romanticModal) {
    romanticModal.addEventListener('click', (e) => {
      if (e.target === romanticModal) {
        romanticModal.style.display = 'none';
      }
    });
  }

  const targetDate = new Date('2027-01-02T19:30:00').getTime();
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMinutes = document.getElementById('cdMinutes');
  const cdSeconds = document.getElementById('cdSeconds');

  function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetDate - now;
    if (diff > 0) {
      if (cdDays) cdDays.textContent = Math.floor(diff / (1000 * 60 * 60 * 24));
      if (cdHours) cdHours.textContent = Math.floor((diff / (1000 * 60 * 60)) % 24);
      if (cdMinutes) cdMinutes.textContent = Math.floor((diff / 1000 / 60) % 60);
      if (cdSeconds) cdSeconds.textContent = Math.floor((diff / 1000) % 60);
    }
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  const copyAddressBtn = document.getElementById('copyAddressBtn');
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('The Grand Heritage Palace, 123 Royal Palms Avenue, Jaipur, Rajasthan 302001');
      showToast('Address copied to clipboard!');
    });
  }

  const blessingForm = document.getElementById('blessingForm');
  const blessingsList = document.getElementById('blessingsList');
  if (blessingForm && blessingsList) {
    blessingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const author = document.getElementById('blessingAuthor').value.trim();
      const msg = document.getElementById('blessingMessage').value.trim();
      if (author && msg) {
        const item = document.createElement('div');
        item.className = 'blessing-item';
        item.innerHTML = `
          <div class="blessing-author">
            <span>${author}</span>
            <span class="blessing-date">Just now</span>
          </div>
          <div class="blessing-text">"${msg}"</div>
        `;
        blessingsList.prepend(item);
        document.getElementById('blessingAuthor').value = '';
        document.getElementById('blessingMessage').value = '';
        triggerFlowerShower();
        showToast('Thank you for your blessings!');
      }
    });
  }

  });
