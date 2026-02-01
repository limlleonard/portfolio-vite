#!/bin/bash

# 🌐 Setup Script für limlleonard.github.io (User Page)
# Verwendung: ./setup-userpage.sh

set -e

GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}╔════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║  User Page Setup für limlleonard.github.io ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════╝${NC}"
echo ""

# 1. Check ob Username korrekt ist
echo -e "${YELLOW}📋 Bitte bestätige deinen GitHub Username:${NC}"
read -p "GitHub Username: " GITHUB_USER

if [ "$GITHUB_USER" != "limlleonard" ]; then
  echo -e "${YELLOW}⚠️  Warnung: Username ist nicht 'limlleonard'${NC}"
  echo -e "${YELLOW}   User Page muss exakt heißen: ${GITHUB_USER}.github.io${NC}"
  read -p "Fortfahren? (y/n): " CONFIRM
  if [ "$CONFIRM" != "y" ]; then
    exit 0
  fi
fi

REPO_NAME="${GITHUB_USER}.github.io"

echo -e "${GREEN}✓ Repo-Name: ${REPO_NAME}${NC}"
echo ""

# 2. vite.config.js für User Page anpassen
echo -e "${BLUE}🔧 Passe vite.config.js für User Page an...${NC}"

cat > vite.config.js << 'EOF'
// vite.config.js für User Page
import { defineConfig } from 'vite';

export default defineConfig({
  // WICHTIG: Für User Page immer '/' !
  base: '/',
  
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: undefined
      }
    }
  },
  
  server: {
    port: 3000,
    open: true
  }
});
EOF

echo -e "${GREEN}✓ vite.config.js konfiguriert mit base: '/'${NC}"

# 3. GitHub Actions Workflow erstellen
echo -e "${BLUE}🤖 Erstelle GitHub Actions Workflow...${NC}"

mkdir -p .github/workflows

cat > .github/workflows/deploy.yml << 'EOF'
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
        
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Setup Pages
        uses: actions/configure-pages@v4
        
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'
          
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
EOF

echo -e "${GREEN}✓ GitHub Actions Workflow erstellt${NC}"

# 4. Dependencies installieren
if [ ! -d "node_modules" ]; then
  echo -e "${BLUE}📦 Installiere Dependencies...${NC}"
  npm install
  echo -e "${GREEN}✓ Dependencies installiert${NC}"
fi

# 5. Test Build
echo -e "${BLUE}🏗️  Teste Production Build...${NC}"
npm run build
echo -e "${GREEN}✓ Build erfolgreich${NC}"

# 6. Git Setup
echo -e "${BLUE}🔧 Git Setup...${NC}"

if [ ! -d ".git" ]; then
  git init
  git branch -M main
  echo -e "${GREEN}✓ Git initialisiert${NC}"
fi

# 7. Commit
git add .
git commit -m "Setup User Page with multilingual portfolio" || echo "Keine neuen Änderungen"

# 8. Remote
if ! git remote | grep -q "origin"; then
  git remote add origin "https://github.com/${GITHUB_USER}/${REPO_NAME}.git"
  echo -e "${GREEN}✓ Remote hinzugefügt${NC}"
fi

echo ""
echo -e "${YELLOW}═══════════════════════════════════════════${NC}"
echo -e "${GREEN}✅ Setup abgeschlossen!${NC}"
echo -e "${YELLOW}═══════════════════════════════════════════${NC}"
echo ""
echo -e "${BLUE}📋 Nächste Schritte:${NC}"
echo ""
echo "1. Pushe zu GitHub:"
echo -e "   ${YELLOW}git push -u origin main${NC}"
echo ""
echo "2. Aktiviere GitHub Pages:"
echo "   - Gehe zu: https://github.com/${GITHUB_USER}/${REPO_NAME}/settings/pages"
echo "   - Source: ${YELLOW}GitHub Actions${NC} auswählen"
echo "   - Save"
echo ""
echo "3. Warte ~2 Minuten auf ersten Deploy"
echo ""
echo "4. Besuche deine Seite:"
echo -e "   ${GREEN}https://${REPO_NAME}/${NC}"
echo ""
echo -e "${BLUE}💡 Bei jedem 'git push' wird automatisch deployed!${NC}"
echo ""
