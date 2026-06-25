/* register.js */

(function () {
  const input  = document.getElementById('password');
  const bar    = document.getElementById('strength-bar');
  const label  = document.getElementById('strength-label');
  const wrap   = document.getElementById('strength-wrap');
  if (!input) return;

  const levels = [
    { min: 0,  max: 25,  color: '#e74c3c', text: 'Too weak'   },
    { min: 25, max: 50,  color: '#e07b39', text: 'Weak'       },
    { min: 50, max: 75,  color: '#f0c040', text: 'Moderate'   },
    { min: 75, max: 101, color: '#4a6741', text: 'Strong 💪'  },
  ];

  function score(pw) {
    let s = 0;
    if (pw.length >= 8)  s += 25;
    if (/[A-Z]/.test(pw)) s += 25;
    if (/[0-9]/.test(pw)) s += 25;
    if (/[^A-Za-z0-9]/.test(pw)) s += 25;
    return s;
  }

  input.addEventListener('input', () => {
    const pw = input.value;
    if (!pw) { wrap.style.display = 'none'; return; }
    wrap.style.display = 'block';
    const s = score(pw);
    const level = levels.find(l => s >= l.min && s < l.max) || levels[3];
    bar.style.width       = `${s}%`;
    bar.style.background  = level.color;
    label.textContent     = `Password strength: ${level.text}`;
    label.style.color     = level.color;
  });
})();
