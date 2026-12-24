const icons = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/>',
  heart: '<path d="M20 5c-3-3-6-2-8 1-2-3-5-4-8-1-5 5 3 12 8 16 5-4 13-11 8-16z"/>',
  bowl: '<path d="M3 11h18l-2 7q-7 4-14 0zM4 8q8-4 16 0"/>',
  shield: '<path d="M12 2 4 5v7q1 6 8 10 7-4 8-10V5z"/><path d="m8 12 3 3 5-6"/>',
  camera: '<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 2v6m10-6v6M3 10h18m-13 5h3"/>',
  home: '<path d="m2 11 10-9 10 9M5 10v11h14V10m-10 11v-7h6v7"/>',
  spark: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
  phone: '<path d="M5 3h4l2 5-3 2q2 5 6 7l2-3 5 2v4q-1 2-4 1Q4 17 3 7q0-3 2-4z"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  mail: '<rect x="2" y="5" width="20" height="15" rx="3"/><path d="m3 7 9 7 9-7"/>',
  sliders:
    '<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/>',
};
const icon = (name, cls = '') =>
  /* HTML */ `<svg
    class="icon ${cls}"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    ${icons[name] || icons.spark}
  </svg>`;
const pawIcon = (color = '#1FB5A8') =>
  /* HTML */ `<svg class="paw-icon" viewBox="0 0 48 44" aria-hidden="true">
    ${paw(2, 2, 1, color)}
  </svg>`;
const pages = [
  ['index.html', 'Home'],
  ['services.html', 'Services'],
  ['pricing.html', 'Packs & Pricing'],
  ['about.html', 'About & Safety'],
  ['gallery.html', 'Gallery'],
];
const page = location.pathname.split('/').pop() || 'index.html';
const brand = () =>
  /* HTML */ `<a class="brand" href="index.html" aria-label="PetCare home"
    ><span class="brand-mark"
      ><svg viewBox="0 0 50 48" aria-hidden="true">${paw(3, 5, 0.95, '#FFF8EC')}</svg></span
    ><span>PetCare<span class="brand-dot">.</span></span></a
  >`;
const button = (label, href = 'book.html', style = 'primary', symbol = 'arrow') =>
  /* HTML */ `<a class="btn btn-${style}" href="${href}">${label}${symbol ? icon(symbol) : ''}</a>`;
const header = () =>
  /* HTML */ `<a href="#main" class="skip">Skip to content</a>
    <header class="site-header">
      <div class="nav-wrap">
        ${brand()}<button
          class="menu-toggle"
          aria-expanded="false"
          aria-controls="site-nav"
          aria-label="Open navigation"
        >
          ${icon('menu')}
        </button>
        <nav id="site-nav" aria-label="Main navigation">
          ${pages.map(([url, label]) => /* HTML */ `<a href="${url}" ${page === url ? 'aria-current="page"' : ''}>${label}</a>`).join('')}<span
            class="mobile-book"
            >${button('Book Free Trial')}</span
          >
        </nav>
        <div class="desktop-book">${button('Book Free Trial', 'book.html', 'primary', '')}</div>
      </div>
    </header>`;
const footer = () =>
  /* HTML */ `<footer class="site-footer">
    <div class="wrap footer-grid">
      <div>
        ${brand()}
        <p>Weekday pet daycare for dogs and cats in Johar Town, Lahore.</p>
        <p class="footer-note">Student project demo. Contact details are samples.</p>
      </div>
      <div>
        <h3>Explore</h3>
        <div class="footer-links">
          ${pages.map(([u, l]) => /* HTML */ `<a href="${u}">${l}</a>`).join('')}<a href="book.html"
            >Book Free Trial</a
          >
        </div>
      </div>
      <div>
        <h3>Find us</h3>
        <p>
          Shop No. 14, First Floor, Al-Noor Commercial Plaza, Main Boulevard, Johar Town, Lahore.
        </p>
        <p>
          Phone/WhatsApp 0300-0004826<br />Email
          <a href="mailto:hello@petcarelahore.example">hello@petcarelahore.example</a>
        </p>
      </div>
      <div>
        <h3>Opening hours</h3>
        <p>Monday to Friday, 8 AM to 6 PM.</p>
        <p>Opening 1 February 2027.<br />Message us by 22 January 2027.</p>
      </div>
    </div>
    <div class="wrap footer-bottom">© PetCare · Lahore <span>Made for happy paws.</span></div>
  </footer>`;
