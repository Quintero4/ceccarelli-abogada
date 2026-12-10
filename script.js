/* ============================================================
   script.js · Cristina Ceccarelli – Abogada · abogadacristinac.com
   Sin dependencias externas. Compatible con CSP (script-src 'self').
   ============================================================ */

(function () {
  'use strict';

  const header  = document.querySelector('.site-header');
  const toggle  = document.getElementById('navToggle');
  const nav     = document.getElementById('mainNav');
  const links   = document.querySelectorAll('.nav-list a');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Menú hamburguesa ---------- */
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Smooth scroll con compensación del header fijo ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight + 1;
      window.scrollTo({ top: id === '#quien-soy' ? 0 : top, behavior: reduceMotion ? 'auto' : 'smooth' });
      setMenu(false);
    });
  });

  /* ---------- Resaltar en el menú la sección visible ---------- */
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => observer.observe(s));
  }

  /* ---------- Tarjetas: voltear al tocar (móvil / teclado) ---------- */
  const cards = document.querySelectorAll('.flip-card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const willFlip = !card.classList.contains('is-flipped');
      cards.forEach(c => c.classList.remove('is-flipped')); // solo una abierta a la vez
      card.classList.toggle('is-flipped', willFlip);
// ↓↓ AÑADIR: en tablet y móvil, al abrir, centra la tarjeta cuando termina la animación
    });
  });
  cards.forEach(card => {
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
    });
  });
  // Tocar fuera de las tarjetas las vuelve a cerrar
  document.addEventListener('click', e => {
    if (!e.target.closest('.flip-card')) cards.forEach(c => c.classList.remove('is-flipped'));
  });

  /* ---------- Aviso legal ---------- */
  const dialog = document.getElementById('legalDialog');
  document.getElementById('openLegal').addEventListener('click', () => dialog.showModal());
  document.getElementById('closeLegal').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

  /* ---------- Año automático en el copyright ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Imágenes opcionales: si faltan, se ocultan sin romper el diseño ----------
     (sustituye a los antiguos onerror="" inline, que la CSP bloquearía) */
  function hideIfBroken(img, prop, value) {
    if (!img) return;
    const hide = () => { img.style[prop] = value; };
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener('error', hide);
  }
  hideIfBroken(document.querySelector('.brand-logo'), 'display', 'none');
  hideIfBroken(document.querySelector('.photo-frame img'), 'opacity', '0');

})();
 /* Tarjetitaa*/

/* ==========================================================
   PESTAÑA FLOTANTE · TARJETA DE VISITA
   ========================================================== */

