import { img } from './site';

const NB = ' ';
export type Row = { meta: string; title: string; text?: string; href: string; external?: boolean; type?: string };

export const team = [
  { name: 'Philippe Moati', role: 'Co-fondateur, professeur agrégé d’économie' },
  { name: 'Nathalie Damery', role: 'Co-fondatrice' },
  { name: 'Guénaëlle Gault', role: 'Directrice générale' },
  { name: 'Agnès Crozet', role: 'Directrice générale adjointe' },
  { name: 'Marie Gariazzo', role: 'Directrice' },
  { name: 'Boris Descarrega', role: 'Directeur associé, pôle statistiques' },
  { name: 'Véronique Varlin', role: 'Associée' },
  { name: 'Sébastien Boulonne', role: 'Chargé d’études socioéconomiques' },
  { name: 'Simon Ginolin', role: 'Chargé d’études socioéconomiques' },
  { name: 'Kenzo Crespin', role: 'Chargé d’études statistiques' },
  { name: 'Diane Blanchard', role: 'Chargée d’études' },
  { name: 'Alissa Péchillon', role: 'Chargée d’études' },
  { name: 'Angélique Bidot', role: 'Chargée d’études' },
];

export const clientGroups = [
  { title: 'Commerce et distribution', names: ['Adeo', 'Auchan', 'Biocoop', 'Boulanger', 'Carrefour', 'Carmila', 'Casino', 'Kingfisher', 'Leboncoin', 'Leroy Merlin', 'Les Mousquetaires', 'Alliance du Commerce', 'FCD', 'L’Opcommerce', 'GS1 France'] },
  { title: 'Banque, finance et assurance', names: ['BPI France', 'Groupe BPCE', 'Crédit Agricole', 'Crédit Mutuel', 'Cofidis', 'Française des Jeux', 'MACIF', 'MAIF', 'Aesio', 'Action Logement'] },
  { title: 'Institutions et organismes publics', names: ['ADEME', 'AFD', 'Caisse des Dépôts', 'Banque des Territoires', 'IPEA', 'CITEO', 'Agence Bio', 'France Ville Durable', 'BGE', 'Renaissance numérique'] },
  { title: 'Transport et services', names: ['SNCF', 'Groupe La Poste', 'EDF', 'La Compagnie des Alpes'] },
  { title: 'Immobilier et construction', names: ['Nexity', 'Nhood', 'Galimmo', 'Groupe Bouygues', 'Fédération Française du Bâtiment', 'Fabrique de la Cité'] },
  { title: 'Agroalimentaire et industrie', names: ['Ferrero', 'Sodebo', 'Mane', 'DS Smith', 'Invivo', 'Kermené', 'CNIPT'] },
  { title: 'Médias, culture, associations et recherche', names: ['Arte', 'Greenpeace', 'Fondation Jean Jaurès', 'Forum Vies Mobiles', 'France Générosités', 'IDHEAL Recherche', 'PICOM', 'Syndicat de la librairie française'] },
  { title: 'Enseignement', names: ['Audencia'] },
];

export const vocation = [
  { icon: 'eye', title: 'Comprendre', text: 'Les mutations de la société et de la consommation.' },
  { icon: 'compass', title: 'Conceptualiser', text: 'De nouveaux concepts et grilles de lecture pour les appréhender.' },
  { icon: 'users', title: 'Accompagner', text: 'Les acteurs institutionnels et économiques dans leurs stratégies d’adaptation.' },
];

