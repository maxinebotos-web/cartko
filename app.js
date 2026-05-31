// ── PRODUCT DATA ──────────────────────────────────────────
const products = [
  {
    id: 1, name: "Linen Wrap Dress", brand: "AURA", category: "women",
    price: 1299, originalPrice: 1799, discount: 28,
    badge: "sale", stars: 4.8, reviews: 124,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
    desc: "A relaxed linen wrap dress perfect for warm days. Adjustable tie waist and flutter sleeves for an effortlessly chic look.",
    sizes: ["XS","S","M","L","XL"],
  },
  {
    id: 2, name: "Slim-Fit Polo Shirt", brand: "NORDEK", category: "men",
    price: 899, originalPrice: null, discount: 0,
    badge: "new", stars: 4.6, reviews: 88,
    image: "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80",
    desc: "Classic slim-fit polo crafted from breathable piqué cotton. A wardrobe staple that takes you from office to weekend.",
    sizes: ["S","M","L","XL","XXL"],
  },
  {
    id: 3, name: "Woven Straw Tote", brand: "SOLEIL", category: "accessories",
    price: 799, originalPrice: 1199, discount: 33,
    badge: "sale", stars: 4.9, reviews: 213,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&q=80",
    desc: "Handwoven natural straw tote with leather handles. Spacious enough for beach days, stylish enough for brunch.",
    sizes: ["One Size"],
  },
  {
    id: 4, name: "High-Waist Trousers", brand: "AURA", category: "women",
    price: 1599, originalPrice: null, discount: 0,
    badge: "new", stars: 4.7, reviews: 56,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4b3b8f?w=600&q=80",
    desc: "Tailored high-waist trousers with a wide-leg silhouette. Versatile enough to dress up or down for any occasion.",
    sizes: ["XS","S","M","L","XL"],
  },
  {
    id: 5, name: "Canvas Sneakers", brand: "STRIDE", category: "men",
    price: 1899, originalPrice: 2499, discount: 24,
    badge: "sale", stars: 4.5, reviews: 302,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    desc: "Retro-inspired canvas low-tops with vulcanized soles. Clean lines, timeless silhouette — the everyday essential.",
    sizes: ["39","40","41","42","43","44","45"],
  },
  {
    id: 6, name: "Silk Scarf", brand: "SOLEIL", category: "accessories",
    price: 699, originalPrice: null, discount: 0,
    badge: "hot", stars: 4.9, reviews: 178,
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80",
    desc: "100% silk square scarf with a hand-rolled hem. Wear it around your neck, in your hair, or on your bag for instant elegance.",
    sizes: ["One Size"],
  },
  {
    id: 7, name: "Oversized Blazer", brand: "AURA", category: "women",
    price: 2299, originalPrice: 3199, discount: 28,
    badge: "sale", stars: 4.8, reviews: 91,
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&q=80",
    desc: "A boyfriend-cut blazer in a premium crepe fabric. Power dressing made effortless — wear over anything.",
    sizes: ["XS","S","M","L","XL"],
  },
  {
    id: 8, name: "Cargo Shorts", brand: "NORDEK", category: "men",
    price: 999, originalPrice: null, discount: 0,
    badge: "new", stars: 4.4, reviews: 44,
    image: "https://images.unsplash.com/photo-1598522325074-042db73aa4e6?w=600&q=80",
    desc: "Modern slim-fit cargo shorts with minimal pocket detailing. The outdoors-meets-city essential for warm-weather days.",
    sizes: ["S","M","L","XL","XXL"],
  },
  {
    id: 9, name: "Gold Hoop Earrings", brand: "SOLEIL", category: "accessories",
    price: 499, originalPrice: 799, discount: 38,
    badge: "sale", stars: 4.7, reviews: 267,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80",
    desc: "14k gold-filled statement hoops with a hammered texture. The finishing touch every outfit needs.",
    sizes: ["One Size"],
  },
  {
    id: 10, name: "Ribbed Crop Top", brand: "AURA", category: "women",
    price: 599, originalPrice: null, discount: 0,
    badge: "hot", stars: 4.6, reviews: 199,
    image: "https://images.unsplash.com/photo-1503342564405-0293e59c4fef?w=600&q=80",
    desc: "A fitted ribbed crop top in soft stretch jersey. Pairs with everything from high-waist jeans to midi skirts.",
    sizes: ["XS","S","M","L","XL"],
  },
  {
    id: 11, name: "Linen Button-Down", brand: "NORDEK", category: "men",
    price: 1199, originalPrice: 1599, discount: 25,
    badge: "sale", stars: 4.8, reviews: 137,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
    desc: "A relaxed linen button-down shirt in a breezy loose fit. Perfect for tropical climates and warm evenings.",
    sizes: ["S","M","L","XL","XXL"],
  },
  {
    id: 12, name: "Bucket Hat", brand: "STRIDE", category: "accessories",
    price: 449, originalPrice: null, discount: 0,
    badge: "new", stars: 4.5, reviews: 83,
    image: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=600&q=80",
    desc: "A reversible cotton twill bucket hat with UV protection. Packable, versatile, and endlessly stylish.",
    sizes: ["S/M","L/XL"],
  },
  {
    id: 13, name: "Floral Midi Skirt", brand: "AURA", category: "women",
    price: 1099, originalPrice: 1499, discount: 27,
    badge: "sale", stars: 4.9, reviews: 312,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80",
    desc: "A flowy floral midi skirt with an elastic waist. The kind of skirt you'll reach for all season long.",
    sizes: ["XS","S","M","L","XL"],
  },
  {
    id: 14, name: "Denim Jacket", brand: "NORDEK", category: "men",
    price: 2599, originalPrice: null, discount: 0,
    badge: "new", stars: 4.7, reviews: 58,
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80",
    desc: "A classic rigid denim jacket in a dark indigo wash. Layer it over everything — it only gets better with wear.",
    sizes: ["S","M","L","XL","XXL"],
  },
  {
    id: 15, name: "Leather Belt", brand: "SOLEIL", category: "accessories",
    price: 649, originalPrice: 999, discount: 35,
    badge: "sale", stars: 4.6, reviews: 145,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    desc: "Full-grain leather belt with a brushed brass buckle. Built to last and styled to elevate any look.",
    sizes: ["S","M","L","XL"],
  },
  {
    id: 16, name: "Pleated Mini Dress", brand: "AURA", category: "women",
    price: 1499, originalPrice: null, discount: 0,
    badge: "hot", stars: 4.8, reviews: 224,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    desc: "A satin-finish pleated mini dress with spaghetti straps. Go from rooftop bars to weekend brunches in style.",
    sizes: ["XS","S","M","L","XL"],
  },
];