const heading = (eyebrow, title, desc = '') =>
  /* HTML */ `<div class="section-heading">
    <span class="eyebrow">${icon('spark')}${eyebrow}</span>
    <h2>${title}</h2>
    ${desc ? /* HTML */ `<p>${desc}</p>` : ''}
  </div>`;
const pageIntro = (tag, title, desc) =>
  /* HTML */ `<section class="page-intro">
    <div class="wrap">
      <span class="eyebrow">${icon('spark')}${tag}</span>
      <h1>${title}</h1>
      <p>${desc}</p>
    </div>
  </section>`;
const services = [
  [
    'play',
    'Daycare & play',
    'Supervised play, walks and downtime help pets enjoy a balanced weekday.',
  ],
  [
    'feeding',
    'Personalized feeding',
    'We follow your feeding instructions and keep meals on your pet’s schedule.',
  ],
  [
    'photo',
    'Daily photo updates',
    'Get a WhatsApp photo update so you can see how your pet spent the day.',
  ],
  [
    'bath',
    'Bathing & grooming',
    'Booked care includes baths, grooming, nail trimming and ear care.',
  ],
  [
    'training',
    'Basic training',
    'Gentle practice builds everyday skills with a progress note for owners.',
  ],
  ['food', 'Monthly food plan', 'Choose a monthly food plan suited to your pet’s size and diet.'],
  [
    'vet',
    'Visiting vet care',
    'A licensed visiting vet provides booked health checks and preventive care.',
  ],
];
const serviceCard = ([art, title, desc], i = 0) =>
  /* HTML */ `<article class="service-card card">
    <div class="card-art">
      ${art === 'camera' ? /* HTML */ `<div class="simple-art pink-art">${icon('camera')}${pawIcon('#FFAFCC')}</div>` : art === 'food' ? scene('food') : scene(art)}
    </div>
    <div class="card-body">
      <h3>${title}</h3>
      <p>${desc}</p>
    </div>
  </article>`;
const cta = () =>
  /* HTML */ `<section class="cta-section">
    <div class="wrap cta-box">
      <div class="cta-paw">${paw(0, 0, 1.5, '#72D1C4')}</div>
      <div>
        <span class="eyebrow">READY FOR A VISIT?</span>
        <h2>Let’s make their weekdays happier.</h2>
        <p>Explore PetCare with a free trial day in Johar Town.</p>
      </div>
      ${button('Book Free Trial')}
    </div>
  </section>`;
const problems = [
  ['home', 'Left alone & bored', 'Long weekdays can leave pets without enough play or company.'],
  ['bowl', 'Meals missed', 'Busy schedules can make regular feeding difficult.'],
  [
    'shield',
    'No trusted check-in',
    'It’s hard to focus when nobody reliable can check on your pet.',
  ],
  ['calendar', 'Too many trips', 'Daycare, grooming and health visits can mean separate journeys.'],
];
const home = () =>
  /* HTML */ `<section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <span class="eyebrow hero-label">${pawIcon('#168D83')} WEEKDAY PET DAYCARE</span>
          <h1>Your Pets Deserve Love, Even When <span class="hero-emphasis">You’re Busy!</span></h1>
          <p>Weekday daycare for dogs and cats in Johar Town, Lahore</p>
          <div class="actions">
            ${button('Book Free Trial')}${button('See Packs', 'pricing.html', 'secondary', '')}
          </div>
        </div>
        <div class="hero-art">${scene('hero')}</div>
      </div>
      <div class="hero-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 35" preserveAspectRatio="none">
          <path d="M0 20Q180 0 360 17t360 0 360 0 360 0v18H0z" fill="#E3F5ED" />
        </svg>
      </div>
    </section>
    <div class="info-band">
      <div class="wrap band-grid">
        <div>
          <span class="band-icon">${icon('calendar')}</span
          ><span><strong>Monday to Friday</strong><small>Weekday daycare</small></span>
        </div>
        <div>
          <span class="band-icon">${icon('clock')}</span
          ><span><strong>8 AM to 6 PM</strong><small>Daytime care</small></span>
        </div>
        <div>
          <span class="band-icon">${icon('pin')}</span
          ><span><strong>Johar Town, Lahore</strong><small>Opening 1 February 2027</small></span>
        </div>
      </div>
    </div>
    <section class="section problems">
      <div class="wrap">
        ${heading('THE EVERYDAY CHALLENGE', 'Busy day? We understand.', 'Pet parents have a lot to juggle. We’re here to help with the everyday care.')}
        <div class="problem-grid">
          ${problems
            .map(
              ([ic, t, d], i) =>
                /* HTML */ `<article class="problem-card card tone-${i}">
                  <span class="problem-icon">${icon(ic)}</span>
                  <h3>${t}</h3>
                  <p>${d}</p>
                </article>`,
            )
            .join('')}
        </div>
      </div>
    </section>
    <section class="section mint">
      <div class="wrap">
        <div class="heading-row">
          ${heading('WHAT WE DO', 'Care for their whole day.', 'From play to practical care, find the right support for your pet.')}${button('All Services', 'services.html', 'secondary')}
        </div>
        <div class="service-grid">
          ${[services[0], services[3], services[6]].map(serviceCard).join('')}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="wrap">
        ${heading('GETTING STARTED', 'How it works', 'Four simple steps to get your pet ready for PetCare.')}
        <div class="steps">
          ${[
            ['Send a pet profile', 'Tell us about your pet, their routine and care needs.'],
            ['Show vaccination proof', 'Bring up-to-date vaccination records before daycare.'],
            ['Enjoy a free trial day', 'Let your pet explore the space and meet the care team.'],
            ['Choose a pack', 'Pick the monthly care pack that suits your pet.'],
          ]
            .map(
              ([t, d], i) =>
                /* HTML */ `<article>
                  <span class="step-num">0${i + 1}</span>
                  <h3>${t}</h3>
                  <p>${d}</p>
                </article>`,
            )
            .join('')}
        </div>
      </div>
    </section>
    ${cta()}`;
