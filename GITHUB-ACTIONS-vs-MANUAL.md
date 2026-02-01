# 🔄 Workflow Vergleich: GitHub Actions vs Manuell

## 📊 Option 1: Mit GitHub Actions (deploy.yml) ⭐

```
DU (Lokal):                    GITHUB (Server):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Code schreiben               
   ├── main.js                  
   ├── components/              
   └── i18n/                    
                                
2. Git Commit                   
   $ git add .                  
   $ git commit -m "Update"     
                                
3. Git Push                     
   $ git push                   → GitHub empfängt Push
                                   ↓
                                4. Workflow startet
                                   ├── Ubuntu Server booten
                                   └── deploy.yml ausführen
                                   ↓
                                5. Code herunterladen
                                   $ git clone
                                   ↓
                                6. Node.js installieren
                                   $ setup node v20
                                   ↓
                                7. Dependencies installieren
                                   $ npm ci
                                   ↓
                                8. Production Build
                                   $ npm run build
                                   ├── Minify
                                   ├── Bundle
                                   └── Optimize
                                   ↓
                                9. Auf Pages deployen
                                   ├── dist/ hochladen
                                   └── Veröffentlichen
                                   ↓
                                ✅ LIVE!

DU MACHST: 3 Schritte          GITHUB MACHT: 6 Schritte
Zeit: ~1 Minute                Zeit: ~2 Minuten
```

---

## 🛠️ Option 2: Mit deploy.sh (Manuell)

```
DU (Lokal):                    GITHUB (Server):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Code schreiben
   ├── main.js
   ├── components/
   └── i18n/

2. Deploy Script ausführen
   $ ./deploy.sh portfolio
   ↓
3. vite.config.js updaten
   base: '/portfolio/'
   ↓
4. Dependencies installieren
   $ npm install
   ↓
5. Production Build
   $ npm run build
   ├── Minify
   ├── Bundle
   └── Optimize
   ↓
6. Git Commit
   $ git add .
   $ git commit
   ↓
7. Git Push
   $ git push                  → GitHub empfängt Push
                                   ↓
                                8. Zeigt dist/ an
                                   ↓
                                ✅ LIVE!

DU MACHST: 7 Schritte          GITHUB MACHT: 1 Schritt
Zeit: ~3-5 Minuten             Zeit: ~30 Sekunden
```

---

## 🆚 Direkter Vergleich

| Aspekt | GitHub Actions | deploy.sh |
|--------|----------------|-----------|
| **Du tippst** | `git push` | `./deploy.sh portfolio && git push` |
| **Schritte für dich** | 3 | 7 |
| **Automatisch?** | ✅ Ja | ❌ Nein |
| **npm run build** | GitHub macht | Du musst |
| **Fehler?** | Siehst du in GitHub | Siehst du lokal |
| **Build-Zeit** | ~2 Min | ~3-5 Min |
| **Professionell** | ✅✅✅ | ✅ |
| **Einfach** | ✅✅✅ | ✅✅ |

---

## 🎯 Wann welches benutzen?

### ✅ GitHub Actions (deploy.yml) - EMPFOHLEN

**Benutze wenn:**
- ✅ Du willst automatisches Deployment
- ✅ Du willst nur Code schreiben
- ✅ Du willst es professionell
- ✅ Du pushst öfter Updates

**Beispiel:**
```bash
# Am Montag:
git push  # → Automatisch deployed

# Am Dienstag:
git push  # → Automatisch deployed

# Am Mittwoch:
git push  # → Automatisch deployed

Kein npm run build nötig! 🎉
```

### 🛠️ deploy.sh - OPTIONAL

**Benutze wenn:**
- ⚠️ GitHub Actions funktioniert nicht
- ⚠️ Du willst volle Kontrolle
- ⚠️ Du deployest selten

**Beispiel:**
```bash
# Alle paar Wochen:
./deploy.sh portfolio
git push
```

---

## 💡 Meine Empfehlung

```
┌─────────────────────────────────────┐
│  Benutze GitHub Actions (deploy.yml)│
│                                     │
│  Lösche deploy.sh                   │
│  (Du brauchst es nicht!)            │
└─────────────────────────────────────┘
```

**Warum:**
1. Automatisch
2. Weniger Arbeit
3. Weniger Fehler
4. Professioneller
5. Standard in der Industrie

---

## 🔧 Setup Anleitung

### Für GitHub Actions:

```bash
# 1. Stelle sicher .github/workflows/deploy.yml existiert
ls .github/workflows/deploy.yml  # Sollte existieren

# 2. Normale Git Workflow
git add .
git commit -m "Initial commit"
git push

# 3. GitHub Pages Settings
# GitHub.com → Repo → Settings → Pages
# Source: GitHub Actions (WICHTIG!)

# 4. Fertig!
# Bei jedem 'git push' wird automatisch deployed
```

### Für deploy.sh (NICHT empfohlen):

```bash
# 1. Script ausführen
./deploy.sh mein-projekt

# 2. (Script macht git push automatisch)

# 3. GitHub Pages Settings
# Source: main branch / dist (oder root)

# 4. Bei Updates:
./deploy.sh mein-projekt  # Wieder ausführen
```

---

## 📋 Checkliste

**Wenn du GitHub Actions benutzt:**
- [ ] `.github/workflows/deploy.yml` existiert
- [ ] GitHub Pages: Source = **GitHub Actions**
- [ ] Teste mit `git push`
- [ ] Checke Actions Tab auf GitHub
- [ ] **Lösche deploy.sh** (brauchst du nicht mehr)

**Wenn du deploy.sh benutzt:**
- [ ] `.github/workflows/deploy.yml` **löschen**
- [ ] GitHub Pages: Source = **main branch**
- [ ] Bei jedem Update: `./deploy.sh` ausführen
- [ ] Manuell `npm run build` machen

---

## 🎓 Zusammenfassung

```
deploy.yml (GitHub Actions):
├── Speicherort: .github/workflows/deploy.yml
├── Läuft: Auf GitHub Servern
├── Trigger: Automatisch bei git push
├── Du machst: git push
└── GitHub macht: Alles andere

deploy.sh (Bash Script):
├── Speicherort: deploy.sh (im Root)
├── Läuft: Auf deinem Computer
├── Trigger: Manuell
├── Du machst: ./deploy.sh && git push
└── GitHub macht: Zeigt Ergebnis

EMPFEHLUNG: GitHub Actions ⭐
```

---

## ❓ Häufige Fragen

**Q: Kann ich beides haben?**
A: Technisch ja, aber sinnlos. Wähle EINS.

**Q: Was wenn GitHub Actions fehlschlägt?**
A: Checke Actions Tab auf GitHub für Fehler.

**Q: Kostet GitHub Actions Geld?**
A: Nein! Für Public Repos kostenlos.

**Q: Muss ich deploy.yml verstehen?**
A: Nein! Copy & Paste reicht. Aber ich hab's erklärt 😊

**Q: Kann ich deploy.sh löschen?**
A: Ja! Wenn du GitHub Actions benutzt.

---

Fragen? Siehe: GITHUB-ACTIONS-EXPLAINED.md
