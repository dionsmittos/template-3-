/* ============================================
   STAALWERK VAN DER BERG — MAIN JS
   ============================================ */

// --- NAV SCROLL ---
const nav = document.getElementById('nav');
const onScroll = () => {
  nav.classList.toggle('nav--scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// --- MOBILE MENU ---
const burger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('mobile-menu--open');
  burger.classList.toggle('nav__burger--active', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
  mobileMenu.setAttribute('aria-hidden', !isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('mobile-menu--open');
    burger.classList.remove('nav__burger--active');
    burger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  });
});

// --- SCROLL REVEAL ---
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  reveals.forEach(el => revealObserver.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('reveal--visible'));
}

// --- COUNTER ANIMATION ---
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const duration = 1600;
        const start = performance.now();

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target);
          if (progress < 1) {
            requestAnimationFrame(update);
          }
        }

        if (prefersReducedMotion) {
          el.textContent = target;
        } else {
          requestAnimationFrame(update);
        }
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach(el => counterObserver.observe(el));
}
animateCounters();

// --- VIDEO HANDLING ---
const video = document.querySelector('.hero__video');
const heroMedia = document.querySelector('.hero__media');

if (video) {
  if (prefersReducedMotion) {
    video.pause();
    video.removeAttribute('autoplay');
  }

  // Show poster is always visible; hide it once video plays
  video.addEventListener('playing', () => {
    heroMedia.classList.add('hero__media--playing');
  });

  // If video fails to load, keep poster visible
  video.addEventListener('error', () => {
    video.style.display = 'none';
  });

  // Also handle source errors
  video.querySelectorAll('source').forEach((source, i, sources) => {
    source.addEventListener('error', () => {
      // If last source fails, hide video element
      if (i === sources.length - 1) {
        video.style.display = 'none';
      }
    });
  });
}

// --- SMOOTH SCROLL FOR ANCHOR LINKS ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  });
});
