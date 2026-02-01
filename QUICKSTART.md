# ⚡ Quick Start Guide

## 🎯 Welches Setup brauchst du?

### 🌐 Option A: Hauptseite (limlleonard.github.io)

**URL:** `https://limlleonard.github.io/` (OHNE /portfolio/)

**Verwendung:**
```bash
./setup-userpage.sh
git push -u origin main
```

**Dann:**
- GitHub → Settings → Pages → Source: **GitHub Actions**
- Fertig! ✅

---

### 📁 Option B: Projekt-Seite (z.B. /my-portfolio/)

**URL:** `https://limlleonard.github.io/my-portfolio/`

**Verwendung:**
```bash
./deploy.sh my-portfolio
```

**Dann:**
- GitHub → Settings → Pages → Source: **GitHub Actions**
- Fertig! ✅

---

## 🔍 Unterschied auf einen Blick

```
OPTION A (User Page):
├── Repo: limlleonard.github.io
├── URL: https://limlleonard.github.io/
├── vite.config.js: base: '/'
└── Script: ./setup-userpage.sh

OPTION B (Project Page):
├── Repo: Beliebiger Name (z.B. my-portfolio)
├── URL: https://limlleonard.github.io/my-portfolio/
├── vite.config.js: base: '/my-portfolio/'
└── Script: ./deploy.sh my-portfolio
```

---

## ✅ Empfehlung

**Für dein Haupt-Portfolio:**
→ Verwende **Option A** (User Page)

**Warum:**
- ✅ Schönere URL
- ✅ Professioneller
- ✅ Keine /portfolio/ im Pfad

**Für einzelne Projekte (z.B. Weather App, Todo App):**
→ Verwende **Option B** (Project Pages)

---

## 🚀 Schnellstart in 3 Schritten

### Für User Page (limlleonard.github.io):

```bash
# 1. Setup ausführen
./setup-userpage.sh

# 2. Zu GitHub pushen
git push -u origin main

# 3. GitHub Pages aktivieren
# → GitHub.com → Settings → Pages → Source: GitHub Actions
```

### Für Project Page:

```bash
# 1. Deploy Script ausführen
./deploy.sh mein-projekt-name

# 2. (Script pusht automatisch)

# 3. GitHub Pages aktivieren
# → GitHub.com → Settings → Pages → Source: GitHub Actions
```

---

## 🐛 Probleme?

Siehe:
- `DEPLOYMENT.md` - Vollständiger Deployment Guide
- `USERPAGE-vs-PROJECTPAGE.md` - Detaillierter Vergleich
- `COMPARISON.md` - Vanilla vs React Vergleich

---

## 📞 Checkliste

- [ ] Setup-Script ausgeführt
- [ ] `vite.config.js` korrekt (base path!)
- [ ] Code zu GitHub gepusht
- [ ] GitHub Pages aktiviert (Source: GitHub Actions!)
- [ ] ~2 Minuten gewartet
- [ ] URL getestet
- [ ] Sprach-Wechsel funktioniert

Bei Problemen: Browser Console (F12) öffnen und Errors checken!
