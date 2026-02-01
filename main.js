// Main Application Entry Point with i18n
import { Header } from './components/Header.js';
import { Hero } from './components/Hero.js';
import { ProjectsSection } from './components/ProjectsSection.js';
import { Footer } from './components/Footer.js';
import { i18n } from './i18n/i18n.js';

// Deine persönlichen Daten (sprachunabhängig)
const personalData = {
  name: 'Max Mustermann'
};

// Render Funktion
function render() {
  // Komponenten in DOM rendern
  document.getElementById('header').innerHTML = Header();
  document.getElementById('hero').innerHTML = Hero(personalData);
  document.getElementById('projects').innerHTML = ProjectsSection();
  document.getElementById('footer').innerHTML = Footer();
  
  // Event Listeners hinzufügen
  addEventListeners();
}

// Event Listeners
function addEventListeners() {
  // Smooth Scrolling für Navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Sprache wechseln
  const langSelect = document.getElementById('language-select');
  if (langSelect) {
    langSelect.addEventListener('change', (e) => {
      i18n.setLanguage(e.target.value);
    });
  }
}

// Bei Sprachwechsel neu rendern
i18n.subscribe(() => {
  render();
});

// App initialisieren
document.addEventListener('DOMContentLoaded', () => {
  // Sprache im HTML setzen
  document.documentElement.lang = i18n.getLanguage();
  render();
});
