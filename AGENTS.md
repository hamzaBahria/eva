# AGENTS.md ? EVA Narjess Website

## Project identity
- **Business:** EVA Narjess
- **Type:** Women's beauty center + professional aesthetic training academy
- **Location (public):** Menzel Temime, Nabeul, Tunisia
- **Language of site:** French (default) + Arabic (RTL)
- **Tone:** Premium, elegant, feminine, professional, trustworthy

## Objective
Static marketing website that presents the center, services, training programs, gallery, contact details, and Google Maps location. No backend, no database, no server-side logic.

## Tech stack
- React 18 + Vite
- JavaScript (ESM), JSX
- Plain CSS (custom design system, CSS variables)
- Framer Motion (subtle reveals, lightbox transitions)
- Lucide React (icons)
- Google Fonts: Cormorant Garamond (FR display), DM Sans (FR body), Tajawal (AR)

## Strict rules
- STATIC ONLY. No backend, no DB, no auth, no API, no server runtime.
- No fake data: no invented prices, hours, certifications, testimonials, reviews, or stats.
- Use only verified business info from `src/data/siteConfig.js`.
- Images are local assets in `public/assets/`. Never replace with unrelated stock.
- Keep dependencies minimal.
- localStorage is used only for `eva-lang` and `eva-theme`.

## Architecture
```
src/
  components/layout/   # Header, Footer
  sections/            # Hero, About, Services, Training, WhyUs, Gallery, Contact
  data/                # siteConfig.js, services.js, trainings.js, gallery.js
  i18n/                # translations.js, I18nContext.jsx
  theme/               # ThemeContext.jsx
  styles/              # global.css (tokens + base + utilities)
  App.jsx / main.jsx
public/assets/         # branding, hero, salon, treatments, training, gallery, equipment
```

## Design system (tokens in `src/styles/global.css`)
- Light: paper #F6F1EA, ink #1E1B19, rose #B88C86, accent #A8846A, lines #D9D0C4
- Dark: paper #181615, ink #F2EDE7, rose #C9A19A, accent #C9A98C
- Dark mode is intentional (not inverted). Both modes preserve the warm premium feel.
- Spacing: section padding 112/80/64px responsive. Container max 1280px.
- Typography: serif headlines (FR) / Tajawal (AR). Sans body. No ALL CAPS labels in AR.

## Bilingual (FR/AR) ? mandatory
- Default: French (`fr`, `ltr`).
- Toggle in header (FR/AR) works instantly, no reload. Persisted in localStorage `eva-lang`.
- All visible text must come from `t('key')` (UI strings) or `tx({fr,ar})` (data content).
- Never mix languages in one state.
- Arabic uses `dir="rtl"`, `lang="ar"`, Tajawal font, no letter-spacing tricks.
- Use logical CSS properties (`margin-inline-*`, `padding-inline-*`, `inset-inline-*`) for layout.
- When adding content, ALWAYS add both `fr` and `ar`.

## Theme ? mandatory
- Default: light. Toggle sun/moon in header. Persisted in localStorage `eva-theme`.
- Applied via `data-theme` on `<html>` before paint (inline script in `index.html`).
- All colors go through CSS variables; never hardcode one-off colors outside tokens.

## Content editing
- Business info / socials / map / phone: `src/data/siteConfig.js`
- Services: `src/data/services.js` (each item has `name/description` as `{fr,ar}`)
- Trainings: `src/data/trainings.js`
- Gallery images: `src/data/gallery.js` (add image to `public/assets/gallery/` then reference)
- UI copy: `src/i18n/translations.js`

## Images
- Store under `public/assets/<category>/`.
- Use real business photos. Use `loading="lazy"` (except hero which uses `fetchPriority="high"`).
- Always provide meaningful `alt` in both languages.
- Keep aspect ratios stable to avoid layout shift.

## Accessibility & quality
- Semantic landmarks, one h1, ordered headings, labels on inputs.
- Visible focus, keyboard-operable nav/lightbox/form.
- Respect `prefers-reduced-motion`.
- No horizontal overflow at 320px+.
- Test all 4 combos: FR+Light, FR+Dark, AR+Light, AR+Dark.

## Commands
- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`

## Do not
- Add backend/auth/DB/CMS.
- Add fake testimonials, prices, certifications, or counts.
- Commit secrets.
- Use heavy animation or generic template layouts.