const servicesPage =
  () => `${pageIntro('OUR SERVICES', 'A full day of pet care.', 'A weekday routine with play, meals, updates and optional booked care for dogs and cats.')}<section class="section"><div class="wrap"><div class="service-grid">${services.map(serviceCard).join('')}</div></div></section>
<section class="section mint"><div class="wrap">${heading('DAILY ROUTINE', 'A day at PetCare', 'A typical weekday, with activities adjusted to each pet’s needs.')}<div class="timeline">${[
    ['Morning arrival', 'Arrival, entry health check and breakfast.'],
    ['Late morning', 'Supervised play and walks.'],
    ['Midday', 'Lunch followed by quiet rest time.'],
    ['Afternoon', 'Grooming, training or a visiting vet appointment if booked.'],
    ['Evening', 'A photo update and pickup before closing.'],
  ]
    .map(
      ([t, d], i) =>
        /* HTML */ `<article>
          <span class="timeline-num">${i + 1}</span>
          <div>
            <h3>${t}</h3>
            <p>${d}</p>
          </div>
        </article>`,
    )
    .join('')}</div></div></section>${cta()}`;
const packs = [
  [
    'Basic Paws',
    '14,000',
    ['Daycare', 'Feeding', 'Daily photo update', 'Pet profile', 'Entry health check'],
  ],
  ['Spa Paws', '19,000', ['Everything in Basic', '4 baths and grooming', 'Nail and ear care']],
  ['Healthy Paws', '18,500', ['Everything in Basic', 'Monthly food plan', 'Health plan']],
  ['Smart Paws', '20,000', ['Everything in Basic', '4 training sessions', 'Progress note']],
  ['Complete Paws', '35,000', ['Everything in the packs above', 'Monthly pickup and drop']],
];
const single = [
  ['Day drop-in (if space is available)', 'Rs 1,500'],
  ['Bath and grooming', 'Rs 1,500'],
  ['Nail and ear care', 'Rs 800'],
  ['Training session', 'Rs 2,000'],
  ['Monthly food plan · cat or small dog', 'Rs 4,000'],
  ['Monthly food plan · medium dog', 'Rs 7,000'],
  ['Monthly food plan · large dog', 'Rs 10,000'],
  ['Monthly health plan', 'Rs 1,300'],
  ['Checkup', 'Rs 1,500'],
  ['Vaccination · per dose', 'Rs 2,500'],
  ['Deworming', 'Rs 800'],
  ['Flea and tick treatment', 'Rs 1,000'],
  ['Monthly pickup and drop', 'Rs 4,000'],
];
const comparison = [
  ['Daycare, feeding, photo update, profile & entry check', 1, 1, 1, 1, 1],
  ['Baths & grooming (4), nail & ear care', 0, 1, 0, 0, 1],
  ['Food & health plan', 0, 0, 1, 0, 1],
  ['Training (4) & progress note', 0, 0, 0, 1, 1],
  ['Pickup & drop', 0, 0, 0, 0, 1],
];
const pricePage =
  () => `${pageIntro('PACKS & PRICING', 'Find your pet’s pack.', 'Monthly options for everyday daycare and extra care. Prices are in Pakistani rupees.')}<section class="section"><div class="wrap"><div class="pack-grid">${packs
    .map(
      ([name, price, features], i) =>
        /* HTML */ `<article class="pack-card card ${i === 4 ? 'best' : ''}">
          ${i === 4 ? '<span class="best-label">Best Value</span>' : ''}<span class="pack-paw"
            >${pawIcon(['#1FB5A8', '#FF7A59', '#D99515', '#D56996', '#1FB5A8'][i])}</span
          >
          <h3>${name}</h3>
          <p class="price">Rs ${price}<small> / month</small></p>
          <ul>
            ${features.map((f) => /* HTML */ `<li>${icon('check')}${f}</li>`).join('')}
          </ul>
          ${button('Choose Pack', 'book.html?pack=' + encodeURIComponent(name), i === 4 ? 'primary' : 'secondary', 'arrow')}
        </article>`,
    )
    .join('')}</div></div></section>
<section class="section mint"><div class="wrap">${heading('SIDE BY SIDE', 'Compare packs')}<div class="table-scroll" tabindex="0" role="region" aria-label="Pack comparison table"><table class="compare-table"><thead><tr><th>Included care</th>${packs.map((p) => /* HTML */ `<th>${p[0]}</th>`).join('')}</tr></thead><tbody>${comparison
    .map(
      (row) =>
        /* HTML */ `<tr>
          <th scope="row">${row[0]}</th>
          ${row
            .slice(1)
            .map(
              (v, i) =>
                /* HTML */ `<td data-label="${packs[i][0]}">
                  ${v ? '<span aria-label="Included">✓</span>' : '<span aria-label="Not included">—</span>'}
                </td>`,
            )
            .join('')}
        </tr>`,
    )
    .join('')}</tbody></table></div></div></section>
<section class="section"><div class="wrap split"><div>${heading('À LA CARTE', 'Single services', 'Available separately when applicable.')}<div class="table-scroll"><table><thead><tr><th>Service</th><th>Price</th></tr></thead><tbody>${single
    .map(
      ([s, p]) =>
        /* HTML */ `<tr>
          <th scope="row">${s}</th>
          <td>${p}</td>
        </tr>`,
    )
    .join(
      '',
    )}</tbody></table></div></div><aside class="notes card"><h3>Good to know</h3><ul><li>Large dogs pay Rs 4,500 extra on packs with food.</li><li>Get 10% off for a second pet.</li><li>There is a one-month minimum. You can upgrade any time.</li><li>Without a food plan, owners bring meals.</li><li>Medical treatment and hospital fees are extra.</li><li>The health plan covers a checkup every 3 months, a yearly vaccine schedule, deworming, flea control and 10% off treatment.</li><li>Pickup and drop are available within the service area only.</li></ul></aside></div></section>${cta()}`;

