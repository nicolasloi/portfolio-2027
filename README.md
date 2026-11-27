# nicolasloison.ch

Portfolio de Nicolas Loison. Site statique construit avec [Astro](https://astro.build), en français (`/`) et en anglais (`/en/`).

## Commandes

```bash
npm install      # une seule fois
npm run dev      # site en local sur http://localhost:4321
npm run build    # produit le dossier dist/
npm run preview  # vérifie le dossier dist/ en local
```

## Où modifier quoi

| Quoi | Fichier |
|---|---|
| Tous les textes, les projets, les liens, l'e-mail | `src/content.ts` |
| Balises SEO, données structurées, polices | `src/layouts/Base.astro` |
| Structure de la page | `src/components/Home.astro` |
| Couleurs et mise en page | `src/styles/global.css` |
| Animations (fond, avion, monogramme) | `src/scripts/main.js` |
| Logo et déclinaisons (favicons, photos de profil) | `logo/` |

## Mise en ligne sur Infomaniak (mutualisé)

1. `npm run build`
2. Envoyer **le contenu** de `dist/` (fichiers cachés compris, dont `.htaccess`) à la racine du site, par FTP ou SFTP.
3. Activer le certificat SSL gratuit dans le manager Infomaniak : le `.htaccess` redirige tout vers `https://nicolasloison.ch`.
4. Créer l'adresse `contact@nicolasloison.ch`.
5. Déclarer `https://nicolasloison.ch/sitemap-index.xml` dans Google Search Console.
