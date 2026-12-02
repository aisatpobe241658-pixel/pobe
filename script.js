document.addEventListener('DOMContentLoaded', () => {

 
  const playlist = [
    { file: '505.mp3',                       title: '505' },
    { file: 'backburner.mp3',                title: 'Backburner' },
    { file: 'gamot.mp3',                     title: 'Gamot' },
    { file: 'meddleabout.mp3',               title: 'Meddle About' },
    { file: 'mulijapanisversion.mp3',        title: 'Muli (Japanese Version)' },
    { file: 'summer-crush.mp3',              title: 'HELLMERRY - Summer Crush' },
    { file: 'wagknatumawagmissnakita.mp3',   title: 'Wag Ka Nang Tumawag, Miss Na Kita' }
  ];

  const audio = document.getElementById('bgm');
  const playBtn = document.getElementById('playBtn');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const vol = document.getElementById('vol');
  const songName = document.getElementById('songName');

  let current = 0;
  audio.volume = vol.value;

  function loadSong(index) {
    current = (index + playlist.length) % playlist.length;
    audio.src = 'audio/' + playlist[current].file;
    songName.textContent = '♪ ' + playlist[current].title;
  }

  function playSong() {
    audio.play().then(() => {
      playBtn.textContent = '⏸';
      playBtn.setAttribute('aria-label', 'Pause music');
    }).catch(() => {});
  }

  function pauseSong() {
    audio.pause();
    playBtn.textContent = '▶';
    playBtn.setAttribute('aria-label', 'Play music');
  }

  audio.addEventListener('error', () => {
    songName.textContent = '♪ File not found: ' + playlist[current].file;
    playBtn.textContent = '▶';
  });

  playBtn.addEventListener('click', () => {
    if (audio.paused) { playSong(); } else { pauseSong(); }
  });

  nextBtn.addEventListener('click', () => { loadSong(current + 1); playSong(); });
  prevBtn.addEventListener('click', () => { loadSong(current - 1); playSong(); });

  audio.addEventListener('ended', () => { loadSong(current + 1); playSong(); });

  vol.addEventListener('input', () => { audio.volume = vol.value; });

  loadSong(0);

 

  const root = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');

  function currentTheme() {
    return root.dataset.theme ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    try { localStorage.setItem('theme', theme); } catch (e) {}
  }

  let savedTheme = null;
  try { savedTheme = localStorage.getItem('theme'); } catch (e) {}
  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    themeBtn.textContent = currentTheme() === 'dark' ? '☀️' : '🌙';
  }

  themeBtn.addEventListener('click', () => {
    applyTheme(currentTheme() === 'dark' ? 'light' : 'dark');
  });

 

  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.querySelectorAll('.links a');

  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.textContent = open ? '✕' : '☰';
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.textContent = '☰';
    });
  });


  const sections = document.querySelectorAll('section[id]');

  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => spy.observe(s));



  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach(s => {
    s.classList.add('reveal');
    revealObserver.observe(s);
  });



  function animateSkill(el) {
    const level = Number(el.dataset.level);
    const fill = el.querySelector('.fill');
    const pct = el.querySelector('.pct');
    const start = performance.now();
    const duration = 1000;

    fill.style.width = level + '%';

    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      pct.textContent = Math.round(level * p) + '%';
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const skillObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSkill(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.skill').forEach(s => skillObserver.observe(s));



  const gScroll = document.getElementById('gScroll');

  document.getElementById('gPrev').addEventListener('click', () => {
    gScroll.scrollBy({ left: -300, behavior: 'smooth' });
  });

  document.getElementById('gNext').addEventListener('click', () => {
    gScroll.scrollBy({ left: 300, behavior: 'smooth' });
  });

  

  const photos = Array.from(document.querySelectorAll('.gallery-scroll img'));
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  let lbIndex = 0;

  function showPhoto(i) {
    lbIndex = (i + photos.length) % photos.length;
    lbImg.src = photos[lbIndex].src;
    lbImg.alt = photos[lbIndex].alt;
    lbCap.textContent = (lbIndex + 1) + ' / ' + photos.length;
  }

  function openLightbox(i) {
    showPhoto(i);
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  photos.forEach((img, i) => {
    img.addEventListener('click', () => openLightbox(i));
  });

  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', () => showPhoto(lbIndex - 1));
  document.getElementById('lbNext').addEventListener('click', () => showPhoto(lbIndex + 1));

  lb.addEventListener('click', e => {
    if (e.target === lb) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPhoto(lbIndex - 1);
    if (e.key === 'ArrowRight') showPhoto(lbIndex + 1);
  });



  const toTop = document.getElementById('toTop');

  window.addEventListener('scroll', () => {
    toTop.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});