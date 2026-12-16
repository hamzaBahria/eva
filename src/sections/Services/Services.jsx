import { ArrowRight, ArrowLeft } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '../../i18n/I18nContext';
import { serviceCategories } from '../../data/services';
import './Services.css';

export default function Services() {
  const { t, tx, isAr } = useI18n();
  const reduce = useReducedMotion();
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const v = (delay = 0) => reduce ? {} : {
    initial: { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay }
  };
  const go = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
  };

  return (
    <section className="services section-pad" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="services-header">
          <div>
            <motion.span className="eyebrow" {...v(0)}>{t('services.eyebrow')}</motion.span>
            <motion.h2 className="section-title" id="services-title" {...v(0.06)}>{t('services.title')}</motion.h2>
          </div>
          <motion.p className="section-lead" {...v(0.12)}>{t('services.lead')}</motion.p>
        </div>

        <div className="services-grid">
          {serviceCategories.map((cat, i) => (
            <motion.article className="service-card" key={cat.id} {...v(i * 0.08)}>
              <div className="service-media">
                <img src={cat.image} alt={tx(cat.name)} loading="lazy" decoding="async" />
              </div>
              <div className="service-body">
                <span className="service-index">0{i + 1}</span>
                <h3 className="service-name">{tx(cat.name)}</h3>
                <p className="service-desc">{tx(cat.description)}</p>
                <ul className="service-list">
                  {cat.items.map((item, j) => (
                    <li key={j} className="service-item">
                      <span className="service-item-name">{tx(item.name)}</span>
                      <span className="service-item-desc">{tx(item.description)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div className="services-footer" {...v(0.1)}>
          <p className="services-note">{t('services.note')}</p>
          <a className="btn btn-ghost" href="#contact" onClick={(e) => go(e, '#contact')}>
            <span>{t('services.cta')}</span>
            <Arrow size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
