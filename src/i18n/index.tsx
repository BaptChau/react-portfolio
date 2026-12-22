import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { fr, type Translation } from './fr';
import { en } from './en';

const translations = { fr, en };

export type Lang = keyof typeof translations;

const STORAGE_KEY = 'lang';

function detectLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'fr' || stored === 'en') return stored;
  return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

type LanguageContextValue = {
  lang: Lang;
  t: Translation;
  toggleLang: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(detectLang);
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [lang, t]);

  const toggleLang = () => {
    const next: Lang = lang === 'fr' ? 'en' : 'fr';
    localStorage.setItem(STORAGE_KEY, next);
    setLang(next);
  };

  return <LanguageContext.Provider value={{ lang, t, toggleLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used within a LanguageProvider');
  return value;
}
