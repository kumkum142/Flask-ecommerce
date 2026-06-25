/* cart.js */

window.removeItem = function (itemId) {
  const el = document.getElementById(`cart-item-${itemId}`);
  if (!el) return;
  el.style.transition = 'all .3s ease';
  el.style.opacity    = '0';
  el.style.transform  = 'translateX(20px)';
  setTimeout(() => {
    el.remove();
    showToast('Item removed from cart', 'success');
    checkEmpty();
  }, 300);
};

function checkEmpty() {
  const items = document.querySelectorAll('.cart-item');
  if (items.length === 0) {
    const container = document.querySelector('.cart-layout');
    if (!container) return;
    container.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <div class="empty-state__icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>All items have been removed. Continue shopping to add more.</p>
        <a href="/products" class="btn btn--primary btn--lg">Browse Products</a>
      </div>
    `;
  }
}

window.applyPromo = function () {
  const code = document.getElementById('promo-input')?.value.trim();
  if (!code) return;
  showToast(`Promo code "${code}" is not valid.`, 'error');
};
