const featured = [
  {
    id: 'back-massage',
    name: 'Класичний масаж спини',
    price: 1100, minutes: 40, illustration: 'back-detail',
    summary: 'Спина, шия, руки й голова.',
    description: 'Під час сеансу фахівець працює з м’язами спини, шиї, плечового поясу, рук і голови. Перед початком обговоріть, яким ділянкам приділити увагу та яка інтенсивність вам підходить.',
  },
  {
    id: 'full-body-massage',
    name: 'Загальний масаж тіла',
    price: 1300, minutes: 90, illustration: 'oleksandr-full-body-massage',
    summary: 'Спина, руки й ноги за один сеанс.',
    description: 'Загальний сеанс охоплює кілька ділянок тіла, зокрема спину, руки й ноги. Перед початком узгодьте з фахівцем зони, яким варто приділити увагу.',
  },
  {
    id: 'lymphatic-massage',
    name: 'Лімфодренажний масаж',
    price: 1100, minutes: 60, illustration: 'lymphatic-detail',
    summary: 'Сеанс для всього тіла.',
    description: 'Окремий формат загального масажу з лімфодренажною технікою. Під час запису можна уточнити, які ділянки входять у сеанс, та обговорити з фахівцем, чи підходить вам цей формат.',
  },
  {
    id: 'cedar-barrel',
    name: 'Кедрова бочка',
    price: 1100, minutes: 60, illustration: 'cedar-treatment',
    summary: 'Фітопаросауна, обгортання та відпочинок.',
    description: 'Базова програма включає 25 хвилин у кедровій бочці, обгортання та 30 хвилин відпочинку в термококоні з трав’яним чаєм. Вказана тривалість охоплює всю програму.',
  },
];

// The regular price always comes from featured. Expired offers disappear.
const monthlyOffers = {
  until: '2026-12-31T23:59:59+02:00',
  services: ['back-massage', 'full-body-massage', 'cedar-barrel'],
  discount: 20,
};
const offerSection = document.querySelector('#offers');
if (new Date() <= new Date(monthlyOffers.until)) {
  document.querySelector('#offer-list').innerHTML = monthlyOffers.services.map(id => {
    const service = featured.find(item => item.id === id);
    const price = Math.round(service.price * (100 - monthlyOffers.discount) / 100);
    return `<article class="offer-card">
      <div class="offer-image"><img src="${service.illustration}.webp" alt="" width="600" height="400" loading="lazy"><span class="offer-discount">−${monthlyOffers.discount}%</span></div>
      <div class="offer-body"><h3>${service.name}</h3><p>${service.summary}</p>
        <div class="offer-prices"><del aria-label="Звичайна ціна">${service.price} грн</del><strong aria-label="Ціна зі знижкою">${price} грн</strong><span>${service.minutes} хв</span></div>
        <button class="button primary" data-book="${service.name} — акція грудня, ${price} грн замість ${service.price} грн" aria-haspopup="dialog">Записатися зі знижкою <svg class="icon" aria-hidden="true" width="20" height="20"><use href="#arrow"/></svg></button>
      </div></article>`;
  }).join('');
  offerSection.hidden = false;
}

