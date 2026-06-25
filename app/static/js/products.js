/* products.js */

/* ---- Search + Sort ---- */
const searchInput = document.getElementById('search-input');
const sortSelect  = document.getElementById('sort-select');
const grid        = document.getElementById('products-grid');
const noResults   = document.getElementById('no-results');
const countEl     = document.getElementById('products-count');

function getCards() {
  return [...grid.querySelectorAll('.product-card[data-name]')];
}

function updateCount(visible) {
  const total = getCards().length;
  countEl.textContent = visible === total
    ? `${total} product${total !== 1 ? 's' : ''}`
    : `${visible} of ${total} products`;
}

function applyFilters() {
  const q    = (searchInput?.value || '').toLowerCase().trim();
  const sort = sortSelect?.value || 'default';
  const cards = getCards();

  // Filter
  let visible = cards.filter(c => {
    const name = c.dataset.name || '';
    const show = !q || name.includes(q);
    c.style.display = show ? '' : 'none';
    return show;
  });

  // Sort
  if (sort !== 'default' && visible.length > 1) {
    visible.sort((a, b) => {
      if (sort === 'price-asc')  return +a.dataset.price - +b.dataset.price;
      if (sort === 'price-desc') return +b.dataset.price - +a.dataset.price;
      if (sort === 'name-asc')   return a.dataset.name.localeCompare(b.dataset.name);
      return 0;
    });
    visible.forEach(c => grid.appendChild(c));
  }

  const anyVisible = visible.length > 0;
  if (noResults) noResults.style.display = anyVisible ? 'none' : 'flex';
  updateCount(visible.length);
}

searchInput?.addEventListener('input', applyFilters);
sortSelect?.addEventListener('change', applyFilters);

// Init count
window.addEventListener('DOMContentLoaded', () => {
  const total = getCards().length;
  if (total) updateCount(total);
});

window.clearSearch = function () {
  if (searchInput) searchInput.value = '';
  applyFilters();
};

/* ---- Add to cart ---- */
window.addToCart = async function (productId) {
  try {
    const res = await fetch(`/add-to-cart/${productId}`, { method: 'POST' });
    if (res.ok) {
      showToast('Added to cart!', 'success');
    } else {
      showToast('Could not add to cart. Please log in.', 'error');
    }
  } catch {
    showToast('Network error. Try again.', 'error');
  }
};
