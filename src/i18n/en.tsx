import type { ReactNode } from 'react';
import type { Translation } from './fr';

const accent = (children: ReactNode) => <span className="c-accent">{children}</span>;
const strong = (children: ReactNode) => <span className="c-accent font-semibold">{children}</span>;

export const en: Translation = {
  meta: {
    description: 'Portfolio of Baptiste Chaudron — full-stack developer',
  },
  nav: {
    home: 'Home',
    about: 'About',
    contact: 'Contact',
    menu: 'Menu',
    toggleTheme: 'Toggle theme',
    switchLanguage: 'Passer en français',
  },
  footer: {
    legal: 'Legal notice',
    builtWith: 'Built with React & Tailwind CSS',
  },
  tags: {
    'Algorithmique': 'Algorithms',
    'Cryptographie': 'Cryptography',
    'Revue de code': 'Code review',
  },
  home: {
    badge: 'Experienced Full Stack Developer',
    greeting: "Hi, I'm",
    intro: (
      <>
        Full stack since 2021, specialising in {strong('PHP/Symfony')} and {strong('Vue.js')}.
        Experienced in critical banking environments (Boursorama). Curious, rigorous, solution-oriented.
      </>
    ),
    learnMore: 'Learn more',
    contactMe: 'Contact me',
    skillsTitle: <>Technical {accent('Skills')}</>,
    projectsTitle: <>My {accent('Projects')}</>,
    liveDemo: 'Live demo',
    projects: {
      monDepute: 'Browse the members of the French National Assembly and their votes, based on open data (~8,400 ballots refreshed every 6 hours). Flask API, Vue 3 SPA, Docker Compose deployment.',
      techMapper: 'Knowledge base mapping each technology to its language. Full stack: Vue-style frontend, Express/Node.js API with Basic auth, JSON data.',
      blogApi: 'REST API for a personal blog. MVC architecture (controllers / routes / models / middleware), JWT authentication, Express v5.',
      todoApi: 'Task management REST API in Python. Flask as the web framework, SQLAlchemy for ORM and persistence.',
      yugiProba: 'Python CLI for analysing opening hand probabilities in Yu-Gi-Oh!. No external dependencies — pure probability logic.',
      numberGuessing: 'Guessing game written in Go. A project for learning the language, illustrating a multi-language approach.',
      blockchain: 'Simplified blockchain implementation in Python. Explores the fundamentals: blocks, hashing, validation chain.',
    },
  },
  about: {
    title: <>About {accent('me')}</>,
    intro: (
      <>
        Full stack developer since March 2021, specialising in {strong('PHP/Symfony')} and {strong('Vue.js')},
        with experience in a critical banking environment (Boursorama). Beyond the code, what drives me is
        understanding business problems in order to deliver lasting, well-suited solutions. Rigorous and
        curious, I get involved in design as much as in working with product and business teams.
      </>
    ),
    experienceTitle: 'Work experience',
    experiences: [
      {
        date: 'Sept. 2026 – Present',
        title: 'Experienced Full Stack Developer',
        sub: 'Olky Group · Permanent contract — Fentange, Luxembourg',
        bullets: [
          'Fintech specialising in digital banking services',
          'Maintenance and development of the banking web application',
          'PHP / Symfony backend development',
        ],
      },
      {
        date: 'Jan. 2023 – Aug. 2026',
        title: 'Web Developer Consultant',
        sub: 'Bloomind · IT consultancy — Nancy, France',
        bullets: [
          'Boursorama assignment (Jan. 2023 – Dec. 2025): PHP 8.1+, Symfony, Vue.js, Flutter, Azure OpenAI',
          'Pet Rescue pro bono project (Jan. – Feb. 2026): Symfony / Vue.js, Agile',
          'Internal team (Feb. – Aug. 2026): Node.js / Express, Vue.js 3',
        ],
      },
      {
        date: 'March 2021 – Dec. 2022',
        title: 'Full Stack Web Developer',
        sub: 'Via Mobilis Group · Permanent contract — Ambacourt, France',
        bullets: [
          'B2B/B2C classifieds platform (heavy goods vehicles, construction, agriculture)',
          'PHP 7.4, PostgreSQL 13, Sass, Propel ORM, Nginx',
        ],
      },
      {
        date: 'Apr. – June 2019',
        title: 'Full Stack Web Developer Intern',
        sub: 'Albea Tubes France · Degree internship — Sainte-Menehould, France',
        bullets: [
          'MS Access → web migration, database of 100,000+ rows',
          'PHP 7.4, MySQL, jQuery/Ajax, Active Directory',
        ],
      },
    ],
    educationTitle: 'Education',
    education: [
      {
        date: '2017 – 2019',
        title: 'DUT in Computer Science (two-year university degree)',
        sub: 'IUT de Reims Champagne-Ardenne · web development & software engineering',
      },
      {
        date: '2014 – 2017',
        title: 'Baccalauréat STI2D (technology-track high school diploma)',
        sub: 'Lycée Raymond Poincaré, Bar-le-Duc',
      },
    ],
    languagesTitle: 'Languages',
    languages: [
      { lang: 'French', level: 'Native' },
      { lang: 'English', level: 'Intermediate — fluent technical reading' },
    ],
    volunteeringTitle: 'Volunteering',
    volunteeringClub: 'Handball club',
    volunteering: [
      "Administrative vice-president since June 2022: managing the club's off-court relations",
      'Coach for the senior team (2021-2022) and U11s (since Sept. 2023)',
      'Venue manager, timekeeper, scorer at the officials’ table',
    ],
    skillsTitle: 'Technical skills',
    skillCategories: {
      backend: 'Backend',
      frontend: 'Frontend',
      mobile: 'Mobile',
      databases: 'Databases',
      devops: 'DevOps / Tools',
      ai: 'AI / Chatbot',
      methods: 'Methodologies',
      learning: 'Learning / basics',
    },
    documentsTitle: <>Documents & {accent('Contact')}</>,
    myCv: 'My CV',
  },
  contact: {
    title: <>Let's talk{accent('!')}</>,
    intro: 'Have a project, an opportunity, or just want to chat? Find me on the networks below.',
    cv: 'CV',
  },
  cv: {
    title: <>My {accent('CV')}</>,
    viewOnline: 'View online (in French)',
    download: 'Download PDF (in French)',
    frameTitle: 'Baptiste Chaudron CV',
  },
  legal: {
    title: <>Legal {accent('Notice')}</>,
    publisherTitle: 'Site publisher',
    publisherStatus: 'Private individual',
    contactLabel: 'Contact:',
    hostTitle: 'Hosting provider',
    hostCountry: 'United States',
    ipTitle: 'Intellectual property',
    ip: 'All content on this site (text, structure, code) is the exclusive property of Baptiste Chaudron. Any reproduction, even partial, is prohibited without prior permission.',
    dataTitle: 'Personal data',
    data: 'This site does not collect any personal data and does not use tracking cookies. There is no contact form on this site.',
    liabilityTitle: 'Liability',
    liability: 'The information on this site is provided for guidance only. Baptiste Chaudron cannot be held liable for any errors or omissions.',
  },
};
