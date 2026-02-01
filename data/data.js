// Projekt-Daten
// Diese Datei kannst du auch als projects.json speichern

export const projects = [
  {
    id: 1,
    title: 'Portfolio Website',
    description: 'Ein modernes Portfolio gebaut mit Vanilla JavaScript und modularen Komponenten. Zeigt Best Practices für modulare Architektur ohne Framework.',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Vite'],
    github: 'https://github.com/username/portfolio',
    demo: 'https://username.github.io/portfolio',
    image: '/assets/portfolio-preview.jpg',
    featured: true
  },
  {
    id: 2,
    title: 'Task Manager App',
    description: 'Eine vollständige Todo-Anwendung mit LocalStorage, Drag & Drop, Kategorien und Filtern.',
    technologies: ['JavaScript', 'CSS Grid', 'LocalStorage', 'Drag & Drop API'],
    github: 'https://github.com/username/task-manager',
    demo: 'https://username.github.io/task-manager',
    image: null,
    featured: true
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'Ein Wetter-Dashboard das die OpenWeather API nutzt um Echtzeitdaten und Vorhersagen anzuzeigen.',
    technologies: ['JavaScript', 'REST API', 'Fetch', 'Chart.js'],
    github: 'https://github.com/username/weather-app',
    demo: 'https://username.github.io/weather-app',
    image: null,
    featured: false
  },
  {
    id: 4,
    title: 'Markdown Editor',
    description: 'Ein Live-Markdown Editor mit Syntax Highlighting und Export-Funktionen.',
    technologies: ['JavaScript', 'Marked.js', 'Highlight.js'],
    github: 'https://github.com/username/markdown-editor',
    demo: null,
    image: null,
    featured: false
  },
  {
    id: 5,
    title: 'Expense Tracker',
    description: 'Eine Finanz-Tracking App mit Charts, Kategorien und Budget-Management.',
    technologies: ['JavaScript', 'IndexedDB', 'Chart.js'],
    github: 'https://github.com/username/expense-tracker',
    demo: 'https://username.github.io/expense-tracker',
    image: null,
    featured: true
  }
];

export const skills = [
  {
    category: 'Frontend',
    items: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'React', 'Vue.js', 'Tailwind CSS']
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs']
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Vite', 'Webpack', 'npm', 'VS Code']
  },
  {
    category: 'Sonstiges',
    items: ['Responsive Design', 'Web Accessibility', 'Performance Optimization']
  }
];

export const socialLinks = [
  {
    platform: 'GitHub',
    url: 'https://github.com/username',
    icon: 'github'
  },
  {
    platform: 'LinkedIn',
    url: 'https://linkedin.com/in/username',
    icon: 'linkedin'
  },
  {
    platform: 'Twitter',
    url: 'https://twitter.com/username',
    icon: 'twitter'
  },
  {
    platform: 'Email',
    url: 'mailto:deine@email.com',
    icon: 'email'
  }
];
