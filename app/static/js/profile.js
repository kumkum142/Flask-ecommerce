/* profile.js */

// Smooth scroll for sidebar nav
document.querySelectorAll('.profile-nav a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.querySelectorAll('.profile-nav a').forEach(x => x.classList.remove('active'));
      a.classList.add('active');
    }
  });
});

// Avatar gradient from username initial
(function () {
  const av  = document.getElementById('profile-avatar');
  if (!av) return;
  const ch  = (av.textContent.trim().charCodeAt(0) || 65) % 360;
  av.style.background = `linear-gradient(135deg, hsl(${ch},50%,30%), hsl(${(ch+40)%360},60%,45%))`;
})();