export const observatoires: Row[] = [
  { meta: 'Vague 5 · 24/09/2026', title: 'Le rapport à l’alimentation', text: 'Suivi de l’évolution du rapport à l’alimentation depuis 2017. La vague 4 (2024) analysait l’impact de l’inflation sur les comportements d’achat.', href: '/nos-publications/', type: 'Observatoires' },
  { meta: '20/09/2026', title: 'Famille(s) et parentalité', text: 'Les débats autour de la parentalité, en confrontant des visions sociétales opposées.', href: '/nos-publications/', type: 'Observatoires' },
  { meta: 'Vague 3 · avec CITEO', title: 'L’Observatoire de la Consommation responsable', text: 'Quatre mille Français interrogés : la transition vers une consommation plus responsable progresse lentement.', href: '/nos-publications/', type: 'Observatoires' },
  { meta: '13/05/2026', title: 'L’Observatoire Huttopia des Vacances', text: 'Première édition d’un rendez-vous annuel : motivations, pratiques et habitudes de vacances des Français, y compris de ceux qui ne partent pas.', href: '/nos-publications/', type: 'Observatoires' },
  { meta: 'Avril 2026', title: 'L’Observatoire des perspectives utopiques', text: 'Mené depuis 2019, il explore les visions de société et les aspirations des Français.', href: '/nos-publications/', type: 'Observatoires' },
];

export const adhoc = [
  { icon: 'chart', title: 'Baromètre des intentions et du pouvoir d’achat', text: 'Suivi dans le temps des états d’esprit des Français et de leurs arbitrages de consommation.' },
  { icon: 'search', title: 'Mesures d’impact et analyses comportementales', text: 'Approches qualitatives, données d’enquête et sources comportementales (transactions bancaires, déplacements, fréquentation de lieux commerciaux), sur mesure.' },
  { icon: 'compass', title: 'Boussole de la Proximité', text: 'Positionner une marque ou une institution sur les attentes de proximité, en comparaison avec les acteurs du secteur.' },
  { icon: 'users', title: 'Diagnostic de l’engagement', text: 'Évaluer la manière dont les consommateurs perçoivent l’engagement sociétal d’une entreprise, comme outil de pilotage.' },
  { icon: 'info', title: 'Trust Pack', text: 'Diagnostic multidimensionnel de la confiance envers une marque, avec identification des leviers d’action.' },
  { icon: 'eye', title: 'Veille stratégique', text: 'Une synthèse priorisée des tendances pour trier l’information et dégager des orientations.' },
];

export const conseil = [
  { icon: 'building', title: 'Modèles économiques et marketing', text: 'Transformer les modèles économiques et les approches marketing.' },
  { icon: 'compass', title: 'Repositionnements stratégiques', text: 'Redéfinir le positionnement d’une institution, d’une entreprise, d’une marque ou d’une filière.' },
  { icon: 'info', title: 'Raison d’être', text: 'Définir et évaluer la raison d’être de l’organisation.' },
  { icon: 'users', title: 'Behavior change', text: 'Faire évoluer les comportements.' },
  { icon: 'search', title: 'Innovation', text: 'Accompagner l’innovation et la création de nouvelles formes de valeur.' },
  { icon: 'screen', title: 'Ateliers et formations', text: 'Interventions, formations et workshops pour partager les analyses.' },
];

export const interventions = [
  { icon: 'screen', title: 'Conférences', text: 'Une synthèse actualisée sur un sujet donné, adossée aux enquêtes et à la veille de L’ObSoCo.' },
  { icon: 'users', title: 'Workshops', text: 'Des ateliers de travail pour s’approprier les enseignements.' },
  { icon: 'doc', title: 'Formation et acculturation', text: 'Transmettre des connaissances de fond à vos équipes.' },
  { icon: 'compass', title: 'Séminaires stratégiques', text: 'Animation de séminaires pour éclairer les choix d’orientation.' },
  { icon: 'info', title: 'Coaching de dirigeants', text: 'Un accompagnement individuel des dirigeants.' },
];
export const interventionThemes = [
  'Nouvelles formes du commerce : plateformes, commerce physique, donnée, économie de service',
  'Nouvelles consommations : économie collaborative, alimentation et éthique, rapport à la viande',
  'Rapport au corps et à l’habitat',
  'Création de valeur dans le capitalisme actuel',
  'Valorisation de l’héritage des marques',
  'Confiance : comprendre ce qu’elle recouvre et comment la restaurer',
];

