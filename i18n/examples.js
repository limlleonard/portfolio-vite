// 🌍 Erweiterte i18n Beispiele
// Diese Datei zeigt verschiedene Anwendungsfälle für das Übersetzungssystem

import { i18n, t, tArray } from './i18n/i18n.js';

// ============================================
// 1. EINFACHE VERWENDUNG
// ============================================

// Text übersetzen
const homeText = t('nav.home');
console.log(homeText); // "Home" (EN) oder "Start" (DE)

// Verschachtelte Keys
const contactButton = t('hero.cta.contact');
console.log(contactButton); // "Get in Touch" (EN) oder "Kontakt aufnehmen" (DE)

// ============================================
// 2. ARRAYS VON ÜBERSETZUNGEN
// ============================================

// Projekte in aktueller Sprache
const projects = tArray('projectsData');
projects.forEach(project => {
  console.log(project.title); // Übersetzt je nach Sprache
});

// ============================================
// 3. SPRACHE PROGRAMMATISCH WECHSELN
// ============================================

// Sprache setzen
i18n.setLanguage('de'); // Wechselt zu Deutsch

// Aktuelle Sprache abrufen
const currentLang = i18n.getLanguage();
console.log(`Aktuelle Sprache: ${currentLang}`);

// Alle verfügbaren Sprachen
const languages = i18n.getAvailableLanguages();
console.log('Verfügbare Sprachen:', languages); // ['de', 'en', 'es']

// ============================================
// 4. AUF SPRACHWECHSEL REAGIEREN (OBSERVER)
// ============================================

// Callback registrieren
const handleLanguageChange = (newLang) => {
  console.log(`Sprache gewechselt zu: ${newLang}`);
  
  // Hier kannst du eigene Logik ausführen:
  // - Analytics tracken
  // - Daten neu laden
  // - UI aktualisieren
  // - etc.
};

i18n.subscribe(handleLanguageChange);

// Später: Callback entfernen
// i18n.unsubscribe(handleLanguageChange);

// ============================================
// 5. DYNAMISCHE KOMPONENTE MIT i18n
// ============================================

class TranslatedComponent {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    
    // Automatisch neu rendern bei Sprachwechsel
    i18n.subscribe(() => this.render());
  }

  render() {
    this.container.innerHTML = `
      <div>
        <h2>${t('projects.title')}</h2>
        <p>${t('hero.description')}</p>
      </div>
    `;
  }
}

// Verwendung:
// const component = new TranslatedComponent('my-container');
// component.render();

// ============================================
// 6. CONDITIONAL RENDERING BASIEREND AUF SPRACHE
// ============================================

function renderConditional() {
  const lang = i18n.getLanguage();
  
  switch(lang) {
    case 'de':
      return '<p>Spezielle deutsche Version</p>';
    case 'en':
      return '<p>Special English version</p>';
    default:
      return '<p>Default version</p>';
  }
}

// ============================================
// 7. FORMATIERUNG (DATUM, ZAHLEN)
// ============================================

function formatDate(date) {
  const lang = i18n.getLanguage();
  return new Intl.DateTimeFormat(lang).format(date);
}

function formatNumber(number) {
  const lang = i18n.getLanguage();
  return new Intl.NumberFormat(lang).format(number);
}

// Beispiel:
const today = new Date();
console.log(formatDate(today)); // 01.02.2026 (DE) oder 2/1/2026 (EN)
console.log(formatNumber(1234.56)); // 1.234,56 (DE) oder 1,234.56 (EN)

// ============================================
// 8. CUSTOM ÜBERSETZUNGSFUNKTION MIT VARIABLEN
// ============================================

// Erweitere die Übersetzungen um Funktionen:
// In de.js:
// welcome: (name) => `Willkommen, ${name}!`

// Verwendung:
// const welcomeMsg = t('welcome')('Max');
// console.log(welcomeMsg); // "Willkommen, Max!"

// ============================================
// 9. SPRACHE AUS URL PARAMETER SETZEN
// ============================================

function setLanguageFromURL() {
  const urlParams = new URLSearchParams(window.location.search);
  const langParam = urlParams.get('lang');
  
  if (langParam && i18n.getAvailableLanguages().includes(langParam)) {
    i18n.setLanguage(langParam);
  }
}

// Verwendung:
// https://deinportfolio.com?lang=de
// setLanguageFromURL();

// ============================================
// 10. SPRACH-SWITCHER KOMPONENTE
// ============================================

export function LanguageSwitcher() {
  const currentLang = i18n.getLanguage();
  const languages = {
    de: { name: 'Deutsch', flag: '🇩🇪' },
    en: { name: 'English', flag: '🇬🇧' },
    es: { name: 'Español', flag: '🇪🇸' }
  };

  return `
    <div class="language-switcher">
      ${Object.entries(languages).map(([code, lang]) => `
        <button 
          onclick="window.switchLanguage('${code}')"
          class="lang-btn ${code === currentLang ? 'active' : ''}"
          aria-label="${lang.name}"
        >
          ${lang.flag} ${lang.name}
        </button>
      `).join('')}
    </div>
  `;
}

// In globalem Scope für onclick:
window.switchLanguage = (lang) => {
  i18n.setLanguage(lang);
};

// ============================================
// 11. FALLBACK FÜR FEHLENDE ÜBERSETZUNGEN
// ============================================

function tSafe(key, fallback = '') {
  const translation = t(key);
  
  // Wenn Übersetzung = Key, dann fehlend
  return translation === key ? fallback : translation;
}

// Verwendung:
const text = tSafe('nicht.existierend', 'Standardtext');

// ============================================
// 12. EXPORT FÜR VERWENDUNG IN ANDEREN DATEIEN
// ============================================

export {
  formatDate,
  formatNumber,
  renderConditional,
  setLanguageFromURL
};
