import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { useTheme } from '../../theme/ThemeContext';
import './Header.css';

const navItems = [
  { key: 'home', href: '#home' },
  { key: 'about', href: '#about' },
  { key: 'services', href: '#services' },
  { key: 'training', href: '#training' },
  { key: 'gallery', href: '#gallery' },
  { key: 'contact', href: '#contact' },
];

export default function Header() {
  const { lang, setLang, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => { if (window.innerWidth > 1120) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
    }
  };

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-inner container">
        <a className="brand" href="#home" onClick={(e) => go(e, '#home')} aria-label="EVA Narjess home">
          <span className="brand-mark">EVA</span>
          <span className="brand-dot" aria-hidden="true"></span>
          <span className="brand-name">Narjess</span>
          <span className="brand-sub">{t('hero.eyebrow')}</span>
        </a>

        <nav className="main-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.key} href={item.href} onClick={(e) => go(e, item.href)}>
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-switch" aria-label={t('misc.lang')}>
            <button
              type="button"
              className={`lang-btn ${lang === 'fr' ? 'active' : ''}`}
              onClick={() => setLang('fr')}
              aria-pressed={lang === 'fr'}
              lang="fr"
            >FR</button>
            <button
              type="button"
              className={`lang-btn ${lang === 'ar' ? 'active' : ''}`}
              onClick={() => setLang('ar')}
              aria-pressed={lang === 'ar'}
              lang="ar"
            >AR</button>
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('misc.light') : t('misc.dark')}
            title={theme === 'dark' ? t('misc.light') : t('misc.dark')}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a className="btn btn-primary header-cta" href="#contact" onClick={(e) => go(e, '#contact')}>
            {t('nav.book')}
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? t('misc.close') : t('misc.menu')}
            aria-expanded={open}
            aria-controls="mobile-panel"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div id="mobile-panel" className={`mobile-panel ${open ? 'open' : ''}`}>
        <nav className="mobile-nav" aria-label="Mobile">
          {navItems.map((item) => (
            <a key={item.key} href={item.href} onClick={(e) => go(e, item.href)}>
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary mobile-cta" href="#contact" onClick={(e) => go(e, '#contact')}>
          {t('nav.book')}
        </a>
      </div>
    </header>
  );
}
