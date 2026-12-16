import { Phone, MapPin, ArrowUp } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { siteConfig } from '../../data/siteConfig';
import { serviceCategories } from '../../data/services';
import './Footer.css';

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 3h-3a5 5 0 0 0-5 5v3H7v4h3v6h4v-6h3.5l.5-4H14V8a1 1 0 0 1 1-1h3V3Z" />
    </svg>
  );
}
function TikTokIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 3v10.2a3.7 3.7 0 1 1-3-3.6V6.2a7 7 0 1 0 7 7V8a8.3 8.3 0 0 0 3 1.1V5.4A4.8 4.8 0 0 1 17.6 3H14Z" />
    </svg>
  );
}

export default function Footer() {
  const { t, tx } = useI18n();

  const go = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
    }
  };

  const scrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand-lockup">
              <span className="brand-mark">EVA</span>
              <span className="brand-name">Narjess</span>
            </div>
            <p className="footer-tagline">{t('footer.tagline')}</p>
            <p className="footer-about">{tx(siteConfig.description)}</p>
            <div className="footer-socials">
              <a className="social-link" href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon size={18} />
              </a>
              <a className="social-link" href={siteConfig.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FacebookIcon size={18} />
              </a>
              <a className="social-link" href={siteConfig.socials.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <TikTokIcon size={18} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>{t('footer.nav')}</h4>
            <ul className="footer-links">
              <li><a href="#about" onClick={(e) => go(e, '#about')}>{t('nav.about')}</a></li>
              <li><a href="#services" onClick={(e) => go(e, '#services')}>{t('nav.services')}</a></li>
              <li><a href="#training" onClick={(e) => go(e, '#training')}>{t('nav.training')}</a></li>
              <li><a href="#gallery" onClick={(e) => go(e, '#gallery')}>{t('nav.gallery')}</a></li>
              <li><a href="#contact" onClick={(e) => go(e, '#contact')}>{t('nav.contact')}</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t('footer.services')}</h4>
            <ul className="footer-links">
              {serviceCategories.map((cat) => (
                <li key={cat.id}>
                  <a href="#services" onClick={(e) => go(e, '#services')}>{tx(cat.name)}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t('footer.contact')}</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <Phone size={16} />
                <a href={`tel:${siteConfig.phoneRaw}`} dir="ltr">{siteConfig.phone}</a>
              </div>
              <div className="footer-contact-item">
                <MapPin size={16} />
                <span>{tx(siteConfig.address)}</span>
              </div>
              <div className="footer-contact-item">
                <InstagramIcon size={16} />
                <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer">@evanarjess</a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© {siteConfig.copyrightYear} {siteConfig.name}. {t('footer.rights')} <span>{t('footer.made')}</span></p>
          <a className="back-to-top" href="#home" onClick={scrollTop}>
            <span>{t('footer.backToTop')}</span>
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
