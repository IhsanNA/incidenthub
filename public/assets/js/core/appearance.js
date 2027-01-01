// Apply the stored appearance before CSS paints. Storage may be disabled.
(() => {
  let mode;
  try {
    mode = localStorage.getItem('ih.theme');
  } catch {
    // System appearance remains available.
  }
  document.documentElement.dataset.bsTheme = ['dark', 'light'].includes(mode)
    ? mode
    : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
})();