(function () {
    'use strict';

    const widget = document.getElementById('ccVisitWidget');
    const toggle = document.getElementById('ccVisitToggle');
    const panel = document.getElementById('ccVisitPanel');
    const close = document.getElementById('ccVisitClose');

    if (!widget || !toggle || !panel || !close) return;

    const hoverAvailable = window.matchMedia(
        '(hover: hover) and (pointer: fine)'
    );

    let pinned = false;

    function setOpen(open) {

        if (!open && panel.contains(document.activeElement)) {
            toggle.focus();
        }

        widget.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        panel.inert = !open;

    }

    // Abrir al pasar el ratón.

    widget.addEventListener('mouseenter', function () {
        if (hoverAvailable.matches) {
            setOpen(true);
        }
    });

    // Cerrar al retirar el ratón, salvo apertura por clic.

    widget.addEventListener('mouseleave', function () {
        if (
            hoverAvailable.matches &&
            !pinned &&
            !panel.contains(document.activeElement)
        ) {
            setOpen(false);
        }
    });

    // Abrir o cerrar mediante clic.

    toggle.addEventListener('click', function () {
        pinned = !pinned;
        setOpen(pinned);
    });

    // Cerrar mediante la X.

    close.addEventListener('click', function () {
        pinned = false;
        setOpen(false);
        toggle.focus();
    });

    // Cerrar al pulsar fuera de la tarjeta.

    document.addEventListener('click', function (event) {
        if (!widget.contains(event.target)) {
            pinned = false;
            setOpen(false);
        }
    });

    // Cerrar con la tecla Escape.

    document.addEventListener('keydown', function (event) {
        if (
            event.key === 'Escape' &&
            widget.classList.contains('is-open')
        ) {
            pinned = false;
            setOpen(false);
            toggle.focus();
        }
    });

    // Cerrar cuando el teclado abandona el componente.

    widget.addEventListener('focusout', function (event) {
        if (
            !pinned &&
            !widget.contains(event.relatedTarget) &&
            !widget.matches(':hover')
        ) {
            setOpen(false);
        }
    });

})();
/* Reseñas de Google. Introduce solo opiniones contrastadas con la ficha. */
(() => {
  const section = document.getElementById('resenas');
  if (!section) return;

const reviews = [
  {
    rating: 5,
    author: 'María Eugenia Gallardo',
    text: 'Resumen: Cristina llevó su reclamación por gastos hipotecarios. Durante el proceso la mantuvo informada, respondió a sus dudas con paciencia y le transmitió tranquilidad.',
    url: 'https://share.google/VdnAoo8l0imn49pOY',
  },
  {
    rating: 5,
    author: 'Gloria Ines Becerra Ortega',
    text: 'Resumen: Se sintió escuchada y acompañada durante la tramitación de su residencia. Destaca la paciencia de Cristina y su atención a cada detalle.',
    url: 'https://share.google/FcgtxnX0lP7bgiRP8',
  },
  {
    rating: 5,
    author: 'Carmen Cantillo M.',
    text: 'Resumen: Valora la estrategia con la que Cristina afrontó su proceso civil, la cercanía durante el caso y la ayuda para resolver sus dudas.',
    url: 'https://share.google/oNC6FQssKTR3in0eI',
  },
  {
    rating: 5,
    author: 'Mayte Machuca',
    text: 'Resumen: Cristina estudió su caso detenidamente, la asesoró y la mantuvo informada en cada paso. Destaca su honestidad y la seguridad que le transmitió en una etapa difícil.',
    url: 'https://share.google/hWBSazEJO2iOHtJcm',
  },
  {
    rating: 5,
    author: 'Maider',
    text: 'Resumen: En la primera consulta, Cristina le explicó qué opciones tenía y qué podía esperar en cada paso. Eso le ayudó a decidir con más claridad y tranquilidad.',
    url: 'https://share.google/RYIaYGrylD4X5fHOQ',
  },
];

  const selected = reviews
    .filter(review =>
      review.rating === 5 && review.author?.trim() && review.text?.trim()
    )
    .slice(0, 5);

  if (!selected.length) return;

  const list = section.querySelector('.reviews-list');
  const controls = section.querySelector('.reviews-controls');
  const prev = controls.querySelector('[data-review-prev]');
  const next = controls.querySelector('[data-review-next]');
  const position = controls.querySelector('.reviews-position');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const cards = selected.map(review => {
    const card = document.createElement('li');
    card.className = 'review-card';

    const stars = document.createElement('span');
    stars.className = 'review-stars';
    stars.setAttribute('role', 'img');
    stars.setAttribute('aria-label', '5 de 5 estrellas');
    stars.textContent = '★★★★★';

    const quote = document.createElement('blockquote');
    quote.textContent = review.text;

    const author = document.createElement('p');
    author.className = 'review-author';

    if (review.url?.startsWith('https://')) {
      const link = document.createElement('a');
      link.href = review.url;
      link.textContent = review.author;
      author.append(link);
    } else {
      author.textContent = review.author;
    }

    card.append(stars, quote, author);
    return card;
  });

  list.append(...cards);
  section.hidden = false;

  if (section.dataset.effect === 'entrada') {
    if (!reducedMotion.matches && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('review-enter');
          observer.unobserve(entry.target);
        });
      }, { threshold: .12 });

      cards.forEach(card => observer.observe(card));
    }
    return;
  }

  if (cards.length < 2) return;

  controls.hidden = false;
  let index = 0;

  if (section.dataset.effect === 'fundido') {
    const show = target => {
      index = target;
      cards.forEach((card, i) => { card.hidden = i !== index; });
      prev.disabled = index === 0;
      next.disabled = index === cards.length - 1;
      position.textContent = `${index + 1} de ${cards.length}`;
    };

    prev.addEventListener('click', () => show(index - 1));
    next.addEventListener('click', () => show(index + 1));
    show(0);
    return;
  }

  const step = () => cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;

  const updateControls = () => {
    const end = list.scrollWidth - list.clientWidth;
    if (!step()) return;
    controls.hidden = end <= 1;
    index = Math.round(list.scrollLeft / step());
    prev.disabled = list.scrollLeft <= 1;
    next.disabled = end - list.scrollLeft <= 1;

    const last = Math.min(
      cards.length,
      index + Number(getComputedStyle(list).getPropertyValue('--visible-reviews'))
    );
    const value = index + 1 === last
      ? `${last} de ${cards.length}`
      : `${index + 1}–${last} de ${cards.length}`;
    if (position.textContent !== value) position.textContent = value;
  };

  const move = direction => {
    list.scrollTo({
      left: (index + direction) * step(),
      behavior: reducedMotion.matches ? 'instant' : 'smooth'
    });
  };

  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  list.addEventListener('scroll', updateControls, { passive: true });
  window.addEventListener('resize', updateControls);
  updateControls();
})();
