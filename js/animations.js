/* ============================================================
   Call playBrandIntro() from anywhere to run the animation.
   Safe to call repeatedly — it resets itself each time.
   ============================================================ */
function playBrandIntro() {
  const overlay = document.getElementById('brand-intro-overlay');
  const panel = overlay ? overlay.querySelector('#mainpanel') : null;
  if (!overlay || !panel) return;

  overlay.classList.remove('is-active');
  overlay.style.display = 'none';
  void overlay.offsetWidth; // force reflow so the animation can restart
  overlay.style.display = 'block';
  overlay.classList.add('is-active');

  panel.addEventListener('animationend', () => {
    overlay.classList.remove('is-active');
    overlay.style.display = 'none';
  }, { once: true });
}