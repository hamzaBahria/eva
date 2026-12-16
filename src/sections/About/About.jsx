import { motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '../../i18n/I18nContext';
import './About.css';

export default function About() {
  const { t, isAr } = useI18n();
  const reduce = useReducedMotion();
  const v = (delay = 0) => reduce ? {} : {
    initial: { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.75, ease: [0.25, 0.1, 0.25, 1], delay }
  };
  const values = t('about.values');

  return (
    <section className="about section-pad" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <motion.div className="about-media" {...v(0)}>
          <div className="about-photo">
                        <img
              src="/assets/about/narjess-beaute-formation.jpg"
              alt={isAr ? '???? - ?????? ????????' : 'Narjess - Beaut? & Formation'}
              loading="lazy"
              width="1023"
              height="1537"
              decoding="async"
            />
          </div>
          <div className="about-note">
            <span className="about-note-mark" aria-hidden="true">“</span>
            <span className="about-note-name">{t('about.signature')}</span>
            <span className="about-note-role">{t('about.role')}</span>
          </div>
        </motion.div>

        <div className="about-content">
          <motion.span className="eyebrow" {...v(0.05)}>{t('about.eyebrow')}</motion.span>
          <motion.h2 className="section-title" id="about-title" {...v(0.1)}>{t('about.title')}</motion.h2>
          <motion.div className="about-text" {...v(0.18)}>
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
          </motion.div>

          <motion.div className="about-values" {...v(0.26)}>
            {values.map((val, i) => (
              <div className="about-value" key={i}>
                <span className="about-value-num">0{i + 1}</span>
                <div>
                  <h3>{val.title}</h3>
                  <p>{val.text}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