const avatarBackHair = [
  /* HTML */ `<path d="M86 84q-8-26 7-43 11-15 36-16 31-2 45 20 10 17 0 40z" fill="#34304A" />`,
  /* HTML */ `<path d="M81 79q-5-52 49-56 53 1 49 57l-5 42H85z" fill="#34304A" />`,
];
const avatarFrontHair = [
  /* HTML */ `<path
      d="M89 79l2-23q5-18 22-23l-3 11 20-13-2 13 20-8 17 11q10 11 8 29l-8-8-4-12q-20 15-50 10l-14 5z"
      fill="#34304A"
    /><path d="M91 82q-10-6-10 7 0 12 12 13m76-20q10-6 10 7 0 12-12 13" fill="#D99E73" />`,
  /* HTML */ `<path d="M88 76q11-8 20-27 18 23 63 24-4-41-41-43-42 0-42 46z" fill="#34304A" />`,
];
const avatar = (i) =>
  /* HTML */ `<svg
    viewBox="0 0 260 180"
    role="img"
    aria-label="Illustrated team avatar"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="260" height="180" rx="22" fill="${['#BCE9DD', '#FFD7DF', '#FFE3A2'][i]}" />
    <g stroke="#1B2340" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M62 180q4-39 44-45h48q38 5 45 45" fill="${['#1FB5A8', '#FF7A59', '#D89CD4'][i]}" />
      <path d="M112 117v26q18 19 36 0v-27" fill="#C88B61" />
      ${avatarBackHair[i === 0 ? 0 : 1]}
      <path
        d="M90 75q1-34 40-37 39 2 42 36l-4 28q-6 33-38 36-33-4-39-35z"
        fill="${['#D99E73', '#C78B65', '#DBA477'][i]}"
      />
      ${avatarFrontHair[i === 0 ? 0 : 1]}
      <path d="M105 87h1m47 0h1" stroke-width="7" />
      <path d="M118 110q12 12 24 0" fill="none" />
      <path d="M107 140l22 19 23-19" fill="none" />
    </g>
  </svg>`;
