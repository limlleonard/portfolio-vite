// Footer Component with i18n
import { t } from '../i18n/i18n.js';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-social">
            <a href="https://github.com/deinusername" target="_blank" class="social-link">GitHub</a>
            <a href="https://linkedin.com/in/deinusername" target="_blank" class="social-link">LinkedIn</a>
            <a href="mailto:deine@email.com" class="social-link">Email</a>
          </div>
          <p class="footer-text">© ${currentYear} Portfolio. ${t('footer.rights')}.</p>
          <p class="footer-text">${t('footer.builtWith')}</p>
        </div>
      </div>
    </footer>
  `;
}
