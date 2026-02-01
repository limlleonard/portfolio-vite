// Header Component with i18n
import { t, i18n } from '../i18n/i18n.js';

export function Header() {
  const currentLang = i18n.getLanguage();
  const languages = i18n.getAvailableLanguages();

  return `
    <nav class="header">
      <div class="container">
        <h1 class="logo">Portfolio</h1>
        <ul class="nav-links">
          <li><a href="#home">${t('nav.home')}</a></li>
          <li><a href="#projects">${t('nav.projects')}</a></li>
          <li><a href="#contact">${t('nav.contact')}</a></li>
        </ul>
        <div class="language-selector">
          <select id="language-select" class="lang-select">
            ${languages.map(lang => `
              <option value="${lang}" ${lang === currentLang ? 'selected' : ''}>
                ${lang.toUpperCase()}
              </option>
            `).join('')}
          </select>
        </div>
      </div>
    </nav>
  `;
}