const catalog = [
  [
    "Масаж окремих зон",
    "oleksandr-targeted-massage",
    [
      [
        "Шийно-комірцева зона",
        500,
        25
      ],
      [
        "Попереково-крижова зона",
        500,
        25
      ],
      [
        "Масаж рук і ніг",
        500,
        25
      ],
      [
        "Вісцеральний масаж живота",
        500,
        45
      ]
    ]
  ],
  [
    "Інші види масажу",
    "oleksandr-massage-methods",
    [
      [
        "Новий американський остеопатичний масаж",
        1200,
        120,
        "Пасивна суглобова гімнастика, масаж спини, шиї та грудей, вісцеральний масаж живота, тести й корекція таза."
      ],
      [
        "Ударно-динамічний масаж",
        1100,
        60
      ],
      [
        "Міофасціальний масаж",
        1100,
        60
      ],
      [
        "Антицелюлітний масаж з обгортанням",
        1100,
        60,
        "Ноги, сідниці, живіт і поперек."
      ],
      [
        "Медовий масаж",
        1100,
        60
      ],
      [
        "Комплексний масаж спини",
        1100,
        null,
        "Міофасціальний релакс-масаж, вакуумний та ударно-динамічний масаж."
      ],
      [
        "Стоун-терапія спини",
        1100
      ]
    ]
  ],
  [
    "SPA-програми",
    "spa-programs",
    [
      [
        "Фітожар для одного",
        1500,
        90,
        "Фітопаросауна двічі по 15 хв, скраб 15 хв, обгортання, відпочинок у термококоні 30 хв, чаювання, самурайський масаж 15 хв."
      ],
      [
        "Фітожар + масаж для одного",
        2000,
        120,
        "Фітопаросауна двічі по 15 хв, скраб 15 хв, обгортання, термококон 30 хв, чаювання, міофасціальний масаж спини 30 хв і самурайський масаж 15 хв."
      ],
      [
        "Фітожар + остеопатичний масаж",
        3200,
        210,
        "Фітопаросауна 15 хв, термококон 30 хв, чаювання, новий американський остеопатичний масаж 120 хв і самурайський масаж 15 хв."
      ],
      [
        "Фітожар + масаж для двох",
        1900,
        120,
        "Фітопаросауна двічі по 15 хв, скраб 15 хв, обгортання, термококон 30 хв, чаювання, міофасціальний масаж спини 30 хв і самурайський масаж 15 хв."
      ],
      [
        "Фітожар для двох",
        4000,
        90,
        "Фітопаросауна двічі по 15 хв, скраб 15 хв, обгортання, відпочинок у термококоні 30 хв, чаювання, самурайський масаж 15 хв."
      ]
    ]
  ],
  [
    "Фізіотерапія",
    "oleksandr-consultation",
    [
      [
        "УВЧ-терапія",
        150
      ],
      [
        "Електрофорез",
        150
      ],
      [
        "Магнітотерапія",
        250,
        null,
        "Біжуче магнітне поле."
      ],
      [
        "Ампліпульстерапія",
        150
      ],
      [
        "Діадинамотерапія (Стимул-1)",
        150
      ],
      [
        "Тубус-кварц",
        100
      ]
    ]
  ],
  [
    "Консультації та інші процедури",
    "oleksandr-consultation",
    [
      [
        "Консультація невропатолога",
        800
      ],
      [
        "Консультація реабілітолога",
        500
      ],
      [
        "Виїзд додому в межах міста",
        500
      ],
      [
        "Паравертебральна блокада RANC",
        1200,
        45
      ],
      [
        "Сеанс апітерапії",
        250
      ],
      [
        "Сеанс гірудотерапії",
        650,
        60,
        "Вартість п’явок оплачується окремо."
      ],
      [
        "Голкорефлексотерапія",
        400
      ]
    ]
  ]
];

const panel = document.querySelector('#service-panel');
const booking = document.querySelector('#booking');
const gallery = document.querySelector('#featured');
let opener;
let currentService;

function serviceUrl(id) {
  const url = new URL(location.href);
  if (id) {
    url.searchParams.set('service', id);
    url.hash = '';
  } else {
    url.searchParams.delete('service');
  }
  return url;
}

function picture(service, lazy = false) {
  return `<img class="service-photo" src="${service.illustration}.webp"
    alt="" width="600" height="400"${lazy ? ' loading="lazy"' : ''}>`;
}

gallery.innerHTML = featured.map(service => `
  <article class="card">
    <a class="service-art" data-service="${service.id}" href="?service=${service.id}" aria-label="Про послугу — ${service.name}">${picture(service, true)}</a>
    <div class="card-body">
      <h3>${service.name}</h3>
      <p>${service.summary}</p>
      <div class="price"><strong>${service.price} грн</strong><span>${service.minutes} хв</span></div>
      <div class="card-actions">
        <button class="button primary" data-book="${service.name}" aria-label="Записатися — ${service.name}">Записатися</button>
        <a class="text-link" data-service="${service.id}" href="?service=${service.id}" aria-label="Детальніше — ${service.name}">Детальніше</a>
      </div>
    </div>
  </article>`).join('');