const team = [
  ['Muhammad Arham', 'Daily care, safety, scheduling and training'],
  ['Faryal Wajiha', 'Bookings, customer service and payments'],
  ['Eshal Rashid', 'Updates, marketing and vet coordination'],
];
const safety = [
  [
    'shield',
    'Vaccination proof',
    'Up-to-date vaccination records are required before a pet attends.',
  ],
  ['heart', 'Separate spaces', 'Dogs and cats are kept separate, as are small and large dogs.'],
  ['home', 'Caregiver ratio', 'Each caregiver looks after a maximum of four pets.'],
  ['spark', 'Suitability', 'Aggressive or very sick pets cannot attend daycare.'],
  ['camera', 'On-site safety', 'First aid, a fire safety plan and CCTV support a safer space.'],
  [
    'phone',
    'Emergencies',
    'We call the owner and vet. Serious cases go to a partner animal hospital.',
  ],
];
const faqs = [
  [
    'How does the free trial work?',
    'The free trial lets your pet experience a daycare day before you choose a monthly pack. Complete the trial form and have vaccination proof ready. This website is a demo and does not send bookings.',
  ],
  [
    'What vaccination proof do I need?',
    'Bring your pet’s current vaccination records before their first daycare visit.',
  ],
  [
    'Should I bring food?',
    'Please bring your pet’s meals and feeding instructions unless your pack includes a food plan.',
  ],
  [
    'Do you offer overnight stays?',
    'No. PetCare is a weekday daycare and closes at 6 PM. Overnight stays are not offered.',
  ],
  [
    'Is pickup and drop available?',
    'Monthly pickup and drop is available within the service area only. It is included in Complete Paws or available as a single service.',
  ],
  [
    'Are medical fees included?',
    'Medical treatment and hospital fees are extra. The health plan includes a checkup every 3 months, a yearly vaccine schedule, deworming, flea control and 10% off treatment.',
  ],
];
const aboutPage =
  () => `${pageIntro('ABOUT & SAFETY', 'A caring place for every paw.', 'Our mission is to make pet ownership easier and stress-free for families in Lahore.')}
<section class="section"><div class="wrap">${heading('THE TEAM', 'Meet the PetCare team', 'We are BSCS students at the University of Central Punjab.')}<div class="team-grid">${team
    .map(
      ([n, r], i) =>
        /* HTML */ `<article class="card team-card">
          ${avatar(i)}
          <div class="card-body">
            <h3>${n}</h3>
            <p>${r}</p>
            <small>BSCS · University of Central Punjab</small>
          </div>
        </article>`,
    )
    .join('')}</div></div></section>
<section class="section mint"><div class="wrap">${heading('OUR SAFETY PRACTICES', 'Care with clear safeguards.')}<div class="safety-grid">${safety
    .map(
      ([ic, t, d]) =>
        /* HTML */ `<article class="card safety-card">
          <span class="problem-icon">${icon(ic)}</span>
          <h3>${t}</h3>
          <p>${d}</p>
        </article>`,
    )
    .join('')}</div></div></section>
<section class="section"><div class="wrap faq-wrap">${heading('COMMON QUESTIONS', 'Frequently asked questions')}<div class="faq-list">${faqs
    .map(
      ([q, a]) =>
        /* HTML */ `<details>
          <summary>${q}<span aria-hidden="true">+</span></summary>
          <p>${a}</p>
        </details>`,
    )
    .join('')}</div></div></section>${cta()}`;
