import { ArrowDown, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '../../i18n/I18nContext';
import { siteConfig } from '../../data/siteConfig';
import './Hero.css';

export default function Hero() {
  const { t, tx, isAr } = useI18n();
  const reduce = useReducedMotion();
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const reveal = (delay = 0) => reduce ? {} : {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay }
  };

  const go = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="home">
      <div className="container hero-inner">
        <div className="hero-content">
          <motion.p className="hero-eyebrow" {...reveal(0.1)}>
            <span className="hero-eyebrow-line" aria-hidden="true"></span>
            <span>{t('hero.eyebrow')}</span>
          </motion.p>

          <motion.h1 className="hero-title" {...reveal(0.2)}>
            {t('hero.title')}
          </motion.h1>

          <motion.p className="hero-lead" {...reveal(0.32)}>
            {t('hero.lead')}
          </motion.p>

          <motion.div className="hero-actions" {...reveal(0.44)}>
            <a className="btn btn-primary" href="#services" onClick={(e) => go(e, '#services')}>
              <span>{t('hero.ctaPrimary')}</span>
              <Arrow size={16} />
            </a>
            <a className="btn btn-ghost" href="#training" onClick={(e) => go(e, '#training')}>
              <span>{t('hero.ctaSecondary')}</span>
              <Arrow size={16} />
            </a>
          </motion.div>

          <motion.div className="hero-meta" {...reveal(0.56)}>
            <div className="hero-meta-item">
              <span className="hero-meta-label">EVA Narjess</span>
              <span className="hero-meta-value">{tx(siteConfig.addressShort)}</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">{isAr ? 'الهاتف' : 'Téléphone'}</span>
              <span className="hero-meta-value" dir="ltr">{siteConfig.phone}</span>
            </div>
          </motion.div>
        </div>

        <motion.div className="hero-visual" {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.1, ease: 'easeOut', delay: 0.25 } })}>
          <div className="hero-accent" aria-hidden="true"></div>
          <div className="hero-frame">
            <img
              src="/assets/hero/narjess-portrait.jpg"
              alt={isAr ? 'إيفا نرجس - مركز تجميل وتكوين' : 'EVA Narjess - centre de beauté et formation'}
              width="1024"
              height="1112"
              fetchPriority="high"
              decoding="async"
            />
            <div className="hero-frame-tag">
              <span>{isAr ? 'جمال • عناية • تكوين' : 'Beauté • Soin • Formation'}</span>
            </div>
          </div>
        </motion.div>
      </div>

      <a className="hero-scroll" href="#about" onClick={(e) => go(e, '#about')} aria-label={t('hero.scroll')}>
        <span className="hero-scroll-line" aria-hidden="true"></span>
        <span>{t('hero.scroll')}</span>
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  );
}
