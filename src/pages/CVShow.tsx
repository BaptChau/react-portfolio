import { FiDownload } from 'react-icons/fi';
import { useLanguage } from '../i18n';
import cvPdf from '../assets/cv_baptiste_chaudron.pdf';

export default function CVShow() {
  const { t } = useLanguage();
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold c-text mb-1">
            {t.cv.title}
          </h1>
          <div className="w-12 h-0.5 c-divider-accent" />
        </div>
        <a
          href={cvPdf}
          download="cv_baptiste_chaudron.pdf"
          className="c-btn-primary flex items-center gap-2 self-start sm:self-auto"
        >
          <FiDownload size={16} /> {t.cv.download}
        </a>
      </div>

      <div className="c-card rounded-xl overflow-hidden">
        <iframe
          src={cvPdf}
          title={t.cv.frameTitle}
          className="w-full"
          style={{ height: '85vh', border: 'none' }}
        />
      </div>
    </div>
  );
}
