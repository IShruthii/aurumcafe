/* ============================================================
   AURUM CAFÉ — Premium JavaScript
   ============================================================ */

'use strict';

/* ── Utility ── */
const qs  = (sel, ctx = document) => ctx.querySelector(sel);
const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ══════════════════════════════════════════
   1. PRELOADER
══════════════════════════════════════════ */
window.addEventListener('load', () => {
  const preloader = qs('#preloader');
  setTimeout(() => {
    preloader.classList.add('hidden');
    document.body.style.overflow = 'auto';
    initHeroAnimations();
  }, 1800);
});

document.body.style.overflow = 'hidden';

/* ══════════════════════════════════════════
   2. CUSTOM CURSOR
══════════════════════════════════════════ */
const cursorDot     = qs('.cursor-dot');
const cursorOutline = qs('.cursor-outline');
let   mouseX = 0, mouseY = 0;
let   outX   = 0, outY   = 0;

window.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

(function animateCursor() {
  outX += (mouseX - outX) * 0.12;
  outY += (mouseY - outY) * 0.12;
  cursorOutline.style.left = outX + 'px';
  cursorOutline.style.top  = outY + 'px';
  requestAnimationFrame(animateCursor);
})();

// Scale cursor on hoverable elements
document.addEventListener('mouseover', e => {
  if (e.target.closest('a, button, .menu-card, .special-card, .gallery-item, .insta-item, .why-card, .testimonial-card')) {
    cursorOutline.style.transform = 'translate(-50%,-50%) scale(2)';
    cursorOutline.style.opacity   = '0.4';
    cursorDot.style.transform     = 'translate(-50%,-50%) scale(0.5)';
  }
});
document.addEventListener('mouseout', e => {
  if (e.target.closest('a, button, .menu-card, .special-card, .gallery-item, .insta-item, .why-card, .testimonial-card')) {
    cursorOutline.style.transform = 'translate(-50%,-50%) scale(1)';
    cursorOutline.style.opacity   = '0.7';
    cursorDot.style.transform     = 'translate(-50%,-50%) scale(1)';
  }
});

/* ══════════════════════════════════════════
   3. NAVBAR
══════════════════════════════════════════ */
const navbar = qs('#navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  toggleBackToTop();
}, { passive: true });

/* Mobile nav */
const navToggle = qs('.nav-toggle');
let   mobileNav = null;

function buildMobileNav() {
  const nav = document.createElement('div');
  nav.className = 'mobile-nav';
  nav.innerHTML = `
    <button class="mobile-nav-close" aria-label="Close">&times;</button>
    <nav class="mobile-nav-links">
      <a href="#about"       >Our Story</a>
      <a href="#menu"        >Menu</a>
      <a href="#specials"    >Specials</a>
      <a href="#ambience"    >Ambience</a>
      <a href="#testimonials">Reviews</a>
      <a href="#reservation" >Reserve a Table</a>
    </nav>`;
  document.body.appendChild(nav);
  nav.querySelector('.mobile-nav-close').addEventListener('click', closeMobileNav);
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobileNav));
  return nav;
}

