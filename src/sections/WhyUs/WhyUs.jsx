import { Heart, Sparkles, ShieldCheck, GraduationCap } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '../../i18n/I18nContext';
import './WhyUs.css';

const icons = [Heart, Sparkles, ShieldCheck, GraduationCap];

export default function WhyUs() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const items = t('why.items');
  const v = (delay = 0) => reduce ? {} : {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay }
  };

  return (
    <section className="why section-pad" aria-labelledby="why-title">
      <div className="container">
        <div className="why-head">
          <div>
            <motion.span className="eyebrow" {...v(0)}>{t('why.eyebrow')}</motion.span>
            <motion.h2 className="section-title" id="why-title" {...v(0.06)}>{t('why.title')}</motion.h2>
          </div>
          <motion.p className="section-lead" {...v(0.1)}>
            {t('about.p1')}
          </motion.p>
        </div>

        <div className="why-grid">
          {items.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div className="why-item" key={i} {...v(0.05 * i)}>
                <div className="why-icon" aria-hidden="true"><Icon size={28} strokeWidth={1.4} /></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