export const publications: Row[] = [
  { meta: 'Étude · 27/11/2026', title: `«${NB}On a eu chaud${NB}!${NB}»`, text: `Habitants interrogés pendant la canicule de 2026, avec IDHEAL.`, href: '/on-a-eu-chaud/', type: 'Études' },
  { meta: 'Étude · 23/10/2026 · Fondation Jean-Jaurès, Arte, Cafeyn', title: 'Enquête sur la fatigue informationnelle, vague 3', href: '/nos-publications/', type: 'Études' },
  { meta: 'Étude · 16/10/2026', title: 'Baromètre des affects électoraux de L’ObSoCo', href: '/nos-publications/', type: 'Études' },
  { meta: 'Étude · 15/10/2026 · Auto Mobil Paris', title: 'Les Français et la voiture : entre perte de repères et désir d’expériences', href: '/nos-publications/', type: 'Études' },
  { meta: 'Communiqué de presse · 13/10/2026', title: '« Priorités françaises », vague 5, septembre 2026', href: '/nos-publications/', type: 'Communiqués de presse' },
  { meta: 'Dispositif · 02/10/2026', title: 'Baromètre L’ObSoCo des intentions et du pouvoir d’achat', href: '/nos-solutions-etudes-adhoc/', type: 'Dispositifs' },
  { meta: 'Observatoire · 01/10/2026 · Citeo', title: 'L’Observatoire de la Consommation responsable, vague 3', href: '/nos-solutions-observatoires/', type: 'Observatoires' },
  { meta: 'Étude · 13/11/2026', title: `Consommer sous contrainte : quelle place pour le made in France${NB}?`, href: 'https://lobsoco.com/consommer-sous-contrainte-quelle-place-pour-le-made-in-france/', external: true, type: 'Études' },
];
export const publicationTypes = ['Tout', 'Études', 'Observatoires', 'Dispositifs', 'Communiqués de presse'];

export const podcasts: Row[] = [
  { meta: '12/11/2026 · Luc Teerlinck, Swoop', title: 'L’économie de l’usage pour les équipements sportifs', href: '/nos-publications-podcasts/' },
  { meta: '27/10/2026 · Thomas Le Rudelier, fédération des jardineries et animaleries', title: 'Jardineries et animaleries : paradoxe d’un marché qui recule alors que tout lui sourit', href: '/nos-publications-podcasts/' },
  { meta: '22/06/2026 · Pascal Madry, Institut pour la Ville et le Commerce', title: 'Causes et conséquences de la contraction de l’appareil commercial', href: '/nos-publications-podcasts/' },
  { meta: '19/05/2026 · Vincent Ravat, Mercialys', title: 'Comment réinventer les centres commerciaux ?', href: '/nos-publications-podcasts/' },
  { meta: '14/04/2026 · Nicolas Bommel, Jow', title: 'Jow, le modèle serviciel appliqué à l’alimentaire', href: '/nos-publications-podcasts/' },
  { meta: '17/02/2026 · Laurent François, avec Guénaëlle Gault', title: 'Cracker l’algorithme : réenchanter les réseaux sociaux', href: '/nos-publications-podcasts/' },
];
export const platforms = ['Apple Podcasts', 'Spotify', 'SoundCloud', 'Deezer'];