const galleryItems = [
  ['play', 'Dog at play', 'Dogs'],
  ['bath', 'Bath time', 'Dogs'],
  ['feeding', 'Mealtime for a cat', 'Cats'],
  ['training', 'Training time', 'Dogs'],
  ['vet', 'A friendly vet check', 'Dogs'],
  ['sleep', 'A cozy cat nap', 'Cats'],
  ['wave', 'A friendly hello', 'Both'],
  ['assets/golden-retriever.jpg', 'Golden retriever portrait', 'Dogs'],
  ['assets/dog.jpg', 'Corgi puppy portrait', 'Dogs'],
  ['assets/cat.jpg', 'Ginger cat portrait', 'Cats'],
  ['assets/kitten.jpg', 'Black and white cat portrait', 'Cats'],
];
const galleryPage =
  () => `${pageIntro('PET GALLERY', 'A gallery full of paws.', 'Explore original PetCare illustrations and pet photographs.')}<section class="section"><div class="wrap"><div class="filters" role="group" aria-label="Filter gallery">${['All', 'Dogs', 'Cats'].map((f, i) => /* HTML */ `<button type="button" data-filter="${f}" aria-pressed="${i === 0}">${f}</button>`).join('')}</div>
<div class="gallery-grid">${galleryItems.map(([src, label, kind], i) => /* HTML */ `<button class="gallery-item card" type="button" data-index="${i}" data-kind="${kind}" aria-label="Open ${label}">${src.startsWith('assets/') ? /* HTML */ `<img src="${src}" alt="${label}" loading="lazy" />` : scene(src)}<span>${label}</span></button>`).join('')}</div></div></section>
<dialog class="lightbox" aria-label="Gallery image viewer"><button class="dialog-close" type="button" data-close aria-label="Close gallery">${icon('close')}</button><div class="lightbox-content"></div><div class="lightbox-controls"><button type="button" data-prev aria-label="Previous image">${icon('left')}</button><p class="lightbox-caption" aria-live="polite"></p><button type="button" data-next aria-label="Next image">${icon('right')}</button></div></dialog>`;
const field = (label, content, extra = '') =>
  /* HTML */ `<div class="field ${extra}">
    <label for="${content.match(/id="([^"]+)"/)[1]}">${label}</label>${content}
  </div>`;
const input = (id, type = 'text', extra = '') =>
  /* HTML */ `<input id="${id}" name="${id}" type="${type}" required ${extra} />`;
const select = (id, placeholder, options) =>
  /* HTML */ `<select id="${id}" name="${id}" required>
    <option value="">${placeholder}</option>
    ${options.map((o) => /* HTML */ `<option value="${o}">${o}</option>`).join('')}
  </select>`;
const bookingPage =
  () => `${pageIntro('FREE TRIAL', 'Let’s get to know your pet.', 'Tell us a little about your pet and choose a weekday for a trial. This form is a frontend demo.')}
<section class="section"><div class="wrap booking-layout"><form id="booking-form" class="booking-form card" autocomplete="off"><h2>Trial details</h2><p class="form-hint">Fields marked with * are required.</p><div class="form-grid">
${field('Owner name *', input('owner', 'text', 'maxlength="100" autocomplete="name"'))}
${field('Phone *', input('phone', 'tel', 'maxlength="20" minlength="10" title="Enter a phone number with 10 to 15 digits." autocomplete="tel"'))}
${field('Pet name *', input('pet-name', 'text', 'maxlength="80"'))}
${field('Pet type *', select('pet-type', 'Select pet type', ['Dog', 'Cat']))}
${field('Age in years *', input('age', 'number', 'min="0" max="40" step="0.1"'))}
${field('Size *', select('size', 'Select size', ['Small', 'Medium', 'Large']))}
${field(
  'Preferred pack *',
  select(
    'pack',
    'Select a pack',
    packs.map((p) => p[0]),
  ),
  'full',
)}
${field('Preferred date *', input('date', 'date', 'min="2027-02-01" aria-describedby="date-hint"'), 'full')}
<p class="field-hint full" id="date-hint">Weekdays only, starting 1 February 2027.</p>
${field('Notes (optional)', '<textarea id="notes" name="notes" rows="4" maxlength="1500"></textarea>', 'full')}
</div><button type="submit" class="btn btn-primary">Preview Free Trial ${icon('arrow')}</button></form>
<aside class="booking-aside card">${scene('wave')}<h3>Before your visit</h3><p>Have your pet’s vaccination proof ready and tell us about their usual routine in the notes.</p><p>This demo does not send or save your information.</p></aside></div></section>
<dialog class="success-dialog" aria-labelledby="success-title"><button class="dialog-close" type="button" data-close aria-label="Close demo message">${icon('close')}</button>${scene('wave')}<h2 id="success-title">This is a demo. No booking was sent.</h2><p>Your information has not been sent or stored.</p><button class="btn btn-primary" type="button" data-close>Got it ${icon('check')}</button></dialog>`;

