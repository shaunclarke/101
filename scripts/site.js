/* Simone Marshall-Kleinenberg — shared site behaviour */
(function () {
  /* ---- Mobile nav ---- */
  function initNav() {
    var nav = document.querySelector('.nav');
    if (!nav) return;
    var toggle = nav.querySelector('.nav__toggle');
    if (toggle) {
      toggle.addEventListener('click', function () { nav.classList.toggle('open'); });
    }
    nav.querySelectorAll('.nav__links a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  /* ---- Scroll reveal (rAF + scroll, with failsafe) ---- */
  function initReveal() {
    var els = Array.prototype.slice.call(document.querySelectorAll('.reveal, .brush-wipe'));
    if (!els.length) return;
    document.documentElement.classList.add('anim-ready');
    var ticking = false;

    function check() {
      ticking = false;
      var vh = window.innerHeight || document.documentElement.clientHeight;
      for (var i = els.length - 1; i >= 0; i--) {
        var el = els[i];
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) {
          el.classList.add('in');
          els.splice(i, 1);
        }
      }
      if (!els.length) {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      }
    }
    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(check); }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    check();
    // run a few more passes as fonts/layout settle
    setTimeout(check, 250);
    setTimeout(check, 700);
    // failsafe: never leave anything hidden, even if the animation
    // timeline is frozen (some capture/preview environments do this)
    setTimeout(function () {
      var all = document.querySelectorAll('.reveal, .brush-wipe');
      all.forEach(function (e) {
        e.classList.add('in');
        e.style.opacity = '1';
        e.style.transform = 'none';
        e.style.clipPath = 'none';
        e.style.animation = 'none';
      });
    }, 3000);
  }

  /* ---- Lightbox for galleries ---- */
  function initLightbox() {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
    if (!items.length) return;

    var box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML =
      '<button class="lightbox__close" aria-label="Close">&times;</button>' +
      '<button class="lightbox__nav prev" aria-label="Previous">&#8249;</button>' +
      '<button class="lightbox__nav next" aria-label="Next">&#8250;</button>' +
      '<div class="lightbox__stage"></div>';
    document.body.appendChild(box);
    var stage = box.querySelector('.lightbox__stage');
    var idx = 0;

    function render() {
      var el = items[idx];
      stage.innerHTML = '';
      var slot = el.querySelector('image-slot');
      if (slot) {
        var clone = slot.cloneNode(true);
        clone.removeAttribute('id'); // avoid duplicate persistence key
        stage.appendChild(clone);
      } else {
        var img = el.querySelector('img');
        if (img) { var c = document.createElement('img'); c.src = img.src; stage.appendChild(c); }
        else { stage.innerHTML = '<div style="color:#fff;font-family:var(--f-hand);font-size:2rem">' + (el.getAttribute('data-caption') || 'Photo coming soon') + '</div>'; }
      }
    }
    function open(i) { idx = i; render(); box.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function close() { box.classList.remove('open'); document.body.style.overflow = ''; }
    function go(d) { idx = (idx + d + items.length) % items.length; render(); }

    items.forEach(function (el, i) {
      el.style.cursor = 'zoom-in';
      el.addEventListener('click', function (e) { e.preventDefault(); open(i); });
    });
    box.querySelector('.lightbox__close').addEventListener('click', close);
    box.querySelector('.prev').addEventListener('click', function () { go(-1); });
    box.querySelector('.next').addEventListener('click', function () { go(1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    });
  }

  /* ---- FAQ accordion ---- */
  function initFaq() {
    document.querySelectorAll('[data-accordion] .faq-q').forEach(function (q) {
      q.addEventListener('click', function () {
        var item = q.closest('.faq-item');
        var open = item.classList.contains('open');
        item.parentElement.querySelectorAll('.faq-item.open').forEach(function (o) {
          if (o !== item) o.classList.remove('open');
        });
        item.classList.toggle('open', !open);
      });
    });
  }

  /* ---- Year stamp ---- */
  function initYear() {
    document.querySelectorAll('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });
  }

  /* ---- Gallery filter ---- */
  function initFilter() {
    var bar = document.querySelector('[data-filter-bar]');
    if (!bar) return;
    var items = document.querySelectorAll('[data-cat]');
    bar.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        bar.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-f');
        items.forEach(function (it) {
          var show = (f === 'all' || it.getAttribute('data-cat') === f);
          it.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---- Image slots: reveal the "drop here" chrome only on genuinely
         empty slots, after saved-photo data has loaded — so filled slots
         never flash a placeholder before their image hydrates. ---- */
  function initSlots() {
    var slots = Array.prototype.slice.call(document.querySelectorAll('image-slot[id]'));
    if (!slots.length) return;
    function resolve(data) {
      slots.forEach(function (el) {
        var v = data && data[el.id];
        var u = v && (typeof v === 'string' ? v : v.u);
        var filled = !!(u && /^data:image\//i.test(u));
        // Only empty slots get the placeholder revealed; filled slots stay a
        // calm panel until the component swaps in their image.
        if (!filled) el.classList.add('slot-empty');
      });
    }
    fetch('.image-slots.state.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; })
      .then(resolve);
  }

  function init() { initNav(); initReveal(); initLightbox(); initFaq(); initYear(); initFilter(); initSlots(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