document.querySelector('#catalog-list').innerHTML = catalog.map(([name, illustration, services]) => `
  <details>
    <summary><img src="${illustration}.webp" alt="" width="168" height="168" loading="lazy"><span>${name}</span><svg class="icon icon-down" aria-hidden="true" width="20" height="20"><use href="#down"/></svg></summary>
    <ul class="catalog-rows">${services.map(([title, price, minutes, note]) => `
      <li><span>${title}${minutes ? `<small>${minutes} хв</small>` : ''}${note ? `<small>${note}</small>` : ''}</span>
        <span>${price ? `${price} грн` : 'Уточнити'}</span>
        <button class="text-link" data-book="${title}" aria-label="Записатися — ${title}">Записатися</button></li>`).join('')}
    </ul>
  </details>`).join('');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function animateDisclosure(details) {
  const summary = details.querySelector('summary');
  let animation;

  summary.addEventListener('click', event => {
    if (reducedMotion.matches || !details.animate) return;
    event.preventDefault();
    const opening = !details.open || details.dataset.animating === 'closing';
    const from = details.getBoundingClientRect().height;
    animation?.cancel();

    // Keep the content rendered until the closing animation finishes.
    details.dataset.animating = opening ? 'opening' : 'closing';
    details.open = true;
    const expanded = details.getBoundingClientRect().height;
    const collapsed = expanded - details.clientHeight + summary.offsetHeight;
    const to = opening ? expanded : collapsed;
    animation = details.animate(
      [{ height: `${from}px` }, { height: `${to}px` }],
      { duration: 280, easing: 'cubic-bezier(.22, .72, .25, 1)' }
    );
    animation.onfinish = () => {
      details.open = opening;
      delete details.dataset.animating;
      animation = null;
    };
  });
}
document.querySelectorAll('details').forEach(animateDisclosure);

function showService() {
  const id = new URL(location.href).searchParams.get('service');
  const service = featured.find(item => item.id === id);
  if (!service) {
    if (panel.open) {
      panel.close();
      const returnTo = opener || gallery.querySelector(`[data-service="${currentService}"]`);
      requestAnimationFrame(() => {
        if (!panel.open && !booking.open) returnTo?.focus({preventScroll: true});
      });
      opener = undefined;
    }
    currentService = undefined;
    return;
  }
  if (service.id !== currentService) {
    panel.querySelector('.drawer-content').innerHTML = `
      <h2 id="detail-title">${service.name}</h2>
      ${picture(service)}
      <div class="price"><strong>${service.price} грн</strong><span>${service.minutes} хв</span></div>
      <p class="price-note">Вартість за прайсом. Час візиту узгодьте під час запису.</p>
      <p>${service.description}</p>
      <button class="button primary" data-book="${service.name}">Записатися</button>`;
    panel.scrollTop = 0;
    currentService = service.id;
  }
  if (!panel.open) panel.showModal();
}

function closeService() {
  if (history.state?.fromServiceList === currentService) {
    history.back();
  } else {
    history.replaceState(history.state, '', serviceUrl());
    showService();
  }
}

function openBooking(button) {
  const name = button.dataset.book;
  const isGift = button.hasAttribute('data-gift');
  booking.querySelector('#booking-title').textContent = isGift ? 'Подарунковий сертифікат' : 'Запишіться в Telegram або Viber';
  const selected = booking.querySelector('#booking-service');
  selected.textContent = isGift ? 'Оберіть, де написати Олександру про подарунок.' : name;
  selected.hidden = !selected.textContent;
  const subject = name ? `на послугу «${name}»` : 'на масаж';
  const draft = isGift
    ? 'Вітаю! Хочу подарувати сертифікат на масаж. Підкажіть, будь ласка, скільки він коштує і як його отримати?'
    : `Вітаю! Хочу записатися ${subject}. Підкажіть, будь ласка, коли є вільний час?`;
  booking.querySelector('#telegram').href = `https://t.me/+380675888896?text=${encodeURIComponent(draft)}`;
  booking.showModal();
}

