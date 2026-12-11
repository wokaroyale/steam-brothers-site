(() => {
  const layers = [...document.querySelectorAll('[data-depth]')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!layers.length || reduceMotion.matches) return;
  let scheduled = false;
  const update = () => {
    const y = window.scrollY;
    layers.forEach((layer) => {
      const depth = Number(layer.dataset.depth || 0);
      layer.style.transform = `translate3d(0, ${Math.round(y * depth * -0.25)}px, 0)`;
    });
    scheduled = false;
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
})();
