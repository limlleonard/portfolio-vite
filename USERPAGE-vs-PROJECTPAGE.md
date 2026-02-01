# 🌐 GitHub Pages: User Page vs Project Page - Vollständiger Vergleich

## 📊 Schnellvergleich

| Eigenschaft | User Page | Project Page |
|-------------|-----------|--------------|
| **Repo-Name** | `limlleonard.github.io` | Beliebig (z.B. `portfolio`) |
| **URL** | `https://limlleonard.github.io/` | `https://limlleonard.github.io/portfolio/` |
| **Anzahl** | 1 pro Account | Unbegrenzt |
| **Base Path** | `/` | `/repo-name/` |
| **GitHub Actions** | ✅ Ja | ✅ Ja |
| **Verwendung** | Hauptseite | Einzelne Projekte |

---

## 1️⃣ USER PAGE (limlleonard.github.io)

### Repo erstellen:

```bash
Repo-Name: limlleonard.github.io
           └────────┬────────┘
           Muss EXAKT dein Username sein!
           
❌ Falsch: LimLLeonard.github.io
❌ Falsch: limlleonard-portfolio.github.io
❌ Falsch: leonardlim.github.io
✅ Richtig: limlleonard.github.io
```

### Struktur:

```
limlleonard.github.io/
├── index.html          ← Startseite
├── about.html
├── projects.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    └── images/
```

### URLs:

```
Repo: limlleonard.github.io
  ↓
https://limlleonard.github.io/              → index.html
https://limlleonard.github.io/about.html    → about.html
https://limlleonard.github.io/projects.html → projects.html

KEIN /limlleonard.github.io/ im Pfad!
```

### vite.config.js:

```javascript
export default defineConfig({
  base: '/',  // ← Immer '/' für User Page!
  // ...
});
```

### GitHub Actions:

**JA, du DARFST GitHub Actions verwenden!** ✅

```yaml
# .github/workflows/deploy.yml

name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm run build  # Baut mit base: '/'
      - uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'
          
  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/deploy-pages@v4
```

### Deployment-Optionen:

**Option A: Direkt (Vanilla JS ohne Build)**
```bash
git add .
git commit -m "Update"
git push

# GitHub Pages Settings:
# Source: main branch / (root)
```

**Option B: Mit lokalem Build**
```bash
npm run build
git add dist -f
git commit -m "Build"
git push

# GitHub Pages Settings:
# Source: main branch / dist
```

**Option C: Mit GitHub Actions** ⭐
```bash
git add src/
git commit -m "Update code"
git push

# GitHub Actions macht automatisch:
# - npm install
# - npm run build
# - Deploy

# GitHub Pages Settings:
# Source: GitHub Actions
```

---

## 2️⃣ PROJECT PAGE (z.B. portfolio)

### Repo erstellen:

```bash
Repo-Name: Beliebig!
           
✅ portfolio
✅ my-awesome-project
✅ weather-app
✅ todo-list
```

### Struktur:

```
portfolio/  ← Repo-Name
├── index.html
├── src/
│   └── App.jsx
└── vite.config.js
```

### URLs:

```
Repo: portfolio
  ↓
https://limlleonard.github.io/portfolio/
                              └───┬───┘
                            Kommt vom Repo-Namen!
```

### vite.config.js:

```javascript
export default defineConfig({
  base: '/portfolio/',  // ← Repo-Name hier!
  // ...
});
```

### GitHub Actions:

**Gleich wie User Page, aber:**

```javascript
// vite.config.js
base: '/portfolio/',  // ← Unterschied!
```

---

## 🎯 Deine Situation erklärt

### Was du jetzt hast:

```
1. limlleonard.github.io (User Page)
   ├── Vanilla JS (3 Dateien)
   ├── Direkt deployed
   └── URL: https://limlleonard.github.io/
   
2. portfolio (Project Page)
   ├── React Projekt
   ├── Mit Build
   └── URL: https://limlleonard.github.io/portfolio/
```

### Wie dein React Projekt wahrscheinlich funktioniert:

**Szenario A: Lokal gebaut**
```bash
# Auf deinem PC:
cd portfolio
npm run build  # Erstellt dist/

# In dist/:
git add .
git commit -m "Build"
git push

# GitHub Pages zeigt dist/ an
```

**Szenario B: GitHub Actions**
```bash
# Du pushst Source Code:
git push

# GitHub Actions:
# 1. npm install
# 2. npm run build
# 3. Deployed dist/
```

Um zu checken welches Szenario:
```bash
# Schau in dein portfolio Repo:
# 1. Gibt es .github/workflows/ ?
#    → JA: Du benutzt GitHub Actions
#    → NEIN: Du buildest lokal

# 2. Ist dist/ im Repo?
#    → JA: Lokaler Build
#    → NEIN: GitHub Actions
```

