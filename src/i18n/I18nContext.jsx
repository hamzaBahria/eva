import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translations } from './translations';

const I18nContext = createContext();

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('eva-lang') || 'fr'; } catch { return 'fr'; }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    try { localStorage.setItem('eva-lang', lang); } catch {}
  }, [lang]);

  const t = useCallback((path) => {
    const keys = path.split('.');
    let value = translations[lang];
    for (const k of keys) value = value?.[k];
    return value ?? path;
  }, [lang]);

  const tx = useCallback((obj) => {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] ?? obj.fr ?? '';
  }, [lang]);

  const toggleLang = () => setLang((l) => (l === 'fr' ? 'ar' : 'fr'));

  return (
    <I18nContext.Provider value={{ lang, setLang, toggleLang, t, tx, dir: lang === 'ar' ? 'rtl' : 'ltr', isAr: lang === 'ar' }}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = () => useContext(I18nContext);
