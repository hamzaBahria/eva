# EVA Narjess — Site Web

Site vitrine premium pour **EVA Narjess**, centre de beauté féminin et académie de formation esthétique professionnelle à Menzel Temime, Nabeul (Tunisie).

## Fonctionnalités
- Site statique React + Vite (sans backend, sans base de données)
- Bilingue **Français / Arabe** avec RTL réel
- **Mode clair / sombre** avec persistance
- Sections : Accueil, À propos, Soins, Formations, Pourquoi nous, Galerie, Contact
- Galerie avec lightbox (clavier, précédent/suivant)
- Contact direct : appel, WhatsApp, Instagram, Facebook, TikTok, Google Maps
- Formulaire de contact qui prépare un message WhatsApp (aucun stockage)
- SEO de base (meta, Open Graph, sitemap, robots, données structurées LocalBusiness)
- Responsive mobile-first

## Stack
- React 18
- Vite
- Framer Motion
- Lucide React
- CSS (design tokens / variables)

## Démarrage

```bash
npm install
npm run dev
```

Puis ouvrir l'URL affichée (généralement `http://localhost:5173`).

## Build production

```bash
npm run build
npm run preview
```

Le build génère le dossier `dist/` prêt à être déployé en statique.

## Structure

```text
public/
  assets/          # images (branding/hero/salon/treatments/training/gallery/equipment)
  favicon/
  robots.txt
  sitemap.xml
src/
  components/layout/   # Header, Footer
  sections/            # Hero, About, Services, Training, WhyUs, Gallery, Contact
  data/                # siteConfig.js, services.js, trainings.js, gallery.js
  i18n/                # translations.js, I18nContext.jsx
  theme/               # ThemeContext.jsx
  styles/global.css
  App.jsx
  main.jsx
```

## Modifier le contenu

### Informations du centre
`src/data/siteConfig.js` — nom, téléphone, WhatsApp, adresse, réseaux sociaux, lien Google Maps.

### Soins
`src/data/services.js` — catégories et items. Chaque texte est un objet `{ fr: "...", ar: "..." }`.

### Formations
`src/data/trainings.js` — titre, niveau, description, points clés, image, durée, format.

### Galerie
1. Ajouter l'image dans `public/assets/gallery/` (ou le dossier approprié).
2. Ajouter une entrée dans `src/data/gallery.js` avec `src`, `alt` (fr/ar), `category`, `aspect`.

### Traductions UI
`src/i18n/translations.js` — tous les libellés de l'interface (nav, boutons, titres, formulaire, footer).

### Thème / couleurs
`src/styles/global.css` — variables CSS (`:root` pour clair, `[data-theme="dark"]` pour sombre).

## Déploiement (Vercel)
1. Pousser le projet sur un dépôt Git.
2. Importer le dépôt dans Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`
5. Output directory: `dist`

Aucun backend requis.

## Notes importantes
- Le contenu métier (prix, durées exactes, certifications) doit être confirmé par la propriétaire avant publication.
- La carte utilise le lien Google Maps fourni ; confirmer l'emplacement exact si nécessaire.
- Les images utilisées sont les photos fournies dans `ressources/`.
