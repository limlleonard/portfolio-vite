# 📸 Schritt-für-Schritt: GitHub Pages Aktivieren

## 🎯 Ziel: GitHub Actions aktivieren

Nach dem `git push` musst du GitHub Pages einmalig konfigurieren.

---

## 📋 Voraussetzungen

✅ Code ist auf GitHub gepusht
✅ `.github/workflows/deploy.yml` ist im Repo
✅ Du bist auf GitHub.com eingeloggt

---

## 🚀 Anleitung (5 Schritte)

### Schritt 1: Gehe zu deinem Repository

```
URL: https://github.com/limlleonard/[REPO-NAME]

Beispiel:
https://github.com/limlleonard/limlleonard.github.io
```

Du solltest sehen:
```
┌─────────────────────────────────────────┐
│ limlleonard / limlleonard.github.io     │
├─────────────────────────────────────────┤
│ <> Code  Issues  Pull requests  Actions │
│ ...                                     │
└─────────────────────────────────────────┘
```

---

### Schritt 2: Öffne Settings

Klicke oben rechts auf **Settings** (⚙️ Symbol)

```
┌─────────────────────────────────────────┐
│  ... Actions  Projects  Security  ▶ Settings │
└─────────────────────────────────────────┘
```

Du musst **Admin-Rechte** haben (dein eigenes Repo → hast du).

---

### Schritt 3: Finde Pages im Menü

Links in der Sidebar, scrolle runter zu **Pages**

```
Sidebar:
├── General
├── Access
├── Branches
├── ...
├── Security
└── ▶ Pages  ← Hier klicken!
```

---

### Schritt 4: Source konfigurieren

Du siehst jetzt:

```
┌─────────────────────────────────────────┐
│ GitHub Pages                            │
├─────────────────────────────────────────┤
│                                         │
│ Build and deployment                   │
│                                         │
│ Source                                  │
│ ┌─────────────────────────────────┐   │
│ │ Deploy from a branch        ▼   │   │
│ └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

**WICHTIG:** Klicke auf das Dropdown!

Es zeigt:
```
┌─────────────────────────────────┐
│ ○ Deploy from a branch          │
│ ● GitHub Actions            ←── WÄHLE DAS! │
└─────────────────────────────────┘
```

**Wähle: GitHub Actions** ✅

---

### Schritt 5: Speichern (Automatisch)

Nach dem Auswählen:
- Seite lädt neu
- Keine "Save" Button nötig
- Konfiguration ist gespeichert ✅

Du siehst jetzt:

```
┌─────────────────────────────────────────┐
│ Your site is live at                    │
│ https://limlleonard.github.io/          │
│                                         │
│ Visit site ▶                            │
└─────────────────────────────────────────┘
```

**Aber:** Seite ist noch nicht fertig!

---

## ⏳ Warte auf ersten Deploy

### Schritt 6: Checke Actions Tab

Gehe zum **Actions** Tab (oben im Repo)

```
┌─────────────────────────────────────────┐
│ <> Code  Issues  ▶ Actions  Projects    │
└─────────────────────────────────────────┘
```

Du siehst:

```
┌─────────────────────────────────────────┐
│ All workflows                           │
├─────────────────────────────────────────┤
│                                         │
│ 🟡 Deploy to GitHub Pages              │
│    Running... (1m 30s)                  │
│                                         │
│ Commit: "Initial commit"                │
│ Branch: main                            │
└─────────────────────────────────────────┘

Oder wenn fertig:

┌─────────────────────────────────────────┐
│ ✅ Deploy to GitHub Pages               │
│    Completed (2m 15s)                   │
└─────────────────────────────────────────┘
```

**Status:**
- 🟡 Gelb / Running = Läuft noch (~2 Min)
- ✅ Grün / Completed = Fertig!
- ❌ Rot / Failed = Fehler (checke Logs)

---

## 🎉 Fertig!

Nach ~2-3 Minuten ist deine Seite live!

```
URL für User Page:
https://limlleonard.github.io/

URL für Project Page:
https://limlleonard.github.io/[REPO-NAME]/
```

---

## 🔄 Bei Updates

**Super einfach:**

```bash
# 1. Code ändern
vim main.js

# 2. Git Workflow
git add .
git commit -m "Update hero text"
git push

# 3. Fertig!
# GitHub Actions deployed automatisch
# Warte ~2 Minuten
```

Kein "Settings" mehr nötig! ✅

---

## 🐛 Troubleshooting

### Problem: "Deploy from a branch" statt "GitHub Actions"

**Lösung:**
- Gehe zu Settings → Pages
- Source: Ändere zu **GitHub Actions**
- Speichern (automatisch)

### Problem: Actions Tab zeigt nichts

**Ursache:** Noch kein Push gemacht ODER .github/workflows/deploy.yml fehlt

**Lösung:**
```bash
# Checke ob Datei existiert:
ls .github/workflows/deploy.yml

# Falls nicht, kopiere aus examples/:
mkdir -p .github/workflows
cp examples/github-actions-userpage.yml .github/workflows/deploy.yml

# Push:
git add .
git commit -m "Add GitHub Actions"
git push
```

### Problem: Workflow schlägt fehl (❌ Rot)

**Lösung:**
1. Klicke auf den roten Workflow
2. Schaue welcher Schritt fehlschlägt
3. Häufige Ursachen:
   - `npm ci` fails → package-lock.json fehlt
   - `npm run build` fails → vite.config.js Fehler
   - Permissions → Settings → Actions → Read/Write

### Problem: Seite lädt, aber blank page

**Ursache:** Base path falsch

**Lösung:**
```javascript
// vite.config.js

// Für User Page (limlleonard.github.io):
base: '/',

// Für Project Page (z.B. /portfolio/):
base: '/portfolio/',  // ← Repo-Name hier!
```

---

## 📊 Vergleich: Source Optionen

### GitHub Actions (RICHTIG ✅)

```
Was GitHub macht:
1. Läuft deploy.yml
2. npm install
3. npm run build
4. Deploy dist/

DU pushst nur Source Code!
```

### Deploy from a branch (FALSCH für uns ❌)

```
Was GitHub macht:
1. Zeigt Dateien direkt an
2. Kein Build!

DU müsstest dist/ manuell pushen!
```

**Darum:** Immer **GitHub Actions** wählen!

---

## ✅ Checkliste

Nach dem Setup:

- [ ] Settings → Pages geöffnet
- [ ] Source: **GitHub Actions** gewählt
- [ ] Actions Tab zeigt Workflow
- [ ] Workflow ist ✅ grün
- [ ] URL funktioniert
- [ ] Sprach-Wechsel funktioniert
- [ ] Mobile Ansicht OK

---

## 🎓 Zusammenfassung

```
1. git push (einmalig)
   ↓
2. Settings → Pages
   ↓
3. Source: GitHub Actions
   ↓
4. Warte ~2 Minuten
   ↓
5. ✅ Live!

Bei Updates:
1. git push
2. ✅ Automatisch deployed!
```

**Das war's!** 🎉

---

## 📞 Noch Fragen?

- **deploy.yml erklärt:** GITHUB-ACTIONS-EXPLAINED.md
- **Actions vs Manual:** GITHUB-ACTIONS-vs-MANUAL.md
- **User vs Project Page:** USERPAGE-vs-PROJECTPAGE.md
- **Deployment allgemein:** DEPLOYMENT.md
