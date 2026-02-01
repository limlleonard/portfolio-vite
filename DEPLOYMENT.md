# 🚀 GitHub Pages Deployment Guide

## 📋 Überblick: Deployment-Optionen

| Methode | Schwierigkeit | Optimierung | Auto-Deploy |
|---------|---------------|-------------|-------------|
| **Direkt** | ⭐ Einfach | Keine | Nein |
| **Vite Build** | ⭐⭐ Mittel | ✅ Ja | Manuell |
| **GitHub Actions** | ⭐⭐⭐ Fortgeschritten | ✅ Ja | ✅ Automatisch |

---

## 🎯 Methode 1: Direkt Deployment (Einfachste)

**Vorteile:**
- ✅ Kein Build-Step nötig
- ✅ Schnell und einfach
- ✅ Perfekt für kleine Projekte

**Nachteile:**
- ❌ Keine Optimierung
- ❌ Größere Dateien
- ❌ Längere Ladezeiten

### Schritt-für-Schritt:

```bash
# 1. Projekt entpacken
tar -xzf portfolio-multilang.tar.gz
cd portfolio

# 2. WICHTIG: vite.config.js anpassen
# Öffne vite.config.js und ändere:
# base: '/dein-repo-name/',

# 3. Git initialisieren
git init
git add .
git commit -m "Initial commit: Multilingual Portfolio"

# 4. GitHub Repo erstellen (auf github.com)
# Erstelle neues Repo z.B. "portfolio-vanilla"

# 5. Zu GitHub pushen
git remote add origin https://github.com/limlleonard/portfolio-vanilla.git
git branch -M main
git push -u origin main

# 6. GitHub Pages aktivieren
# GitHub.com → Dein Repo → Settings → Pages
# Source: Deploy from a branch
# Branch: main / (root)
# Save
```

**Deine URL:** `https://limlleonard.github.io/portfolio-vanilla/`

⚠️ **WICHTIG:** In `vite.config.js` muss stehen:
```javascript
base: '/portfolio-vanilla/',  // ← Dein Repo-Name!
```

---

## 🏗️ Methode 2: Mit Vite Build (Empfohlen)

**Vorteile:**
- ✅ Optimierte, minified Dateien
- ✅ Schnellere Ladezeiten
- ✅ Production-ready

**Nachteile:**
- ❌ Manueller Build bei jedem Update

### Schritt-für-Schritt:

```bash
# 1. Dependencies installieren
npm install

# 2. vite.config.js prüfen
# base: '/dein-repo-name/' muss korrekt sein!

# 3. Production Build erstellen
npm run build

# 4. dist/ Ordner wird erstellt mit optimierten Dateien

# 5. dist/ zu GitHub pushen
git add dist -f  # -f weil dist/ normalerweise in .gitignore
git commit -m "Add production build"
git push

# 6. GitHub Pages aktivieren
# Source: Deploy from a branch
# Branch: main / dist
# Save
```

### .gitignore anpassen:

Entferne `dist/` aus `.gitignore` oder erstelle separate Branch:

```bash
# Alternative: gh-pages Branch
npm run build
git checkout -b gh-pages
cp -r dist/* .
git add .
git commit -m "Deploy to gh-pages"
git push origin gh-pages

# Dann in GitHub Settings → Pages:
# Source: gh-pages branch
```

---

## 🤖 Methode 3: GitHub Actions (Beste Lösung)

**Vorteile:**
- ✅ Automatisches Deployment bei jedem Push
- ✅ Optimierte Builds
- ✅ Kein manueller Build nötig
- ✅ Professional Workflow

**Nachteile:**
- ❌ Etwas komplexere Einrichtung

### Schritt-für-Schritt:

```bash
# 1. .github/workflows/deploy.yml wurde bereits erstellt
# Diese Datei ist schon im Projekt!

# 2. vite.config.js prüfen
# base: '/dein-repo-name/'

# 3. Normales Git Workflow
git add .
git commit -m "Setup GitHub Actions deployment"
git push origin main

# 4. GitHub Pages Einstellungen
# GitHub → Settings → Pages
# Source: GitHub Actions (nicht "Deploy from branch"!)

# 5. Fertig! 
# Bei jedem Push auf main wird automatisch gebaut und deployed
```

### Workflow erklärt:

```yaml
on:
  push:
    branches: [ main ]  # ← Bei Push auf main

jobs:
  build:
    - npm ci              # Dependencies installieren
    - npm run build       # Production Build
    - Upload zu Pages     # Automatisch hochladen
    
  deploy:
    - Deploy auf GitHub Pages  # Automatisch deployen
```

---

## 🔧 Troubleshooting

### Problem: Seite lädt, aber CSS/JS fehlen

**Ursache:** `base` in `vite.config.js` ist falsch

**Lösung:**
```javascript
// Für limlleonard.github.io/portfolio/
base: '/portfolio/',  // ← Mit / am Anfang UND Ende!

// Für limlleonard.github.io/ (User Page)
base: '/',
```

### Problem: "import" funktioniert nicht

**Ursache:** ES6 Modules brauchen HTTP Server

**Lösung:**
```bash
# Lokal testen mit Vite:
npm run dev

# Oder mit Python:
python -m http.server 8000

# NICHT: Doppelklick auf index.html
```

### Problem: GitHub Actions schlägt fehl

**Ursache:** Permissions fehlen

**Lösung:**
1. GitHub → Settings → Actions → General
2. Workflow permissions → "Read and write permissions"
3. Save

### Problem: Blank page nach Deployment

**Ursache:** Falscher base path oder 404

**Lösung:**
1. Browser Console öffnen (F12)
2. Schaue nach 404 Errors
3. Prüfe `vite.config.js` → `base`
4. Prüfe GitHub Pages Settings → Richtiger Branch?

---

## 📊 Vergleich: Deine bisherigen Projekte

### limlleonard.github.io (Vanilla, 3 Dateien)

```
Struktur:
├── index.html
├── style.css
└── script.js

Deployment: Direkt
Build: Nicht nötig
Funktioniert per Doppelklick: ✅ JA
GitHub Pages: Direkt hochladen
```

### /portfolio (React)

```
Struktur:
├── src/
│   └── App.jsx
├── package.json
└── vite.config.js

Deployment: Build → Dist
Build: npm run build (PFLICHT!)
Funktioniert per Doppelklick: ❌ NEIN
GitHub Pages: dist/ Ordner oder Actions
```

### Mein Portfolio (Vanilla + ES6 Modules)

```
Struktur:
├── index.html
├── main.js (import/export)
├── components/
└── i18n/

Deployment: Optional Build
Build: npm run build (empfohlen, nicht Pflicht)
Funktioniert per Doppelklick: ❌ NEIN (wegen imports)
GitHub Pages: Direkt ODER mit Build
```

---

## ✅ Checkliste für Deployment

- [ ] Repo auf GitHub erstellt
- [ ] `vite.config.js` → `base` angepasst
- [ ] Deployment-Methode gewählt
- [ ] (Optional) npm install ausgeführt
- [ ] (Optional) npm run build ausgeführt
- [ ] Code zu GitHub gepusht
- [ ] GitHub Pages in Settings aktiviert
- [ ] URL getestet
- [ ] Alle Links funktionieren
- [ ] Sprach-Wechsel funktioniert
- [ ] Mobile Ansicht OK

---

## 🎓 Zusammenfassung

**Vanilla JS (3 Dateien):**
- Kein `import/export` → Per Doppelklick öffnen ✅
- Direkt auf GitHub Pages ✅

**React:**
- JSX → Browser versteht es nicht ❌
- `npm run build` → Erstellt dist/ ✅
- dist/ auf GitHub Pages ✅

**Mein Portfolio:**
- ES6 Modules (`import/export`) → Braucht HTTP Server 🟡
- Kann direkt deployed werden ✅
- ABER: Build für Optimierung empfohlen ⭐

**Beste Methode für dich:**
→ **GitHub Actions** (Methode 3)
- Automatisch bei jedem Push
- Optimierte Builds
- Kein manueller Aufwand

---

## 🚀 Quick Start (Copy & Paste)

```bash
# 1. Projekt Setup
cd portfolio
npm install

# 2. vite.config.js öffnen und base anpassen:
# base: '/dein-repo-name/',

# 3. Git
git init
git add .
git commit -m "Initial commit"

# 4. Push zu GitHub
git remote add origin https://github.com/limlleonard/[REPO-NAME].git
git branch -M main
git push -u origin main

# 5. Auf GitHub.com:
# Settings → Pages → Source: GitHub Actions

# ✅ Fertig! URL: https://limlleonard.github.io/[REPO-NAME]/
```

Bei Fragen, schau in die Browser Console (F12) für Errors!