---

## ✅ Was du tun DARFST

### In limlleonard.github.io:

✅ GitHub Actions verwenden
✅ React/Vue/Vite benutzen
✅ npm run build machen
✅ Mehrere HTML Seiten haben
✅ Unterordner erstellen (z.B. /blog/, /about/)

### Wichtige Regel:

```
limlleonard.github.io ist NUR ein spezieller Name
Es ist ein NORMALES Repo mit ALLEN Features!

❌ NICHT: Nur statisches HTML
✅ RICHTIG: Alles was in anderen Repos geht!
```

---

## 🚀 Empfehlung für NEUES Portfolio

### Option 1: Alles in limlleonard.github.io ⭐

**Vorteile:**
- ✅ Schönere URL (keine /portfolio/)
- ✅ Hauptseite für dich
- ✅ Professioneller

**Setup:**
```bash
# 1. Mein Portfolio-Code in limlleonard.github.io pushen
git clone https://github.com/limlleonard/limlleonard.github.io.git
cd limlleonard.github.io

# 2. Meine Portfolio-Dateien reinkopieren
# 3. vite.config.js anpassen:
# base: '/',  ← WICHTIG!

# 4. GitHub Actions erstellen
# Benutze: examples/github-actions-userpage.yml

# 5. Push
git add .
git commit -m "New portfolio with i18n"
git push

# URL: https://limlleonard.github.io/
```

### Option 2: Neues Project Page Repo

**Vorteile:**
- ✅ Getrennt von Hauptseite
- ✅ Alte Seite bleibt erhalten

**Setup:**
```bash
# 1. Neues Repo erstellen: portfolio-v2
# 2. vite.config.js:
# base: '/portfolio-v2/',

# URL: https://limlleonard.github.io/portfolio-v2/
```

---

## 📝 Checkliste: User Page Setup

- [ ] Repo heißt `limlleonard.github.io` (EXAKT Username!)
- [ ] `vite.config.js`: `base: '/'` gesetzt
- [ ] GitHub Actions Workflow erstellt (optional)
- [ ] Code gepusht
- [ ] GitHub Pages aktiviert
  - [ ] Settings → Pages
  - [ ] Source: GitHub Actions ODER main branch
- [ ] URL getestet: `https://limlleonard.github.io/`
- [ ] Keine `/limlleonard.github.io/` im URL-Pfad!

---

## 🐛 Häufige Fehler

### Fehler 1: Repo-Name falsch

```
❌ LimLLeonard.github.io (Großschreibung!)
❌ limlleonard.github.com (nicht .com!)
✅ limlleonard.github.io
```

### Fehler 2: Base Path falsch

```javascript
// ❌ Falsch für User Page:
base: '/limlleonard.github.io/',

// ✅ Richtig für User Page:
base: '/',

// ✅ Richtig für Project Page:
base: '/portfolio/',
```

### Fehler 3: Zwei User Pages

```
Du kannst nur EINE User Page haben:
limlleonard.github.io ✅

Wenn du mehrere Projekte willst:
limlleonard.github.io     ← User Page
portfolio                 ← Project Page
weather-app               ← Project Page
todo-list                 ← Project Page
```

---

## 💡 Zusammenfassung

### Deine Fragen beantwortet:

**1. React lokal builden → push funktioniert?**
✅ **JA!** Absolut möglich und funktioniert.
- `npm run build` → `git push dist/`

**2. Muss nur unter limlleonard.github.io erstellen?**
✅ **JA!** Das ist deine User Page.
- Repo-Name muss EXAKT `limlleonard.github.io` sein
- Nur eines pro Account möglich

**3. GitHub Actions in User Page erlaubt?**
✅ **JA!** Absolut erlaubt und empfohlen!
- User Page ist ein normales Repo
- Alle Features funktionieren
- GitHub Actions sogar besser als manuell

### Was ich empfehle:

Für dein neues Portfolio:
→ **Verwende limlleonard.github.io mit GitHub Actions**

Warum:
- ✅ Schönste URL (ohne /portfolio/)
- ✅ Automatisches Build + Deploy
- ✅ Professionell
- ✅ Kein manuelles `npm run build` mehr

---

## 🎓 Key Takeaways

1. **User Page = Spezieller Name, normale Funktionen**
2. **GitHub Actions funktioniert überall**
3. **Base path in vite.config.js ist KRITISCH**
4. **User Page: `base: '/'`**
5. **Project Page: `base: '/repo-name/'`**

Noch Fragen? 🚀
