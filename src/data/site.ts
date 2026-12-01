import hero from '../assets/images/hero.jpg';
import village from '../assets/images/village.jpg';
import interview from '../assets/images/interview.jpg';
import workshop from '../assets/images/workshop.jpg';
import conf from '../assets/images/conf.jpg';
import heat from '../assets/images/heat.jpg';
import books from '../assets/images/books.jpg';
import camp from '../assets/images/camp.jpg';
import thrift from '../assets/images/thrift.jpg';
import podcast from '../assets/images/podcast.jpg';

const NB = ' '; // espace insécable (typographie française)

export const img = { hero, village, interview, workshop, conf, heat, books, camp, thrift, podcast };

export const site = {
  name: "L'ObSoCo",
  url: 'https://lobsoco.com',
  tagline: "Comprendre les mutations de la société et de la consommation",
  phone: '09 81 04 57 85',
  phoneHref: 'tel:+33981045785',
  address: ['29 avenue Philippe Auguste', '75011 Paris'],
  social: [
    { label: 'LinkedIn', href: "https://www.linkedin.com/company/l%27obsoco/" },
    { label: 'X (Twitter)', href: 'https://twitter.com/lobsoco' },
  ],
  credit: { label: 'Oswald Solutions', href: 'https://oswaldsolutions.fr' },
};

export const themes = ['Travail', 'Temps', 'Consommation', 'Territoires', 'Numérique', 'Transition écologique'];

export type MegaColumn = { title: string; href: string; img: ImageMetadata; desc?: string; links?: [string, string][] };
export type NavEntry = {
  id: string;
  label: string;
  href: string;
  columns?: MegaColumn[];
  themes?: boolean;
};

export const nav: NavEntry[] = [
  {
    id: 'a-propos',
    label: 'À propos',
    href: '/a-propos/',
    columns: [
      { title: 'À propos', href: '/a-propos/', img: village, links: [['Notre vision', '/a-propos/#vision'], ['Notre vocation', '/a-propos/#vocation'], ['Notre expertise', '/a-propos/#expertise']] },
      { title: "L'équipe", href: '/lequipe/', img: workshop, desc: 'Chercheurs, consultants et statisticiens.' },
      { title: 'Nos clients', href: '/nos-clients/', img: conf, links: [['Commerce et distribution', '/nos-clients/#commerce-et-distribution'], ['Banque et assurance', '/nos-clients/#banque-finance-et-assurance'], ['Institutions publiques', '/nos-clients/#institutions-et-organismes-publics'], ['Agroalimentaire', '/nos-clients/#agroalimentaire-et-industrie']] },
      { title: 'Nous rejoindre', href: '/contacts-nous-rejoindre/', img: interview, desc: 'Candidatures et offres.' },
    ],
  },
  {
    id: 'solutions',
    label: 'Nos solutions',
    href: '/nos-solutions-observatoires/',
    columns: [
      { title: 'Observatoires', href: '/nos-solutions-observatoires/', img: village, links: [['Rapport à l’alimentation', '/nos-solutions-observatoires/'], ['Consommation responsable', '/nos-solutions-observatoires/'], ['Huttopia des vacances', '/nos-solutions-observatoires/'], ['Perspectives utopiques', '/nos-solutions-observatoires/']] },
      { title: 'Études & dispositifs ad hoc', href: '/nos-solutions-etudes-adhoc/', img: interview, links: [['Baromètre du pouvoir d’achat', '/nos-solutions-etudes-adhoc/'], ['Boussole de la Proximité', '/nos-solutions-etudes-adhoc/'], ['Trust Pack', '/nos-solutions-etudes-adhoc/'], ['Veille stratégique', '/nos-solutions-etudes-adhoc/']] },
      { title: 'Conseil en stratégie', href: '/nos-solutions-conseil/', img: workshop, links: [['Modèles économiques', '/nos-solutions-conseil/'], ['Repositionnement', '/nos-solutions-conseil/'], ['Raison d’être', '/nos-solutions-conseil/'], ['Behavior change', '/nos-solutions-conseil/']] },
      { title: 'Conférences & interventions', href: '/nos-solutions-interventions/', img: conf, links: [['Conférences', '/nos-solutions-interventions/'], ['Workshops', '/nos-solutions-interventions/'], ['Formation', '/nos-solutions-interventions/'], ['Coaching de dirigeants', '/nos-solutions-interventions/']] },
    ],
  },
  {
    id: 'publications',
    label: 'Nos publications',
    href: '/nos-publications/',
    themes: true,
    columns: [
      { title: 'Nos publications', href: '/nos-publications/', img: heat, links: [['Études', '/nos-publications/'], ['Observatoires', '/nos-publications/'], ['Dispositifs', '/nos-publications/'], ['Communiqués de presse', '/nos-publications/']] },
      { title: 'Podcasts', href: '/nos-publications-podcasts/', img: podcast, links: [['Tous les épisodes', '/nos-publications-podcasts/'], ['Société et consommation', '/nos-publications-podcasts/']] },
      { title: "Coup d'œil hebdo", href: '/le-coup-d-oeil-hebdo-de-l-obsoco/', img: books, desc: 'Un constat chaque semaine.' },
      { title: 'Dans les médias', href: '/nos-publications-dans-les-medias/', img: thrift, desc: 'Presse, radio et télévision.' },
    ],
  },
  {
    id: 'cercle',
    label: 'Le Cercle',
    href: '/le-cercle-de-lobsoco/',
    columns: [
      { title: 'Le Cercle', href: '/le-cercle-de-lobsoco/', img: interview, links: [['Qui sommes-nous', '/le-cercle-de-lobsoco/#who'], ['Nos activités', '/le-cercle-de-lobsoco/#activities']] },
      { title: 'Le blog du Cercle', href: '/le-blog-du-cercle-de-lobsoco/', img: books, desc: 'Les analyses des chercheurs du Cercle.' },
    ],
  },
  { id: 'contacts', label: 'Contacts', href: '/contacts-nous-contacter/' },
];