function openMobileNav() {
  if (!mobileNav) mobileNav = buildMobileNav();
  mobileNav.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobileNav() {
  if (mobileNav) mobileNav.classList.remove('open');
  document.body.style.overflow = '';
}

navToggle.addEventListener('click', openMobileNav);

/* ══════════════════════════════════════════
   4. FLOATING PARTICLES
══════════════════════════════════════════ */
function createParticles() {
  const container = qs('#particles');
  if (!container) return;
  for (let i = 0; i < 35; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.5 + 0.1};
    `;
    container.appendChild(p);
  }
}
createParticles();

/* ══════════════════════════════════════════
   5. HERO ANIMATIONS (GSAP)
══════════════════════════════════════════ */
function initHeroAnimations() {
  if (typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Parallax hero bg on scroll
  gsap.to('.hero-bg', {
    yPercent: 25,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', scrub: true }
  });

  // Showcase cards float
  gsap.to('.showcase-card.card-1', { y: -12, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  gsap.to('.showcase-card.card-2', { y: -18, duration: 3.5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.5 });
  gsap.to('.showcase-card.card-3', { y: -10, duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1 });

  // Scroll-triggered reveals
  gsap.utils.toArray('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => el.classList.add('revealed'),
      once: true
    });
  });
}

// Fallback reveal (no GSAP)
function fallbackReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  qsa('.reveal-up, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
}

// Run after load regardless
window.addEventListener('load', () => {
  setTimeout(() => {
    if (typeof gsap === 'undefined') fallbackReveal();
    else {
      gsap.registerPlugin(ScrollTrigger);
      qsa('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          onEnter: () => el.classList.add('revealed'),
          once: true
        });
      });
    }
  }, 2000);
});

/* ══════════════════════════════════════════
   6. MENU DATA + RENDER
══════════════════════════════════════════ */
const menuData = {
  coffee: [
    { name: 'Classic Cappuccino',    desc: 'Rich espresso, velvety microfoam, dusted with fine cocoa.',        price: '₹280', tag: 'Best Seller', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop' },
    { name: 'Signature Latte',       desc: 'Single-origin espresso with hand-steamed oat milk art.',           price: '₹320', tag: 'Signature',   img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop' },
    { name: 'Dark Mocha',            desc: 'Espresso, Belgian dark chocolate, steamed whole milk.',            price: '₹340', tag: '',            img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=300&fit=crop' },
    { name: 'Cold Brew Coffee',      desc: 'Slow-steeped 18 hours, served over hand-cut ice.',                 price: '₹320', tag: 'Trending',    img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&h=300&fit=crop' },
    { name: 'Iced Americano',        desc: 'Triple-shot espresso over ice, pure and bold.',                    price: '₹260', tag: '',            img: 'https://images.unsplash.com/photo-1485808191679-5f86510bd9d4?w=400&h=300&fit=crop' },
    { name: 'Matcha Latte',          desc: 'Ceremonial-grade matcha, steamed oat milk, honey drizzle.',        price: '₹360', tag: 'New',         img: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=400&h=300&fit=crop' },
    { name: 'Watermelon Cooler',     desc: 'Fresh watermelon, mint, lime zest, sparkling water.',              price: '₹280', tag: '',            img: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&h=300&fit=crop' },
    { name: 'Mango Passion Mocktail',desc: 'Alphonso mango, passion fruit, basil seeds, crushed ice.',        price: '₹320', tag: 'Seasonal',    img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop' },
  ],
  pasta: [
    { name: 'Truffle Mushroom Pasta',desc: 'Black truffle cream, wild mushrooms, shaved Parmigiano.',         price: '₹680', tag: 'Chef Special', img: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop' },
    { name: 'Classic Alfredo',       desc: 'Hand-rolled fettuccine, aged Parmesan cream sauce, herbs.',       price: '₹540', tag: 'Best Seller',  img: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&h=300&fit=crop' },
    { name: 'Arrabbiata',            desc: 'San Marzano tomatoes, garlic, Calabrian chilli, fresh basil.',    price: '₹480', tag: '',             img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop' },
    { name: 'Pink Sauce Pasta',      desc: 'Tomato rosé cream, vodka reduction, cherry tomatoes.',            price: '₹560', tag: 'Trending',     img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop' },
  ],
  noodles: [
    { name: 'Hakka Noodles',         desc: 'Wok-tossed noodles, crispy vegetables, house soy blend.',         price: '₹380', tag: 'Best Seller',  img: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=400&h=300&fit=crop' },
    { name: 'Schezwan Noodles',      desc: 'Fiery Schezwan sauce, bell peppers, spring onion.',               price: '₹400', tag: 'Spicy 🌶',      img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop' },
    { name: 'Stir-Fried Noodles',    desc: 'Classic toss, mixed vegetables, oyster-soy glaze.',               price: '₹360', tag: '',             img: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop' },
    { name: 'Garlic Butter Noodles', desc: 'Roasted garlic, brown butter, parsley, Parmesan snow.',           price: '₹420', tag: 'New',          img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop' },
  ],
  burgers: [
    { name: 'Aurum Signature Burger',desc: 'House-smash patty, aged cheddar, truffle aioli, brioche bun.',   price: '₹520', tag: 'Signature',    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
    { name: 'Classic Smash Burger',  desc: 'Double smash, American cheese, pickles, burger sauce.',          price: '₹440', tag: 'Best Seller',  img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop' },
    { name: 'BBQ Smokehouse',        desc: 'Smoky BBQ glaze, crispy onion rings, jalapeño slaw.',            price: '₹480', tag: '',             img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop' },
    { name: 'Crispy Chicken Burger', desc: 'Fried chicken thigh, honey sriracha, pickled cucumber.',         price: '₹460', tag: 'Trending',     img: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&h=300&fit=crop' },
  ],
  pizza: [
    { name: 'Margherita',            desc: 'San Marzano tomato, buffalo mozzarella, fresh basil, EVOO.',     price: '₹460', tag: 'Classic',      img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop' },
    { name: 'Truffle Farmhouse',     desc: 'Wild mushrooms, truffle oil, ricotta, caramelised onion.',       price: '₹620', tag: 'Chef Special', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop' },
    { name: 'Veg Supreme',           desc: 'Bell peppers, olives, artichoke, sundried tomato, balsamic.',    price: '₹520', tag: '',             img: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=300&fit=crop' },
    { name: 'Pepperoni Classic',     desc: 'Double pepperoni, mozzarella, spicy tomato sauce.',              price: '₹540', tag: 'Best Seller',  img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop' },
  ],
  desserts: [
    { name: 'Chocolate Lava Cake',   desc: 'Warm dark chocolate, molten centre, vanilla bean ice cream.',    price: '₹380', tag: 'Must Try',     img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop' },
    { name: 'Tiramisu',              desc: 'Savoiardi, mascarpone cream, espresso, cocoa veil.',             price: '₹360', tag: 'Best Seller',  img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop' },
    { name: 'Basque Cheesecake',     desc: 'Burnt caramel top, silky cream cheese, berry compote.',          price: '₹420', tag: 'Seasonal',     img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop' },
    { name: 'Brownie Sundae',        desc: 'Fudge walnut brownie, gelato, salted caramel, candied nuts.',    price: '₹400', tag: '',             img: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400&h=300&fit=crop' },
  ],
  breakfast: [
    { name: 'Fluffy Pancakes',       desc: 'Buttermilk stack, maple syrup, wild berries, whipped cream.',   price: '₹360', tag: 'Best Seller',  img: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=300&fit=crop' },
    { name: 'Belgian Waffles',       desc: 'Crisp exterior, airy interior, seasonal fruit, Chantilly.',     price: '₹380', tag: '',             img: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&h=300&fit=crop' },
    { name: 'Avocado Toast',         desc: 'Sourdough, smashed avocado, poached egg, dukkah, micro herbs.',  price: '₹340', tag: 'Trending',     img: 'https://images.unsplash.com/photo-1603046891744-1f40b05b6991?w=400&h=300&fit=crop' },
    { name: 'Croissant du Matin',    desc: 'Butter laminated croissant, house jam, clotted cream.',          price: '₹280', tag: 'New',          img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop' },
  ],
};

function renderMenu(category) {
  const grid  = qs('#menuGrid');
  const items = menuData[category] || [];
  grid.innerHTML = '';

  items.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.style.animationDelay = `${i * 0.07}s`;
    card.innerHTML = `
      <div class="menu-card-img">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
        ${item.tag ? `<span class="menu-card-tag">${item.tag}</span>` : ''}
      </div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <span class="menu-price">${item.price}</span>
          <button class="menu-add-btn" aria-label="Add ${item.name}">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>`;
    grid.appendChild(card);

    // Staggered fade-in
    requestAnimationFrame(() => {
      card.style.opacity  = '0';
      card.style.transform= 'translateY(20px)';
      card.style.transition= 'opacity 0.4s ease, transform 0.4s ease';
      setTimeout(() => {
        card.style.opacity  = '1';
        card.style.transform= 'translateY(0)';
      }, i * 70);
    });
  });
}

// Tabs
const menuTabs = qsa('.menu-tab');
menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    menuTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMenu(tab.dataset.category);
  });
});
renderMenu('coffee');

/* ══════════════════════════════════════════
   7. TESTIMONIALS CAROUSEL
══════════════════════════════════════════ */
const testimonials = [
  { name: 'Priya Sharma',     title: 'Food Blogger',          rating: 5, text: '"Aurum is in a league of its own. The truffle pasta was an experience I still dream about. The ambience, the service, the coffee — absolutely flawless."', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
  { name: 'Rohan Mehta',      title: 'Architect',             rating: 5, text: '"As someone who appreciates design, walking into Aurum feels like stepping into a curated editorial. The interiors are breathtaking, and the food lives up to every expectation."', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { name: 'Ananya Bose',      title: 'Lifestyle Influencer',  rating: 5, text: '"Every single visit is Instagram gold. The lava cake is life-changing, the matcha latte is art, and the staff treat you like family. My go-to spot for every occasion."', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
  { name: 'Vikram Nair',      title: 'Restaurant Critic',     rating: 5, text: '"In twenty years of reviewing restaurants, Aurum stands out as a rare gem — the kind of place that makes you proud of the city\'s dining scene. Exceptional in every dimension."', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
  { name: 'Meera Krishnan',   title: 'Interior Designer',     rating: 5, text: '"I brought my biggest client here for lunch and the café did all the talking. The vibe, the food, the service — it sealed a deal worth more than I can say. Aurum is the real deal."', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
  { name: 'Arjun Kapoor',     title: 'Entrepreneur',          rating: 5, text: '"The cold brew alone is worth the trip. But the whole experience — from the moment you walk in to the last bite of tiramisu — it\'s premium in every sense. Highly recommended."', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
];

const track     = qs('#testimonialsTrack');
const dotsWrap  = qs('#testimonialsDots');
let   tCurrent  = 0;
let   tAuto;
let   visibleCount = 3;

function getVisibleCount() {
  return window.innerWidth <= 600 ? 1 : window.innerWidth <= 900 ? 2 : 3;
}

function buildTestimonials() {
  track.innerHTML    = '';
  dotsWrap.innerHTML = '';
  visibleCount       = getVisibleCount();

  testimonials.forEach(t => {
    const card = document.createElement('div');
    card.className = 'testimonial-card';
    card.innerHTML = `
      <div class="testimonial-stars">
        ${Array(t.rating).fill('<i class="fas fa-star"></i>').join('')}
      </div>
      <p class="testimonial-text">${t.text}</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar">
          <img src="${t.avatar}" alt="${t.name}" loading="lazy" />
        </div>
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-title">${t.title}</div>
        </div>
      </div>`;
    track.appendChild(card);
  });

  const totalSlides = testimonials.length - visibleCount + 1;
  for (let i = 0; i < Math.max(totalSlides, 1); i++) {
    const dot = document.createElement('button');
    dot.className   = 'testimonial-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  }

  updateCardWidth();
}

function updateCardWidth() {
  visibleCount    = getVisibleCount();
  const gap       = 24;
  const wrapWidth = track.parentElement.offsetWidth;
  const cardWidth = (wrapWidth - gap * (visibleCount - 1)) / visibleCount;

  qsa('.testimonial-card').forEach(c => {
    c.style.minWidth = cardWidth + 'px';
    c.style.width    = cardWidth + 'px';
  });
  goToSlide(0);
}

function goToSlide(idx) {
  visibleCount  = getVisibleCount();
  const max     = testimonials.length - visibleCount;
  tCurrent      = Math.max(0, Math.min(idx, max));
  const gap      = 24;
  const wrapWidth= track.parentElement.offsetWidth;
  const cardWidth= (wrapWidth - gap * (visibleCount - 1)) / visibleCount;
  track.style.transform = `translateX(-${tCurrent * (cardWidth + gap)}px)`;

  qsa('.testimonial-dot').forEach((d, i) => d.classList.toggle('active', i === tCurrent));
}

function nextSlide() {
  const max = testimonials.length - getVisibleCount();
  goToSlide(tCurrent >= max ? 0 : tCurrent + 1);
}

function startAutoScroll() {
  clearInterval(tAuto);
  tAuto = setInterval(nextSlide, 4500);
}

buildTestimonials();
startAutoScroll();

// Touch/swipe
let tSwipeStart = 0;
track.addEventListener('touchstart', e => { tSwipeStart = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - tSwipeStart;
  if (Math.abs(dx) > 50) {
    dx < 0 ? nextSlide() : goToSlide(tCurrent - 1);
    clearInterval(tAuto); startAutoScroll();
  }
}, { passive: true });

window.addEventListener('resize', () => {
  clearTimeout(window._resizeTimer);
  window._resizeTimer = setTimeout(() => { buildTestimonials(); startAutoScroll(); }, 200);
});

/* ══════════════════════════════════════════
   8. RESERVATION FORM
══════════════════════════════════════════ */
// Set min date to today
const dateInput = qs('#resdate');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
}

const reservationForm = qs('#reservationForm');
const formSuccess     = qs('#formSuccess');

if (reservationForm) {
  reservationForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn  = reservationForm.querySelector('button[type="submit"]');
    const span = btn.querySelector('span');
    span.textContent = 'Confirming...';
    btn.disabled = true;

    setTimeout(() => {
      reservationForm.style.display = 'none';
      formSuccess.style.display     = 'block';
    }, 1400);
  });
}

/* ══════════════════════════════════════════
   9. NEWSLETTER FORM
══════════════════════════════════════════ */
const newsletterForm = qs('#newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = newsletterForm.querySelector('button');
    btn.innerHTML = '<i class="fas fa-check"></i>';
    btn.style.background = '#4caf50';
    newsletterForm.querySelector('input').value = '';
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-paper-plane"></i>';
      btn.style.background = '';
    }, 3000);
  });
}

/* ══════════════════════════════════════════
   10. BACK TO TOP
══════════════════════════════════════════ */
const backToTopBtn = qs('#backToTop');

function toggleBackToTop() {
  backToTopBtn.classList.toggle('visible', window.scrollY > 500);
}

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ══════════════════════════════════════════
   11. SMOOTH ANCHOR SCROLLING
══════════════════════════════════════════ */
qsa('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = qs(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ══════════════════════════════════════════
   12. ACTIVE NAV LINK ON SCROLL
══════════════════════════════════════════ */
const sections  = qsa('section[id], footer[id]');
const navAnchors= qsa('#navbar .nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id   = entry.target.id;
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => sectionObserver.observe(s));

/* ══════════════════════════════════════════
   13. GALLERY LIGHTBOX (simple)
══════════════════════════════════════════ */
function createLightbox() {
  const lb = document.createElement('div');
  lb.id        = 'lightbox';
  lb.innerHTML = `
    <div class="lb-backdrop"></div>
    <div class="lb-content">
      <button class="lb-close">&times;</button>
      <img class="lb-img" src="" alt="" />
      <div class="lb-caption"></div>
    </div>`;
  lb.style.cssText = `
    position:fixed;inset:0;z-index:9990;
    display:none;align-items:center;justify-content:center;`;
  document.body.appendChild(lb);

  const style = document.createElement('style');
  style.textContent = `
    #lightbox { display:none; }
    #lightbox.open { display:flex !important; }
    .lb-backdrop { position:absolute;inset:0;background:rgba(0,0,0,.92);backdrop-filter:blur(8px); }
    .lb-content  { position:relative;z-index:1;max-width:85vw;max-height:85vh;border-radius:16px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.5); }
    .lb-img      { max-width:85vw;max-height:80vh;object-fit:contain;display:block; }
    .lb-close    { position:absolute;top:.8rem;right:.8rem;width:36px;height:36px;background:rgba(255,255,255,.15);border:none;border-radius:50%;color:#fff;font-size:1.2rem;cursor:pointer;z-index:2;display:flex;align-items:center;justify-content:center;transition:.3s; }
    .lb-close:hover { background:var(--gold); }
    .lb-caption  { position:absolute;bottom:0;left:0;right:0;padding:.8rem 1rem;background:rgba(0,0,0,.6);color:#fff;font-size:.78rem;letter-spacing:.1em;text-transform:uppercase; }
  `;
  document.head.appendChild(style);

  lb.querySelector('.lb-backdrop').addEventListener('click', () => lb.classList.remove('open'));
  lb.querySelector('.lb-close').addEventListener('click',    () => lb.classList.remove('open'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });

  return lb;
}

const lightbox = createLightbox();

qsa('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img     = item.querySelector('img');
    const caption = item.querySelector('.gallery-overlay span');
    lightbox.querySelector('.lb-img').src             = img.src.replace(/w=\d+&h=\d+/, 'w=1400&h=900');
    lightbox.querySelector('.lb-img').alt             = img.alt;
    lightbox.querySelector('.lb-caption').textContent = caption ? caption.textContent : '';
    lightbox.classList.add('open');
  });
});

/* ══════════════════════════════════════════
   14. GSAP SCROLL ANIMATIONS (enhanced)
══════════════════════════════════════════ */
window.addEventListener('load', () => {
  setTimeout(() => {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    // Section title split-reveal
    qsa('.section-title').forEach(el => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        y: 30, opacity: 0, duration: 0.9, ease: 'power3.out'
      });
    });

    // Why cards stagger
    gsap.from('.why-card', {
      scrollTrigger: { trigger: '.why-grid', start: 'top 80%', once: true },
      y: 40, opacity: 0, stagger: 0.08, duration: 0.7, ease: 'power2.out'
    });

    // Gallery masonry stagger
    gsap.from('.gallery-item', {
      scrollTrigger: { trigger: '.gallery-masonry', start: 'top 75%', once: true },
      scale: 0.92, opacity: 0, stagger: 0.08, duration: 0.7, ease: 'power2.out'
    });

    // Instagram grid stagger
    gsap.from('.insta-item', {
      scrollTrigger: { trigger: '.instagram-grid', start: 'top 80%', once: true },
      scale: 0.88, opacity: 0, stagger: 0.07, duration: 0.6, ease: 'back.out(1.2)'
    });

    // Stats counter
    qsa('.stat-value').forEach(el => {
      const original = el.textContent;
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'top 50%',
        once: true,
        onEnter: () => {
          el.style.opacity = '1';
        }
      });
    });

  }, 2200);
});

/* ══════════════════════════════════════════
   15. MENU ADD BUTTON INTERACTION
══════════════════════════════════════════ */
document.addEventListener('click', e => {
  const btn = e.target.closest('.menu-add-btn');
  if (!btn) return;
  const icon = btn.querySelector('i');
  icon.className = 'fas fa-check';
  btn.style.background = 'var(--gold)';
  btn.style.color      = 'var(--white)';
  btn.style.borderColor= 'var(--gold)';
  setTimeout(() => {
    icon.className       = 'fas fa-plus';
    btn.style.background = '';
    btn.style.color      = '';
    btn.style.borderColor= '';
  }, 1500);
});

/* ══════════════════════════════════════════
   16. PARALLAX — ABOUT IMAGES
══════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  if (typeof gsap !== 'undefined') return; // GSAP handles it
  const aboutMain = qs('.about-img-main img');
  if (!aboutMain) return;
  const scrolled = window.scrollY;
  const section  = qs('#about');
  if (!section) return;
  const rect = section.getBoundingClientRect();
  if (rect.top < window.innerHeight && rect.bottom > 0) {
    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    aboutMain.style.transform = `translateY(${progress * 30 - 15}px)`;
  }
}, { passive: true });

console.log('%c Aurum Café ✦ Premium Website ', 'background:#2c1810;color:#c9a96e;font-size:14px;padding:8px 16px;border-radius:4px;font-family:serif;letter-spacing:2px;');
