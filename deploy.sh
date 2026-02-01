#!/bin/bash

# 🚀 Deployment Script für GitHub Pages
# Verwendung: ./deploy.sh [repo-name]

set -e  # Bei Fehler stoppen

# Farben für Output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 GitHub Pages Deployment Script${NC}"
echo ""

# 1. Repo-Name abfragen
if [ -z "$1" ]; then
  echo -e "${RED}❌ Fehler: Repo-Name fehlt${NC}"
  echo "Verwendung: ./deploy.sh [repo-name]"
  echo "Beispiel: ./deploy.sh portfolio-vanilla"
  exit 1
fi

REPO_NAME=$1
echo -e "${GREEN}✓ Repo-Name: $REPO_NAME${NC}"

# 2. vite.config.js updaten
echo -e "${BLUE}📝 Aktualisiere vite.config.js...${NC}"
sed -i "s|base: '/.*/'|base: '/$REPO_NAME/'|g" vite.config.js
echo -e "${GREEN}✓ base path gesetzt auf: /$REPO_NAME/${NC}"

# 3. Dependencies installieren (falls nicht vorhanden)
if [ ! -d "node_modules" ]; then
  echo -e "${BLUE}📦 Installiere Dependencies...${NC}"
  npm install
  echo -e "${GREEN}✓ Dependencies installiert${NC}"
fi

# 4. Build erstellen
echo -e "${BLUE}🏗️  Erstelle Production Build...${NC}"
npm run build
echo -e "${GREEN}✓ Build erfolgreich erstellt${NC}"

# 5. Git initialisieren (falls noch nicht)
if [ ! -d ".git" ]; then
  echo -e "${BLUE}🔧 Initialisiere Git...${NC}"
  git init
  git branch -M main
  echo -e "${GREEN}✓ Git initialisiert${NC}"
fi

# 6. Commit erstellen
echo -e "${BLUE}💾 Erstelle Commit...${NC}"
git add .
git commit -m "Deploy: $(date '+%Y-%m-%d %H:%M:%S')" || echo "Keine Änderungen zum Committen"

# 7. Remote hinzufügen (falls noch nicht)
if ! git remote | grep -q "origin"; then
  echo -e "${BLUE}🔗 Füge Remote hinzu...${NC}"
  read -p "GitHub Username: " GITHUB_USER
  git remote add origin "https://github.com/$GITHUB_USER/$REPO_NAME.git"
  echo -e "${GREEN}✓ Remote hinzugefügt${NC}"
fi

# 8. Push zu GitHub
echo -e "${BLUE}⬆️  Pushe zu GitHub...${NC}"
git push -u origin main

echo ""
echo -e "${GREEN}✅ Deployment erfolgreich!${NC}"
echo ""
echo -e "${BLUE}📋 Nächste Schritte:${NC}"
echo "1. Gehe zu: https://github.com/[USERNAME]/$REPO_NAME/settings/pages"
echo "2. Source: GitHub Actions auswählen"
echo "3. Warte ~2 Minuten"
echo "4. Besuche: https://[USERNAME].github.io/$REPO_NAME/"
echo ""
echo -e "${GREEN}🎉 Viel Erfolg!${NC}"
