// Hero Section Component with i18n
import { t } from '../i18n/i18n.js';

export function Hero({ name }) {
  return `
    <div class="hero">
      <div class="container">
        <h1 class="hero-title">${t('hero.greeting')} ${name}</h1>
        <p class="hero-subtitle">${t('hero.title')}</p>
        <p class="hero-description">${t('hero.description')}</p>
        <div class="hero-buttons">
          <a href="#projects" class="btn btn-primary">${t('hero.cta.projects')}</a>
          <a href="#contact" class="btn btn-secondary">${t('hero.cta.contact')}</a>
        </div>
      </div>
    </div>
  `;
}
