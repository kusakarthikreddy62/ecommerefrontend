/* ═══════════════════════════════════════════════════════════════
   ELITECOMMERCE — Complete Application Logic
   All features: Auth, Products, Cart, Wishlist, Orders, Search
   Pure Vanilla JS, localStorage persistence
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── Helpers ─────────────────────────────────────────────────────── */
const $ = id => document.getElementById(id);
const fmt = n => '₹' + Math.round(n).toLocaleString('en-IN');
const stars = r => {
  const f = Math.floor(r), h = r % 1 >= 0.5;
  return '★'.repeat(f) + (h ? '½' : '') + '☆'.repeat(5 - f - (h ? 1 : 0));
};
const ls = {
  get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  rm:  k => localStorage.removeItem(k)
};

/* ── Product Catalog ─────────────────────────────────────────────── */
const PRODUCTS = [
  // ── MOBILES ──────────────────────────────────
  { id:1,  name:'iPhone 15 Pro Max',       price:134900, orig:149900, cat:'Mobiles',         sub:'Flagship',  brand:'Apple',            rating:4.8, reviews:12453, img:'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80',   badge:'Best Seller',      disc:10, trending:true,  featured:true  },
  { id:2,  name:'Samsung Galaxy S24 Ultra',price:129999, orig:144999, cat:'Mobiles',         sub:'Flagship',  brand:'Samsung',          rating:4.7, reviews:9821,  img:'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&q=80',   badge:'Trending',         disc:10, trending:true,  featured:true  },
  { id:3,  name:'OnePlus 12',              price:64999,  orig:74999,  cat:'Mobiles',         sub:'Flagship',  brand:'OnePlus',          rating:4.6, reviews:6543,  img:'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&q=80',   badge:'Hot Deal',         disc:13, trending:true,  featured:false },
  { id:4,  name:'Google Pixel 8 Pro',      price:89999,  orig:99999,  cat:'Mobiles',         sub:'Flagship',  brand:'Google',           rating:4.7, reviews:4231,  img:'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80',   badge:'Camera King',      disc:10, trending:false, featured:false },
  { id:5,  name:'Redmi Note 13 Pro',       price:24999,  orig:29999,  cat:'Mobiles',         sub:'Budget',    brand:'Redmi',            rating:4.4, reviews:15432, img:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80',   badge:'Budget King',      disc:17, trending:true,  featured:false },
  { id:6,  name:'Poco X6 Pro',             price:26999,  orig:32999,  cat:'Mobiles',         sub:'Budget',    brand:'Poco',             rating:4.2, reviews:9100,  img:'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&q=80',   badge:'Beast Mode',       disc:18, trending:false, featured:false },
  { id:7,  name:'Realme GT 5 Pro',         price:34999,  orig:42999,  cat:'Mobiles',         sub:'Mid-Range', brand:'Realme',           rating:4.3, reviews:7821,  img:'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=400&q=80',   badge:'Value Pick',       disc:19, trending:false, featured:false },
  { id:8,  name:'Vivo V30 Pro',            price:44999,  orig:52999,  cat:'Mobiles',         sub:'Mid-Range', brand:'Vivo',             rating:4.4, reviews:3211,  img:'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&q=80',   badge:'Style Icon',       disc:15, trending:false, featured:false },

  // ── FASHION ──────────────────────────────────
  { id:9,  name:"Nike Air Jordan 1 Retro", price:12995,  orig:15995,  cat:'Fashion',         sub:'Footwear',  brand:'Nike',             rating:4.6, reviews:5621,  img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',   badge:'New Arrival',      disc:19, trending:true,  featured:true  },
  { id:10, name:'Adidas Ultraboost 23',    price:14999,  orig:18999,  cat:'Fashion',         sub:'Footwear',  brand:'Adidas',           rating:4.7, reviews:8765,  img:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=80',   badge:'Trending',         disc:21, trending:true,  featured:false },
  { id:11, name:"Levi's 511 Slim Jeans",   price:3499,   orig:4999,   cat:'Fashion',         sub:'Clothing',  brand:"Levi's",           rating:4.5, reviews:21000, img:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80',   badge:'Classic',          disc:30, trending:false, featured:false },
  { id:12, name:'Zara Oversized Blazer',   price:5990,   orig:8990,   cat:'Fashion',         sub:'Clothing',  brand:'Zara',             rating:4.3, reviews:4532,  img:'https://images.unsplash.com/photo-1594938298603-c8148c4b3a0e?w=400&q=80',   badge:'Style Pick',       disc:33, trending:false, featured:false },

  // ── BEAUTY ───────────────────────────────────
  { id:13, name:'Charlotte Tilbury Pillow Talk', price:3500, orig:4200, cat:'Beauty',        sub:'Makeup',    brand:'Charlotte Tilbury',rating:4.8, reviews:32100, img:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80',   badge:'Viral',            disc:17, trending:true,  featured:true  },
  { id:14, name:'Dyson Airwrap Complete',  price:44900,  orig:51900,  cat:'Beauty',          sub:'Hair Care', brand:'Dyson',            rating:4.7, reviews:9821,  img:'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&q=80',   badge:'Premium',          disc:13, trending:true,  featured:false },
  { id:15, name:'SK-II Facial Treatment Essence', price:12500, orig:15000, cat:'Beauty',     sub:'Skincare',  brand:'SK-II',            rating:4.6, reviews:7654,  img:'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80',   badge:'Luxury',           disc:17, trending:false, featured:false },
  { id:16, name:"L'Oréal Revitalift Serum",price:1299,   orig:1799,   cat:'Beauty',          sub:'Skincare',  brand:"L'Oréal",          rating:4.3, reviews:18500, img:'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&q=80',   badge:'Best Value',       disc:28, trending:false, featured:false },

  // ── ELECTRONICS ──────────────────────────────
  { id:17, name:"MacBook Pro 16\" M3 Max", price:249900, orig:269900, cat:'Electronics',     sub:'Laptops',   brand:'Apple',            rating:4.9, reviews:3241,  img:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80',   badge:'Premium',          disc:7,  trending:false, featured:true  },
  { id:18, name:'Sony WH-1000XM5 Headphones', price:24990, orig:34990, cat:'Electronics',   sub:'Audio',     brand:'Sony',             rating:4.9, reviews:8432,  img:'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&q=80',   badge:'Top Rated',        disc:29, trending:true,  featured:true  },
  { id:19, name:'LG OLED C3 65" TV',       price:189990, orig:229990, cat:'Electronics',     sub:'TV',        brand:'LG',               rating:4.9, reviews:5421,  img:'https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=400&q=80',   badge:'Best TV',          disc:17, trending:false, featured:false },
  { id:20, name:'iPad Pro 12.9" M2',       price:109900, orig:119900, cat:'Electronics',     sub:'Tablets',   brand:'Apple',            rating:4.8, reviews:6543,  img:'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80',   badge:'Pro Choice',       disc:8,  trending:true,  featured:false },

  // ── HOME ─────────────────────────────────────
  { id:21, name:'Philips Hue Smart Bulbs (4pk)', price:5999, orig:7499, cat:'Home',          sub:'Smart Home',brand:'Philips',          rating:4.5, reviews:8902,  img:'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80',   badge:'Smart Pick',       disc:20, trending:true,  featured:false },
  { id:22, name:'IKEA KALLAX Shelf Unit',   price:8999,   orig:11999,  cat:'Home',           sub:'Storage',   brand:'IKEA',             rating:4.4, reviews:14200, img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80',   badge:'Popular',          disc:25, trending:false, featured:false },

  // ── APPLIANCES ───────────────────────────────
  { id:23, name:'Dyson V15 Detect Vacuum', price:54900,  orig:64900,  cat:'Appliances',      sub:'Cleaning',  brand:'Dyson',            rating:4.7, reviews:2109,  img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',   badge:'Elite Pick',       disc:15, trending:false, featured:true  },
  { id:24, name:'LG 8kg AI Direct Drive Washer', price:34990, orig:42990, cat:'Appliances',  sub:'Laundry',   brand:'LG',               rating:4.6, reviews:3400,  img:'https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?w=400&q=80',   badge:'AI Powered',       disc:19, trending:false, featured:false },

  // ── SPORTS ───────────────────────────────────
  { id:25, name:'Garmin Forerunner 965',    price:64990,  orig:74990,  cat:'Sports & Fitness',sub:'Smartwatch',brand:'Garmin',           rating:4.8, reviews:3421,  img:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80',   badge:"Athlete's Choice", disc:13, trending:true,  featured:false },
  { id:26, name:'Yoga Mat Premium 6mm',     price:1999,   orig:2999,   cat:'Sports & Fitness',sub:'Yoga',      brand:'Liforme',          rating:4.6, reviews:11200, img:'https://images.unsplash.com/photo-1601925228886-7c2e92c1b54c?w=400&q=80',   badge:'Top Pick',         disc:33, trending:false, featured:false },

  // ── FURNITURE ────────────────────────────────
  { id:27, name:'IKEA MALM King Bed Frame', price:29999,  orig:36999,  cat:'Furniture',       sub:'Bedroom',   brand:'IKEA',             rating:4.4, reviews:12000, img:'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80',   badge:'Popular',          disc:19, trending:false, featured:false },
  { id:28, name:'Royal Oak Chesterfield Sofa', price:49999, orig:64999, cat:'Furniture',      sub:'Living Room',brand:'Royal Oak',        rating:4.5, reviews:2100,  img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80',   badge:'Premium',          disc:23, trending:false, featured:false },

  // ── TOYS ─────────────────────────────────────
  { id:29, name:'LEGO Technic Bugatti Chiron', price:14999, orig:18999, cat:'Toys',           sub:'LEGO',      brand:'LEGO',             rating:4.9, reviews:7800,  img:'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&q=80',   badge:'Best Seller',      disc:21, trending:true,  featured:false },
  { id:30, name:'Nerf Elite 2.0 Commander', price:2499,   orig:3299,   cat:'Toys',            sub:'Action',    brand:'Nerf',             rating:4.3, reviews:9100,  img:'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=80',   badge:'Fan Fave',         disc:24, trending:false, featured:false },

  // ── BOOKS ────────────────────────────────────
  { id:31, name:'Atomic Habits – James Clear', price:499,  orig:799,   cat:'Books & Media',   sub:'Self Help', brand:'Penguin',          rating:4.8, reviews:95000, img:'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80',   badge:'Bestseller',       disc:38, trending:true,  featured:false },
  { id:32, name:'Rich Dad Poor Dad',           price:399,  orig:599,   cat:'Books & Media',   sub:'Finance',   brand:'Plata Publishing', rating:4.7, reviews:78000, img:'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80',   badge:'Must Read',        disc:33, trending:false, featured:false },

  // ── AUTO ─────────────────────────────────────
  { id:33, name:'Garmin DriveSmart 65 GPS', price:15999,  orig:19999,  cat:'Auto Accessories',sub:'Navigation',brand:'Garmin',           rating:4.5, reviews:2300,  img:'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&q=80',   badge:'Top Pick',         disc:20, trending:false, featured:false },
  { id:34, name:'Michelin Car Care Kit',     price:2299,   orig:3199,   cat:'Auto Accessories',sub:'Maintenance',brand:'Michelin',        rating:4.4, reviews:5600,  img:'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80',   badge:'Value Pack',       disc:28, trending:false, featured:false },

  // ── FOOD ─────────────────────────────────────
  { id:35, name:'Whey Protein Gold Standard', price:3999,  orig:5499,   cat:'Food & Health',   sub:'Nutrition', brand:'Optimum Nutrition',rating:4.7, reviews:42000, img:'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&q=80',   badge:'Top Seller',       disc:27, trending:true,  featured:false },
  { id:36, name:'Organic Green Tea 250g',     price:599,   orig:899,    cat:'Food & Health',   sub:'Tea',       brand:'Organic India',    rating:4.5, reviews:18000, img:'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80',   badge:'Organic',          disc:33, trending:false, featured:false },

  // ── BABIES ───────────────────────────────────
  { id:37, name:'Fisher-Price Laugh & Learn', price:2999, orig:3999,   cat:'Babies',          sub:'Toys',      brand:'Fisher-Price',     rating:4.7, reviews:11200, img:'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&q=80',   badge:'Trusted',          disc:25, trending:false, featured:false },
  { id:38, name:'Johnson Baby Care Combo',    price:899,  orig:1299,   cat:'Babies',          sub:'Skincare',  brand:"Johnson's",        rating:4.6, reviews:35000, img:'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80',   badge:'Gentle Care',      disc:31, trending:false, featured:false },
];

/* ── App State ───────────────────────────────────────────────────── */
let APP = {
  user:     ls.get('ec_user'),
  users:    ls.get('ec_users') || [],
  cart:     [],
  wishlist: [],
  orders:   [],
  slide:    0,
  slideTimer: null,
  activeCat: 'For You',
};

/* ════════════════════════════════════════════════ CUSTOM CURSOR */
(function () {
  const cur = $('cursor'), dot = $('cursor-dot');
  let mx = -100, my = -100, cx = -100, cy = -100;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx+'px'; dot.style.top = my+'px'; });
  (function raf() {
    cx += (mx - cx) * 0.12;
    cy += (my - cy) * 0.12;
    cur.style.left = cx+'px'; cur.style.top = cy+'px';
    requestAnimationFrame(raf);
  })();
  document.addEventListener('mouseleave', () => { cur.style.opacity = '0'; dot.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { cur.style.opacity = '1'; dot.style.opacity = '1'; });
})();

/* ════════════════════════════════════════════════ TOAST */
function toast(msg, type = 'success', dur = 2800) {
  const stack = $('toast-stack');
  const el = document.createElement('div');
  el.className = `toast-item ${type}`;
  el.style.setProperty('--dur', dur - 400 + 'ms');
  el.innerHTML = (type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️') + ' ' + msg;
  stack.appendChild(el);
  setTimeout(() => el.remove(), dur);
}

/* ════════════════════════════════════════════════ AUTH */
function switchTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  $('login-form').classList.toggle('active', tab === 'login');
  $('register-form').classList.toggle('active', tab === 'register');
}

function doLogin(e) {
  e.preventDefault();
  const email = $('l-email').value.trim();
  const pass  = $('l-pass').value;
  const user  = APP.users.find(u => u.email === email && u.password === pass);
  if (!user) { $('l-err').textContent = 'Incorrect email or password.'; return; }
  $('l-err').textContent = '';
  loginSuccess(user);
}

function doRegister(e) {
  e.preventDefault();
  const name  = $('r-name').value.trim();
  const email = $('r-email').value.trim();
  const pass  = $('r-pass').value;
  if (!name || !email || !pass) { $('r-err').textContent = 'All fields are required.'; return; }
  if (pass.length < 6) { $('r-err').textContent = 'Password must be at least 6 characters.'; return; }
  if (APP.users.find(u => u.email === email)) { $('r-err').textContent = 'Email already registered. Please sign in.'; return; }
  const user = { id: Date.now().toString(), name, email, password: pass, cart: [], wishlist: [], orders: [], joined: new Date().toLocaleDateString() };
  APP.users.push(user);
  ls.set('ec_users', APP.users);
  $('r-err').textContent = '';
  loginSuccess(user);
}

function loginSuccess(user) {
  APP.user = user;
  APP.cart = user.cart || [];
  APP.wishlist = user.wishlist || [];
  APP.orders = user.orders || [];
  ls.set('ec_user', user);
  initStore();
}

function doLogout() {
  saveUser();
  APP.user = null; APP.cart = []; APP.wishlist = []; APP.orders = [];
  ls.rm('ec_user');
  closeCart(); closeWishlist(); closeProfile(); closeProdModal(); closeCheckout();
  clearInterval(APP.slideTimer);
  $('store-page').classList.remove('active');
  $('auth-page').classList.add('active');
  $('l-email').value = ''; $('l-pass').value = '';
  $('l-err').textContent = ''; $('r-err').textContent = '';
}

function saveUser() {
  if (!APP.user) return;
  APP.user.cart = APP.cart;
  APP.user.wishlist = APP.wishlist;
  APP.user.orders = APP.orders;
  const idx = APP.users.findIndex(u => u.id === APP.user.id);
  if (idx !== -1) APP.users[idx] = APP.user;
  ls.set('ec_users', APP.users);
  ls.set('ec_user', APP.user);
}

/* ════════════════════════════════════════════════ INIT STORE */
function initStore() {
  $('auth-page').classList.remove('active');
  $('store-page').classList.add('active');

  // Header user name
  $('h-uname').textContent = APP.user.name.split(' ')[0];
  $('pp-name').textContent  = APP.user.name;
  $('pp-email').textContent = APP.user.email;
  $('pp-avatar').textContent = APP.user.name[0].toUpperCase();

  updateBadges();
  initHero();
  initCategoryNav();
  loadCat('For You');

  // Header scroll effect
  window.addEventListener('scroll', () => {
    $('header') && $('header').classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ════════════════════════════════════════════════ HERO SLIDER */
function initHero() {
  const dotsEl = $('hero-dots');
  dotsEl.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const d = document.createElement('div');
    d.className = 'hero-dot' + (i === 0 ? ' active' : '');
    d.onclick = () => goSlide(i);
    dotsEl.appendChild(d);
  }
  clearInterval(APP.slideTimer);
  APP.slideTimer = setInterval(nextSlide, 5000);
}

function goSlide(idx) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  slides[APP.slide]?.classList.remove('active');
  dots[APP.slide]?.classList.remove('active');
  APP.slide = (idx + 4) % 4;
  slides[APP.slide]?.classList.add('active');
  dots[APP.slide]?.classList.add('active');
}
window.nextSlide = () => goSlide(APP.slide + 1);
window.prevSlide = () => goSlide(APP.slide - 1);

/* ════════════════════════════════════════════════ CATEGORY NAV */
function initCategoryNav() {
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      loadCat(btn.dataset.cat);
    };
  });
}

/* ════════════════════════════════════════════════ LOAD CATEGORIES */
window.loadCat = function(cat) {
  APP.activeCat = cat;
  const hero = $('hero-section');
  const area = $('content-area');

  // Update active button
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
  area.innerHTML = '';

  if (cat === 'For You') {
    if (hero) hero.style.display = '';
    renderForYou(area);
  } else if (cat === 'Mobiles') {
    if (hero) hero.style.display = 'none';
    renderMobiles(area);
  } else {
    if (hero) hero.style.display = 'none';
    renderGenericCat(cat, area);
  }
};

function renderForYou(area) {
  const featured = PRODUCTS.filter(p => p.featured);
  const trending = PRODUCTS.filter(p => p.trending);

  area.innerHTML = `
    <section>
      <div class="sec-hdr">
        <h2 class="sec-title">✦ Recommended For You <span class="sec-line"></span></h2>
        <button class="see-all" onclick="loadCat('Electronics')">View All →</button>
      </div>
      <div class="pgrid" id="g-featured"></div>
    </section>
    <section>
      <div class="sec-hdr">
        <h2 class="sec-title">🔥 Best Sellers &amp; Trending <span class="sec-line"></span></h2>
        <button class="see-all" onclick="loadCat('Mobiles')">See More →</button>
      </div>
      <div class="pgrid" id="g-trending"></div>
    </section>
  `;
  renderGrid(featured, 'g-featured');
  renderGrid(trending, 'g-trending');
}

function renderMobiles(area) {
  area.innerHTML = `
    <div class="sec-hdr">
      <h2 class="sec-title">📱 Smartphones &amp; More <span class="sec-line"></span></h2>
    </div>
    <div class="subcat-bar" id="mobile-subcats">
      <button class="subcat-pill active" data-sub="All" onclick="filterMobiles('All',this)">All Phones</button>
      <button class="subcat-pill" data-sub="Flagship" onclick="filterMobiles('Flagship',this)">👑 Flagship</button>
      <button class="subcat-pill" data-sub="Mid-Range" onclick="filterMobiles('Mid-Range',this)">⚡ Mid-Range</button>
      <button class="subcat-pill" data-sub="Budget" onclick="filterMobiles('Budget',this)">💰 Budget</button>
    </div>
    <div class="pgrid" id="g-mobiles"></div>
  `;
  renderGrid(PRODUCTS.filter(p => p.cat === 'Mobiles'), 'g-mobiles');
}

window.filterMobiles = function(sub, btn) {
  document.querySelectorAll('#mobile-subcats .subcat-pill').forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const prods = sub === 'All' ? PRODUCTS.filter(p => p.cat === 'Mobiles') : PRODUCTS.filter(p => p.cat === 'Mobiles' && p.sub === sub);
  const g = $('g-mobiles');
  if (g) { g.innerHTML = ''; renderGrid(prods, 'g-mobiles'); }
};

function renderGenericCat(cat, area) {
  const prods = PRODUCTS.filter(p => p.cat === cat);
  if (!prods.length) {
    area.innerHTML = `
      <div class="empty-cat">
        <div class="empty-cat-icon">🛍️</div>
        <h2>${cat}</h2>
        <p>Premium products are arriving soon. Stay tuned!</p>
        <button class="btn-auth" style="display:inline-block;padding:12px 28px" onclick="loadCat('For You')">← Back to Home</button>
      </div>
    `;
    return;
  }
  area.innerHTML = `
    <div class="sec-hdr">
      <h2 class="sec-title">${cat} <span class="sec-line"></span></h2>
      <span style="color:var(--text-3);font-size:13px">${prods.length} products</span>
    </div>
    <div class="pgrid" id="g-cat"></div>
  `;
  renderGrid(prods, 'g-cat');
}

/* ════════════════════════════════════════════════ RENDER GRID */
function renderGrid(prods, gridId) {
  const g = $(gridId);
  if (!g) return;
  if (!prods.length) {
    g.innerHTML = '<div style="grid-column:1/-1;padding:40px;text-align:center;color:var(--text-3)">No products found.</div>';
    return;
  }
  g.innerHTML = prods.map((p, i) => cardHTML(p, i)).join('');
}

function cardHTML(p, delay = 0) {
  const wished = APP.wishlist.some(w => w.id === p.id);
  return `
  <div class="pcard" style="animation-delay:${delay * 55}ms" onclick="openProduct(${p.id})">
    <button class="pcard-wish${wished ? ' wished' : ''}" onclick="event.stopPropagation();toggleWish(${p.id},this)" title="Wishlist">♡</button>
    <div class="pcard-img">
      <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.parentNode.innerHTML='<div style=font-size:72px;color:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;height:100%;width:100%>📦</div>'"/>
      <span class="pcard-badge">${p.badge}</span>
      <span class="pcard-disc">${p.disc}% OFF</span>
    </div>
    <div class="pcard-info">
      <div class="pcard-brand">${p.brand}</div>
      <div class="pcard-name">${p.name}</div>
      <div class="pcard-stars">${stars(p.rating)}</div>
      <div class="pcard-rcnt">(${p.reviews.toLocaleString()} reviews)</div>
      <div class="pcard-prices">
        <span class="pcard-price">${fmt(p.price)}</span>
        <span class="pcard-orig">${fmt(p.orig)}</span>
      </div>
      <button class="pcard-atc" id="atc-${p.id}" onclick="event.stopPropagation();addToCart(${p.id})">+ Add to Cart</button>
    </div>
  </div>`;
}

/* ════════════════════════════════════════════════ PRODUCT MODAL */
window.openProduct = function(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const saving = p.orig - p.price;
  const wished = APP.wishlist.some(w => w.id === p.id);

  $('prod-modal-body').innerHTML = `
    <div class="prod-modal-grid">
      <div>
        <img class="pm-img" src="${p.img}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/400x400/0d1b4b/ffffff?text=📦'"/>
      </div>
      <div class="pm-info">
        <span class="pm-badge">${p.badge}</span>
        <div class="pm-brand">${p.brand}</div>
        <h2 class="pm-name">${p.name}</h2>
        <div class="pm-rating">
          <span class="pm-stars">${stars(p.rating)}</span>
          <span class="pm-rcnt">${p.rating} · ${p.reviews.toLocaleString()} reviews</span>
        </div>
        <div class="pm-prices">
          <span class="pm-price">${fmt(p.price)}</span>
          <span class="pm-orig">${fmt(p.orig)}</span>
          <span class="pm-save">Save ${fmt(saving)}</span>
        </div>
        <div class="pm-meta">
          ✅ In Stock &nbsp;|&nbsp; 🚚 Free Delivery in 2–4 days<br>
          ↩️ 10-Day Easy Returns &nbsp;|&nbsp; 🛡️ 1 Year Warranty<br>
          📦 Sold & fulfilled by <strong>EliteCommerce Official</strong>
        </div>
        <div class="pm-btns">
          <button class="btn-auth" onclick="addToCart(${p.id});closeProdModal()">🛒 Add to Cart</button>
          <button class="btn-buy-now" onclick="addToCart(${p.id});closeProdModal();setTimeout(openCart,300)">⚡ Buy Now</button>
          <button class="btn-buy-now${wished ? ' wished' : ''}" id="pm-wish-btn" onclick="toggleWishFromModal(${p.id})">${wished ? '♥ Wishlisted' : '♡ Add to Wishlist'}</button>
        </div>
      </div>
    </div>
  `;
  $('prod-mask').classList.add('open');
  $('prod-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
};
window.closeProdModal = function() {
  $('prod-mask').classList.remove('open');
  $('prod-modal').classList.remove('open');
  document.body.style.overflow = '';
};
window.toggleWishFromModal = function(id) {
  toggleWish(id);
  const p = PRODUCTS.find(x => x.id === id);
  const wished = APP.wishlist.some(w => w.id === id);
  const btn = $('pm-wish-btn');
  if (btn) btn.textContent = wished ? '♥ Wishlisted' : '♡ Add to Wishlist';
};

/* ════════════════════════════════════════════════ CART */
window.addToCart = function(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const ex = APP.cart.find(i => i.id === id);
  if (ex) ex.qty++;
  else APP.cart.push({ id, qty: 1, product: p });
  updateBadges();
  renderCartItems();
  saveUser();
  toast(`<strong>${p.name}</strong> added to cart!`);

  // Button feedback
  const btn = $('atc-' + id);
  if (btn) {
    btn.classList.add('added');
    setTimeout(() => btn.classList.remove('added'), 1400);
  }

  // Badge bump
  const badge = $('cart-badge');
  badge.classList.remove('bump');
  void badge.offsetWidth;
  badge.classList.add('bump');
};

window.openCart = function() {
  renderCartItems();
  $('cart-mask').classList.add('open');
  $('cart-drawer').classList.add('open');
  document.body.style.overflow = 'hidden';
};
window.closeCart = function() {
  $('cart-mask').classList.remove('open');
  $('cart-drawer').classList.remove('open');
  document.body.style.overflow = '';
};

function renderCartItems() {
  const body = $('cart-body');
  const totalEl = $('cart-total');
  if (!APP.cart.length) {
    body.innerHTML = '<div class="cart-empty"><span class="cart-empty-ico">🛒</span><p>Your cart is empty.</p></div>';
    totalEl.textContent = '₹0';
    return;
  }
  let total = 0;
  body.innerHTML = APP.cart.map(item => {
    const sub = item.product.price * item.qty;
    total += sub;
    return `
      <div class="cart-item">
        <img class="ci-img" src="${item.product.img}" alt="${item.product.name}" onerror="this.src='https://via.placeholder.com/74x74/0d1b4b/fff?text=📦'"/>
        <div class="ci-info">
          <div class="ci-brand">${item.product.brand}</div>
          <div class="ci-name">${item.product.name}</div>
          <div class="ci-price">${fmt(sub)}</div>
          <div class="ci-controls">
            <button class="ci-qty-btn" onclick="updateQty(${item.id},${item.qty - 1})">−</button>
            <span class="ci-qty-val">${item.qty}</span>
            <button class="ci-qty-btn" onclick="updateQty(${item.id},${item.qty + 1})">+</button>
            <button class="ci-remove" onclick="removeFromCart(${item.id})">🗑</button>
          </div>
        </div>
      </div>`;
  }).join('');
  totalEl.textContent = fmt(total);
}

window.updateQty = function(id, qty) {
  if (qty < 1) { removeFromCart(id); return; }
  const item = APP.cart.find(i => i.id === id);
  if (item) item.qty = qty;
  updateBadges(); renderCartItems(); saveUser();
};
window.removeFromCart = function(id) {
  APP.cart = APP.cart.filter(i => i.id !== id);
  updateBadges(); renderCartItems(); saveUser();
  toast('Item removed from cart', 'info');
};

/* ════════════════════════════════════════════════ WISHLIST */
window.toggleWish = function(id, btn) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const idx = APP.wishlist.findIndex(w => w.id === id);
  if (idx === -1) {
    APP.wishlist.push(p);
    toast(`♡ Added to wishlist!`);
    if (btn) btn.classList.add('wished');
  } else {
    APP.wishlist.splice(idx, 1);
    toast('Removed from wishlist', 'info');
    if (btn) btn.classList.remove('wished');
  }
  updateBadges(); saveUser();
  renderWishlist();
};

window.toggleWishlist = function() {
  renderWishlist();
  $('wish-mask').classList.toggle('open');
  $('wish-drawer').classList.toggle('open');
};
window.closeWishlist = function() {
  $('wish-mask').classList.remove('open');
  $('wish-drawer').classList.remove('open');
};

function renderWishlist() {
  const body = $('wish-body');
  if (!APP.wishlist.length) {
    body.innerHTML = '<div class="cart-empty"><span class="cart-empty-ico">♡</span><p>Your wishlist is empty.</p></div>';
    return;
  }
  body.innerHTML = APP.wishlist.map(p => `
    <div class="wish-item">
      <img class="wi-img" src="${p.img}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/56x56/0d1b4b/fff?text=📦'"/>
      <div class="wi-info">
        <div class="wi-name">${p.name}</div>
        <div class="wi-price">${fmt(p.price)}</div>
      </div>
      <button class="ci-qty-btn" onclick="addToCart(${p.id});closeWishlist()" style="margin-right:6px" title="Add to cart">🛒</button>
      <button class="wi-rm" onclick="toggleWish(${p.id})" title="Remove">✕</button>
    </div>
  `).join('');
}

/* ════════════════════════════════════════════════ CHECKOUT */
window.openCheckout = function() {
  if (!APP.cart.length) { toast('Your cart is empty!', 'error'); return; }
  closeCart();
  let total = 0;
  const rows = APP.cart.map(i => {
    const sub = i.product.price * i.qty; total += sub;
    return `<div class="chk-row"><span>${i.product.name} ×${i.qty}</span><span>${fmt(sub)}</span></div>`;
  }).join('');
  $('chk-summary').innerHTML = rows + `<div class="chk-total-row"><span>Total Payable</span><span>${fmt(total)}</span></div>`;
  $('chk-mask').classList.add('open');
  $('chk-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
};
window.closeCheckout = function() {
  $('chk-mask').classList.remove('open');
  $('chk-modal').classList.remove('open');
  document.body.style.overflow = '';
};
window.placeOrder = function() {
  const addr = $('chk-addr').value.trim();
  if (!addr) { toast('Please enter delivery address', 'error'); return; }
  const total = APP.cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const order = {
    id: 'EC' + Date.now().toString().slice(-8),
    items: APP.cart.map(i => ({ name: i.product.name, qty: i.qty, price: i.product.price })),
    total, address: addr,
    payment: $('chk-pay').value,
    date: new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }),
    status: 'Confirmed'
  };
  APP.orders.unshift(order);
  APP.cart = [];
  saveUser(); updateBadges(); renderCartItems();
  closeCheckout();
  $('success-order-id').textContent = 'Order #' + order.id;
  $('order-success').classList.add('open');
  document.body.style.overflow = 'hidden';
  $('chk-addr').value = '';
};
window.closeSuccess = function() {
  $('order-success').classList.remove('open');
  document.body.style.overflow = '';
};

/* ════════════════════════════════════════════════ PROFILE */
window.toggleProfile = function() {
  $('profile-panel').classList.toggle('open');
  $('pp-orders').innerHTML = '';
};
window.closeProfile = function() {
  $('profile-panel').classList.remove('open');
};
window.showOrders = function() {
  const el = $('pp-orders');
  if (!APP.orders.length) {
    el.innerHTML = '<div style="color:var(--text-3);font-size:12px;padding:10px 0">No orders yet.</div>';
    return;
  }
  el.innerHTML = APP.orders.map(o => `
    <div class="pp-order">
      <div class="pp-oid">Order #${o.id}</div>
      <div style="color:var(--text-3);font-size:11px;margin:2px 0">${o.items.length} item(s) · ${fmt(o.total)} · ${o.date}</div>
      <div class="pp-ostatus">✅ ${o.status}</div>
    </div>
  `).join('');
};

document.addEventListener('click', e => {
  const pp = $('profile-panel');
  if (pp && pp.classList.contains('open') && !pp.contains(e.target) && !e.target.closest('.h-act')) {
    closeProfile();
  }
});

/* ════════════════════════════════════════════════ SEARCH */
window.doSearch = function() {
  const q = $('search-inp').value.trim().toLowerCase();
  if (!q) return;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  const hero = $('hero-section');
  if (hero) hero.style.display = 'none';
  const area = $('content-area');
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.cat.toLowerCase().includes(q) ||
    p.sub.toLowerCase().includes(q)
  );
  area.innerHTML = `
    <div class="sec-hdr">
      <h2 class="sec-title">🔍 Results for "${q}" <span class="sec-line"></span></h2>
      <span style="color:var(--text-3);font-size:13px">${results.length} products found</span>
    </div>
    <div class="pgrid" id="g-search"></div>
  `;
  renderGrid(results, 'g-search');
};

/* ════════════════════════════════════════════════ BADGES */
function updateBadges() {
  const cartCount = APP.cart.reduce((s, i) => s + i.qty, 0);
  const wishCount = APP.wishlist.length;
  $('cart-badge').textContent = cartCount;
  $('wish-badge').textContent = wishCount;
}

/* ════════════════════════════════════════════════ GLOBAL EXPOSE */
window.navHome = () => {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('[data-cat="For You"]')?.classList.add('active');
  const hero = $('hero-section');
  if (hero) hero.style.display = '';
  loadCat('For You');
};

/* ════════════════════════════════════════════════ AUTO-INIT */
window.addEventListener('DOMContentLoaded', () => {
  if (APP.user) initStore();
});
