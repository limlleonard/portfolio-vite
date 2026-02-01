# Portfolio - Vanilla JavaScript mit modularen Komponenten

Ein modernes Portfolio gebaut mit Vanilla JavaScript und ES6 Modules.

## ⚡ Quick Start

**Für GitHub Pages Deployment:**

```bash
# User Page (limlleonard.github.io):
./setup-userpage.sh
git push -u origin main

# Project Page (/mein-projekt/):
./deploy.sh mein-projekt
```

📖 **Siehe:** `QUICKSTART.md` | `DEPLOYMENT.md` | `USERPAGE-vs-PROJECTPAGE.md`

## 🚀 Features

- ✅ Modulare Komponenten (wie React)
- ✅ **Multi-Language Support (Deutsch, English, Español)**
- ✅ Keine Frameworks erforderlich
- ✅ Modernes ES6 JavaScript
- ✅ Responsive Design
- ✅ Einfach zu erweitern
- ✅ LocalStorage für Sprachpräferenzen

## 📁 Projektstruktur

```
portfolio/
├── components/          # Wiederverwendbare Komponenten
│   ├── Header.js
│   ├── Hero.js
│   ├── ProjectCard.js
│   ├── ProjectsSection.js
│   └── Footer.js
├── i18n/               # Übersetzungen (Multi-Language)
│   ├── i18n.js        # i18n Manager
│   ├── de.js          # Deutsch
│   ├── en.js          # English
│   ├── es.js          # Español
│   └── README.md      # i18n Dokumentation
├── styles/
│   └── main.css        # Haupt-Stylesheet
├── assets/             # Bilder, Icons, etc.
├── index.html          # Haupt-HTML
├── main.js             # App Entry Point
└── package.json

```

## 🛠️ Installation & Start

### Option 1: Mit Vite (Empfohlen)

```bash
# Abhängigkeiten installieren
npm install

# Development Server starten
npm run dev

# Für Production bauen
npm run build
```

### Option 2: Ohne Build-Tool

Öffne einfach `index.html` in deinem Browser. 
**Achtung:** ES6 Modules funktionieren nur über HTTP(S), nicht über `file://`

Verwende einen einfachen Server:
```bash
# Mit Python
python -m http.server 8000

# Mit Node.js (npx)
npx serve
```

## 📝 Wie funktioniert es?

### Komponenten erstellen

Jede Komponente ist eine einfache Funktion, die HTML zurückgibt:

```javascript
// components/MeineKomponente.js
export function MeineKomponente({ titel, text }) {
  return `
    <div class="meine-komponente">
      <h2>${titel}</h2>
      <p>${text}</p>
    </div>
  `;
}
```

### Komponenten verwenden

Importiere und rendere in `main.js`:

```javascript
import { MeineKomponente } from './components/MeineKomponente.js';

const daten = { titel: 'Hallo', text: 'Welt' };
document.getElementById('container').innerHTML = MeineKomponente(daten);
```

## 🎨 Anpassung

### Deine Daten ändern

Bearbeite `main.js`:

```javascript
const personalData = {
  name: 'Dein Name'  // Wird in allen Sprachen verwendet
};
```

### Übersetzungen anpassen

Bearbeite die Dateien in `i18n/`:

```javascript
// i18n/de.js
export const de = {
  hero: {
    greeting: 'Hallo, ich bin',
    title: 'Dein Titel',
    description: 'Deine Beschreibung'
  },
  projectsData: [
    {
      title: 'Dein Projekt',
      description: 'Beschreibung auf Deutsch',
      technologies: ['JS', 'HTML']
    }
  ]
};
```

**Detaillierte i18n Dokumentation:** Siehe `i18n/README.md`

### Neue Komponente hinzufügen

1. Erstelle `components/NeueKomponente.js`
2. Exportiere eine Funktion
3. Importiere in `main.js`
4. Rendere im DOM

## 🌐 GitHub Pages Deployment

```bash
# Build erstellen
npm run build

# dist/ Ordner zu GitHub pushen
# Aktiviere GitHub Pages in den Repository Settings
```

Oder verwende GitHub Actions für automatisches Deployment.

## 💡 Tipps

- **Multi-Language:** Die gewählte Sprache wird in LocalStorage gespeichert
- **Neue Sprache hinzufügen:** Erstelle `i18n/fr.js`, importiere in `i18n.js` - fertig!
- **State Management:** Für komplexe Anwendungen kannst du einen einfachen Store hinzufügen
- **Routing:** Für Multi-Page Apps kannst du ein einfaches Hash-Routing implementieren
- **Styling:** Verwende CSS Variablen für einfaches Theming
- **Bilder:** Lege Bilder in `assets/` ab

## 🔧 Erweiterte Features (Optional)

### LocalStorage für Daten
```javascript
localStorage.setItem('projects', JSON.stringify(projectsData));
const projects = JSON.parse(localStorage.getItem('projects'));
```

### Event Handling
```javascript
function addEventListeners() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', handleClick);
  });
}
```

### Dynamisches Nachladen
```javascript
async function loadProjects() {
  const response = await fetch('data/projects.json');
  const projects = await response.json();
  render(projects);
}
```

## 📚 Weitere Ressourcen

- [ES6 Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [Vite Dokumentation](https://vitejs.dev/)
- [Web Components](https://developer.mozilla.org/en-US/docs/Web/Web_Components)

## ✨ Vorteile dieses Ansatzes

✅ Keine Framework-Overhead  
✅ Volle Kontrolle über den Code  
✅ Einfach zu verstehen und zu erweitern  
✅ Schnelle Ladezeiten  
✅ Modulare Architektur wie React  

Viel Erfolg mit deinem Portfolio! 🚀