export const expertise = [
  { title: 'Observer', sub: 'Les émergences', text: 'Construire de nouveaux cadres de mesure pour saisir les mutations sociétales, économiques et technologiques.', img: interview, alt: 'Une chercheuse recueille le témoignage d’une habitante à sa table' },
  { title: 'Détecter', sub: "Les gisements d'opportunités", text: 'Alerter marques et institutions sur les risques de rupture et révéler les opportunités à saisir.', img: workshop, alt: 'Une équipe analyse des résultats affichés au mur' },
  { title: 'Accompagner', sub: 'Les trajectoires de transformation', text: "Traduire l'analyse en recommandations concrètes et actionnables.", img: conf, alt: 'Une conférence devant un auditoire attentif' },
];

export const solutions = [
  { title: 'Observatoires', text: "Des baromètres récurrents pour suivre dans la durée l'évolution des pratiques et des représentations.", href: '/nos-solutions-observatoires/', img: village, alt: 'Terrasse de café sur une place de village' },
  { title: 'Études & dispositifs ad hoc', text: 'Des enquêtes sur mesure, quantitatives et qualitatives, construites autour de vos questions.', href: '/nos-solutions-etudes-adhoc/', img: interview, alt: 'Un entretien qualitatif' },
  { title: 'Conseil en stratégie', text: 'Un accompagnement pour traduire les tendances de fond en choix stratégiques.', href: '/nos-solutions-conseil/', img: workshop, alt: 'Atelier de travail en équipe' },
  { title: 'Conférences & interventions', text: 'Des prises de parole et des formations pour partager nos analyses avec vos équipes.', href: '/nos-solutions-interventions/', img: conf, alt: 'Intervention devant un auditoire' },
];

export const featuredStudy = {
  meta: 'Étude · 27/11/2026',
  title: `«${NB}On a eu chaud${NB}!${NB}»`,
  text: `2${NB}000 habitants interrogés pendant la canicule de 2026, avec IDHEAL, sur leur manière de vivre et de s'adapter aux fortes chaleurs.`,
  href: '/on-a-eu-chaud/',
  img: heat,
  alt: 'Des habitants se rafraîchissent autour d’une fontaine, en pleine canicule',
};

export const sideStudies = [
  { meta: 'Étude · Vague 4', title: 'Les Français face aux librairies indépendantes', text: 'Pour le Syndicat de la Librairie Française.', img: books, alt: 'Une cliente feuillette un livre dans une librairie', href: '/nos-publications/' },
  { meta: 'Observatoire', title: "L'Observatoire Huttopia des vacances", text: 'Les pratiques et les envies de vacances des Français.', img: camp, alt: 'Une famille en vacances dans un camping nature', href: '/nos-publications/' },
  { meta: 'Étude · ADEME', title: "Les Français et l'habillement", text: "Fast fashion, seconde main et nouvelles pratiques d'achat.", img: thrift, alt: 'Une cliente parcourt un portant dans une friperie', href: '/nos-publications/' },
];

export const moreStudies = [
  { meta: 'Étude · 13/11/2026', title: `Quelle place pour le made in France${NB}?`, href: 'https://lobsoco.com/consommer-sous-contrainte-quelle-place-pour-le-made-in-france/' },
  { meta: 'Observatoire · avec CITEO', title: 'La Consommation responsable, vague 3', href: '/nos-publications/' },
  { meta: 'Observatoire · Vague 4', title: `À quelle société aspirent les Français${NB}?`, href: '/nos-publications/' },
];

export const footerColumns = [
  { title: 'À propos', links: [['À propos', '/a-propos/'], ["L'équipe", '/lequipe/'], ['Nos clients', '/nos-clients/']] },
  { title: 'Nos solutions', links: [['Observatoires', '/nos-solutions-observatoires/'], ['Études & dispositifs ad hoc', '/nos-solutions-etudes-adhoc/'], ['Conseil en stratégie', '/nos-solutions-conseil/'], ['Conférences & interventions', '/nos-solutions-interventions/']] },
  { title: 'Nos publications', links: [['Toutes les publications', '/nos-publications/'], ['Les Podcasts', '/nos-publications-podcasts/'], ["Le Coup d'œil hebdo", '/le-coup-d-oeil-hebdo-de-l-obsoco/'], ['Dans les médias', '/nos-publications-dans-les-medias/']] },
  { title: 'Le Cercle', links: [['Présentation', '/le-cercle-de-lobsoco/'], ['Le blog du Cercle', '/le-blog-du-cercle-de-lobsoco/'], ['Nous contacter', '/contacts-nous-contacter/'], ['Nous rejoindre', '/contacts-nous-rejoindre/']] },
] as const;

export const legal = [
  ['Politique de cookies', '/politique-de-cookies/'],
  ['Politique de confidentialité', '/politique-de-confidentialite-2/'],
] as const;
