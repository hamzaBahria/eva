import { useState } from 'react';
import { Phone, MessageCircle, MapPin, Clock, ArrowRight, ArrowLeft, Send } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '../../i18n/I18nContext';
import { siteConfig } from '../../data/siteConfig';
import './Contact.css';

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

export default function Contact() {
  const { t, tx, isAr } = useI18n();
  const reduce = useReducedMotion();
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const [form, setForm] = useState({ name: '', phone: '', subject: '', message: '' });
  const [formError, setFormError] = useState('');

  const v = (delay = 0) => reduce ? {} : {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay }
  };

  const subjects = t('contact.subjectOptions');
  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.name.trim() || !form.message.trim()) {
      setFormError(isAr ? 'يرجى إدخال الاسم والرسالة.' : 'Veuillez indiquer votre nom et votre message.');
      return;
    }
    const subject = form.subject || subjects[0];
    const lines = [
      isAr ? `مرحباً إيفا نرجس،` : `Bonjour EVA Narjess,`,
      '',
      isAr ? `الاسم: ${form.name}` : `Nom: ${form.name}`,
      form.phone ? (isAr ? `الهاتف: ${form.phone}` : `Téléphone: ${form.phone}`) : null,
      isAr ? `الموضوع: ${subject}` : `Sujet: ${subject}`,
      '',
      form.message
    ].filter(Boolean).join('\n');
    const url = `https://wa.me/${siteConfig.phoneRaw.replace('+', '')}?text=${encodeURIComponent(lines)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-grid">
          <div>
            <motion.span className="eyebrow" {...v(0)}>{t('contact.eyebrow')}</motion.span>
            <motion.h2 className="section-title" id="contact-title" {...v(0.05)}>{t('contact.title')}</motion.h2>
            <motion.p className="section-lead" {...v(0.1)}>{t('contact.lead')}</motion.p>

            <motion.div className="contact-details" {...v(0.16)}>
              <div className="contact-row">
                <div className="contact-icon"><Phone size={18} /></div>
                <div>
                  <span className="contact-label">{t('contact.phone')}</span>
                  <div className="contact-value"><a href={`tel:${siteConfig.phoneRaw}`} dir="ltr">{siteConfig.phone}</a></div>
                </div>
              </div>
              <div className="contact-row">
                <div className="contact-icon"><MessageCircle size={18} /></div>
                <div>
                  <span className="contact-label">{t('contact.whatsapp')}</span>
                  <div className="contact-value"><a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" dir="ltr">{siteConfig.phone}</a></div>
                </div>
              </div>
              <div className="contact-row">
                <div className="contact-icon"><MapPin size={18} /></div>
                <div>
                  <span className="contact-label">{t('contact.address')}</span>
                  <div className="contact-value">{tx(siteConfig.address)}</div>
                </div>
              </div>
              <div className="contact-row">
                <div className="contact-icon"><Clock size={18} /></div>
                <div>
                  <span className="contact-label">{t('contact.hours')}</span>
                  <div className="contact-value">{tx(siteConfig.hours)}</div>
                </div>
              </div>
            </motion.div>

            <motion.div className="contact-actions" {...v(0.22)}>
              <a className="btn btn-primary" href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">
                <span>{t('contact.message')}</span>
                <Arrow size={16} />
              </a>
              <a className="btn btn-outline" href={`tel:${siteConfig.phoneRaw}`}>
                <span>{t('contact.call')}</span>
              </a>
            </motion.div>

            <motion.div {...v(0.26)}>
              <p className="contact-label" style={{marginTop: '28px', marginBottom: '12px'}}>{t('contact.follow')}</p>
              <div className="social-row">
                <a className="social-pill" href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <InstagramIcon size={18} /><span>Instagram</span>
                </a>
                <a className="social-pill" href={siteConfig.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FacebookIcon size={18} /><span>Facebook</span>
                </a>
                <a className="social-pill" href={siteConfig.socials.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                  <TikTokIcon size={18} /><span>TikTok</span>
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div className="contact-panel" {...v(0.12)}>
            <h3 className="form-title">{t('contact.formTitle')}</h3>
            <form className="contact-form" onSubmit={onSubmit}>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="name">{t('contact.name')}</label>
                  <input id="name" name="name" type="text" autoComplete="name" placeholder={t('contact.namePlaceholder')} value={form.name} onChange={onChange} />
                </div>
                <div className="field">
                  <label htmlFor="phone">{t('contact.phoneLabel')}</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder={t('contact.phonePlaceholder')} value={form.phone} onChange={onChange} />
                </div>
              </div>
              <div className="field">
                <label htmlFor="subject">{t('contact.subject')}</label>
                <select id="subject" name="subject" value={form.subject} onChange={onChange}>
                  <option value="">{subjects[0]}</option>
                  {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="message">{t('contact.messageLabel')}</label>
                <textarea id="message" name="message" placeholder={t('contact.messagePlaceholder')} value={form.message} onChange={onChange} />
              </div>
              <p className="form-note">{t('contact.sendNote')}</p>
              {formError && <p className="form-note" style={{color: 'var(--rose-deep)'}} role="alert">{formError}</p>}
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  <span>{t('contact.send')}</span>
                  <Send size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        <motion.div className="map-block" {...v(0.1)}>
          <div className="map-header">
            <div>
              <h3>{t('contact.mapTitle')}</h3>
              <p>{t('contact.locationNote')}</p>
            </div>
            <a className="btn btn-ghost" href={siteConfig.mapLink} target="_blank" rel="noopener noreferrer">
              <span>{t('contact.directions')}</span>
              <Arrow size={16} />
            </a>
          </div>
          <div className="map-frame">
            <iframe
              title={t('contact.mapTitle')}
              src={siteConfig.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
