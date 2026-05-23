(function () {
  const menuBtn = document.querySelector('[data-menu-btn]');
  const mobileNav = document.querySelector('[data-mobile-nav]');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.classList.toggle('hidden');
    });
  }

  const params = new URLSearchParams(window.location.search);
  const product = params.get('product');
  const productInput = document.querySelector('#productRequired');
  if (product && productInput) {
    productInput.value = product;
  }

  const form = document.querySelector('#quoteForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      const required = ['name', 'country', 'email', 'productRequired', 'message'];
      let ok = true;
      required.forEach((id) => {
        const field = document.getElementById(id);
        if (!field || !field.value.trim()) {
          ok = false;
          if (field) field.classList.add('ring-2', 'ring-red-400');
        } else if (field) {
          field.classList.remove('ring-2', 'ring-red-400');
        }
      });
      const email = document.getElementById('email');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        ok = false;
        email.classList.add('ring-2', 'ring-red-400');
      }
      if (!ok) {
        e.preventDefault();
        const msg = document.getElementById('formNotice');
        if (msg) {
          msg.textContent = 'Please fill all required fields correctly before submitting.';
          msg.className = 'mt-3 text-sm text-red-700';
        }
      }
    });
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced && window.gsap && window.ScrollTrigger && window.innerWidth >= 768) {
    gsap.from('[data-hero-animate]', { opacity: 0, y: 20, duration: 0.8, ease: 'power2.out' });

    gsap.utils.toArray('[data-animate]').forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%' },
        opacity: 0,
        y: 24,
        duration: 0.6,
        ease: 'power2.out'
      });
    });

    gsap.utils.toArray('[data-stagger]').forEach((grid) => {
      const cards = grid.querySelectorAll('[data-card]');
      gsap.from(cards, {
        scrollTrigger: { trigger: grid, start: 'top 82%' },
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.12,
        ease: 'power2.out'
      });
    });
  }
})();
