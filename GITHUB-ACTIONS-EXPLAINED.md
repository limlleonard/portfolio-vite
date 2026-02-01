# 📖 GitHub Actions deploy.yml - Zeile für Zeile erklärt

# ============================================
# 1. WORKFLOW NAME
# ============================================
name: Deploy to GitHub Pages
# ↑ Name des Workflows (erscheint in GitHub UI)


# ============================================
# 2. TRIGGER - Wann wird das ausgeführt?
# ============================================
on:
  push:
    branches: [ main ]
  # ↑ Bei jedem Push auf 'main' Branch
  
  workflow_dispatch:
  # ↑ Manueller Trigger über GitHub UI möglich
  #   (Actions Tab → Run workflow Button)


# ============================================
# 3. PERMISSIONS - Was darf der Workflow?
# ============================================
permissions:
  contents: read        # Darf Code lesen
  pages: write         # Darf GitHub Pages schreiben
  id-token: write      # Für sichere Authentifizierung


# ============================================
# 4. CONCURRENCY - Verhindert Kollisionen
# ============================================
concurrency:
  group: "pages"
  cancel-in-progress: false
  # ↑ Wenn 2 Deployments gleichzeitig laufen,
  #   wird das alte NICHT abgebrochen


# ============================================
# 5. JOBS - Die eigentliche Arbeit
# ============================================
jobs:

  # ──────────────────────────────────────────
  # JOB 1: BUILD (Code bauen)
  # ──────────────────────────────────────────
  build:
    runs-on: ubuntu-latest
    # ↑ Läuft auf Ubuntu Linux Server
    
    steps:
      # Schritt 1: Code herunterladen
      - name: Checkout
        uses: actions/checkout@v4
        # ↑ Lädt deinen Code von GitHub herunter
        #   Wie: git clone
        
      # Schritt 2: Node.js installieren
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'
        # ↑ Installiert Node.js Version 20
        #   Brauchen wir für npm
        
      # Schritt 3: Dependencies installieren
      - name: Install dependencies
        run: npm ci
        # ↑ Installiert alle packages aus package-lock.json
        #   Wie: npm install (aber schneller & deterministisch)
        
      # Schritt 4: Production Build
      - name: Build
        run: npm run build
        # ↑ Führt 'npm run build' aus
        #   Erstellt optimierte Dateien in dist/
        
      # Schritt 5: GitHub Pages vorbereiten
      - name: Setup Pages
        uses: actions/configure-pages@v4
        # ↑ Konfiguriert GitHub Pages
        #   Setzt Umgebungsvariablen etc.
        
      # Schritt 6: Build hochladen
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'
        # ↑ Lädt dist/ Ordner hoch
        #   Wird später deployed


  # ──────────────────────────────────────────
  # JOB 2: DEPLOY (Auf GitHub Pages veröffentlichen)
  # ──────────────────────────────────────────
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
      # ↑ URL deiner Seite (wird automatisch gesetzt)
      
    runs-on: ubuntu-latest
    needs: build
    # ↑ Wartet bis 'build' Job fertig ist
    
    steps:
      # Schritt 1: Auf GitHub Pages deployen
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
        # ↑ Nimmt hochgeladenen dist/ und published es
        #   Macht deine Seite live!


# ============================================
# ZUSAMMENFASSUNG
# ============================================
# 
# Was passiert bei 'git push':
# 
# 1. GitHub erkennt: "Neuer Push auf main!"
# 2. Workflow startet automatisch
# 3. BUILD JOB:
#    - Code downloaden
#    - Node.js installieren
#    - npm ci (Dependencies)
#    - npm run build (Bauen)
#    - dist/ hochladen
# 4. DEPLOY JOB:
#    - Wartet auf BUILD
#    - Nimmt dist/
#    - Veröffentlicht auf GitHub Pages
# 5. Fertig! Seite ist live ✅
# 
# Dauer: ~2-3 Minuten
# ============================================
