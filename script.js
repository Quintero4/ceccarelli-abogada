/* Tarjeta de visita flotante */
(() => {
  const widget = document.getElementById('ccVisitWidget');
  const toggle = document.getElementById('ccVisitToggle');
  const panel = document.getElementById('ccVisitPanel');
  const close = document.getElementById('ccVisitClose');

  if (!widget || !toggle || !panel || !close) return;

  let pinned = false;

  function setOpen(open) {
    if (!open && panel.contains(document.activeElement)) {
      toggle.focus();
    }

    widget.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    panel.inert = !open;
  }

  widget.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') setOpen(true);
  });

  widget.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && !pinned &&
        !panel.contains(document.activeElement)) {
      setOpen(false);
    }
  });

  toggle.addEventListener('click', () => {
    pinned = !pinned;
    setOpen(pinned);
  });

  close.addEventListener('click', () => {
    pinned = false;
    setOpen(false);
    toggle.focus();
  });

  document.addEventListener('click', event => {
    if (!widget.contains(event.target) && widget.classList.contains('is-open')) {
      pinned = false;
      setOpen(false);
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && widget.classList.contains('is-open')) {
      pinned = false;
      setOpen(false);
      toggle.focus();
    }
  });

  widget.addEventListener('focusout', event => {
    if (!pinned && !widget.contains(event.relatedTarget) && !widget.matches(':hover')) {
      setOpen(false);
    }
  });
})();

/* Reseñas de Google */
(() => {
  const section = document.getElementById('resenas');
  if (!section) return;

  // Si pegas el texto completo de una reseña, quita su campo isExcerpt.
 const googleListingUrl = section.querySelector('.reviews-source a')?.href;

const reviews = [
  {
    rating: 5,
    author: 'María Eugenia Gallardo',
    text: 'Ha llevado mi reclamación por los gastos de la hipoteca y, aunque ha sido un proceso largo, siempre ha estado pendiente, informándome…',
    isExcerpt: true,
    url: 'https://share.google/VdnAoo8l0imn49pOY',
  },
  {
    rating: 5,
    author: 'Gloria Ines Becerra Ortega',
    text: 'Desde el primer momento me brindó un trato cercano, amable y muy humano. Me sentí acompañada, escuchada y tranquila…',
    isExcerpt: true,
    url: 'https://share.google/FcgtxnX0lP7bgiRP8',
  },
  {
    rating: 5,
    author: 'Carmen Cantillo M.',
    text: 'Cristina me ha llevado un proceso civil y estoy muy contenta con todo. Su acompañamiento y resolución de dudas…',
    isExcerpt: true,
    url: 'https://share.google/oNC6FQssKTR3in0eI',
  },
  {
    rating: 5,
    author: 'Mayte Machuca',
    text: 'Estudió mi caso detenidamente dándome siempre los mejores consejos y manteniéndome informada a cada paso que daba.',
    isExcerpt: true,
    url: 'https://share.google/hWBSazEJO2iOHtJcm',
  },
  {
    rating: 5,
    author: 'Maider',
    text: 'Tuvimos la primera consulta la semana pasada, me explicó que opciones tenía y que podía esperar en cada paso.',
    isExcerpt: true,
    url: 'https://share.google/RYIaYGrylD4X5fHOQ',
  },
  {
    rating: 5,
    author: 'Angelica Zeledon',
    text: 'Excelente abogada, ella me ha llevado  los trámites de extranjería mío y de mis familiares y todos muy contento…',
    isExcerpt: true,
    url: googleListingUrl,
  },
 {
  rating: 5,
  author: 'Fernando Quintero',
  text: 'He tenido un problema con una herencia y me ha ayudado tanto contra la otra parte como con nosotros.',
  isExcerpt: true,
  url: googleListingUrl,
},
  {
    rating: 5,
    author: 'Loreto Aguayo López',
    text: 'A pesar de la dificultad del caso, he tenido mucha suerte de contar con Cristina, que ha sido una profesional excelente.',
    isExcerpt: true,
    url: googleListingUrl,
  },
  {
    rating: 5,
    author: 'Raquel De la torre',
    text: 'Ha demostrado ser una gran profesional, muy resolutiva, seria y eficaz con mi caso, cumpliendo con todo lo esperado a nivel técnico y legal.',
    isExcerpt: true,
    url: googleListingUrl,
  },
  {
    rating: 5,
    author: 'rocio pino ortega',
    text: 'te escucha y se toma el tiempo necesario para explicarte cada detalle con claridad, sin prisas y haciendo que entiendas todo perfectamente.',
    isExcerpt: true,
    url: googleListingUrl,
  },
];

const selected = reviews
  .filter(review =>
    review.rating === 5 && review.author?.trim() && review.text?.trim()
  )
  .slice(0, 10);

  if (!selected.length) return;

  const list = section.querySelector('.reviews-list');
  const controls = section.querySelector('.reviews-controls');
  const prev = controls.querySelector('[data-review-prev]');
  const next = controls.querySelector('[data-review-next]');
  const position = controls.querySelector('.reviews-position');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reviewLinks = [];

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

    card.append(stars, quote);

    if (review.url?.startsWith('https://')) {
      const link = document.createElement('a');
      link.href = review.url;
      link.textContent = review.author;
      author.append(link);

      quote.style.display = '-webkit-box';
      quote.style.webkitBoxOrient = 'vertical';
      quote.style.webkitLineClamp = '6';
      quote.style.overflow = 'hidden';
      quote.style.whiteSpace = 'pre-wrap';

      const readMore = document.createElement('a');
      readMore.className = 'review-read-more';
      readMore.href = review.url;
      readMore.target = '_blank';
      readMore.rel = 'noopener noreferrer';
      readMore.textContent = 'Seguir leyendo';
      readMore.setAttribute(
        'aria-label',
        `Seguir leyendo la reseña de ${review.author} en Google (nueva pestaña)`
      );
      readMore.hidden = true;

      Object.assign(readMore.style, {
        alignSelf: 'flex-start',
        marginBottom: '1rem',
        fontWeight: '600',
        textDecoration: 'underline',
        textUnderlineOffset: '.22em',
      });

      card.append(readMore);
      reviewLinks.push({ quote, readMore, isExcerpt: review.isExcerpt === true });
    } else {
      author.textContent = review.author;
    }

    card.append(author);
    return card;
  });

  list.append(...cards);
  section.hidden = false;

  const updateReviewLinks = () => {
    reviewLinks.forEach(({ quote, readMore, isExcerpt }) => {
      const isClipped = quote.scrollHeight > quote.clientHeight + 1;
      readMore.hidden = quote.clientHeight === 0 || (!isExcerpt && !isClipped);
    });
  };

  const reviewObserver = new ResizeObserver(updateReviewLinks);
  reviewLinks.forEach(({ quote }) => reviewObserver.observe(quote));
  document.fonts.ready.then(updateReviewLinks);
  updateReviewLinks();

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

  const step = () =>
    cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;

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
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    });
  };

  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  list.addEventListener('scroll', updateControls, { passive: true });
  window.addEventListener('resize', updateControls);
  updateControls();
})();
