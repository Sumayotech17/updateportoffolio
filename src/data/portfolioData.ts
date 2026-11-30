export interface SkillCategory {
  id: 'frontend' | 'backend' | 'database' | 'tools';
  title: string;
  summary: string;
  skills: {
    name: string;
    detail: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Full-Stack' | 'Frontend' | 'Backend & APIs';
  year: string;
  summary: string;
  description: string;
  technologies: string[];
  highlights: string[];
  image: string;
  liveDemoUrl: string;
  githubUrl: string;
  featured?: boolean;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface CertificationEntry {
  id: string;
  year: string;
  title: string;
  issuer: string;
  credentialFocus: string;
}

export const PROFILE = {
  name: 'Sumaya Techgirl',
  role: 'Full-Stack Developer',
  tagline: 'Turning Ideas into Powerful Digital Experiences.',
  heroIntro:
    "I'm a Full-Stack Developer passionate about building modern, scalable, and user-friendly digital solutions.",
  portraitImage: '/assets/aistudio/portoffolio_e3f1b506.jpg',
  email: 'sumayotechgirl@gmail.com',
  github: 'https://github.com/Sumayotech17',
  linkedin: 'https://linkedin.com/in/sumayatechgirl',
  whatsapp: 'https://wa.me/252612048137',
  whatsappDisplay: '+252 612 048 137',
  location: 'Available Worldwide · Remote & Hybrid',
};

export const HERO_METRICS = [
  {
    value: '15+',
    label: 'Full-Stack Applications Shipped',
    context: 'Production web & API deployments',
  },
  {
    value: '4',
    label: 'Core Engineering Disciplines',
    context: 'Frontend · Backend · Databases · UI Systems',
  },
  {
    value: '99.9%',
    label: 'API Reliability Target',
    context: 'Structured validation & clean error handling',
  },
  {
    value: '100%',
    label: 'Responsive & Accessible UI',
    context: 'Desktop, tablet & mobile-first architecture',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    summary:
      'Crafting responsive, accessible, and fluid user interfaces with clean component architecture.',
    skills: [
      {
        name: 'HTML5',
        detail: 'Semantic document structure, SEO metadata, and WCAG accessibility',
      },
      {
        name: 'CSS3',
        detail: 'Modern Grid, Flexbox, custom properties, and fluid animations',
      },
      {
        name: 'JavaScript',
        detail: 'ES6+, asynchronous workflows, DOM architecture, and state patterns',
      },
      {
        name: 'React.js',
        detail: 'Modular hooks, reusable UI systems, and performant client routing',
      },
      {
        name: 'Responsive Web Design',
        detail: 'Adaptive breakpoints across desktop, tablet, and mobile screens',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    summary:
      'Designing resilient server-side architectures, clean business logic, and high-throughput APIs.',
    skills: [
      {
        name: 'Node.js',
        detail: 'Event-driven server runtime and scalable microservice services',
      },
      {
        name: 'Express.js',
        detail: 'Structured middleware pipelines, routing, and request validation',
      },
      {
        name: 'Python',
        detail: 'Clean backend scripting, data processing, and service automation',
      },
      {
        name: 'REST APIs',
        detail: 'Versioned endpoints, token auth, and clear OpenAPI contracts',
      },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    summary:
      'Modeling relational and document schemas optimized for data integrity and fast queries.',
    skills: [
      {
        name: 'MySQL',
        detail: 'Normalized relational schemas, joins, and transactional safety',
      },
      {
        name: 'MongoDB',
        detail: 'Flexible document modeling, indexing, and aggregation pipelines',
      },
      {
        name: 'PostgreSQL',
        detail: 'Complex relational queries, constraints, and production scaling',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    summary:
      'Streamlined workflows from collaborative interface design to version-controlled shipping.',
    skills: [
      {
        name: 'Git & GitHub',
        detail: 'Branching workflows, pull request reviews, and release management',
      },
      {
        name: 'VS Code',
        detail: 'Configured linting, debugging, and productive TypeScript tooling',
      },
      {
        name: 'Figma',
        detail: 'High-fidelity wireframes, design tokens, and UI prototyping',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'novaflow-commerce',
    title: 'NovaFlow Commerce Platform',
    category: 'Full-Stack',
    year: '2026',
    featured: true,
    summary:
      'End-to-end multi-vendor storefront and real-time inventory management system with automated order tracking.',
    description:
      'Designed and built a full-stack commerce application featuring dynamic product filtering, secure checkout workflows, and an administrative analytics console for monitoring stock levels and revenue trends.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'REST APIs'],
    highlights: [
      'Relational PostgreSQL schema with transactional order & stock updates',
      'Role-based REST API endpoints with structured input validation',
      'Responsive storefront engineered for fast checkout across mobile & desktop',
    ],
    image: '/src/assets/images/project_novaflow_commerce_1796062249212.jpg',
    liveDemoUrl: '#project-demo-novaflow',
    githubUrl: 'https://github.com/Sumayotech17',
  },
  {
    id: 'pulsemetrics-analytics',
    title: 'PulseMetrics API & SaaS Hub',
    category: 'Backend & APIs',
    year: '2026',
    summary:
      'Developer analytics platform tracking endpoint latency, request throughput, and service health in real time.',
    description:
      'Engineered an API telemetry aggregator powered by a Python ingestion worker and Express.js backend, paired with a high-contrast React interface for inspecting endpoint response patterns.',
    technologies: ['React.js', 'Python', 'Express.js', 'MongoDB', 'REST APIs'],
    highlights: [
      'MongoDB time-bucketed aggregation pipelines for fast latency queries',
      'Automated Python worker scripts for threshold anomaly checks',
      'Clean tabular numeric presentation for error rates and throughput logs',
    ],
    image: '/src/assets/images/project_pulsemetrics_saas_1796062251017.jpg',
    liveDemoUrl: '#project-demo-pulsemetrics',
    githubUrl: 'https://github.com/Sumayotech17',
  },
  {
    id: 'collabsync-workspace',
    title: 'CollabSync Sprint Workspace',
    category: 'Full-Stack',
    year: '2025',
    summary:
      'Collaborative team project board with sprint planning, task ownership, and structured milestone tracking.',
    description:
      'Built a cohesive task management environment enabling product teams to organize backlogs, track sprint velocity, and coordinate deliverables backed by a normalized MySQL database.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'CSS3'],
    highlights: [
      'Normalized MySQL schema connecting workspaces, sprints, and tasks',
      'Keyboard-accessible task cards and responsive multi-column sprint boards',
      'Clean optimistic UI updates paired with reliable server persistence',
    ],
    image: '/src/assets/images/project_collabsync_workspace_1796062250165.jpg',
    liveDemoUrl: '#project-demo-collabsync',
    githubUrl: 'https://github.com/Sumayotech17',
  },
  {
    id: 'aurastudio-design-system',
    title: 'AuraStudio Responsive UI Kit',
    category: 'Frontend',
    year: '2025',
    summary:
      'Accessible dark-theme component library and responsive layout architecture crafted from Figma tokens.',
    description:
      'Translated a modular Figma design system into production-ready HTML5, CSS3, and React.js components with strict contrast verification, fluid grids, and interactive documentation.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Figma'],
    highlights: [
      '100% WCAG AA contrast compliance across dark surface elevations',
      'Zero-dependency responsive grid primitives tested from 360px to 1440px',
      'Reusable form, modal, and navigation patterns synced directly with Figma',
    ],
    image: '/src/assets/images/project_aurastudio_design_1796062251470.jpg',
    liveDemoUrl: '#project-demo-aurastudio',
    githubUrl: 'https://github.com/Sumayotech17',
  },
];

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    id: 'exp-1',
    period: '2024 — Present',
    title: 'Full-Stack Web Developer',
    organization: 'Independent Studio & Client Projects',
    location: 'Remote',
    description:
      'Architecting custom web applications, RESTful APIs, and responsive user interfaces from initial Figma prototypes through database design and cloud deployment.',
    highlights: [
      'Delivered end-to-end React.js, Node.js, and PostgreSQL web platforms for emerging digital brands.',
      'Improved page load speed and Core Web Vitals through modular component splitting and clean asset pipelines.',
      'Implemented reliable relational and NoSQL data models across MySQL, PostgreSQL, and MongoDB.',
    ],
  },
  {
    id: 'exp-2',
    period: '2023 — 2024',
    title: 'Junior Software & Frontend Developer',
    organization: 'Digital Product Collective',
    location: 'Hybrid',
    description:
      'Collaborated with designers and backend engineers to ship responsive web interfaces, reusable React components, and Express.js API integrations.',
    highlights: [
      'Translated complex Figma layouts into semantic HTML5, CSS3, and JavaScript interfaces.',
      'Integrated REST APIs with structured loading, empty, and error states for seamless user workflows.',
      'Maintained clean version history and peer-reviewed pull requests via Git & GitHub.',
    ],
  },
];

export const EDUCATION_TIMELINE: TimelineEntry[] = [
  {
    id: 'edu-1',
    period: '2021 — 2024',
    title: 'B.Sc. in Computer Science & Software Engineering',
    organization: 'Technology & Innovation Institute',
    location: 'Core Curriculum',
    description:
      'Focused on algorithms, relational database systems, web engineering, software architecture, and human-computer interaction.',
    highlights: [
      'Built capstone full-stack inventory & workflow platform using React.js, Express.js, and PostgreSQL.',
      'Active contributor to peer coding workshops and women-in-tech mentorship initiatives.',
    ],
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'cert-1',
    year: '2025',
    title: 'Full-Stack JavaScript & Node.js Engineering',
    issuer: 'Modern Web Academy',
    credentialFocus: 'React.js · Express.js · REST API Architecture',
  },
  {
    id: 'cert-2',
    year: '2024',
    title: 'Relational & NoSQL Database Systems',
    issuer: 'Data Engineering Guild',
    credentialFocus: 'PostgreSQL · MySQL · MongoDB Modeling',
  },
  {
    id: 'cert-3',
    year: '2024',
    title: 'Python Backend & API Foundations',
    issuer: 'Software Craft Institute',
    credentialFocus: 'Python · Data Structures · Automated Testing',
  },
  {
    id: 'cert-4',
    year: '2023',
    title: 'Responsive Web Design & UI Systems',
    issuer: 'Design & Code Collective',
    credentialFocus: 'HTML5 · CSS3 · Figma · Accessibility',
  },
];
