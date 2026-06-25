/* product_detail.js */

let qty = 1;
const MAX = 99;

window.changeQty = function (delta) {
  qty = Math.min(MAX, Math.max(1, qty + delta));
  document.getElementById('qty-val').textContent = qty;
  document.getElementById('form-qty').value = qty;
  document.getElementById('qty-dec').disabled = qty <= 1;
};

// Init
document.getElementById('qty-dec').disabled = true;

// Thumbnail click highlight
document.querySelectorAll('[data-thumb]').forEach(el => {
  el.addEventListener('click', () => {
    document.querySelectorAll('[data-thumb]').forEach(t =>
      (t.style.borderColor = 'var(--clr-border)'));
    el.style.borderColor = 'var(--clr-primary)';
  });
});