// ── STATE ──────────────────────────────────────────────────
let cart      = JSON.parse(localStorage.getItem('cartko_cart') || '[]');
let wishlist  = JSON.parse(localStorage.getItem('cartko_wish') || '[]');
let currentFilter  = 'all';
let currentSort    = 'default';
let currentSlide   = 0;
let slideTimer;
let modalProduct   = null;
let selectedSize   = null;

// ── INIT ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  initHero();
  updateBadges();
  window.addEventListener('scroll', handleScroll);
});

// ── SCROLL ────────────────────────────────────────────────
function handleScroll() {
  const nav = document.getElementById('navbar');
  nav.classList.toggle('scrolled', window.scrollY > 60);
}

// ── HERO SLIDER ───────────────────────────────────────────
function initHero() {
  const slides = document.querySelectorAll('.hero-slide');
  const dotsEl = document.getElementById('heroDots');
  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'hero-dot' + (i === 0 ? ' active' : '');
    d.onclick = () => goSlide(i);
    dotsEl.appendChild(d);
  });
  startSlideTimer();
}

function startSlideTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => changeSlide(1), 5000);
}

function changeSlide(dir) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
  startSlideTimer();
}

function goSlide(i) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = i;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
  startSlideTimer();
}

// ── FILTER & SORT ─────────────────────────────────────────
function filterCategory(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderProducts();
}

function sortProducts() {
  currentSort = document.getElementById('sortSelect').value;
  renderProducts();
}

function handleSearch() {
  renderProducts();
}

// ── RENDER PRODUCTS ───────────────────────────────────────
function renderProducts() {
  const grid    = document.getElementById('productGrid');
  const query   = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const countEl = document.getElementById('resultsCount');

  let filtered = products.filter(p => {
    const catMatch = currentFilter === 'all' || p.category === currentFilter ||
                     (currentFilter === 'sale' && p.discount > 0);
    const searchMatch = !query ||
      p.name.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query);
    return catMatch && searchMatch;
  });

  // Sort
  if (currentSort === 'price-asc')  filtered.sort((a,b) => a.price - b.price);
  if (currentSort === 'price-desc') filtered.sort((a,b) => b.price - a.price);
  if (currentSort === 'name-asc')   filtered.sort((a,b) => a.name.localeCompare(b.name));

  countEl.textContent = `Showing ${filtered.length} item${filtered.length !== 1 ? 's' : ''}`;

  grid.innerHTML = filtered.length === 0
    ? `<div style="grid-column:1/-1;text-align:center;padding:80px 20px;color:var(--gray)">
         <div style="font-size:48px;margin-bottom:16px">🔍</div>
         <p style="font-size:18px;font-weight:600">No items found</p>
         <p>Try a different search or filter.</p>
       </div>`
    : filtered.map((p, idx) => productCard(p, idx)).join('');
}

