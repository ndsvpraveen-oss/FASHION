const products = [
  { id: 1, name: 'Oversized Linen Shirt', category: 'Women', type: 'Shirts', price: 2249, original: 2499, discount: 10, badge: 'Bestseller', colors: ['#e7dfd1', '#c4b8a4', '#292a27'], image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=85', description: 'An easy, airy layer cut from beautifully soft linen. Designed with a relaxed shoulder and a little room to move.' },
  { id: 2, name: 'Classic Tailored Blazer', category: 'Men', type: 'Tailoring', price: 4249, original: 4999, discount: 15, badge: 'New arrival', colors: ['#56544e', '#c7bca9'], image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85', description: 'A modern take on the forever blazer. Clean lines, considered construction and just the right amount of structure.' },
  { id: 3, name: 'Minimal Cotton T-Shirt', category: 'Women', type: 'Essentials', price: 849, original: 999, discount: 15, badge: '', colors: ['#eeeae1', '#373936', '#b69b7a'], image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85', description: 'The everyday essential, perfected. Made from soft, substantial cotton with a relaxed, considered fit.' },
  { id: 4, name: 'Wide-Leg Trousers', category: 'Men', type: 'Trousers', price: 1954, original: 2299, discount: 15, badge: 'Bestseller', colors: ['#393a37', '#c4b9a8'], image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85', description: 'Fluid, tailored trousers with a confident drape. An effortless foundation for workdays and everything after.' },
  { id: 5, name: 'Signature Leather Bag', category: 'Accessories', type: 'Leather goods', price: 3399, original: 3999, discount: 15, badge: 'New arrival', colors: ['#704c36', '#222321', '#c3ad8b'], image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85', description: 'A softly structured silhouette in supple-feel leather. Spacious enough for the day, refined enough for the evening.' },
  { id: 6, name: 'Everyday Knit Sweater', category: 'Women', type: 'Knitwear', price: 2379, original: 2799, discount: 15, badge: '', colors: ['#ded6c9', '#8e8171', '#343633'], image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85', description: 'A soft, tactile knit with an easy shape and timeless appeal. The layer you will keep close all season.' },
  { id: 7, name: 'Minimal Leather Sneakers', category: 'Footwear', type: 'Leather shoes', price: 2974, original: 3499, discount: 15, badge: 'Bestseller', colors: ['#efede7', '#80715f'], image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85', description: 'A clean-lined everyday sneaker with a considered profile, made to take the long way home.' },
  { id: 8, name: 'Classic Gold-Tone Watch', category: 'Accessories', type: 'Fine details', price: 1699, original: 1999, discount: 15, badge: '', colors: ['#c19a55', '#b8b5ae'], image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85', description: 'A quietly striking finishing touch. A refined gold-tone case meets a beautifully simple dial.' },
  { id: 9, name: 'Soft-Form Leather Loafer', category: 'Footwear', type: 'Leather shoes', price: 3149, original: 3499, discount: 10, badge: 'New arrival', colors: ['#604632', '#242522'], image: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=900&q=85', description: 'An elegant, easy-to-wear loafer with a supple finish and a shape that only gets better with time.' },
  { id: 10, name: 'Relaxed Cotton Overshirt', category: 'Men', type: 'Shirts', price: 2549, original: 2999, discount: 15, badge: 'New arrival', colors: ['#c5b9a7', '#4b4a43'], image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85', description: 'A versatile midweight layer with an understated texture. Wear it open, buttoned or borrowed.' },
  { id: 11, name: 'Sculpted Shoulder Bag', category: 'Accessories', type: 'Leather goods', price: 3649, original: 3999, discount: 9, badge: 'New arrival', colors: ['#9a7359', '#292a27'], image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85', description: 'A new essential with a softly sculptural shape, an adjustable strap and space for the little things.' },
  { id: 12, name: 'Fine-Rib Knit Polo', category: 'Men', type: 'Knitwear', price: 2124, original: 2499, discount: 15, badge: 'New arrival', colors: ['#ded8cc', '#343633', '#8b7662'], image: 'https://images.unsplash.com/photo-1627225924765-552d49cf47ad?auto=format&fit=crop&w=900&q=85', description: 'A fine-ribbed knit polo that brings a softer point of view to everyday dressing.' }
];

const productGrid = document.querySelector('#product-grid');
const arrivalTrack = document.querySelector('#arrival-track');
const cart = new Map();
const favourites = new Set();
let activeFilter = 'All';
let searchQuery = '';
let toastTimer;

const formatPrice = value => `₹${value.toLocaleString('en-IN')}`;
const swatches = colors => colors.map(color => `<span class="swatch" style="background:${color}" aria-label="Available colour"></span>`).join('');

function productCard(product, arrival = false) {
  const badge = arrival ? 'New arrival' : product.badge;
  return `<article class="${arrival ? 'arrival-card' : 'product-card'}" data-product-id="${product.id}">
    <div class="product-image-wrap">
      ${badge ? `<span class="product-badge">${badge}</span>` : ''}
      <button class="wishlist-button${favourites.has(product.id) ? ' is-favourite' : ''}" data-wishlist="${product.id}" aria-label="${favourites.has(product.id) ? 'Remove from' : 'Add to'} wishlist" aria-pressed="${favourites.has(product.id)}">${favourites.has(product.id) ? '♥' : '♡'}</button>
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <button class="image-quick-view" data-quick-view="${product.id}" aria-label="View details for ${product.name}">↗</button>
      <button class="quick-add" data-add-cart="${product.id}" aria-label="Add ${product.name} to bag">Quick add <span>+</span></button>
    </div>
    <div class="product-info">
      <div class="product-name-row"><h3 class="product-name"><button class="product-name-button" data-quick-view="${product.id}">${product.name}</button></h3></div>
      <p class="product-category">${product.category} · ${product.type}</p>
      <div class="product-prices"><span class="price">${formatPrice(product.price)}</span><span class="price-old">${formatPrice(product.original)}</span><span class="discount">-${product.discount}%</span></div>
      <div class="colour-row" aria-label="Available colours">${swatches(product.colors)}</div>
    </div>
  </article>`;
}

function renderProducts() {
  const visible = products.filter(product => {
    const categoryMatch = activeFilter === 'All' || product.category === activeFilter;
    const queryMatch = !searchQuery || `${product.name} ${product.category} ${product.type}`.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && queryMatch;
  });
  productGrid.innerHTML = visible.length ? visible.map(product => productCard(product)).join('') : '<p class="no-results">Nothing in this edit just yet. Try another search.</p>';
}

function renderArrivals() {
  arrivalTrack.innerHTML = products.filter(product => product.badge === 'New arrival').slice(0, 6).map(product => productCard(product, true)).join('');
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

function addToCart(id, quantity = 1) {
  const product = products.find(item => item.id === Number(id));
  if (!product) return;
  const existing = cart.get(product.id);
  cart.set(product.id, { product, quantity: (existing?.quantity || 0) + quantity });
  updateCart();
  showToast(`${product.name} added to your bag`);
}

function updateCart() {
  const count = [...cart.values()].reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector('.cart-count').textContent = count;
  document.querySelector('.cart-toggle').setAttribute('aria-label', `Shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`);
  document.querySelector('.drawer-count').textContent = `(${count})`;
  const cartItems = document.querySelector('#cart-items');
  const empty = document.querySelector('#cart-empty');
  const summary = document.querySelector('#cart-summary');
  empty.hidden = count > 0;
  summary.hidden = count === 0;
  cartItems.innerHTML = [...cart.values()].map(({ product, quantity }) => `<div class="cart-line" data-cart-line="${product.id}"><img src="${product.image}" alt=""><div><h3>${product.name}</h3><p>${product.category} · ${product.type}</p><strong>${formatPrice(product.price)}</strong><div class="quantity-control"><button data-quantity="-1" data-id="${product.id}" aria-label="Decrease ${product.name} quantity">−</button><span>${quantity}</span><button data-quantity="1" data-id="${product.id}" aria-label="Increase ${product.name} quantity">+</button></div></div><button class="remove-item" data-remove="${product.id}">Remove</button></div>`).join('');
  const subtotal = [...cart.values()].reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  document.querySelector('#cart-subtotal').textContent = formatPrice(subtotal);
}

function openCart() {
  document.querySelector('#drawer-backdrop').classList.add('is-open');
  document.querySelector('#cart-drawer').classList.add('is-open');
  document.querySelector('#cart-drawer').setAttribute('aria-hidden', 'false');
  document.body.classList.add('drawer-active');
  document.querySelector('.close-drawer').focus();
}
function closeCart() {
  document.querySelector('#drawer-backdrop').classList.remove('is-open');
  document.querySelector('#cart-drawer').classList.remove('is-open');
  document.querySelector('#cart-drawer').setAttribute('aria-hidden', 'true');
  document.body.classList.remove('drawer-active');
}

function setFilter(filter) {
  activeFilter = filter;
  searchQuery = '';
  document.querySelector('#site-search').value = '';
  document.querySelectorAll('.filter-button').forEach(button => {
    const active = button.dataset.filter === filter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderProducts();
}

function openQuickView(id) {
  const product = products.find(item => item.id === Number(id));
  if (!product) return;
  const content = document.querySelector('#quick-view-content');
  content.innerHTML = `<img src="${product.image}" alt="${product.name}"><div class="quick-details"><p class="eyebrow">${product.category} / ${product.type}</p><h2 id="quick-view-title">${product.name}</h2><p>${product.description}</p><div class="product-prices"><span class="price">${formatPrice(product.price)}</span><span class="price-old">${formatPrice(product.original)}</span><span class="discount">-${product.discount}%</span></div><p>Available colours</p><div class="colour-row">${swatches(product.colors)}</div><button class="button button-dark quick-add-cart" data-add-cart="${product.id}">Add to bag <span>↗</span></button></div>`;
  document.querySelector('#quick-view').showModal();
}

productGrid.addEventListener('click', event => {
  const quick = event.target.closest('[data-quick-view]');
  const favourite = event.target.closest('[data-wishlist]');
  if (quick) openQuickView(quick.dataset.quickView);
  if (favourite) {
    const id = Number(favourite.dataset.wishlist);
    favourites.has(id) ? favourites.delete(id) : favourites.add(id);
    const selected = favourites.has(id);
    favourite.classList.toggle('is-favourite', selected);
    favourite.textContent = selected ? '♥' : '♡';
    favourite.setAttribute('aria-pressed', String(selected));
    favourite.setAttribute('aria-label', `${selected ? 'Remove from' : 'Add to'} wishlist`);
    showToast(selected ? 'Saved to your wishlist' : 'Removed from your wishlist');
  }
});
arrivalTrack.addEventListener('click', event => {
  const quick = event.target.closest('[data-quick-view]');
  const favourite = event.target.closest('[data-wishlist]');
  if (quick) openQuickView(quick.dataset.quickView);
  if (favourite) {
    const id = Number(favourite.dataset.wishlist);
    favourites.has(id) ? favourites.delete(id) : favourites.add(id);
    const selected = favourites.has(id);
    favourite.classList.toggle('is-favourite', selected);
    favourite.textContent = selected ? '♥' : '♡';
    favourite.setAttribute('aria-pressed', String(selected));
    showToast(selected ? 'Saved to your wishlist' : 'Removed from your wishlist');
  }
});

document.addEventListener('click', event => {
  const add = event.target.closest('[data-add-cart]');
  if (add) {
    addToCart(add.dataset.addCart);
    if (document.querySelector('#quick-view').open) document.querySelector('#quick-view').close();
  }
  const filterLink = event.target.closest('[data-filter-link]');
  if (filterLink) {
    setFilter(filterLink.dataset.filterLink);
    document.querySelector('#primary-nav').classList.remove('is-open');
    document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
    document.querySelector('.site-header').classList.remove('menu-open');
  }
});

document.querySelectorAll('.filter-button').forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));
document.querySelector('.cart-toggle').addEventListener('click', openCart);
document.querySelector('.close-drawer').addEventListener('click', closeCart);
document.querySelector('#drawer-backdrop').addEventListener('click', closeCart);
document.querySelector('.close-drawer-link').addEventListener('click', closeCart);
document.querySelector('#cart-items').addEventListener('click', event => {
  const quantityButton = event.target.closest('[data-quantity]');
  const removeButton = event.target.closest('[data-remove]');
  if (quantityButton) {
    const id = Number(quantityButton.dataset.id);
    const current = cart.get(id);
    if (!current) return;
    current.quantity += Number(quantityButton.dataset.quantity);
    if (current.quantity <= 0) cart.delete(id);
    updateCart();
  }
  if (removeButton) {
    cart.delete(Number(removeButton.dataset.remove));
    updateCart();
    showToast('Item removed from your bag');
  }
});
document.querySelector('.checkout-button').addEventListener('click', () => showToast('Checkout is coming soon — your edit is saved here.'));
document.querySelector('#quick-view').addEventListener('click', event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.querySelector('.quick-close').addEventListener('click', () => document.querySelector('#quick-view').close());
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeCart(); });

document.querySelector('.search-toggle').addEventListener('click', () => {
  const panel = document.querySelector('.search-panel');
  const open = !panel.classList.contains('is-open');
  panel.classList.toggle('is-open', open);
  panel.setAttribute('aria-hidden', String(!open));
  document.querySelector('.search-toggle').setAttribute('aria-expanded', String(open));
  if (open) document.querySelector('#site-search').focus();
});
document.querySelector('#site-search').addEventListener('input', event => {
  searchQuery = event.target.value.trim();
  activeFilter = 'All';
  document.querySelectorAll('.filter-button').forEach(button => {
    const active = button.dataset.filter === 'All' && !searchQuery;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderProducts();
});
document.querySelector('.search-submit').addEventListener('click', () => {
  document.querySelector('#shop').scrollIntoView({ behavior: 'smooth' });
  document.querySelector('.search-panel').classList.remove('is-open');
  document.querySelector('.search-panel').setAttribute('aria-hidden', 'true');
  document.querySelector('.search-toggle').setAttribute('aria-expanded', 'false');
});
document.querySelector('#site-search').addEventListener('keydown', event => { if (event.key === 'Enter') document.querySelector('.search-submit').click(); });

document.querySelector('.menu-toggle').addEventListener('click', event => {
  const button = event.currentTarget;
  const open = button.getAttribute('aria-expanded') !== 'true';
  button.setAttribute('aria-expanded', String(open));
  document.querySelector('#primary-nav').classList.toggle('is-open', open);
  document.querySelector('.site-header').classList.toggle('menu-open', open);
});
document.querySelectorAll('.slider-arrow').forEach(button => button.addEventListener('click', () => {
  const direction = button.dataset.scroll === 'next' ? 1 : -1;
  arrivalTrack.scrollBy({ left: direction * arrivalTrack.clientWidth * .78, behavior: 'smooth' });
}));
document.querySelector('#newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = document.querySelector('#newsletter-email');
  const message = document.querySelector('#form-message');
  if (!input.value.trim() || !input.validity.valid) {
    message.textContent = 'Please enter a valid email address.';
    message.className = 'form-message error';
    input.focus();
    return;
  }
  message.textContent = 'You’re on the list. Look out for a note from us soon.';
  message.className = 'form-message success';
  event.currentTarget.reset();
});
document.querySelectorAll('[data-filter-link]').forEach(link => link.addEventListener('click', () => {
  setFilter(link.dataset.filterLink);
  window.setTimeout(() => document.querySelector('#shop').scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
}));

const header = document.querySelector('.site-header');
const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

// Keep remote editorial photography graceful if a source is temporarily unavailable.
document.addEventListener('error', event => {
  if (event.target instanceof HTMLImageElement && !event.target.dataset.fallback) {
    event.target.dataset.fallback = 'true';
    event.target.src = 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80';
  }
}, true);

renderProducts();
renderArrivals();
updateCart();
