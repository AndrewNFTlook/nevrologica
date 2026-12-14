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
  enabled: false,
  until: '2026-12-31T23:59:59+02:00',
  services: ['back-massage', 'full-body-massage', 'cedar-barrel'],
  discount: 20,
};
const offerSection = document.querySelector('#offers');
if (monthlyOffers.enabled && new Date() <= new Date(monthlyOffers.until)) {
  document.querySelector('#offer-list').innerHTML = monthlyOffers.services.map(id => {
    const service = featured.find(item => item.id === id);
    const price = Math.round(service.price * (100 - monthlyOffers.discount) / 100);
    return `<article class="offer-card">
      <div class="offer-image"><img src="${service.illustration}.${service.extension || 'webp'}" alt="" width="600" height="400" loading="lazy"><span class="offer-discount">−${monthlyOffers.discount}%</span></div>
      <div class="offer-body"><h3>${service.name}</h3><p>${service.summary}</p>
        <div class="offer-prices"><del aria-label="Звичайна ціна">${service.price} грн</del><strong aria-label="Ціна зі знижкою">${price} грн</strong><span>${service.minutes} хв</span></div>
        <a class="text-link offer-details" href="?service=${service.id}" data-service="${service.id}">Склад процедури</a>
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
        "Масаж рук або ніг",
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
        "Без вартості п’явок. Медичні п’явки — від 55 грн/шт. Кількість та загальну суму узгодьте до процедури."
      ],
      [
        "Голкорефлексотерапія",
        400
      ]
    ]
  ]
];

// Include the four featured sessions in the price list without duplicating prices.
const [zones, methods, spa, physio, consultations] = catalog;
const featuredRow = ({ name, price, minutes }) => [name, price, minutes];
const [back, body, lymph, barrel] = featured.map(featuredRow);
const findPriceRow = (group, title) => group[2].find(([name]) => name === title);
const extraMassageRows = [
  findPriceRow(methods, 'Міофасціальний масаж'),
  findPriceRow(methods, 'Антицелюлітний масаж з обгортанням'),
];
const directions = [
  ['Масаж і мануальна реабілітація', 'oleksandr-osteopathic-session', [
    back,
    methods[2][0],
    findPriceRow(methods, 'Комплексний масаж спини'),
    body,
    lymph,
    findPriceRow(methods, 'Медовий масаж'),
    findPriceRow(methods, 'Ударно-динамічний масаж'),
    ...zones[2],
    ...extraMassageRows,
  ]],
  ['SPA-програми та кедрова бочка', spa[1], [barrel, ...spa[2]]],
  ['Спеціалізовані процедури й консультації', 'physiotherapy-session', [
    findPriceRow(consultations, 'Паравертебральна блокада RANC'),
    findPriceRow(consultations, 'Консультація реабілітолога'),
    findPriceRow(consultations, 'Консультація невропатолога'),
    findPriceRow(consultations, 'Виїзд додому в межах міста'),
    findPriceRow(consultations, 'Сеанс гірудотерапії'),
    findPriceRow(consultations, 'Сеанс апітерапії'),
    findPriceRow(methods, 'Стоун-терапія спини'),
    findPriceRow(consultations, 'Голкорефлексотерапія'),
    ...physio[2],
  ]],
];
const [spaName, spaPrice, spaMinutes, spaDetails] = spa[2].find(([name]) => name === 'Фітожар + масаж для одного');
const programExample = {
  id: 'fitozhar-massage', name: spaName, price: spaPrice, minutes: spaMinutes,
  illustration: spa[1], description: spaDetails,
};
programExample.officialName = spaName;
programExample.name = 'SPA-програма «Фітожар + масаж» (для одного)';
programExample.spa = true;
// Single-visit discount chosen with the owner's representative; regular price comes from the price list.
const spaSingleVisitOffer = { regularPrice: spaPrice, price: 1600 };
const spaMoney = value => new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 0 }).format(value) + ' грн';
const spaDiscount = Math.round((1 - spaSingleVisitOffer.price / spaSingleVisitOffer.regularPrice) * 100);
programExample.regularPrice = spaSingleVisitOffer.regularPrice;
programExample.price = spaSingleVisitOffer.price;
programExample.description = `Повний склад програми на 120 хвилин. Акційна ціна одного візиту — ${spaMoney(programExample.price)} замість ${spaMoney(programExample.regularPrice)}. Усі перелічені етапи входять у вартість; фіточаювання відбувається в межах програми.`;
const spaSpecial = document.querySelector('.spa-special');
spaSpecial.querySelector('.spa-special-price').innerHTML = `<del aria-label="Звичайна ціна">${spaMoney(programExample.regularPrice)}</del><strong aria-label="Акційна ціна">${spaMoney(programExample.price)}</strong><span>120 хв · 2 години</span>`;
spaSpecial.querySelector('.spa-special-saving').textContent = `Економія ${spaMoney(programExample.regularPrice - programExample.price)} за один візит`;
spaSpecial.querySelector('.spa-promo-percent').textContent = `−${spaDiscount}%`;
programExample.steps = [
  'Фітопаросауна в кедровій бочці — двічі по 15 хв (разом 30 хв).',
  'Скрабування тіла — 15 хв.',
  'Обгортання та термококон — 30 хв.',
  'Запашне фіточаювання.',
  'Міофасціальний масаж спини — 30 хв.',
  'Самурайський бамбуковий масаж — 15 хв.',
];
spa[2].find(([name]) => name === spaName)[3] = programExample.steps.join(' ');
const [osteoName, osteoPrice, osteoMinutes] = methods[2][0];
const [acupunctureName, acupuncturePrice] = consultations[2].find(([title]) => title === 'Голкорефлексотерапія');
const mainDirections = [
  {
    id: 'physiotherapy', name: 'Фізіотерапія', label: 'Апаратні процедури',
    illustration: 'physiotherapy-session',
    summary: 'Електрофорез, магнітотерапія, УВЧ та інші апаратні процедури.',
    tags: ['6 видів процедур', 'Окремі сеанси'],
    price: Math.min(...physio[2].map(([, price]) => price)),
    priceTo: Math.max(...physio[2].map(([, price]) => price)),
    description: 'Оберіть потрібну процедуру разом з Олександром. Перед записом обговоріть можливість її проведення, тривалість і підготовку. Усі варіанти та їхні ціни наведено нижче.',
    options: physio[2], group: true,
  },
  {
    id: 'osteopathic-massage', name: 'Остеопатичні практики', label: 'Робота з тілом',
    bookingName: osteoName, price: osteoPrice, minutes: osteoMinutes,
    illustration: 'oleksandr-osteopathic-session',
    summary: 'Суглобова гімнастика та робота зі спиною, шиєю, грудним відділом і животом.',
    tags: ['Кілька ділянок за сеанс', '120 хвилин'],
    description: 'У прайсі цей сеанс має назву «Новий американський остеопатичний масаж». Він включає пасивну суглобову гімнастику, масаж спини, шиї, грудного відділу та живота. Яким ділянкам приділити увагу, обговоріть з Олександром перед сеансом.',
  },
  {
    id: 'acupuncture', name: acupunctureName, displayName: 'Голко&shy;рефлексо&shy;терапія', label: 'Окремий напрям практики',
    price: acupuncturePrice, illustration: 'acupuncture-session',
    summary: 'Процедура з використанням тонких голок. Формат сеансу обговорюється до запису.',
    tags: ['Індивідуальний сеанс'],
    description: 'Для запису на голкорефлексотерапію спочатку зв’яжіться з Олександром. Обговоріть свій запит, можливість проведення процедури, її тривалість та підготовку.',
  },
  {
    id: 'cedar-spa', name: 'Фітобочка та SPA-програми', label: 'Комплексні візити',
    price: Math.min(barrel[1], ...spa[2].map(([, price]) => price)), from: true,
    illustration: 'spa-programs',
    summary: 'Кедрова фітобочка, обгортання, відпочинок у термококоні та поєднання тілесних практик.',
    tags: ['Для одного або двох', 'Програми до 3,5 години'],
    description: 'Оберіть окреме відвідування кедрової бочки або готову SPA-програму. У різних форматах поєднуються фітопаросауна, скраб, обгортання, відпочинок, масаж та остеопатичні техніки. Нижче наведені всі варіанти з прайсу.',
    options: [barrel, ...spa[2]], group: true,
  },
];
const previousDirections = [...mainDirections];
mainDirections.splice(0, mainDirections.length,
  { ...featured[0], name: 'Оздоровчий масаж спини та шиї', label: 'Масаж від реабілітолога', tags: ['40 хвилин'], cta: 'Записатися на масаж', description: 'Робота з м’язами спини, шиї та плечового поясу. Інтенсивність і ділянки уваги узгодьте з реабілітологом перед сеансом.', summary: 'Робота з напруженими м’язами спини й шиї. Інтенсивність підбирається індивідуально.' },
  { ...previousDirections[1], name: 'Остеопатичний масаж', cta: 'Обговорити сеанс', summary: 'М’які мануальні та масажні техніки, суглобова гімнастика й робота з кількома ділянками тіла.' },
  { ...programExample, name: 'Фітожар + масаж для одного', label: 'SPA-програма', tags: ['120 хвилин', 'Для одного'], cta: 'Забронювати SPA-програму', spa: true, summary: 'Фітопаросауна, обгортання, відпочинок у термококоні та масаж в одному відвідуванні.' },
  { id: 'body-massage', name: 'Антицелюлітний та лімфодренажний масаж', label: 'Два формати на вибір', illustration: 'lymphatic-detail', price: 1100, minutes: 60, tags: ['60 хвилин', '1100 грн за сеанс'], cta: 'Записатися на курс', summary: 'Пальцева робота з проблемними зонами або загальний лімфодренажний сеанс. Методика й формат узгоджуються окремо.', description: 'Антицелюлітний масаж з обгортанням і загальний лімфодренажний масаж — окремі послуги по 1100 грн за 60 хвилин. Можливість пальцевої методики без олії та кількість сеансів обговоріть з Олександром.', options: [methods[2][3], ['Лімфодренажний масаж',1100,60]] },
  { id: 'ranc', name: 'Процедура RANC', label: 'За попереднім обговоренням', illustration: 'oleksandr-consultation', price: 1200, minutes: 45, tags: ['45 хвилин'], cta: 'Поставити запитання', question: true, summary: 'Паравертебральна процедура. Показання, обмеження й можливість проведення необхідно обговорити до запису.', description: 'У прайсі послуга зазначена як паравертебральна блокада RANC. Це інвазивна процедура, що потребує попередньої оцінки показань, протипоказань і ризиків медичним фахівцем. Напишіть Олександру, щоб уточнити деталі та кваліфікацію виконавця.' },
  { id: 'gift-certificate', name: 'Подарунковий сертифікат', label: 'Подарунок близькій людині', gift: true, illustration: 'gift-certificate-illustration', tags: ['На послугу або суму'], cta: 'Оформити сертифікат', priceText: 'Суму обираєте ви', summary: 'Подаруйте час для відпочинку. Оберіть процедуру або суму та уточніть електронне чи паперове оформлення.', description: 'Напишіть Олександру, щоб обрати послугу або суму сертифіката й уточнити доступний формат оформлення та спосіб отримання.' }
);
mainDirections[0].officialName = featured[0].name;
mainDirections[1].officialName = osteoName;
mainDirections[4].officialName = 'Паравертебральна блокада RANC';
function bookingAttrs(service) {
  if (service.membership) return `data-membership data-draft="${service.draft}"`;
  return service.gift ? 'data-gift' : service.spa ? 'data-spa' : service.question ? 'data-question' : '';
}
function priceLabel(service) {
  if (service.priceText) return service.priceText;
  return `${service.from ? 'від ' : ''}${service.price}${service.priceTo ? '–' + service.priceTo : ''} грн`;
}
const count = directions.reduce((total, [, , rows]) => total + rows.length, 0);
document.querySelector('#service-count').textContent = `${count} послуги за напрямами. Відкрийте розділ, щоб переглянути ціни й тривалість.`;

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
  return `<img class="service-photo" src="${service.illustration}.${service.extension || 'webp'}"
    alt="" width="600" height="400"${lazy ? ' loading="lazy"' : ''}>`;
}

gallery.innerHTML = mainDirections.map(service => `
  <article class="direction-card">
    <a class="direction-art" data-service="${service.id}" href="?service=${service.id}" aria-label="Про напрям — ${service.name}">${picture(service, true)}</a>
    <div class="direction-body">
      <p class="direction-label">${service.label}</p>
      <h3>${service.displayName || service.name}</h3>
      <p>${service.summary}</p>
      <ul class="direction-tags">${service.tags.map(tag => `<li>${tag}</li>`).join('')}</ul>
      <div class="price">${service.regularPrice ? `<del class="service-regular-price">${spaMoney(service.regularPrice)}</del>` : ''}<strong>${priceLabel(service)}</strong></div>
      <div class="direction-actions">
        <a class="text-link" data-service="${service.id}" href="?service=${service.id}" aria-label="Детальніше — ${service.name}">Детальніше <svg class="icon" aria-hidden="true" width="18" height="18"><use href="#arrow"/></svg></a>
        <button class="button primary" data-book="${service.bookingName || service.name}" ${bookingAttrs(service)} aria-label="Записатися — ${service.name}">${service.cta || 'Записатися'}</button>
      </div>
    </div>
  </article>`).join('');

document.querySelector('#catalog-list').innerHTML = directions.map(([name, illustration, services]) => `
  <details>
    <summary><img src="${illustration}.webp" alt="" width="168" height="168" loading="lazy"><span>${name}<small>від ${Math.min(...services.map(([, price]) => price))} грн</small></span><svg class="icon icon-down" aria-hidden="true" width="20" height="20"><use href="#down"/></svg></summary>
    <ul class="catalog-rows">${services.map(([title, price, minutes, note]) => `
      <li><span>${title}${minutes ? `<small>${minutes} хв</small>` : ''}${note ? `<small>${note}</small>` : ''}</span>
        <span>${title === spaName ? `<del class="service-regular-price">${spaMoney(spaPrice)}</del><strong class="catalog-sale-price">${spaMoney(programExample.price)}</strong><small>−${spaDiscount}% · один візит</small>` : price ? `${price} грн` : 'Уточнити'}</span>
        <span class="catalog-row-actions"><a class="text-link" data-service="price-${directions.flatMap(([, , rows]) => rows).findIndex(row => row[0] === title)}" href="?service=price-${directions.flatMap(([, , rows]) => rows).findIndex(row => row[0] === title)}">Детальніше</a><button class="text-link" data-book="${title}" aria-label="Записатися — ${title}">Записатися</button></span></li>`).join('')}
    </ul>
  </details>`).join('');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const memberships = [
  {
    id: 'healthy-back', name: 'Курс «Здорова спина»', illustration: featured[0].illustration,
    minutes: featured[0].minutes, unitPrice: featured[0].price,
    variants: [{ sessions: 5, price: 4690 }, { sessions: 10, price: 8800, hit: true }],
    selected: 1,
  },
  {
    id: 'osteopathic-course', name: 'Курс «Остеопатична корекція»', illustration: 'oleksandr-osteopathic-session',
    minutes: osteoMinutes, unitPrice: osteoPrice,
    variants: [{ sessions: 5, price: 5100 }, { sessions: 10, price: 9600 }],
    selected: 0,
  },
  {
    id: 'phyto-course', name: 'SPA-абонемент «Фітооздоровлення»', illustration: featured[3].illustration,
    minutes: featured[3].minutes, unitPrice: featured[3].price,
    subtitle: 'Кедрова бочка, обгортання та відпочинок у термококоні.',
    variants: [{ sessions: 5, price: 4400 }], selected: 0,
  },
  {
    id: 'ranc-course', name: 'Курс процедур RANC', illustration: 'oleksandr-consultation',
    minutes: 45, unitPrice: findPriceRow(consultations, 'Паравертебральна блокада RANC')[1],
    subtitle: 'Доцільність курсу та кількість сеансів узгоджуються з медичним фахівцем.',
    variants: [{ sessions: 5, price: 5100 }], selected: 0,
  },
];
const membershipMoney = value => new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 0 }).format(value) + ' грн';
const membershipList = document.querySelector('#membership-list');
membershipList.innerHTML = memberships.map(course => `
  <article class="membership-card" data-course="${course.id}" aria-labelledby="course-${course.id}">
    <div class="membership-top">
      <img src="${course.illustration}.webp" width="120" height="120" alt="" loading="lazy">
      <div><p class="membership-duration">${course.minutes} хв за сеанс</p><h3 id="course-${course.id}">${course.name}</h3></div>
    </div>
    ${course.subtitle ? `<p class="membership-description">${course.subtitle}</p>` : ''}
    <fieldset class="membership-options">
      <legend>Кількість сеансів</legend>
      ${course.variants.map((variant, index) => `<label>
        <input type="radio" name="membership-${course.id}" value="${index}" ${index === course.selected ? 'checked' : ''}>
        <span>${variant.sessions} сеансів</span>
        ${variant.hit ? '<span class="membership-hit">Хіт продажів</span>' : ''}
      </label>`).join('')}
    </fieldset>
    <div class="membership-total" aria-live="polite" aria-atomic="true"></div>
    <a class="text-link membership-details" data-service="${course.id}" href="?service=${course.id}">Склад процедури <svg class="icon" aria-hidden="true" width="18" height="18"><use href="#arrow"/></svg></a>
    <button type="button" class="button primary membership-book" data-book data-membership aria-haspopup="dialog"><svg class="brand-icon" aria-hidden="true" width="24" height="24"><use href="#telegram-mark"/></svg><span>Забронювати абонемент</span><svg class="brand-icon" aria-hidden="true" width="24" height="24"><use href="#viber-mark"/></svg></button>
  </article>`).join('');

function updateMembership(card, course) {
  const selected = course.variants[Number(card.querySelector('input:checked').value)];
  const regularPrice = course.unitPrice * selected.sessions;
  const total = card.querySelector('.membership-total');
  total.innerHTML = `<p>Вартість за ${selected.sessions} сеансів</p>
    <div><del aria-label="Звичайна вартість">${membershipMoney(regularPrice)}</del><strong aria-label="Вартість абонемента">${membershipMoney(selected.price)}</strong></div>
    <span class="membership-saving">Економія ${membershipMoney(regularPrice - selected.price)}</span>`;
  const bookingLink = card.querySelector('.membership-book');
  const text = `Доброго дня, Олександре! Хочу забронювати абонемент на ${course.name}, ${selected.sessions} сеансів. Підкажіть деталі.`;
  bookingLink.dataset.book = `${course.name}, ${selected.sessions} сеансів`;
  bookingLink.dataset.draft = text;
  bookingLink.setAttribute('aria-label', `Забронювати абонемент — ${course.name}, ${selected.sessions} сеансів`);
}
memberships.forEach(course => {
  const card = membershipList.querySelector(`[data-course="${course.id}"]`);
  updateMembership(card, course);
  card.querySelector('fieldset').addEventListener('change', () => updateMembership(card, course));
});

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

function resolveService(id) {
  if (id === 'hirudotherapy') return {
    id, name: 'Гірудотерапія', officialName: 'Сеанс гірудотерапії', price: 650, minutes: 60,
    illustration: 'hirudotherapy',
    description: 'Сеанс із застосуванням медичних п’явок. Кількість підбирається індивідуально на консультації. Медичні п’явки оплачуються окремо — від 55 грн за штуку. Загальна сума узгоджується до процедури.',
  };
  const course = memberships.find(item => item.id === id);
  if (course) {
    const card = membershipList.querySelector(`[data-course="${id}"]`);
    const selected = course.variants[Number(card.querySelector('input:checked').value)];
    const unit = course.id === 'healthy-back' ? featured[0]
      : course.id === 'osteopathic-course' ? previousDirections[1]
      : course.id === 'phyto-course' ? featured[3] : mainDirections.find(item => item.id === 'ranc');
    return { ...unit, id, name: course.name, officialName: unit.officialName || unit.bookingName || unit.name,
      illustration: course.illustration, price: selected.price, membership: true,
      minutes: course.minutes, options: undefined,
      courseNote: `${selected.sessions} сеансів по ${course.minutes} хв. Ціна вказана за весь абонемент. Графік візитів та умови використання узгоджуються до оплати.`,
      draft: `Доброго дня, Олександре! Хочу забронювати абонемент на ${course.name}, ${selected.sessions} сеансів. Підкажіть деталі.`,
      cta: 'Забронювати абонемент',
    };
  }
  if (id?.startsWith('price-')) {
    const row = directions.flatMap(([, , rows]) => rows)[Number(id.slice(6))];
    if (!row) return;
    const [name, price, minutes, note] = row;
    const source = [programExample, ...featured, ...previousDirections, ...mainDirections].find(item => item.name === name || item.bookingName === name || item.officialName === name);
    const group = directions.find(([, , rows]) => rows.includes(row));
    return { ...source, id, name, officialName: name, price: name === spaName ? programExample.price : price, minutes, options: undefined,
      illustration: source?.illustration || group[1],
      description: name === spaName ? programExample.description : note || source?.description || 'Послуга за прайсом Nevrologica. Точний склад, послідовність та підготовку до цього сеансу уточніть в Олександра перед записом.',
    };
  }
  return [programExample, ...mainDirections, ...previousDirections, ...featured].find(item => item.id === id);
}

function showService() {
  const id = new URL(location.href).searchParams.get('service');
  const service = resolveService(id);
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
      <p class="official-service-name">Назва за прайсом: ${service.officialName || service.bookingName || service.name}</p>
      ${picture(service)}
      <div class="price">${service.regularPrice ? `<del class="service-regular-price">${spaMoney(service.regularPrice)}</del>` : ''}<strong>${priceLabel(service)}</strong>${service.minutes ? `<span>${service.minutes} хв</span>` : ''}</div>
      <p>${service.description}</p>
      ${service.courseNote ? `<p class="course-inclusions">${service.courseNote}</p>` : ''}
      ${service.steps ? `<h3 class="procedure-steps-title">Склад процедури</h3><ol class="procedure-steps">${service.steps.map(step => `<li>${step}</li>`).join('')}</ol>` : ''}
      ${service.options ? `<ul class="direction-options">${service.options.map(([name, price, minutes, note]) => `
        <li><div><h3>${name}</h3>${minutes ? `<span>${minutes} хв</span>` : ''}${note ? `<p>${note}</p>` : ''}</div>
          <div class="direction-option-action"><strong>${price} грн</strong><button class="text-link" data-book="${name}">Записатися</button></div></li>`).join('')}</ul>` : ''}
      <button class="button primary" data-book="${service.bookingName || service.name}" ${bookingAttrs(service)}>${service.cta || (service.spa ? 'Забронювати SPA-програму' : service.group ? 'Обговорити варіанти' : 'Записатися')}</button>`;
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

const beeProducts = [
  { name: 'Мед соняшниковий', price: '400 грн', image: 'sunflower-honey' },
  { name: 'Настоянка прополісу', price: '250 грн', image: 'propolis-tincture' },
  { name: 'Настоянка бджолиного подмору', price: '250 грн', image: 'bee-podmor-tincture' },
  { name: 'Настоянка воскової молі', price: '250 грн', image: 'wax-moth-tincture' },
  { name: 'Трутневий гомогенат', detail: 'Натуральний', price: '900 грн', unit: '/ 0,5 л', image: 'drone-homogenate' },
  { name: 'Перга бджолина', detail: 'Бджолиний хліб', price: '2 300 грн', unit: '/ 1 кг', image: 'bee-pollen-bread' },
  { name: 'Прополіс натуральний', price: 'Ціна за запитом', image: 'raw-propolis' },
];
document.querySelector('#bee-product-list').innerHTML = beeProducts.map((product, index) => `
  <article class="bee-card${index === 0 ? ' bee-card-lead' : ''}">
    <img src="${product.image}.webp" alt="Ілюстрація — ${product.name}" width="600" height="600" loading="lazy">
    <div class="bee-card-copy"><h3>${product.name}</h3>${product.detail ? `<p>${product.detail}</p>` : ''}
      <div class="bee-price"><strong>${product.price}</strong>${product.unit ? `<span>${product.unit}</span>` : ''}</div>
      <button class="button primary" data-book="${product.name}" data-product aria-haspopup="dialog"><svg class="brand-icon" aria-hidden="true" width="20" height="20"><use href="#telegram-mark"/></svg>Замовити<svg class="brand-icon" aria-hidden="true" width="20" height="20"><use href="#viber-mark"/></svg></button>
    </div>
  </article>`).join('');

function openBooking(button) {
  const name = button.dataset.book;
  const isGift = button.hasAttribute('data-gift');
  const isProgram = button.hasAttribute('data-program');
  const isVisit = button.hasAttribute('data-visit');
  const isMembership = button.hasAttribute('data-membership');
  booking.querySelector('#booking-title').textContent = isGift ? 'Подарунковий сертифікат'
    : isMembership ? 'Забронювати абонемент'
    : isProgram ? 'Обговорити програму' : isVisit ? 'Обговорити візит' : 'Запишіться в Telegram або Viber';
  const selected = booking.querySelector('#booking-service');
  selected.textContent = name || 'Оберіть, де написати Олександру.';
  selected.hidden = !selected.textContent;
  let draft = 'Доброго дня, Олександре! Хочу записатися на оздоровчий масаж. Підкажіть, які є вільні віконця на найближчі дні?';
  if (isGift) draft = 'Доброго дня, Олександре! Хочу оформити подарунковий сертифікат. Підкажіть варіанти.';
  else if (isProgram) draft = 'Вітаю, Олександре! Хочу підібрати програму відновлення. Чи можемо обговорити процедури, тривалість і вартість?';
  else if (isVisit) draft = 'Доброго дня, Олександре! Хочу записатися на оздоровчий масаж. Підкажіть, які є вільні віконця на найближчі дні?';
  else if (button.hasAttribute('data-spa')) draft = 'Доброго дня, Олександре! Хочу записатися на SPA-програму «Фітожар + масаж» (120 хв). Підкажіть вільні віконця.';
  else if (button.hasAttribute('data-question')) draft = 'Доброго дня, Олександре! Хочу поставити запитання про процедуру RANC, її показання, ризики та кваліфікацію виконавця.';
  else if (name) draft = `Вітаю! Хочу записатися на послугу «${name}». Підкажіть, будь ласка, коли є вільний час?`;
  if (button.hasAttribute('data-product')) {
    draft = `Доброго дня, Олександре! Хочу замовити ${name}. Підкажіть наявність та як забрати.`;
    booking.querySelector('#booking-title').textContent = 'Замовити продукцію';
  }
  if (button.hasAttribute('data-hirudo') || name === 'Сеанс гірудотерапії' || name === 'Гірудотерапія') {
    draft = 'Доброго дня, Олександре! Хочу дізнатися детальніше про гірудотерапію та записатися на сеанс.';
  }
  if (button.dataset.draft) draft = button.dataset.draft;
  booking.querySelector('#booking-draft').textContent = draft;
  booking.querySelector('#telegram').href = `https://t.me/+380675888896?text=${encodeURIComponent(draft)}`;
  booking.querySelector('.viber').href = `viber://forward?text=${encodeURIComponent(draft)}`;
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
    event.preventDefault();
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

