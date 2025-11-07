// ============================================
// Theme Toggle (Dark/Light Mode)
// ============================================

(function() {
  'use strict';

  // Theme constants
  const THEME_KEY = 'ai-website-theme';
  const THEME_DARK = 'dark';
  const THEME_LIGHT = 'light';

  // Get theme elements
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const html = document.documentElement;

  // Get stored theme or system preference
  function getStoredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) {
      return stored;
    }

    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return THEME_DARK;
    }

    return THEME_LIGHT;
  }

  // Set theme
  function setTheme(theme) {
    if (theme === THEME_DARK) {
      html.setAttribute('data-theme', THEME_DARK);
      themeIcon.textContent = '☀️';
      localStorage.setItem(THEME_KEY, THEME_DARK);
    } else {
      html.setAttribute('data-theme', THEME_LIGHT);
      themeIcon.textContent = '🌙';
      localStorage.setItem(THEME_KEY, THEME_LIGHT);
    }
  }

  // Toggle theme
  function toggleTheme() {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
    setTheme(newTheme);
  }

  // Initialize theme
  function initTheme() {
    const storedTheme = getStoredTheme();
    setTheme(storedTheme);
  }

  // Event listeners
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // Listen for system theme changes
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem(THEME_KEY)) {
        setTheme(e.matches ? THEME_DARK : THEME_LIGHT);
      }
    });
  }

  // Initialize on load
  initTheme();

})();
