(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const all = document.querySelectorAll('.rv, .rw');

  if (reduce || !('IntersectionObserver' in window)) {
    all.forEach((el) => el.classList.add('in'));
  } else {
    // Cards in a row come in left to right, 0.25s apart, triggered together.
    document.querySelectorAll('[data-stagger]').forEach((group) => {
      group.querySelectorAll(':scope > .rv').forEach((el, i) => {
        el.style.transitionDelay = (i * 0.25) + 's';
        el.dataset.group = '1';
      });
    });

    // Hero copy reveals on load with a short stagger.
    document.querySelectorAll('.hero .rv').forEach((el, i) => {
      el.style.transitionDelay = (0.1 + i * 0.12) + 's';
    });

    const clearDelay = (el) => {
      // Once revealed, hovers respond instantly.
      el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const group = el.dataset.group ? el.closest('[data-stagger]') : null;
        const targets = group ? group.querySelectorAll(':scope > .rv') : [el];
        targets.forEach((t) => {
          if (t.classList.contains('in')) return;
          t.classList.add('in');
          clearDelay(t);
          io.unobserve(t);
        });
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });

    all.forEach((el) => io.observe(el));
  }

  // Contact form: this demo runs only in the browser and sends nothing.
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const done = document.createElement('p');
      done.className = 'form__done';
      done.setAttribute('role', 'status');
      done.textContent = "Thank you. We'll call you back within one business day.";
      form.replaceChildren(done);
    });
  }
})();
