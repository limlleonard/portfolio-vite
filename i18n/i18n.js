// i18n Manager - Übersetzungssystem
import { de } from './de.js';
import { en } from './en.js';
import { es } from './es.js';

class I18n {
  constructor() {
    this.translations = { de, en, es };
    this.currentLanguage = this.getStoredLanguage() || this.detectBrowserLanguage();
    this.observers = [];
  }

  // Browser-Sprache erkennen
  detectBrowserLanguage() {
    const browserLang = navigator.language.split('-')[0];
    return this.translations[browserLang] ? browserLang : 'en';
  }

  // Gespeicherte Sprache aus LocalStorage
  getStoredLanguage() {
    return localStorage.getItem('language');
  }

  // Sprache speichern
  setLanguage(lang) {
    if (!this.translations[lang]) {
      console.error(`Language ${lang} not available`);
      return;
    }

    this.currentLanguage = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    
    // Alle Observer benachrichtigen
    this.notifyObservers();
  }

  // Aktuell gesetzte Sprache
  getLanguage() {
    return this.currentLanguage;
  }

  // Übersetzung abrufen
  // Verwendung: t('hero.greeting') oder t('nav.home')
  t(key) {
    const keys = key.split('.');
    let value = this.translations[this.currentLanguage];

    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        console.warn(`Translation key not found: ${key}`);
        return key;
      }
    }

    return value || key;
  }

  // Array von Übersetzungen (z.B. für Projekte)
  tArray(key) {
    const value = this.t(key);
    return Array.isArray(value) ? value : [];
  }

  // Observer Pattern für Reaktivität
  subscribe(callback) {
    this.observers.push(callback);
  }

  unsubscribe(callback) {
    this.observers = this.observers.filter(obs => obs !== callback);
  }

  notifyObservers() {
    this.observers.forEach(callback => callback(this.currentLanguage));
  }

  // Alle verfügbaren Sprachen
  getAvailableLanguages() {
    return Object.keys(this.translations);
  }
}

// Singleton Instance
export const i18n = new I18n();

// Helper-Funktion für einfacheren Zugriff
export const t = (key) => i18n.t(key);
export const tArray = (key) => i18n.tArray(key);
