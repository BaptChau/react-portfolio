import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiExternalLink } from 'react-icons/fi';
import { useLanguage } from '../i18n';
import type { Translation } from '../i18n/fr';
import photo from '../assets/avatar-gratuit.png';

const skills = [
  'PHP 8.1+', 'Symfony', 'Vue.js', 'JavaScript',
  'Node.js', 'Express', 'Python', 'Flutter',
  'React', 'Angular', 'PostgreSQL', 'MySQL',
  'Docker', 'Git', 'Azure OpenAI', 'Agile / Scrum',
];

type Project = {
  id: keyof Translation['home']['projects'];
  title: string;
  tech: string[];
  github: string | null;
  demo: string | null;
};

const projects: Project[] = [
  {
    id: 'monDepute',
    title: 'Mon Député',
    tech: ['Python', 'Flask', 'Vue.js', 'TypeScript', 'Docker'],
    github: null,
    demo: 'https://mon-depute.eu/',
  },
  {
    id: 'techMapper',
    title: 'Tech Mapper',
    tech: ['Node.js', 'Express', 'JavaScript', 'HTML/CSS'],
    github: 'https://github.com/BaptChau/tech-mapper',
    demo: 'https://tech-mapper.fr/',
  },
  {
    id: 'blogApi',
    title: 'Personal Blog API',
    tech: ['Node.js', 'Express v5', 'JWT', 'REST API'],
    github: 'https://github.com/BaptChau/personal-blog-api',
    demo: null,
  },
  {
    id: 'todoApi',
    title: 'Todo List API',
    tech: ['Python', 'Flask', 'SQLAlchemy', 'REST API'],
    github: 'https://github.com/BaptChau/todo-list-api',
    demo: null,
  },
  {
    id: 'yugiProba',
    title: 'Yugi Proba',
    tech: ['Python', 'CLI', 'Algorithmique'],
    github: 'https://github.com/BaptChau/yugi-proba',
    demo: null,
  },
  {
    id: 'numberGuessing',
    title: 'Number Guessing Game (Go)',
    tech: ['Go'],
    github: 'https://github.com/BaptChau/numberGuessingGame-GO',
    demo: null,
  },
  {
    id: 'blockchain',
    title: 'Blockchain (Python)',
    tech: ['Python', 'Cryptographie'],
    github: 'https://github.com/BaptChau/blockchain',
    demo: null,
  },
];

export default function HomePage() {
  const { t } = useLanguage();
  return (
    <>
      {/* ── Hero ── */}
      <section className="min-h-[88vh] flex items-center px-4 py-16
        bg-gradient-to-br from-orange-50 via-white to-white
        dark:from-neutral-950 dark:via-neutral-950 dark:to-neutral-900">
        <div className="max-w-5xl mx-auto w-full">
          <div className="flex flex-col-reverse md:flex-row items-center gap-12">
            <div className="flex-1">
              <span className="inline-block c-accent-badge text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-5">
                {t.home.badge}
              </span>
              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-3 c-text">
                {t.home.greeting}<br />
                <span className="c-accent">Baptiste</span>
              </h1>
              <p className="c-muted text-lg mb-8 max-w-lg leading-relaxed">
                {t.home.intro}
              </p>
              <div className="flex flex-wrap gap-3 mb-7">
                <Link to="/a-propos" className="c-btn-primary">{t.home.learnMore}</Link>
                <Link to="/contact"  className="c-btn-outline">{t.home.contactMe}</Link>
              </div>
              <div className="flex gap-4">
                <a href="https://github.com/BaptChau" target="_blank" rel="noreferrer"
                   className="c-muted hover:c-accent transition-colors duration-200">
                  <FiGithub size={22} />
                </a>
                <a href="https://www.linkedin.com/in/baptiste-chaudron-61a118161/" target="_blank" rel="noreferrer"
                   className="c-muted hover:c-accent transition-colors duration-200">
                  <FiLinkedin size={22} />
                </a>
              </div>
            </div>
            <div className="flex-shrink-0">
              <img
                src={photo}
                alt="Baptiste Chaudron"
                className="w-52 h-52 md:w-64 md:h-64 rounded-full object-cover
                  border-4 border-orange-700 dark:border-orange-400
                  shadow-[0_0_40px_rgba(194,65,12,0.2)] dark:shadow-[0_0_40px_rgba(251,146,60,0.2)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Compétences ── */}
      <section className="c-panel py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-extrabold c-text mb-1">
            {t.home.skillsTitle}
          </h2>
          <div className="w-12 h-0.5 c-divider-accent mb-10" />
          <div className="flex flex-wrap gap-2.5">
            {skills.map((s) => (
              <span key={s} className="c-skill-badge">{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projets ── */}
      <section className="c-page py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-extrabold c-text mb-1">
            {t.home.projectsTitle}
          </h2>
          <div className="w-12 h-0.5 c-divider-accent mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((p) => (
              <div key={p.title}
                className="c-card rounded-xl overflow-hidden flex flex-col
                  hover:shadow-md hover:-translate-y-1 hover:border-orange-400 dark:hover:border-orange-500
                  transition-all duration-200">
                <div className="c-panel border-b c-divider px-5 py-4">
                  <span className="font-bold text-base c-text">{p.title}</span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <p className="c-muted text-sm leading-relaxed flex-1 mb-4">{t.home.projects[p.id]}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.tech.map((tech) => (
                      <span key={tech} className="c-tech-badge">{t.tags[tech] ?? tech}</span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold
                          c-accent-bg text-white px-3 py-1.5 rounded-md
                          hover:opacity-80 transition-opacity duration-200">
                        <FiExternalLink size={12} /> {t.home.liveDemo}
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold
                          c-accent c-accent-border border px-3 py-1.5 rounded-md
                          hover:c-accent-soft transition-colors duration-200">
                        <FiGithub size={12} /> GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
