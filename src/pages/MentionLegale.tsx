import { useLanguage } from '../i18n';

export default function MentionLegal() {
  const { t } = useLanguage();
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold c-text mb-1">
        {t.legal.title}
      </h1>
      <div className="w-12 h-0.5 c-divider-accent mb-8" />
      <div className="c-card rounded-xl p-8 space-y-6 text-sm c-muted leading-relaxed">
        <div>
          <p className="font-bold c-text mb-1">{t.legal.publisherTitle}</p>
          <p>Baptiste Chaudron — {t.legal.publisherStatus}<br />
          Vandœuvre-lès-Nancy, France<br />
          {t.legal.contactLabel} <a href="mailto:chaudron964@gmail.com" className="c-accent hover:underline">chaudron964@gmail.com</a>
          </p>
        </div>
        <div>
          <p className="font-bold c-text mb-1">{t.legal.hostTitle}</p>
          <p>Vercel Inc.<br />
          440 N Barranca Ave #4133, Covina, CA 91723, {t.legal.hostCountry}<br />
          <a href="https://vercel.com" target="_blank" rel="noreferrer" className="c-accent hover:underline">vercel.com</a>
          </p>
        </div>
        <div>
          <p className="font-bold c-text mb-1">{t.legal.ipTitle}</p>
          <p>{t.legal.ip}</p>
        </div>
        <div>
          <p className="font-bold c-text mb-1">{t.legal.dataTitle}</p>
          <p>{t.legal.data}</p>
        </div>
        <div>
          <p className="font-bold c-text mb-1">{t.legal.liabilityTitle}</p>
          <p>{t.legal.liability}</p>
        </div>
      </div>
    </div>
  );
}