export const coupDoeil: Row[] = [
  { meta: '09/10/2026', title: 'La consommation responsable au-delà des discours', text: 'Troisième vague de l’Observatoire avec CITEO, auprès de 4 000 Français : les discours s’essoufflent, certaines pratiques plus sobres se maintiennent.', href: '/le-coup-d-oeil-hebdo-de-l-obsoco/' },
  { meta: '02/10/2026', title: 'Brutal assombrissement sur fond d’incertitude durable', text: 'Le baromètre trimestriel montre une forte dégradation de la situation financière ressentie : près de 40 % des Français peinent à boucler leurs fins de mois.', href: '/le-coup-d-oeil-hebdo-de-l-obsoco/' },
  { meta: '25/09/2026', title: 'L’assiette sous contrôle', text: 'En 2024, un Français sur trois suivait un régime particulier et une grande part réduisait ses quantités. Le plaisir de manger recule.', href: '/le-coup-d-oeil-hebdo-de-l-obsoco/' },
  { meta: '18/09/2026', title: 'Un mois de revenu par an pour rouler', text: 'Selon l’Insee, les ménages les plus exposés aux prix des carburants pourraient voir cette part passer de 10,6 % à 22,4 % si les prix du printemps 2026 se maintenaient.', href: '/le-coup-d-oeil-hebdo-de-l-obsoco/' },
  { meta: '11/09/2026', title: 'Héritage : le grand paradoxe', text: 'Plusieurs milliers de milliards d’euros de patrimoine devraient être transmis d’ici 2040, ce qui relance le débat sur la taxation des héritages.', href: '/le-coup-d-oeil-hebdo-de-l-obsoco/' },
  { meta: '04/09/2026', title: 'Au travail !', text: 'Retour sur le débat entre sept candidats à l’élection présidentielle devant les entrepreneurs de la REF du Medef, et sur la place du travail dans le débat politique.', href: '/le-coup-d-oeil-hebdo-de-l-obsoco/' },
];

export const medias: Row[] = [
  { meta: '04/06/2026 · LCP', title: 'Les 90 ans des congés payés, entre attachement aux vacances et proposition de loi sur les congés non pris', href: '/nos-publications-dans-les-medias/' },
  { meta: '31/05/2026 · La Tribune', title: 'Le fort attachement des Français aux vacances, 90 ans après les congés payés', href: '/nos-publications-dans-les-medias/' },
  { meta: '30/05/2026 · La Voix de France', title: 'Observatoire des vacances : près d’un tiers des Français ne partent pas', href: '/nos-publications-dans-les-medias/' },
  { meta: '28/05/2026 · Care News', title: 'La grande transmission de patrimoine profitera-t-elle aux associations et fondations ?', href: '/nos-publications-dans-les-medias/' },
  { meta: '28/05/2026 · Tour Mag', title: 'Huttopia crée son Observatoire des vacances avec L’ObSoCo', href: '/nos-publications-dans-les-medias/' },
  { meta: '27/05/2026 · Les Echos', title: 'Malgré la hausse des coûts, les Français restent attachés à la voiture', href: '/nos-publications-dans-les-medias/' },
  { meta: '21/05/2026 · RMC BFM TV', title: 'Loyer, carburant, énergie : les Français peinent à finir le mois', href: '/nos-publications-dans-les-medias/' },
  { meta: '21/05/2026 · Le Point', title: 'Les flottes automobiles passent plus vite à l’électrique que les particuliers', href: '/nos-publications-dans-les-medias/' },
];

export const blog: Row[] = [
  { meta: '20 janvier 2021 · Adeline Ochs, Audencia', title: 'Le « green gap » : les paradoxes entre les sensibilités écologiques des consommateurs et leurs comportements d’achat', text: 'L’écart entre la prise de conscience écologique des Français et leurs habitudes d’achat réelles.', href: '/le-blog-du-cercle-de-lobsoco/' },
  { meta: '9 novembre 2020 · Dominique Desjeux, Sorbonne', title: 'Le confinement du Covid-19 ou la « mise en marge » des Français', text: 'Comment le confinement a placé une partie de la population à l’écart de la vie sociale.', href: '/le-blog-du-cercle-de-lobsoco/' },
  { meta: '15 juillet 2020 · Enrico Colla, ESCP Business School', title: 'La consommation et l’achat au temps du coronavirus… et après', text: 'L’effet des limites de mobilité imposées pendant le confinement sur les comportements de consommation.', href: '/le-blog-du-cercle-de-lobsoco/' },
  { meta: '9 juillet 2020 · Vincent Chabault, Université Paris Descartes', title: 'Le succès du drive fermier durant le confinement ou la rencontre entre la technologie et le local', text: 'Comment les drives fermiers ont prospéré en associant numérique et circuits locaux.', href: '/le-blog-du-cercle-de-lobsoco/' },
];

export const heroImg = img;
