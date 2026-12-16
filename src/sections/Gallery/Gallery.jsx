import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { useI18n } from '../../i18n/I18nContext';
import { galleryImages, galleryCategories } from '../../data/gallery';
import './Gallery.css';

export default function Gallery() {
  const { t, tx, isAr } = useI18n();
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(null);

  const filtered = filter === 'all' ? galleryImages : galleryImages.filter((g) => g.category === filter);
  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(() => setIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length)), [filtered.length]);
  const next = useCallback(() => setIndex((i) => (i === null ? null : (i + 1) % filtered.length)), [filtered.length]);

  useEffect(() => { setIndex(null); }, [filter]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') isAr ? next() : prev();
      if (e.key === 'ArrowRight') isAr ? prev() : next();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [index, close, prev, next, isAr]);

  const v = (delay = 0) => reduce ? {} : {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay }
  };

  const current = index !== null ? filtered[index] : null;

  return (
    <section className="gallery section-pad" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="gallery-head">
          <div>
            <motion.span className="eyebrow" {...v(0)}>{t('gallery.eyebrow')}</motion.span>
            <motion.h2 className="section-title" id="gallery-title" {...v(0.05)}>{t('gallery.title')}</motion.h2>
            <motion.p className="section-lead" {...v(0.1)}>{t('gallery.lead')}</motion.p>
          </div>
          <motion.div className="gallery-filters" aria-label="Filters" {...v(0.12)}>
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-btn ${filter === cat.id ? 'active' : ''}`}
                onClick={() => setFilter(cat.id)}
                aria-pressed={filter === cat.id}
              >
                {tx(cat.label)}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div className="gallery-grid" {...v(0.1)}>
          {filtered.map((img, i) => (
            <button
              type="button"
              className={`gallery-item ${img.aspect === 'landscape' ? 'landscape' : ''} ${img.aspect === 'square' ? 'square' : ''}`}
              key={img.src}
              onClick={() => setIndex(i)}
              aria-label={`${t('gallery.view')}: ${tx(img.alt)}`}
            >
              <img src={img.src} alt={tx(img.alt)} loading="lazy" decoding="async" />
              <div className="gallery-overlay" aria-hidden="true">
                <span className="gallery-plus"><Plus size={16} /></span>
              </div>
            </button>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={tx(current.alt)}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          >
            <div className="lightbox-inner">
              <span className="lightbox-counter">{index + 1} / {filtered.length}</span>
              <button type="button" className="lightbox-close" onClick={close} aria-label={t('gallery.close')}>
                <X size={22} />
              </button>
              <button type="button" className="lightbox-nav prev" onClick={isAr ? next : prev} aria-label={t('gallery.prev')}>
                <ChevronLeft size={22} />
              </button>
              <figure className="lightbox-figure">
                <img src={current.src} alt={tx(current.alt)} />
              </figure>
              <button type="button" className="lightbox-nav next" onClick={isAr ? prev : next} aria-label={t('gallery.next')}>
                <ChevronRight size={22} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