document.addEventListener('click', event => {
  const detail = event.target.closest('[data-service]');
  const book = event.target.closest('[data-book]');
  if (detail && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) {
    event.preventDefault();
    opener = detail;
    const id = detail.dataset.service;
    history.pushState({fromServiceList: id}, '', serviceUrl(id));
    showService();
  } else if (book) {
    openBooking(book);
  }
});

panel.querySelector('.close').addEventListener('click', closeService);
panel.addEventListener('cancel', event => {
  event.preventDefault();
  closeService();
});
booking.querySelector('.close').addEventListener('click', () => booking.close());
window.addEventListener('popstate', () => {
  if (booking.open) booking.close();
  showService();
});
showService();

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
}

menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (navigation.contains(event.target) || !event.target.closest('.header')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.header')) setMenu(false);
});
window.matchMedia('(max-width: 880px)').addEventListener('change', () => setMenu(false));

function setupSlider(section) {
  const track = section.querySelector('.slider-track');
  const [previous, next] = section.querySelectorAll('.slide-button');
  function updateControls() {
    const bounds = track.getBoundingClientRect();
    const first = track.firstElementChild;
    const last = track.lastElementChild;
    previous.disabled = !first || first.getBoundingClientRect().left >= bounds.left - 1;
    next.disabled = !last || last.getBoundingClientRect().right <= bounds.right + 1;
  }
  function move(direction) {
    const bounds = track.getBoundingClientRect();
    const inset = parseFloat(getComputedStyle(track).paddingLeft);
    const positions = [...track.children].map(slide => {
      const rect = slide.getBoundingClientRect();
      const align = getComputedStyle(slide).scrollSnapAlign;
      if (align === 'center') return (rect.left + rect.right - bounds.left - bounds.right) / 2;
      if (align === 'end') return rect.right - bounds.right + inset;
      return rect.left - bounds.left - inset;
    });
    if (direction < 0) positions.reverse();
    const distance = positions.find(delta => delta * direction > 1);
    if (distance !== undefined) track.scrollBy({left: distance});
  }
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  track.addEventListener('scroll', updateControls, {passive: true});
  new ResizeObserver(updateControls).observe(track);
  new MutationObserver(updateControls).observe(track, {childList: true});
  updateControls();
}
document.querySelectorAll('[data-slider]').forEach(setupSlider);

const diplomaButton = document.querySelector('#diploma .open-photo');
const diplomaViewer = document.querySelector('#diploma-viewer');
const diplomaZoom = diplomaViewer.querySelector('.diploma-zoom');
const diplomaScroll = diplomaViewer.querySelector('.diploma-scroll');
diplomaButton.addEventListener('click', () => {
  if (!diplomaZoom.firstChild) diplomaZoom.append(diplomaButton.querySelector('img').cloneNode());
  diplomaZoom.setAttribute('aria-pressed', 'false');
  diplomaViewer.showModal();
  diplomaScroll.scrollTo(0, 0);
});
diplomaZoom.addEventListener('click', () => {
  const enlarge = diplomaZoom.getAttribute('aria-pressed') === 'false';
  diplomaZoom.setAttribute('aria-pressed', String(enlarge));
  diplomaScroll.scrollTo(
    (diplomaScroll.scrollWidth - diplomaScroll.clientWidth) / 2,
    (diplomaScroll.scrollHeight - diplomaScroll.clientHeight) / 2
  );
});
diplomaViewer.querySelector('.close').addEventListener('click', () => diplomaViewer.close());
diplomaViewer.addEventListener('click', event => {
  if (event.target === diplomaViewer) diplomaViewer.close();
});

const viewer = document.querySelector('#photo-viewer');
const photoButtons = [...document.querySelectorAll('#gallery-track .open-photo')];
const fullPhoto = viewer.querySelector('.full-photo');
let photoIndex = 0;

function displayPhoto(index) {
  photoIndex = (index + photoButtons.length) % photoButtons.length;
  const button = photoButtons[photoIndex];
  const thumbnail = button.querySelector('img');
  fullPhoto.src = thumbnail.currentSrc || thumbnail.src;
  fullPhoto.alt = thumbnail.alt;
  if (viewer.open && !reducedMotion.matches) {
    fullPhoto.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
  }
  viewer.querySelector('.photo-caption').textContent = button.parentElement.querySelector('figcaption').textContent;
  viewer.querySelector('.photo-position').textContent = `${photoIndex + 1} / ${photoButtons.length}`;
}

