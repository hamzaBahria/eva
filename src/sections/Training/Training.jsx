import { ArrowRight, ArrowLeft } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '../../i18n/I18nContext';
import { trainings } from '../../data/trainings';
import './Training.css';

export default function Training() {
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
    <section className="training section-pad" id="training" aria-labelledby="training-title">
      <div className="container training-layout">
        <div className="training-intro">
          <motion.span className="eyebrow" {...v(0)}>{t('training.eyebrow')}</motion.span>
          <motion.h2 className="section-title" id="training-title" {...v(0.06)}>{t('training.title')}</motion.h2>
          <motion.p className="section-lead" {...v(0.12)}>{t('training.lead')}</motion.p>

          <motion.div className="training-aside" {...v(0.2)}>
            <img src="/assets/training/training-2.jpg" alt={isAr ? 'تكوين عملي في إيفا نرجس' : 'Formation pratique chez EVA Narjess'} loading="lazy" width="1080" height="1920" />
            <p>{t('training.note')}</p>
          </motion.div>

          <motion.div style={{marginTop: '32px'}} {...v(0.26)}>
            <a className="btn btn-primary" href="#contact" onClick={(e) => go(e, '#contact')}>
              <span>{t('training.cta')}</span>
              <Arrow size={16} />
            </a>
          </motion.div>
        </div>

        <div className="training-programs">
          {trainings.map((prog, i) => (
            <motion.article className="program" key={prog.id} {...v(i * 0.08)}>
              <div className="program-media">
                <img src={prog.image} alt={tx(prog.title)} loading="lazy" decoding="async" />
              </div>
              <div className="program-body">
                <div className="program-top">
                  <span className="program-index">0{i + 1}</span>
                  <span className="program-level">{tx(prog.level)}</span>
                </div>
                <h3 className="program-title">{tx(prog.title)}</h3>
                <p className="program-desc">{tx(prog.description)}</p>
                <div className="program-meta">
                  <span><strong>{t('training.format')}:</strong> {tx(prog.format)}</span>
                  <span><strong>{t('training.duration')}:</strong> {tx(prog.duration)}</span>
                </div>
                <ul className="program-highlights">
                  {tx(prog.highlights).map((h, j) => <li key={j}>{h}</li>)}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
