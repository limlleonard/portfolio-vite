# 🌍 Multi-Language Support (i18n)

Dieses Portfolio unterstützt mehrere Sprachen mit einem einfachen, aber leistungsstarken Übersetzungssystem.

## 📋 Verfügbare Sprachen

- 🇩🇪 Deutsch (de)
- 🇬🇧 English (en)
- 🇪🇸 Español (es)

## 🚀 Wie es funktioniert

### 1. Automatische Spracherkennung

Das System erkennt automatisch die Browser-Sprache beim ersten Besuch:

```javascript
// In i18n/i18n.js
detectBrowserLanguage() {
  const browserLang = navigator.language.split('-')[0];
  return this.translations[browserLang] ? browserLang : 'en';
}
```

### 2. Übersetzungen verwenden

**In Komponenten:**
```javascript
import { t } from '../i18n/i18n.js';

// Einfache Übersetzung
const title = t('hero.title');

// Verschachtelte Übersetzungen
const contactButton = t('hero.cta.contact');
```

**Arrays von Übersetzungen (z.B. Projekte):**
```javascript
import { tArray } from '../i18n/i18n.js';

const projects = tArray('projectsData');
```

### 3. Sprache wechseln

Benutzer können die Sprache über das Dropdown im Header ändern:

```javascript
// Automatisch in main.js behandelt
langSelect.addEventListener('change', (e) => {
  i18n.setLanguage(e.target.value);
});
```

## 📁 Struktur

```
i18n/
├── i18n.js          # Haupt i18n Manager
├── de.js            # Deutsche Übersetzungen
├── en.js            # Englische Übersetzungen
└── es.js            # Spanische Übersetzungen
```

## ➕ Neue Sprache hinzufügen

### Schritt 1: Übersetzungsdatei erstellen

Erstelle z.B. `i18n/fr.js` für Französisch:

```javascript
export const fr = {
  nav: {
    home: 'Accueil',
    projects: 'Projets',
    contact: 'Contact'
  },
  hero: {
    greeting: 'Bonjour, je suis',
    title: 'Développeur Web & Designer',
    // ... weitere Übersetzungen
  }
};
```

### Schritt 2: In i18n.js importieren

```javascript
import { de } from './de.js';
import { en } from './en.js';
import { es } from './es.js';
import { fr } from './fr.js';  // ← Neu

class I18n {
  constructor() {
    this.translations = { de, en, es, fr };  // ← Hinzufügen
    // ...
  }
}
```

### Schritt 3: Fertig!

Die neue Sprache erscheint automatisch im Dropdown.

## 🔧 Erweiterte Nutzung

### Observer Pattern

Du kannst auf Sprachwechsel reagieren:

```javascript
import { i18n } from './i18n/i18n.js';

// Subscribe to language changes
i18n.subscribe((newLang) => {
  console.log(`Sprache gewechselt zu: ${newLang}`);
  // Eigene Logik hier
});
```

### Sprache programmatisch setzen

```javascript
import { i18n } from './i18n/i18n.js';

// Sprache ändern
i18n.setLanguage('de');

// Aktuelle Sprache abrufen
const currentLang = i18n.getLanguage(); // 'de'

// Alle verfügbaren Sprachen
const languages = i18n.getAvailableLanguages(); // ['de', 'en', 'es']
```

### LocalStorage

Die gewählte Sprache wird automatisch gespeichert:

```javascript
// Wird automatisch gespeichert bei:
i18n.setLanguage('de');

// Beim nächsten Besuch automatisch geladen
```

## 📝 Best Practices

### 1. Konsistente Schlüssel

Verwende immer dieselbe Struktur in allen Sprachen:

```javascript
// ✅ Gut
de: { nav: { home: 'Start' } }
en: { nav: { home: 'Home' } }

// ❌ Schlecht
de: { navigation: { home: 'Start' } }
en: { nav: { home: 'Home' } }
```

### 2. Fallback-Werte

Das System gibt den Schlüssel zurück, wenn keine Übersetzung gefunden wurde:

```javascript
t('nicht.existierender.key') // Returns: 'nicht.existierender.key'
```

### 3. Variablen in Übersetzungen

Für dynamische Inhalte verwende Template Strings in der Komponente:

```javascript
// In Übersetzungsdatei
hero: {
  greeting: 'Hallo, ich bin'
}

// In Komponente
const greeting = `${t('hero.greeting')} ${name}`;
```

### 4. Pluralisierung

Für komplexe Pluralformen kannst du Funktionen verwenden:

```javascript
// In i18n/de.js
export const de = {
  items: (count) => {
    if (count === 1) return '1 Element';
    return `${count} Elemente`;
  }
};

// Verwendung
t('items')(5); // '5 Elemente'
```

## 🎨 UI-Anpassungen

### Sprachauswahl stylen

Das Dropdown ist bereits gestylt in `styles/main.css`:

```css
.lang-select {
  padding: 0.5rem 1rem;
  border: 2px solid var(--border-color);
  border-radius: 0.5rem;
  /* ... */
}
```

### Alternative: Flaggen-Buttons

Statt Dropdown kannst du auch Flaggen verwenden:

```javascript
export function Header() {
  return `
    <nav class="header">
      <div class="language-flags">
        <button onclick="i18n.setLanguage('de')" class="flag-btn">🇩🇪</button>
        <button onclick="i18n.setLanguage('en')" class="flag-btn">🇬🇧</button>
        <button onclick="i18n.setLanguage('es')" class="flag-btn">🇪🇸</button>
      </div>
    </nav>
  `;
}
```

## 🐛 Troubleshooting

**Problem:** Sprache ändert sich nicht
- Überprüfe, ob `i18n.subscribe()` in `main.js` aufgerufen wird
- Checke Browser-Konsole auf Fehler

**Problem:** Übersetzung fehlt
- Überprüfe Schreibweise des Keys
- Stelle sicher, dass der Key in allen Sprachdateien existiert

**Problem:** Dropdown zeigt keine Sprachen
- Überprüfe, ob `Header` nach `i18n` importiert wird
- Checke `getAvailableLanguages()` Rückgabewert

## 📚 Weitere Ressourcen

- [MDN: Internationalization API](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl)
- [i18next](https://www.i18next.com/) - Für komplexere Anforderungen
- [Format.js](https://formatjs.io/) - Alternative Bibliothek

## ✅ Checkliste für neue Übersetzungen

- [ ] Neue Sprachdatei in `i18n/` erstellen
- [ ] Alle existierenden Keys übersetzen
- [ ] In `i18n.js` importieren und registrieren
- [ ] Testen: Dropdown, LocalStorage, Browser-Sprache
- [ ] Dokumentation aktualisieren

Viel Erfolg mit deinem mehrsprachigen Portfolio! 🌍
