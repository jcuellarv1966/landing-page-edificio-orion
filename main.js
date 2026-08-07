document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Add fade-in class to all animatable elements
  const animateSelectors = [
    '.fade-in',
    '.slide-in-left',
    '.slide-in-right',
    '.gallery-item',
    '.ficha-table tbody tr',
    '.advantage-card',
    '.ficha-card',
    '.section-header',
    '.ficha-location',
    '.ficha-value',
    '.ficha-table-wrapper',
    '.ficha-advantages',
    '.ficha-grid',
    '.ficha-table'
  ];

  // Add fade-in class and observe all
  animateSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      if (!el.classList.contains('fade-in') && !el.classList.contains('slide-in-left') && !el.classList.contains('slide-in-right')) {
        el.classList.add('fade-in');
      }
      observer.observe(el);
    });
  });

  // Gallery items: reveal with stagger (CSS handles delays)
  document.querySelectorAll('.gallery-item').forEach(el => observer.observe(el));

  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(8, 28, 51, 0.85)';
      navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
    } else {
      navbar.style.background = 'rgba(10, 37, 64, 0.6)';
      navbar.style.boxShadow = 'none';
    }
  });

  // Mobile menu toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Abrir menú');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    navLinks.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') closeMenu();
    });
  }

  // Tabs de niveles
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const target = btn.dataset.tab;
      tabPanels.forEach(p => {
        p.classList.toggle('active', p.id === `tab-${target}`);
      });
    });
  });

  // Scroll a la sección de contacto al pulsar "Contactar"
  document.querySelectorAll('a[href="#contact"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const section = document.getElementById('contact');
      if (section) {
        e.preventDefault();
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Form submission handler
  const form = document.getElementById('interestForm');
  if(form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      alert(`¡Gracias ${name}! Hemos recibido tu solicitud de información. Nos contactaremos contigo pronto.`);
      form.reset();
    });
  }
});