const renderers = {
  'index.html': home,
  'services.html': servicesPage,
  'pricing.html': pricePage,
  'about.html': aboutPage,
  'gallery.html': galleryPage,
  'book.html': bookingPage,
};
document.querySelector('#app').innerHTML =
  header() + /* HTML */ `<main id="main">${(renderers[page] || home)()}</main>` + footer();
const menu = document.querySelector('.menu-toggle'),
  nav = document.querySelector('#site-nav');
const closeMenu = () => {
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
  nav.classList.remove('open');
  menu.innerHTML = icon('menu');
};
menu.addEventListener('click', () => {
  if (menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    return;
  }
  menu.setAttribute('aria-expanded', 'true');
  menu.setAttribute('aria-label', 'Close navigation');
  nav.classList.add('open');
  menu.innerHTML = icon('close');
});
nav.addEventListener('click', (e) => {
  if (e.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});
document.querySelectorAll('dialog').forEach((d) => {
  d.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => d.close()));
  d.addEventListener('click', (e) => {
    if (e.target === d) {
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        d.close();
    }
  });
});
if (page === 'book.html') {
  const form = document.querySelector('#booking-form'),
    date = form.elements.date,
    pack = form.elements.pack;
  const phone = form.elements.phone;
  const validatePhone = () => {
    const digits = phone.value.replace(/[^0-9]/g, '');
    phone.setCustomValidity(
      phone.value && (digits.length < 10 || digits.length > 15 || /[^0-9+ ()-]/.test(phone.value))
        ? 'Enter a valid phone number with 10 to 15 digits.'
        : '',
    );
  };
  phone.addEventListener('input', validatePhone);
  const selected = new URLSearchParams(location.search).get('pack');
  if (packs.some((p) => p[0] === selected)) pack.value = selected;
  const validateDate = () => {
    const day = date.value ? new Date(date.value + 'T12:00:00').getDay() : -1;
    date.setCustomValidity(day === 0 || day === 6 ? 'Please choose a weekday.' : '');
  };
  date.addEventListener('input', validateDate);
  date.addEventListener('change', validateDate);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    validateDate();
    validatePhone();
    if (!form.reportValidity()) return;
    document.querySelector('.success-dialog').showModal();
    form.reset();
  });
}
if (page === 'gallery.html') {
  const dialog = document.querySelector('.lightbox'),
    cards = [...document.querySelectorAll('.gallery-item')];
  let filter = 'All',
    index = 0;
  const visible = () =>
    cards
      .filter((c) => filter === 'All' || c.dataset.kind === filter || c.dataset.kind === 'Both')
      .map((c) => Number(c.dataset.index));
  const show = (i) => {
    index = i;
    const [src, label] = galleryItems[i];
    dialog.querySelector('.lightbox-content').innerHTML = src.startsWith('assets/')
      ? /* HTML */ `<img src="${src}" alt="${label}" />`
      : scene(src);
    dialog.querySelector('.lightbox-caption').textContent = label;
  };
  const move = (dir) => {
    const list = visible();
    show(list[(list.indexOf(index) + dir + list.length) % list.length]);
  };
  document.querySelectorAll('[data-filter]').forEach((b) =>
    b.addEventListener('click', () => {
      filter = b.dataset.filter;
      document
        .querySelectorAll('[data-filter]')
        .forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      cards.forEach((c) => (c.hidden = !visible().includes(Number(c.dataset.index))));
    }),
  );
  cards.forEach((c) =>
    c.addEventListener('click', () => {
      show(Number(c.dataset.index));
      dialog.showModal();
    }),
  );
  dialog.querySelector('[data-prev]').addEventListener('click', () => move(-1));
  dialog.querySelector('[data-next]').addEventListener('click', () => move(1));
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      move(-1);
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      move(1);
    }
  });
}
