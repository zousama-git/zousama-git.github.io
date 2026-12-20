try {
  if (localStorage.getItem('theme') === 'light') {
    document.documentElement.classList.add('light-mode');
  }
} catch (_) {
  // Ignore storage access errors in restricted contexts.
}
