// config.js - Konfiguration für GitHub Pages Deployment
// Ändere BASE_PATH basierend auf deinem Deployment

// Für User Page (limlleonard.github.io):
// export const BASE_PATH = '';

// Für Project Page (limlleonard.github.io/portfolio):
export const BASE_PATH = "/portfolio-vite";

// Für lokale Entwicklung:
// export const BASE_PATH = '';

// Hilfsfunktion für Pfade
export function getAssetPath(path) {
  return `${BASE_PATH}${path}`;
}

// Verwendung:
// import { getAssetPath } from './config.js';
// <img src="${getAssetPath('/assets/image.jpg')}" />
