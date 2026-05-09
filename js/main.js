/* ═══════════════════════════════════════════════════════
   ALEX RIVERA — PORTFOLIO JS
   GSAP + Particles.js + Custom Cursor + Animations
   ═══════════════════════════════════════════════════════ */

'use strict';

/* ── GSAP SETUP ── */
gsap.registerPlugin(ScrollTrigger, TextPlugin);

/* ════════════════════════════════════════
   1. LOADER
   ════════════════════════════════════════ */
(function initLoader() {
  const loader    = document.getElementById('loader');
  const fill      = document.getElementById('loaderFill');
  const percent   = document.getElementById('loaderPercent');
  const body      = document.body;

  body.classList.add('loading');

  let count = 0;
  const interval = setInterval(() => {
    count += Math.random() * 12 + 3;
    if (count >= 100) {
      count = 100;
      clearInterval(interval);
      setTimeout(hideLoader, 400);
    }
    fill.style.width    = count + '%';
    percent.textContent = Math.floor(count) + '%';
  }, 80);

  function hideLoader() {
    gsap.to(loader, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
      onComplete: () => {
        loader.style.display = 'none';
        body.classList.remove('loading');
        initHeroAnimations();
      }
    });
  }
})();

/* ════════════════════════════════════════
   2. CUSTOM CURSOR
   ════════════════════════════════════════ */
(function initCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.1, ease: 'none' });
  });

  // Follower with lag
  (function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    gsap.set(follower, { x: followerX, y: followerY });
    requestAnimationFrame(animateFollower);
  })();

  // Hover effects
  document.querySelectorAll('a, button, .service-card, .tool-card, .portfolio-item, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('active');
      follower.classList.add('active');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('active');
      follower.classList.remove('active');
    });
  });

  // Hide on mobile
  document.addEventListener('touchstart', () => {
    cursor.style.display = 'none';
    follower.style.display = 'none';
  });
})();

/* ════════════════════════════════════════
   3. PARTICLES.JS
   ════════════════════════════════════════ */
(function initParticles() {
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';

  window.particlesConfig = {
    particles: {
      number: { value: 60, density: { enable: true, value_area: 900 } },
      color: { value: isDark ? '#7c3aed' : '#7c3aed' },
      shape: { type: 'circle' },
      opacity: {
        value: isDark ? 0.35 : 0.2,
        random: true,
        anim: { enable: true, speed: 1, opacity_min: 0.05, sync: false }
      },
      size: {
        value: 2.5,
        random: true,
        anim: { enable: false }
      },
      line_linked: {
        enable: true,
        distance: 130,
        color: isDark ? '#7c3aed' : '#7c3aed',
        opacity: isDark ? 0.12 : 0.08,
        width: 1
      },
      move: {
        enable: true,
        speed: 0.8,
        direction: 'none',
        random: true,
        straight: false,
        out_mode: 'out',
        bounce: false
      }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: true, mode: 'grab' },
        onclick: { enable: true, mode: 'push' },
        resize: true
      },
      modes: {
        grab: { distance: 160, line_linked: { opacity: 0.4 } },
        push: { particles_nb: 3 }
      }
    },
    retina_detect: true
  };

  if (window.particlesJS) {
    particlesJS('particleCanvas', window.particlesConfig);
  } else {
    // Fallback canvas particles if CDN fails
    initFallbackParticles();
  }
})();

function initFallbackParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx    = canvas.getContext('2d');
  let W        = canvas.width  = window.innerWidth;
  let H        = canvas.height = window.innerHeight;

  const particles = Array.from({ length: 60 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 2 + 0.5,
    dx: (Math.random() - 0.5) * 0.6,
    dy: (Math.random() - 0.5) * 0.6,
    alpha: Math.random() * 0.4 + 0.1
  }));

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(124,58,237,${p.alpha})`;
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
    });

    // Lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(124,58,237,${0.1 * (1 - dist / 130)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });
}

/* ════════════════════════════════════════
   4. THEME TOGGLE
   ════════════════════════════════════════ */
(function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const html   = document.documentElement;
  const stored = localStorage.getItem('theme') || 'dark';
  html.setAttribute('data-theme', stored);

  toggle && toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);

    // Animate toggle
    gsap.from(toggle, { rotate: -360, duration: 0.5, ease: 'back.out(1.7)' });
  });
})();

/* ════════════════════════════════════════
   5. NAVIGATION
   ════════════════════════════════════════ */
(function initNav() {
  const nav        = document.getElementById('nav');
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  // Scrolled state
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    // Back to top
    document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 600);
  });

  // Mobile menu toggle
  hamburger && hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';

    if (open) {
      gsap.from('.mobile-link', {
        opacity: 0,
        x: 40,
        stagger: 0.08,
        duration: 0.5,
        ease: 'power3.out',
        delay: 0.1
      });
    }
  });

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });
})();

/* ════════════════════════════════════════
   6. BACK TO TOP
   ════════════════════════════════════════ */
document.getElementById('backToTop').addEventListener('click', () => {
  gsap.to(window, { scrollTo: 0, duration: 1, ease: 'power3.inOut' });
  // gsap scrollTo plugin fallback
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ════════════════════════════════════════
   7. HERO ANIMATIONS (after loader)
   ════════════════════════════════════════ */
function initHeroAnimations() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // Nav
  tl.from('.nav', { y: -80, opacity: 0, duration: 0.8 })

  // Hero badge
  .from('.hero-badge', { opacity: 0, y: 30, duration: 0.6 }, '-=0.3')

  // Hero title lines
  .from('.hero-line', {
    opacity: 0,
    y: 60,
    stagger: 0.12,
    duration: 0.8
  }, '-=0.2')

  // Desc + CTA
  .from('.hero-desc', { opacity: 0, y: 30, duration: 0.6 }, '-=0.3')
  .from('.hero-cta > *', { opacity: 0, y: 20, stagger: 0.1, duration: 0.5 }, '-=0.3')
  .from('.hero-stats > *', { opacity: 0, y: 20, stagger: 0.08, duration: 0.5 }, '-=0.3')

  // Hero visual
  .from('.hero-visual', { opacity: 0, x: 80, duration: 0.9, ease: 'power3.out' }, '-=0.8')
  .from('.float-tag', { opacity: 0, scale: 0.5, stagger: 0.15, duration: 0.5, ease: 'back.out(2)' }, '-=0.4')
  .from('.orbit-ring', { opacity: 0, scale: 0.5, duration: 0.8, ease: 'back.out(1.5)' }, '-=0.6')
  .from('.scroll-indicator', { opacity: 0, y: 10, duration: 0.5 }, '-=0.2');
}

/* ════════════════════════════════════════
   8. SCROLL ANIMATIONS (ScrollTrigger)
   ════════════════════════════════════════ */
(function initScrollAnimations() {

  // Generic fade-up cards
  gsap.utils.toArray('.service-card, .tool-card, .portfolio-item, .testimonial-card').forEach((el, i) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
      opacity: 0,
      y: 50,
      duration: 0.7,
      delay: (i % 3) * 0.1,
      ease: 'power3.out'
    });
  });

  // About section
  gsap.from('.about-img-wrap', {
    scrollTrigger: { trigger: '.about', start: 'top 75%' },
    opacity: 0, x: -60, duration: 0.9, ease: 'power3.out'
  });
  gsap.from('.about-content > *', {
    scrollTrigger: { trigger: '.about-content', start: 'top 80%' },
    opacity: 0, x: 60, stagger: 0.1, duration: 0.8, ease: 'power3.out'
  });

  // Section headers
  gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header.children, {
      scrollTrigger: { trigger: header, start: 'top 85%' },
      opacity: 0, y: 40, stagger: 0.12, duration: 0.7, ease: 'power3.out'
    });
  });

  // Skill bars
  gsap.utils.toArray('.skill-fill').forEach(bar => {
    const width = bar.getAttribute('data-width') || '80';
    ScrollTrigger.create({
      trigger: bar,
      start: 'top 85%',
      onEnter: () => gsap.to(bar, { width: width + '%', duration: 1.2, ease: 'power3.out' })
    });
  });

  // Tool fills
  gsap.utils.toArray('.tool-fill').forEach(bar => {
    const width = bar.getAttribute('data-w') || '80';
    ScrollTrigger.create({
      trigger: bar,
      start: 'top 90%',
      onEnter: () => gsap.to(bar, { width: width + '%', duration: 1, ease: 'power3.out', delay: 0.2 })
    });
  });

  // Counter animation
  gsap.utils.toArray('.stat-num').forEach(el => {
    const target = parseInt(el.getAttribute('data-count')) || 0;
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 1.5,
          ease: 'power2.out',
          onUpdate: function() {
            el.textContent = Math.floor(this.targets()[0].val);
          }
        });
      }
    });
  });

  // Contact form
  gsap.from('.contact-info > *', {
    scrollTrigger: { trigger: '.contact', start: 'top 80%' },
    opacity: 0, x: -50, stagger: 0.1, duration: 0.8, ease: 'power3.out'
  });
  gsap.from('.contact-form', {
    scrollTrigger: { trigger: '.contact-form', start: 'top 85%' },
    opacity: 0, x: 50, duration: 0.9, ease: 'power3.out'
  });

  // Marquee is CSS-driven, just fade it in
  gsap.from('.marquee-section', {
    scrollTrigger: { trigger: '.marquee-section', start: 'top 95%' },
    opacity: 0, duration: 0.6
  });

})();

/* ════════════════════════════════════════
   9. MAGNETIC BUTTONS
   ════════════════════════════════════════ */
(function initMagnetic() {
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect   = el.getBoundingClientRect();
      const cx     = rect.left + rect.width / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) * 0.3;
      const dy     = (e.clientY - cy) * 0.3;
      gsap.to(el, { x: dx, y: dy, duration: 0.3, ease: 'power2.out' });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    });
  });
})();

/* ════════════════════════════════════════
   10. PORTFOLIO FILTER
   ════════════════════════════════════════ */
(function initPortfolioFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const items   = document.querySelectorAll('.portfolio-item');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      items.forEach(item => {
        const cat  = item.getAttribute('data-cat');
        const show = filter === 'all' || cat === filter;

        if (show) {
          item.style.display = '';
          gsap.fromTo(item, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
        } else {
          gsap.to(item, {
            opacity: 0, scale: 0.9, duration: 0.3, ease: 'power2.in',
            onComplete: () => { item.style.display = 'none'; }
          });
        }
      });
    });
  });
})();

/* ════════════════════════════════════════
   11. CONTACT FORM
   ════════════════════════════════════════ */
(function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<span>Sending…</span> <i class="fa-solid fa-spinner fa-spin"></i>';
    btn.disabled  = true;

    setTimeout(() => {
      btn.innerHTML = orig;
      btn.disabled  = false;
      form.reset();
      success.classList.add('show');
      gsap.from(success, { opacity: 0, y: 10, duration: 0.4 });
      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1800);
  });
})();

/* ════════════════════════════════════════
   12. TESTIMONIALS AUTO-SCROLL
   ════════════════════════════════════════ */
(function initTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  if (!track) return;

  // Pause on hover
  let isPaused = false;
  track.addEventListener('mouseenter', () => { isPaused = true; });
  track.addEventListener('mouseleave', () => { isPaused = false; });

  // Touch support for mobile
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      track.scrollBy({ left: diff > 0 ? 320 : -320, behavior: 'smooth' });
    }
  });
})();

/* ════════════════════════════════════════
   13. SMOOTH SCROLL GSAP
   ════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
  });
});

/* ════════════════════════════════════════
   14. HERO PARALLAX
   ════════════════════════════════════════ */
(function initParallax() {
  gsap.to('.hero-bg-gradient', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    },
    y: -80,
    ease: 'none'
  });

  gsap.to('.orbit-ring', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    },
    y: -60,
    ease: 'none'
  });
})();

/* ════════════════════════════════════════
   15. PAGE RESIZE HANDLER
   ════════════════════════════════════════ */
window.addEventListener('resize', () => {
  ScrollTrigger.refresh();
});

/* ════════════════════════════════════════
   16. REDUCED MOTION SUPPORT
   ════════════════════════════════════════ */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.globalTimeline.timeScale(100);
  document.querySelectorAll('.floating').forEach(el => {
    el.style.animation = 'none';
  });
  document.querySelectorAll('.orbit-ring').forEach(el => {
    el.style.animation = 'none';
  });
}
