/* home.js */

const CATEGORIES = [
  { icon: '📱', label: 'Electronics' },
  { icon: '👗', label: 'Fashion' },
  { icon: '🏠', label: 'Home & Living' },
  { icon: '📚', label: 'Books' },
  { icon: '⚽', label: 'Sports' },
  { icon: '🎮', label: 'Gaming' },
  { icon: '🍳', label: 'Kitchen' },
  { icon: '💄', label: 'Beauty' },
];

(function renderCategories() {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;

  CATEGORIES.forEach(({ icon, label }) => {
    const a = document.createElement('a');
    a.href = `/products?category=${encodeURIComponent(label)}`;
    a.style.cssText = `
      display:flex;flex-direction:column;align-items:center;gap:10px;
      padding:24px 12px;
      background:var(--clr-surface);
      border:1px solid var(--clr-border);
      border-radius:var(--radius);
      text-align:center;
      transition:all .22s ease;
      color:var(--clr-text);
      font-size:.85rem;
      font-weight:600;
    `;
    a.innerHTML = `<span style="font-size:2rem">${icon}</span><span>${label}</span>`;
    a.addEventListener('mouseenter', () => {
      a.style.boxShadow = 'var(--shadow-md)';
      a.style.transform = 'translateY(-4px)';
      a.style.borderColor = 'var(--clr-accent)';
    });
    a.addEventListener('mouseleave', () => {
      a.style.boxShadow = '';
      a.style.transform = '';
      a.style.borderColor = 'var(--clr-border)';
    });
    grid.appendChild(a);
  });
})();