function productCard(p, idx) {
  const isWished = wishlist.includes(p.id);
  const stars = '★'.repeat(Math.floor(p.stars)) + (p.stars % 1 >= 0.5 ? '½' : '');
  const delay = (idx % 8) * 60;
  return `
  <div class="product-card" style="animation-delay:${delay}ms">
    <div class="product-img-wrap" onclick="openModal(${p.id})">
      <img src="${p.image}" alt="${p.name}" loading="lazy" />
      ${p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge}</span>` : ''}
      <div class="product-actions">
        <button class="btn-cart-quick" onclick="event.stopPropagation();quickAddToCart(${p.id})">Add to Cart</button>
        <button class="btn-wish${isWished ? ' wished' : ''}" onclick="event.stopPropagation();toggleWishItem(${p.id})" title="Wishlist">
          ${isWished ? '♥' : '♡'}
        </button>
      </div>
    </div>
    <div class="product-info">
      <p class="product-brand">${p.brand}</p>
      <p class="product-name" onclick="openModal(${p.id})">${p.name}</p>
      <div class="product-price-row">
        <span class="price-current">₱${p.price.toLocaleString()}</span>
        ${p.originalPrice ? `<span class="price-original">₱${p.originalPrice.toLocaleString()}</span>` : ''}
        ${p.discount ? `<span class="price-discount">-${p.discount}%</span>` : ''}
      </div>
      <div>
        <span class="stars">${stars}</span>
        <span class="review-count">(${p.reviews})</span>
      </div>
    </div>
  </div>`;
}

// ── CART ──────────────────────────────────────────────────
function quickAddToCart(id) {
  const p = products.find(x => x.id === id);
  addToCart(p, p.sizes[0]);
}

function addToCart(product, size) {
  const key = `${product.id}-${size}`;
  const existing = cart.find(x => x.key === key);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ key, id: product.id, size, qty: 1 });
  }
  saveCart();
  updateBadges();
  showToast(`✓  ${product.name} added to cart`);
}

function removeFromCart(key) {
  cart = cart.filter(x => x.key !== key);
  saveCart();
  updateBadges();
  renderCart();
}

function changeQty(key, delta) {
  const item = cart.find(x => x.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(key);
  else { saveCart(); renderCart(); updateBadges(); }
}

function saveCart()    { localStorage.setItem('cartko_cart', JSON.stringify(cart)); }
function saveWishlist(){ localStorage.setItem('cartko_wish', JSON.stringify(wishlist)); }

function updateBadges() {
  const cartCount = cart.reduce((s, x) => s + x.qty, 0);
  const wishCount = wishlist.length;
  const cb = document.getElementById('cartBadge');
  const wb = document.getElementById('wishBadge');
  cb.textContent = cartCount;
  wb.textContent = wishCount;
  cb.classList.toggle('show', cartCount > 0);
  wb.classList.toggle('show', wishCount > 0);
}

function renderCart() {
  const el = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (cart.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="empty-icon">🛍️</div><p>Your cart is empty.<br>Start shopping!</p></div>`;
    footer.innerHTML = '';
    return;
  }
  el.innerHTML = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    return `
    <div class="cart-item">
      <img src="${p.image}" alt="${p.name}" />
      <div class="cart-item-info">
        <p class="cart-item-brand">${p.brand}</p>
        <p class="cart-item-name">${p.name}</p>
        <p class="cart-item-price">₱${(p.price * item.qty).toLocaleString()}</p>
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty('${item.key}',-1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.key}',1)">+</button>
          <button class="remove-item" onclick="removeFromCart('${item.key}')">Remove</button>
        </div>
        <small style="color:var(--gray);font-size:11px">Size: ${item.size}</small>
      </div>
    </div>`;
  }).join('');

  const total = cart.reduce((s, item) => {
    const p = products.find(x => x.id === item.id);
    return s + p.price * item.qty;
  }, 0);
  footer.innerHTML = `
    <div class="cart-subtotal">
      <span>Subtotal</span>
      <span>₱${total.toLocaleString()}</span>
    </div>
    <button class="checkout-btn" onclick="checkout()">Checkout →</button>
    <button class="continue-btn" onclick="toggleCart()">Continue Shopping</button>`;
}

function checkout() {
  showToast('🎉  Order placed! Thank you for shopping at CartKo!');
  cart = [];
  saveCart();
  updateBadges();
  renderCart();
  setTimeout(closeAll, 1200);
}

// ── WISHLIST ──────────────────────────────────────────────
function toggleWishItem(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(x => x !== id);
    showToast('Removed from wishlist');
  } else {
    wishlist.push(id);
    showToast('♥  Added to wishlist');
  }
  saveWishlist();
  updateBadges();
  renderProducts();
  renderWishlist();
}

