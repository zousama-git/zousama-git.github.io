const toggleButton = document.getElementById('theme-toggle');

if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light-mode');
}

if (toggleButton) {
  toggleButton.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}
