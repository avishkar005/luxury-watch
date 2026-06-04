/* =============================================
   ORRERY — MAIN JS
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Header scroll behaviour ---- */
  const header = document.getElementById('header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile hamburger ---- */
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    nav.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  });
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ---- Search toggle ---- */
  const searchToggle = document.getElementById('searchToggle');
  const searchBar = document.getElementById('searchBar');
  const searchClose = document.getElementById('searchClose');
  searchToggle.addEventListener('click', () => searchBar.classList.add('open'));
  searchClose.addEventListener('click', () => searchBar.classList.remove('open'));

  /* ---- Theme toggle ---- */
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('orrery-theme') || 'dark';
  document.body.setAttribute('data-theme', savedTheme);
  themeToggle.addEventListener('click', () => {
    const current = document.body.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', next);
    localStorage.setItem('orrery-theme', next);
  });

  /* ---- Live clock hands ---- */
  const hourHand = document.getElementById('hourHand');
  const minuteHand = document.getElementById('minuteHand');
  const secondHand = document.getElementById('secondHand');

  const updateClock = () => {
    const now = new Date();
    const s = now.getSeconds();
    const m = now.getMinutes();
    const h = now.getHours() % 12;
    const secDeg = s * 6;
    const minDeg = m * 6 + s * 0.1;
    const hrDeg = h * 30 + m * 0.5;
    if (secondHand) secondHand.style.transform = `rotate(${secDeg}deg)`;
    if (minuteHand) minuteHand.style.transform = `rotate(${minDeg}deg)`;
    if (hourHand) hourHand.style.transform = `rotate(${hrDeg}deg)`;
  };
  updateClock();
  setInterval(updateClock, 1000);

  /* ---- Intersection observer for fade/reveal ---- */
  const observerOpts = { threshold: 0.12 };
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => el.classList.add('visible'), delay);
      revealObserver.unobserve(el);
    });
  }, observerOpts);

  document.querySelectorAll('.reveal, .fade-in').forEach(el => {
    revealObserver.observe(el);
  });

  /* ---- Animated stat counters ---- */
  const statNums = document.querySelectorAll('.stat__num');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      let start = 0;
      const duration = 1800;
      const step = (timestamp) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      };
      requestAnimationFrame(step);
      statObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => statObserver.observe(el));

  /* ---- Showcase slider ---- */
  const slides = document.querySelectorAll('.showcase__slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;
  let sliderTimer;

  const goToSlide = (idx) => {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (idx + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  };

  const startAutoplay = () => {
    sliderTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
  };

  document.getElementById('slideNext').addEventListener('click', () => {
    clearInterval(sliderTimer);
    goToSlide(currentSlide + 1);
    startAutoplay();
  });
  document.getElementById('slidePrev').addEventListener('click', () => {
    clearInterval(sliderTimer);
    goToSlide(currentSlide - 1);
    startAutoplay();
  });
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(sliderTimer);
      goToSlide(i);
      startAutoplay();
    });
  });
  startAutoplay();

  /* ---- Parallax on hero watch visual ---- */
  const watchVisual = document.querySelector('.hero__watch-visual');
  if (watchVisual) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      watchVisual.style.transform = `translateY(calc(-50% + ${scrolled * 0.15}px))`;
    }, { passive: true });
  }

  /* ---- Smooth scroll for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const headerHeight = header.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---- Newsletter form feedback ---- */
  const nlForm = document.querySelector('.footer__nl-form');
  if (nlForm) {
    nlForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = nlForm.querySelector('input');
      const btn = nlForm.querySelector('button');
      if (!input.value.includes('@')) {
        input.style.borderBottom = '1px solid red';
        return;
      }
      btn.textContent = 'Subscribed';
      btn.style.background = '#4a7c4e';
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'Subscribe';
        btn.style.background = '';
      }, 3000);
    });
  }

});