function renderWishlist() {
  const el = document.getElementById('wishItems');
  if (wishlist.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="empty-icon">♡</div><p>Your wishlist is empty.<br>Heart items you love!</p></div>`;
    return;
  }
  el.innerHTML = wishlist.map(id => {
    const p = products.find(x => x.id === id);
    return `
    <div class="cart-item">
      <img src="${p.image}" alt="${p.name}" />
      <div class="cart-item-info">
        <p class="cart-item-brand">${p.brand}</p>
        <p class="cart-item-name">${p.name}</p>
        <p class="cart-item-price">₱${p.price.toLocaleString()}</p>
        <div class="qty-row" style="margin-top:8px">
          <button class="qty-btn" style="width:auto;padding:6px 14px;border-radius:6px" onclick="quickAddToCart(${p.id})">Add to Cart</button>
          <button class="remove-item" onclick="toggleWishItem(${p.id})">Remove</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ── PRODUCT MODAL ─────────────────────────────────────────
function openModal(id) {
  modalProduct = products.find(x => x.id === id);
  selectedSize = modalProduct.sizes[0];
  const p = modalProduct;
  document.getElementById('modalBody').innerHTML = `
    <img class="modal-img" src="${p.image}" alt="${p.name}" />
    <div class="modal-details">
      <p class="modal-brand">${p.brand}</p>
      <h2 class="modal-name">${p.name}</h2>
      <div class="modal-price-row">
        <span class="modal-price">₱${p.price.toLocaleString()}</span>
        ${p.originalPrice ? `<span class="price-original">₱${p.originalPrice.toLocaleString()}</span>` : ''}
        ${p.discount ? `<span class="price-discount">-${p.discount}%</span>` : ''}
      </div>
      <p class="modal-desc">${p.desc}</p>
      <p class="size-label">Select Size</p>
      <div class="size-options" id="sizeOptions">
        ${p.sizes.map(s => `<button class="size-btn${s === selectedSize ? ' active' : ''}" onclick="selectSize('${s}',this)">${s}</button>`).join('')}
      </div>
      <button class="modal-add-btn" onclick="addFromModal()">Add to Cart — ₱${p.price.toLocaleString()}</button>
    </div>`;
  document.getElementById('modalOverlay').classList.add('show');
  document.getElementById('productModal').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function selectSize(size, btn) {
  selectedSize = size;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function addFromModal() {
  addToCart(modalProduct, selectedSize);
  closeModal();
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('show');
  document.getElementById('productModal').classList.remove('show');
  document.body.style.overflow = '';
}

// ── DRAWERS ───────────────────────────────────────────────
function toggleCart() {
  const d = document.getElementById('cartDrawer');
  const w = document.getElementById('wishDrawer');
  const o = document.getElementById('overlay');
  const isOpen = d.classList.contains('open');
  w.classList.remove('open');
  if (isOpen) { d.classList.remove('open'); o.classList.remove('show'); document.body.style.overflow = ''; }
  else { renderCart(); d.classList.add('open'); o.classList.add('show'); document.body.style.overflow = 'hidden'; }
}

function toggleWishlist() {
  const d = document.getElementById('wishDrawer');
  const c = document.getElementById('cartDrawer');
  const o = document.getElementById('overlay');
  const isOpen = d.classList.contains('open');
  c.classList.remove('open');
  if (isOpen) { d.classList.remove('open'); o.classList.remove('show'); document.body.style.overflow = ''; }
  else { renderWishlist(); d.classList.add('open'); o.classList.add('show'); document.body.style.overflow = 'hidden'; }
}

function closeAll() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('wishDrawer').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
  document.body.style.overflow = '';
}

// ── SEARCH ────────────────────────────────────────────────
function toggleSearch() {
  const s = document.getElementById('searchOverlay');
  const isOpen = s.classList.contains('open');
  s.classList.toggle('open');
  if (!isOpen) {
    setTimeout(() => document.getElementById('searchInput').focus(), 300);
  } else {
    document.getElementById('searchInput').value = '';
    renderProducts();
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    toggleSearch();
    closeModal();
  }
});

// ── NEWSLETTER ────────────────────────────────────────────
function subscribeNewsletter(e) {
  e.preventDefault();
  const msg = document.getElementById('nlMsg');
  msg.textContent = '🎉 You\'re on the list! Welcome to CartKo.';
  e.target.reset();
  setTimeout(() => msg.textContent = '', 5000);
}

// ── HAMBURGER ─────────────────────────────────────────────
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// ── SCROLL TO SHOP ────────────────────────────────────────
function scrollToShop() {
  document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

// ── TOAST ─────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}
