// Project Card Component with i18n
import { t } from '../i18n/i18n.js';

export function ProjectCard({ title, description, technologies, github, demo, image }) {
  return `
    <div class="project-card">
      ${image ? `<img src="${image}" alt="${title}" class="project-image">` : ''}
      <div class="project-content">
        <h3 class="project-title">${title}</h3>
        <p class="project-description">${description}</p>
        <div class="project-tech">
          ${technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
        <div class="project-links">
          ${github ? `<a href="${github}" class="project-link" target="_blank">${t('projects.viewGithub')}</a>` : ''}
          ${demo ? `<a href="${demo}" class="project-link" target="_blank">${t('projects.viewDemo')}</a>` : ''}
        </div>
      </div>
    </div>
  `;
}
