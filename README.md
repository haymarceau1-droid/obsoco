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

## Notes

- Contenus et liens : `src/data/site.ts`.
- La newsletter n'envoie rien (démo) : brancher votre service dans `src/scripts/main.ts`.
- Animations désactivées avec `prefers-reduced-motion`.
