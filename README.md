# obsoco

Page d'accueil de [L'ObSoCo](https://lobsoco.com/), intégrée en Astro (animations au scroll, responsive).

## Démarrage

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # sortie dans dist/
```

## Photos à remplacer

Les images de `src/assets/images/` sont des **placeholders** : remplacez-les en gardant le même nom de fichier.

| Fichier | Utilisation |
| --- | --- |
| `hero.jpg` (1920×1080) | Bandeau d'accueil |
| `village.jpg` | À propos, solution Observatoires |
| `interview.jpg`, `workshop.jpg`, `conf.jpg` (portrait) | Expertise, solutions, menus |
| `heat.jpg` | Étude « On a eu chaud ! » |
| `books.jpg`, `camp.jpg`, `thrift.jpg` | Études en vignette |
| `podcast.jpg` | Bloc podcasts |

## Pages

Accueil, À propos, L'équipe, Nos clients, 4 pages Solutions, Publications (filtre par type), Podcasts, Coup d'œil hebdo, Médias, Le Cercle, Blog du Cercle, Contact, Nous rejoindre, « On a eu chaud ! », pages légales, 404, `/sitemap.xml`.
Textes et listes : `src/data/content.ts`. Gabarits : `src/layouts/Page.astro`, `src/components/PageHero.astro`, `Split`, `Cards`, `RowList`, `CtaBand`.

## Notes

- Contenu repris de lobsoco.com (équipe, clients, publications, podcasts, médias, blog). Les fiches détaillées d'études ne sont pas reproduites : les liens renvoient à la liste, sauf « On a eu chaud ! ».
- Les pages légales renvoient vers le texte officiel sur lobsoco.com.
- Le formulaire de contact n'envoie rien (démo) : à brancher dans `src/scripts/main.ts`.

- Contenus et liens : `src/data/site.ts`.
- La newsletter n'envoie rien (démo) : brancher votre service dans `src/scripts/main.ts`.
- Animations désactivées avec `prefers-reduced-motion`.

## Logos partenaires (bandeau sous le hero)

Déposer les fichiers dans `src/assets/logos/` (svg de préférence, sinon png/webp) avec ces noms : `ademe`, `citeo`, `huttopia`, `syndicat-librairie-francaise`, `idheal`. Sans fichier, le nom du partenaire s'affiche en texte. Pour ajouter un partenaire : l'ajouter dans `src/components/Clients.astro`.

## Cookies

Bannière de consentement (`CookieBanner.astro`, `src/scripts/cookies.ts`) : choix mémorisé 6 mois dans le navigateur, lien « Gérer les cookies » dans le footer. Le site n'active aucun traceur : pour brancher une mesure d'audience ou un contenu externe, écouter l'évènement `consent:change` (`detail.analytics`, `detail.media`).
