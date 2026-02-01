// Projects Section Component with i18n
import { ProjectCard } from './ProjectCard.js';
import { t, tArray } from '../i18n/i18n.js';

export function ProjectsSection() {
  // Projekte aus Übersetzungen holen
  const projects = tArray('projectsData');
  
  return `
    <div class="projects-section">
      <div class="container">
        <h2 class="section-title">${t('projects.title')}</h2>
        <div class="projects-grid">
          ${projects.map(project => ProjectCard(project)).join('')}
        </div>
      </div>
    </div>
  `;
}
