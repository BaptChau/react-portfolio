import type { ReactNode } from 'react';
import { FiFileText, FiGithub, FiLinkedin } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import type { Translation } from '../i18n/fr';

const skillCategories: { id: keyof Translation['about']['skillCategories']; items: string[] }[] = [
  { id: 'backend', items: ['PHP 8.1+', 'Symfony', 'Python', 'FastAPI', 'Node.js', 'Express'] },
  { id: 'frontend', items: ['Vue.js', 'JavaScript', 'React', 'Angular', 'HTML/CSS', 'Sass'] },
  { id: 'mobile', items: ['Flutter', 'Android Studio'] },
  { id: 'databases', items: ['PostgreSQL', 'MySQL'] },
  { id: 'devops', items: ['Docker', 'Git', 'CI/CD Bamboo', 'Ansible', 'PHPUnit', 'Codeception', 'Playwright', 'Jira'] },
  { id: 'ai', items: ['Azure OpenAI', 'Illuin', 'ChatBot', 'CallBot'] },
  { id: 'methods', items: ['Agile / Scrum', 'Conventional Commit', 'Revue de code'] },
  { id: 'learning', items: ['Go', 'GraphQL'] },
];

type BlockProps = { title: string; children: ReactNode };

function Block({ title, children }: BlockProps) {
  return (
    <div className="c-card rounded-xl p-6">
      <p className="text-xs font-bold uppercase tracking-widest c-accent mb-5">{title}</p>
      {children}
    </div>
  );
}

type TimelineItemProps = {
  date: string;
  title: string;
  sub?: string;
  bullets?: string[];
};

function TimelineItem({ date, title, sub, bullets }: TimelineItemProps) {
  return (
    <div className="relative pl-5 pb-7 last:pb-0">
      <span className="absolute left-[-1px] top-1.5 w-2.5 h-2.5 rounded-full
        bg-orange-700 dark:bg-orange-400 border-2 border-white dark:border-neutral-950" />
      <p className="text-xs font-semibold c-accent mb-0.5">{date}</p>
      <p className="font-bold text-sm c-text mb-0.5">{title}</p>
      {sub && <p className="c-muted text-xs mb-1.5 italic">{sub}</p>}
      {bullets && (
        <ul className="space-y-1">
          {bullets.map((b) => (
            <li key={b} className="c-muted text-xs flex gap-1.5">
              <span className="c-accent mt-0.5 flex-shrink-0">›</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

type LinkCardProps = {
  href: string;
  external?: boolean;
  icon: ReactNode;
  label: string;
  sub: string;
};

function LinkCard({ href, external, icon, label, sub }: LinkCardProps) {
  const content = (
    <>
      <span className="c-accent">{icon}</span>
      <span className="font-bold text-sm c-text">{label}</span>
      <span className="text-xs c-muted">{sub}</span>
    </>
  );
  return external
    ? <a href={href} target="_blank" rel="noreferrer" className="c-link-card">{content}</a>
    : <Link to={href} className="c-link-card">{content}</Link>;
}

export default function AboutPage() {
  const { t } = useLanguage();
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">

      <h1 className="text-4xl font-extrabold c-text mb-1">
        {t.about.title}
      </h1>
      <div className="w-12 h-0.5 c-divider-accent mb-8" />

      <p className="c-muted text-lg leading-relaxed max-w-3xl mb-12">
        {t.about.intro}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <Block title={t.about.experienceTitle}>
          <div className="relative border-l-2 border-gray-200 dark:border-neutral-700 pl-4">
            {t.about.experiences.map((item) => <TimelineItem key={item.date} {...item} />)}
          </div>
        </Block>

        <div className="flex flex-col gap-5">
          <Block title={t.about.educationTitle}>
            <div className="relative border-l-2 border-gray-200 dark:border-neutral-700 pl-4">
              {t.about.education.map((item) => <TimelineItem key={item.date} {...item} />)}
            </div>
          </Block>

          <Block title={t.about.languagesTitle}>
            <div className="space-y-3">
              {t.about.languages.map(({ lang, level }) => (
                <div key={lang} className="flex items-center justify-between">
                  <span className="text-sm font-semibold c-text">{lang}</span>
                  <span className="text-xs c-muted">{level}</span>
                </div>
              ))}
            </div>
          </Block>

          <Block title={t.about.volunteeringTitle}>
            <p className="text-sm font-semibold c-text mb-2">{t.about.volunteeringClub}</p>
            <ul className="space-y-1.5">
              {t.about.volunteering.map((b) => (
                <li key={b} className="c-muted text-xs flex gap-1.5">
                  <span className="c-accent flex-shrink-0">›</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Block>
        </div>
      </div>

      <Block title={t.about.skillsTitle}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skillCategories.map(({ id, items }) => (
            <div key={id}>
              <p className="text-xs font-semibold c-muted mb-2">{t.about.skillCategories[id]}</p>
              <div className="flex flex-wrap gap-1.5">
                {items.map((item) => (
                  <span key={item}
                    className="c-panel border border-gray-200 dark:border-neutral-700
                      c-text text-xs font-medium px-2.5 py-1 rounded-md">
                    {t.tags[item] ?? item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Block>

      <hr className="border-gray-200 dark:border-neutral-700 my-10" />
      <h2 className="text-2xl font-extrabold c-text mb-6">
        {t.about.documentsTitle}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <LinkCard href="/cv-baptiste"  external={false} icon={<FiFileText size={34} />}   label={t.about.myCv}   sub={t.cv.viewOnline} />
        <LinkCard href="https://www.linkedin.com/in/baptiste-chaudron-61a118161/" external icon={<FiLinkedin size={34} />} label="LinkedIn" sub="baptiste-chaudron" />
        <LinkCard href="https://github.com/BaptChau" external icon={<FiGithub size={34} />}   label="GitHub"   sub="BaptChau" />
      </div>
    </div>
  );
}