photoButtons.forEach((button, index) => button.addEventListener('click', () => {
  displayPhoto(index);
  viewer.showModal();
}));
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => {
  displayPhoto(photoIndex + Number(button.dataset.step));
}));
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    displayPhoto(photoIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
viewer.addEventListener('click', event => {
  if (event.target !== viewer) return;
  const rect = viewer.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
});
let swipeStart;
fullPhoto.addEventListener('touchstart', event => {
  swipeStart = event.touches.length === 1 ? event.touches[0] : null;
}, {passive: true});
fullPhoto.addEventListener('touchcancel', () => { swipeStart = null; });
fullPhoto.addEventListener('touchend', event => {
  if (!swipeStart) return;
  const dx = event.changedTouches[0].clientX - swipeStart.clientX;
  const dy = event.changedTouches[0].clientY - swipeStart.clientY;
  swipeStart = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) displayPhoto(photoIndex + (dx < 0 ? 1 : -1));
}, {passive: true});

const reviewDialog = document.querySelector('#review-dialog');
reviewDialog.querySelector('.close').addEventListener('click', () => reviewDialog.close());

function fillReview(card, review) {
  const date = review.created_at.slice(0, 10);
  const time = card.querySelector('time');
  time.dateTime = date;
  time.textContent = date.split('-').reverse().join('.');
  card.querySelector('strong').textContent = review.author_name.trim() || 'Клієнт Pokupon';
  card.querySelector('.review-rating').hidden = review.rating === 0;
  card.querySelector('.review-rating span').textContent = `${review.rating} із 5`;

  const quote = card.querySelector('blockquote');
  const content = review.content.trim();
  quote.textContent = `«${content}»`;
  if (content.length <= 210) return;

  const fullReview = card.cloneNode(true);
  const opening = content.slice(0, 190);
  const end = Math.max(opening.lastIndexOf('. '), opening.lastIndexOf('! '), opening.lastIndexOf('? '));
  const excerpt = end > 60 ? opening.slice(0, end + 1) : opening.replace(/\s*\S+$/, '') + '…';
  quote.textContent = `«${excerpt}»`;
  const expand = document.createElement('button');
  expand.className = 'text-link read-review';
  expand.textContent = 'Читати повністю';
  expand.setAttribute('aria-haspopup', 'dialog');
  expand.addEventListener('click', () => {
    reviewDialog.querySelector('.review-content').replaceChildren(fullReview);
    reviewDialog.showModal();
    reviewDialog.scrollTop = 0;
  });
  quote.after(expand);
}

async function loadPokuponReviews() {
  const grid = document.querySelector('#pokupon-reviews');
  try {
    const response = await fetch('https://api.pokupon.ua/v1/merchant_pages/60840/comments', {
      credentials: 'omit',
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return;

    const reviews = await response.json();
    if (!Array.isArray(reviews)) return;

    const publicReviews = reviews.filter(review =>
      review?.status === 'APPROVED' && review.visibility === 'ALL' &&
      review.parent_id === 0 && !review.merchant && !review.support &&
      typeof review.content === 'string' && review.content.trim() &&
      typeof review.author_name === 'string' &&
      typeof review.created_at === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(review.created_at) &&
      Number.isFinite(review.rating) && review.rating >= 0 && review.rating <= 5
    );
    publicReviews.sort((a, b) => b.created_at.localeCompare(a.created_at));
    const unique = new Map();
    for (const review of publicReviews) {
      const key = [review.author_name.trim(), review.content.trim()].join('\n');
      if (!unique.has(key)) unique.set(key, review);
    }

    if (unique.size === 0) return;
    const cardTemplate = grid.firstElementChild;
    const cards = [...unique.values()].map(review => {
      const card = cardTemplate.cloneNode(true);
      fillReview(card, review);
      return card;
    });
    grid.replaceChildren(...cards);
  } catch {
    // The HTML already contains the latest saved reviews.
  }
}

loadPokuponReviews();
