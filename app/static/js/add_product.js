/* add_product.js */

window.updatePreview = function () {
  const name  = document.getElementById('name')?.value.trim();
  const price = document.getElementById('price')?.value;
  const stock = document.getElementById('stock')?.value;
  const desc  = document.getElementById('description')?.value.trim();

  // Preview elements
  const prevName  = document.getElementById('prev-name');
  const prevPrice = document.getElementById('prev-price');
  const prevStock = document.getElementById('prev-stock');
  const prevDesc  = document.getElementById('prev-desc');
  const descCount = document.getElementById('desc-count');

  if (prevName) {
    prevName.textContent  = name  || 'Product name will appear here';
    prevName.style.color  = name  ? 'var(--clr-primary)'  : 'var(--clr-text-3)';
  }

  if (prevPrice) {
    prevPrice.textContent = price ? `₹${Number(price).toLocaleString('en-IN')}` : '₹—';
    prevPrice.style.color = price ? 'var(--clr-primary)' : 'var(--clr-text-3)';
  }

  if (prevDesc) {
    prevDesc.textContent = desc || 'Your description will appear here…';
    prevDesc.style.color = desc ? 'var(--clr-text-2)' : 'var(--clr-text-3)';
  }

  if (prevStock && stock !== '') {
    const s = parseInt(stock, 10);
    prevStock.textContent = isNaN(s) ? '' :
      s === 0   ? '✕ Out of stock' :
      s <= 5    ? `⚠ Only ${s} left` :
                  `✓ In stock (${s})`;
    prevStock.className = 'product-card__stock' +
      (s === 0 ? ' out' : s <= 5 ? ' low' : '');
  }

  if (descCount && desc !== undefined) {
    descCount.textContent = `${desc.length} / 1000 characters`;
  }

  // Checklist
  setChk('chk-name',  !!name);
  setChk('chk-price', !!price && +price > 0);
  setChk('chk-stock', stock !== '' && stock !== null && stock !== undefined);
  setChk('chk-desc',  desc?.length >= 10);
};

function setChk(id, done) {
  const el = document.getElementById(id);
  if (!el) return;
  const icon = el.querySelector('.chk-icon');
  icon.textContent = done ? '✓' : '○';
  el.style.color   = done ? 'var(--clr-sage)' : 'var(--clr-text-3)';
}

// Init on page load
updatePreview();
