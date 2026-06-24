/* ============================================
   VEVA PARFUM — Interaction Layer
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Scroll-triggered fade-in ---
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.product-block, .brand-intro, .notes-gallery, .meixi-feature, .store-card, .social-card, .contact, .stores .section-header, .collection .section-header').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });

  // --- Sequential stat animation ---
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const items = entry.target.querySelectorAll('.stat-item');
        items.forEach((item, i) => {
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, 200 * i);
        });
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.intro-stats').forEach(el => {
    el.querySelectorAll('.stat-item').forEach(item => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(20px)';
      item.style.transition = 'opacity .6s ease, transform .6s ease';
    });
    statObserver.observe(el);
  });

  // --- Smooth scroll for nav links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Header background on scroll ---
  const header = document.querySelector('.site-header');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 60);
    lastScroll = y;
  });

  // --- Cursor follower ---
  const cursor = document.querySelector('.cursor-follower');
  if (cursor && window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', e => {
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = '.6';
    });

    // Scale up on interactive elements
    document.querySelectorAll('a, button, .btn, .note-pill, .store-card').forEach(el => {
      el.addEventListener('mouseenter', () => { cursor.style.transform += ' scale(2)'; cursor.style.opacity = '.3'; });
      el.addEventListener('mouseleave', () => { cursor.style.transform = cursor.style.transform.replace(' scale(2)', ''); cursor.style.opacity = '.6'; });
    });
  }

  // --- Hero parallax on scroll ---
  const heroImage = document.querySelector('.hero-image');
  if (heroImage) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const maxScroll = window.innerHeight;
      if (scrolled <= maxScroll) {
        const progress = scrolled / maxScroll;
        heroImage.style.transform = `scale(${1.05 + progress * 0.08}) translateY(${progress * 30}px)`;
      }
    });
  }

  // --- Sequential reveal for note pills ---
  const pillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const pills = entry.target.querySelectorAll('.note-pill');
        pills.forEach((pill, i) => {
          setTimeout(() => {
            pill.style.opacity = '1';
            pill.style.transform = 'translateY(0) scale(1)';
          }, 60 * i);
        });
        pillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.notes-cloud').forEach(el => {
    el.querySelectorAll('.note-pill').forEach(pill => {
      pill.style.opacity = '0';
      pill.style.transform = 'translateY(15px) scale(.9)';
      pill.style.transition = 'opacity .4s ease, transform .4s ease';
    });
    pillObserver.observe(el);
  });

  // --- Brand intro title letter animation ---
  const introTitle = document.querySelector('.intro-grid h2');
  if (introTitle) {
    const titleObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          titleObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    introTitle.style.opacity = '0';
    introTitle.style.transform = 'translateY(20px)';
    introTitle.style.transition = 'opacity .8s ease, transform .8s ease';
    titleObserver.observe(introTitle);
  }
});
