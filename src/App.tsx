import { useState, type ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { useTheme } from './hooks/useTheme';
import { useLanguage } from './i18n';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import MentionLegal from './pages/MentionLegale';
import CVShow from './pages/CVShow';

type NavLinkProps = {
  to: string;
  children: ReactNode;
  onClick?: () => void;
};

function NavLink({ to, children, onClick }: NavLinkProps) {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <Link
      to={to}
      onClick={onClick}
      className={[
        'relative px-3 py-2 text-sm font-medium transition-colors duration-200',
        'after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2',
        'after:h-0.5 after:transition-all after:duration-200',
        active
          ? 'c-accent after:w-3/5 after:bg-orange-700 dark:after:bg-orange-400'
          : 'c-muted hover:c-text after:w-0 hover:after:w-3/5 after:bg-orange-700 dark:after:bg-orange-400',
      ].join(' ')}
    >
      {children}
    </Link>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, toggleTheme] = useTheme();
  const { lang, t, toggleLang } = useLanguage();

  return (
    <nav className="c-nav sticky top-0 z-50 backdrop-blur">
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-16">

        <Link to="/" className="c-accent font-bold text-lg tracking-wide hover:opacity-80 transition-opacity">
          Baptiste Chaudron
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          <NavLink to="/">{t.nav.home}</NavLink>
          <NavLink to="/a-propos">{t.nav.about}</NavLink>
          <NavLink to="/contact">{t.nav.contact}</NavLink>
          <button
            onClick={toggleLang}
            aria-label={t.nav.switchLanguage}
            title={t.nav.switchLanguage}
            className="ml-3 p-2 rounded-lg text-sm font-semibold c-muted hover:c-text hover:c-panel transition-colors duration-200"
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
          <button
            onClick={toggleTheme}
            aria-label={t.nav.toggleTheme}
            className="p-2 rounded-lg c-muted hover:c-text hover:c-panel transition-colors duration-200"
          >
            {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-1">
          <button
            onClick={toggleLang}
            aria-label={t.nav.switchLanguage}
            title={t.nav.switchLanguage}
            className="p-2 rounded-lg text-sm font-semibold c-muted hover:c-text hover:c-panel transition-colors duration-200"
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
          <button
            onClick={toggleTheme}
            aria-label={t.nav.toggleTheme}
            className="p-2 rounded-lg c-muted hover:c-text hover:c-panel transition-colors duration-200"
          >
            {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <button
            onClick={() => setOpen(!open)}
            aria-label={t.nav.menu}
            className="p-2 rounded-lg c-muted hover:c-text hover:c-panel transition-colors duration-200"
          >
            {open ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t c-divider c-panel px-4 py-3 flex flex-col gap-1">
          <NavLink to="/"         onClick={() => setOpen(false)}>{t.nav.home}</NavLink>
          <NavLink to="/a-propos" onClick={() => setOpen(false)}>{t.nav.about}</NavLink>
          <NavLink to="/contact"  onClick={() => setOpen(false)}>{t.nav.contact}</NavLink>
        </div>
      )}
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col c-page">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/"               element={<HomePage />} />
            <Route path="/a-propos"       element={<AboutPage />} />
            <Route path="/contact"        element={<ContactPage />} />
            <Route path="/mention-legale" element={<MentionLegal />} />
            <Route path="/cv-baptiste"    element={<CVShow />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
