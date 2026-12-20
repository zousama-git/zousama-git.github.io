const toggleButton = document.getElementById('theme-toggle');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function syncThemeState() {
  const isLight = document.documentElement.classList.contains('light-mode');
  if (toggleButton) {
    toggleButton.setAttribute(
      'aria-label',
      isLight ? 'Switch to dark mode' : 'Switch to light mode'
    );
    toggleButton.setAttribute('aria-pressed', String(isLight));
  }
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', isLight ? '#ffffff' : '#000000');
  }
}

syncThemeState();

if (toggleButton) {
  toggleButton.addEventListener('click', () => {
    const isLight = document.documentElement.classList.toggle('light-mode');
    try {
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
    } catch (_) {
      // Ignore storage access errors in restricted contexts.
    }
    syncThemeState();
  });
}
