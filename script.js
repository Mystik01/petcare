// Niamh's Pet Care — shared scripts

// Mobile nav toggle
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') menu.classList.remove('open');
    });
  }
})();

// Nav shadow on scroll
(function () {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// Scroll reveal
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || els.length === 0) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );
  els.forEach((el) => io.observe(el));
})();

// FAQ accordion
(function () {
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-q');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const open = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
})();

// Contact form (client-side only — demo)
(function () {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  const showError = (name, msg) => {
    const field = form.querySelector(`[data-field="${name}"]`);
    if (!field) return;
    field.classList.add('has-error');
    const err = field.querySelector('.field-error');
    if (err) err.textContent = msg;
  };
  const clearErrors = () => {
    form.querySelectorAll('.field').forEach((f) => {
      f.classList.remove('has-error');
      const err = f.querySelector('.field-error');
      if (err) err.textContent = '';
    });
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    const data = new FormData(form);
    let valid = true;

    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const service = (data.get('service') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();

    if (!name) { showError('name', 'Please tell me your name.'); valid = false; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('email', 'A valid email so I can reply.'); valid = false;
    }
    if (!service) { showError('service', 'Which service are you after?'); valid = false; }
    if (message.length < 10) { showError('message', 'A few more details would help (10+ chars).'); valid = false; }

    if (!valid) return;

    // Demo success state
    form.classList.add('sent');
    const ok = document.querySelector('#form-success');
    if (ok) ok.classList.add('show');
    form.reset();
    setTimeout(() => {
      form.classList.remove('sent');
    }, 800);
  });
})();
