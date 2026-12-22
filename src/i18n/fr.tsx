import type { ReactNode } from 'react';

const accent = (children: ReactNode) => <span className="c-accent">{children}</span>;
const strong = (children: ReactNode) => <span className="c-accent font-semibold">{children}</span>;

export const fr = {
  meta: {
    description: 'Portfolio de Baptiste Chaudron — développeur full-stack',
  },
  nav: {
    home: 'Accueil',
    about: 'À Propos',
    contact: 'Contact',
    menu: 'Menu',
    toggleTheme: 'Changer de thème',
    switchLanguage: 'Switch to English',
  },
  footer: {
    legal: 'Mentions légales',
    builtWith: 'Réalisé avec React & Tailwind CSS',
  },
  /** Traductions des badges ; un badge absent est affiché tel quel. */
  tags: {} as Record<string, string>,
  home: {
    badge: 'Développeur Full Stack Confirmé',
    greeting: 'Bonjour, je suis',
    intro: (
      <>
        Full Stack depuis 2021, spécialisé {strong('PHP/Symfony')} et {strong('Vue.js')}.
        Expérience en environnement bancaire critique (Boursorama). Curieux, rigoureux, orienté solutions.
      </>
    ),
    learnMore: 'En savoir plus',
    contactMe: 'Me contacter',
    skillsTitle: <>Compétences {accent('Techniques')}</>,
    projectsTitle: <>Mes {accent('Projets')}</>,
    liveDemo: 'Demo live',
    projects: {
      monDepute: "Consultation des députés de l'Assemblée nationale et de leurs votes à partir des données ouvertes (~8 400 scrutins actualisés toutes les 6 h). API Flask, SPA Vue 3, déploiement Docker Compose.",
      techMapper: 'Base de connaissance pour associer chaque technologie à son langage. Full-stack : frontend Vue-style, API Express/Node.js avec auth Basic, données JSON.',
      blogApi: 'API REST pour un blog personnel. Architecture MVC (controllers / routes / models / middleware), authentification JWT, Express v5.',
      todoApi: "API REST de gestion de tâches en Python. Flask comme framework web, SQLAlchemy pour l'ORM et la persistance.",
      yugiProba: "CLI Python pour analyser les probabilités de mains d'ouverture à Yu-Gi-Oh!. Aucune dépendance externe — logique probabiliste pure.",
      numberGuessing: "Jeu de devinette implémenté en Go. Projet d'apprentissage du langage illustrant une approche multi-langage.",
      blockchain: "Implémentation simplifiée d'une blockchain en Python. Exploration des fondamentaux : blocs, hachage, chaîne de validation.",
    },
  },
  about: {
    title: <>À propos {accent('de moi')}</>,
    intro: (
      <>
        Développeur Full Stack depuis mars 2021, spécialisé {strong('PHP/Symfony')} et {strong('Vue.js')},
        avec une expérience en environnement bancaire critique (Boursorama). Au-delà du code, ce qui
        m'anime c'est de comprendre les problématiques métier pour y apporter des solutions durables et
        adaptées. Rigoureux et curieux, je m'implique aussi bien dans la conception que dans la relation
        avec les équipes produit et fonctionnelles.
      </>
    ),
    experienceTitle: 'Expériences professionnelles',
    experiences: [
      {
        date: 'Sept. 2026 – Présent',
        title: 'Développeur Full Stack Confirmé',
        sub: 'Olky Group · CDI — Fentange, Luxembourg',
        bullets: [
          'Fintech spécialisée dans les services bancaires digitaux',
          "Maintenance et évolution de l'application web bancaire",
          'Développement backend PHP / Symfony',
        ],
      },
      {
        date: 'Janv. 2023 – Août 2026',
        title: 'Consultant Développeur Web',
        sub: 'Bloomind · ESN — Nancy',
        bullets: [
          'Mission Boursorama (jan. 2023 – déc. 2025) : PHP 8.1+, Symfony, Vue.js, Flutter, Azure OpenAI',
          'Mécénat Pet Rescue (jan. – fév. 2026) : Symfony / Vue.js, Agile',
          'Équipe interne (fév. – août 2026) : Node.js / Express, Vue.js 3',
        ],
      },
      {
        date: 'Mars 2021 – Déc. 2022',
        title: 'Développeur Web Full Stack',
        sub: 'Via Mobilis Group · CDI — Ambacourt',
        bullets: [
          "Plateforme d'annonces B2B/B2C (poids lourds, BTP, agricole)",
          'PHP 7.4, PostgreSQL 13, Sass, ORM Propel, Nginx',
        ],
      },
      {
        date: 'Avr. – Juin 2019',
        title: 'Stagiaire Développeur Web Full Stack',
        sub: 'Albea Tubes France · Stage DUT — Sainte-Menehould',
        bullets: [
          'Migration MS Access → web, base +100 000 lignes',
          'PHP 7.4, MySQL, jQuery/Ajax, Active Directory',
        ],
      },
    ],
    educationTitle: 'Formation',
    education: [
      {
        date: '2017 – 2019',
        title: 'DUT Informatique',
        sub: 'IUT de Reims Champagne-Ardenne · développement web & génie logiciel',
      },
      {
        date: '2014 – 2017',
        title: 'Baccalauréat STI2D',
        sub: 'Lycée Raymond Poincaré, Bar-le-Duc',
      },
    ],
    languagesTitle: 'Langues',
    languages: [
      { lang: 'Français', level: 'Langue maternelle' },
      { lang: 'Anglais', level: 'Intermédiaire — lecture technique courante' },
    ],
    volunteeringTitle: 'Bénévolat',
    volunteeringClub: 'Club de handball',
    volunteering: [
      'Vice-président administratif depuis juin 2022 : gestion des relations extra-sportives du club',
      'Entraîneur seniors (2021-2022) et U11 (depuis sept. 2023)',
      'Responsable de salle, chronométreur, secrétaire à la table de marque',
    ],
    skillsTitle: 'Compétences techniques',
    skillCategories: {
      backend: 'Backend',
      frontend: 'Frontend',
      mobile: 'Mobile',
      databases: 'Bases de données',
      devops: 'DevOps / Outils',
      ai: 'IA / Chatbot',
      methods: 'Méthodologies',
      learning: 'En cours / notions',
    },
    documentsTitle: <>Documents & {accent('Contact')}</>,
    myCv: 'Mon CV',
  },
  contact: {
    title: <>Parlons {accent('!')}</>,
    intro: "Vous avez un projet, une opportunité ou juste envie d'échanger ? Retrouvez-moi sur les réseaux ci-dessous.",
    cv: 'CV',
  },
  cv: {
    title: <>Mon {accent('CV')}</>,
    viewOnline: 'Voir en ligne',
    download: 'Télécharger le PDF',
    frameTitle: 'CV Baptiste Chaudron',
  },
  legal: {
    title: <>Mentions {accent('Légales')}</>,
    publisherTitle: 'Éditeur du site',
    publisherStatus: 'Particulier',
    contactLabel: 'Contact :',
    hostTitle: 'Hébergeur',
    hostCountry: 'États-Unis',
    ipTitle: 'Propriété intellectuelle',
    ip: "L'ensemble du contenu de ce site (textes, structure, code) est la propriété exclusive de Baptiste Chaudron. Toute reproduction, même partielle, est interdite sans autorisation préalable.",
    dataTitle: 'Données personnelles',
    data: "Ce site ne collecte aucune donnée personnelle et n'utilise pas de cookies de traçage. Aucun formulaire de contact n'est présent sur ce site.",
    liabilityTitle: 'Responsabilité',
    liability: 'Les informations présentes sur ce site sont fournies à titre indicatif. Baptiste Chaudron ne saurait être tenu responsable des erreurs ou omissions éventuelles.',
  },
};

/** Le français fait référence : toute autre langue doit avoir la même forme. */
export type Translation = typeof fr;
