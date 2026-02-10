import { storage } from './storage.js';

export class ThemeManager {
  constructor() {
    this.currentTheme = storage.getTheme();
    this.themeToggleBtn = null;
  }

  init() {
    this.applyTheme(this.currentTheme);
    this.setupToggleButton();
  }

  setupToggleButton() {
    this.themeToggleBtn = document.getElementById('themeToggle');
    if (this.themeToggleBtn) {
      this.themeToggleBtn.addEventListener('click', () => {
        this.toggleTheme();
      });
    }
  }

  applyTheme(theme) {
    const body = document.body;
    const themeIcon = document.querySelector('.theme-icon');
    const themeText = document.querySelector('.theme-text');

    if (theme === 'light') {
      body.classList.add('light-mode');
      if (themeIcon) themeIcon.textContent = '☀️';
      if (themeText) themeText.textContent = 'Light Mode';
    } else {
      body.classList.remove('light-mode');
      if (themeIcon) themeIcon.textContent = '🌙';
      if (themeText) themeText.textContent = 'Dark Mode';
    }

    this.currentTheme = theme;
    storage.saveTheme(theme);
  }

  toggleTheme() {
    const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.applyTheme(newTheme);
  }

  getTheme() {
    return this.currentTheme;
  }
}
