// Page « Nos réalisations » : familles (mêmes identifiants que REALISATIONS dans site.js, utilisés comme ancres),
// projets, photos, vidéo, projets de recherche collaboratifs. Trois langues. Pas de JSX ici.
// Sites d'intervention (page Chiffres) : localisation indicative, au centre du département.

const T = (fr, en, es) => ({ fr, en, es });

export const FAMILLES = [
  {
    id: 'rehabilitation', lettre: 'A',
    titre: T('Réhabilitation écologique', 'Ecological rehabilitation', 'Rehabilitación ecológica'),
    projets: [
      {
        id: 'avinieres',
        titre: T('Ancien site minier : phytostabilisation de haldes aux Avinières (Saint-Laurent-le-Minier) ; solutions fondées sur la nature', 'Former mining site: phytostabilisation of tailings at Les Avinières (Saint-Laurent-le-Minier); nature-based solutions', 'Antiguo sitio minero: fitoestabilización de escombreras en Les Avinières (Saint-Laurent-le-Minier); soluciones basadas en la naturaleza'),
        texte: T('Plantes et microorganismes indigènes sélectionnés pour limiter la dispersion des métaux et restaurer un couvert végétal durable sur d’anciennes haldes.', 'Indigenous plants and microorganisms selected to limit the spread of metals and restore lasting plant cover on former tailings.', 'Plantas y microorganismos autóctonos seleccionados para limitar la dispersión de los metales y restaurar una cubierta vegetal duradera en antiguas escombreras.'),
        mission: T('Diagnostic initial ; essais en laboratoire ; essais pilotes, phytostabilisation et suivi après travaux.', 'Initial diagnosis; laboratory trials; pilot trials, phytostabilisation and post-works monitoring.', 'Diagnóstico inicial; ensayos de laboratorio; ensayos piloto, fitoestabilización y seguimiento tras las obras.'),
        video: { id: '2zJH_-C7jjs', titre: 'ADEME — Projet Saint-Laurent-le-Minier (2023)', poster: 'video-avinieres' },
        reference: true,
        photos: [
          { image: 'real-avinieres-parcelles', legende: T('Parcelles d’essai sur les haldes', 'Trial plots on the tailings', 'Parcelas de ensayo en las escombreras') },
          { image: 'real-avinieres-chantier', legende: T('Préparation du site', 'Site preparation', 'Preparación del sitio') },
          { image: 'real-avinieres-equipe', legende: T('Mise en place des essais', 'Setting up the trials', 'Instalación de los ensayos') },
          { image: 'real-parcelles-pilotes', legende: T('Pépinière de multiplication des semences', 'Seed multiplication nursery', 'Vivero de multiplicación de semillas') },
          { image: 'real-avinieres-parcelle-verte', legende: T('Couvert végétal installé', 'Plant cover established', 'Cubierta vegetal instalada') },
          { image: 'real-prairie-fleurie', legende: T('Plantes indigènes en fleurs', 'Indigenous plants in flower', 'Plantas autóctonas en flor') },
        ],
      },
      {
        id: 'carrieres',
        titre: T('Revégétalisation de carrières', 'Quarry revegetation', 'Revegetación de canteras'),
        texte: T('Création de technosols fertiles et inoculation microbienne pour accélérer l’installation d’une végétation pérenne.', 'Creation of fertile technosols and microbial inoculation to speed up the establishment of lasting vegetation.', 'Creación de tecnosuelos fértiles e inoculación microbiana para acelerar la implantación de una vegetación perenne.'),
        mission: T('Diagnostic initial ; essais en laboratoire, revégétalisation et suivi après réhabilitation.', 'Initial diagnosis; laboratory trials, revegetation and post-rehabilitation monitoring.', 'Diagnóstico inicial; ensayos de laboratorio, revegetación y seguimiento tras la rehabilitación.'),
        avantApres: [['carriere-1-avant-hd', 'carriere-1-apres-hd'], ['carriere-2-avant-hd', 'carriere-2-apres-hd'], ['carriere-3-avant-hd', 'carriere-3-apres-hd']],
        photos: [],
      },
    ],
  },
  {
    id: 'agriculture', lettre: 'B',
    titre: T('Agriculture régénérative', 'Regenerative agriculture', 'Agricultura regenerativa'),
    projets: [
      {
        id: 'profils',
        titre: T('Analyses agropédologiques et profils culturaux', 'Agro-pedological analyses and soil profiles', 'Análisis agroedafológicos y perfiles de cultivo'),
        texte: T('Diagnostic de la fertilité et de la structure des sols pour adapter la fertilisation et le suivi de chaque parcelle.', 'Diagnosis of soil fertility and structure to adapt fertilisation and monitoring to each plot.', 'Diagnóstico de la fertilidad y de la estructura de los suelos para adaptar la fertilización y el seguimiento de cada parcela.'),
        photos: [
          { image: 'profil-cultural-fosse', legende: T('Profil cultural', 'Soil profile', 'Perfil de cultivo') },
          { image: 'profil-cultural', legende: T('Profil cultural', 'Soil profile', 'Perfil de cultivo') },
          { image: 'real-prelevement-sol', legende: T('Prélèvement de sol', 'Soil sampling', 'Toma de muestras de suelo') },
        ],
      },
      {
        id: 'essais-serre',
        titre: T('Efficacité d’un biostimulant', 'Effectiveness of a biostimulant', 'Eficacia de un bioestimulante'),
        texte: T('Suivi de l’effet d’un produit sur la croissance des végétaux en conditions contrôlées et au champ.', 'Tracking the effect of a product on plant growth under controlled conditions and in the field.', 'Seguimiento del efecto de un producto en el crecimiento vegetal en condiciones controladas y en campo.'),
        mission: T('Suivi de la croissance des végétaux et de l’évolution de la qualité du sol.', 'Monitoring of plant growth and of changes in soil quality.', 'Seguimiento del crecimiento vegetal y de la evolución de la calidad del suelo.'),
        photos: [
          { image: 'essai-serre-plateaux', legende: T('Essais en serre', 'Greenhouse trials', 'Ensayos en invernadero') },
          { image: 'essai-mais-pots', legende: T('Essai sur maïs', 'Maize trial', 'Ensayo en maíz') },
          { image: 'essai-tomates', legende: T('Plants de tomate en chambre de culture', 'Tomato seedlings in a growth chamber', 'Plántulas de tomate en cámara de cultivo') },
          { image: 'essai-graminees', legende: T('Essais sur graminées', 'Grass trials', 'Ensayos con gramíneas') },
          { image: 'essai-ble-racines', legende: T('Comparaison des systèmes racinaires', 'Comparing root systems', 'Comparación de los sistemas radiculares') },
          { image: 'essai-champ', legende: T('Essai au champ', 'Field trial', 'Ensayo de campo') },
        ],
      },
    ],
  },
];

// C. Innovation continue : projets de recherche collaboratifs
export const RECHERCHE = {
  id: 'innovation', lettre: 'C',
  titre: T('Innovation continue : projets de recherche collaboratifs', 'Continuous innovation: collaborative research projects', 'Innovación continua: proyectos de investigación colaborativos'),
  texte: T('Fertil’Innov participe à des projets de R&D avec des partenaires publics et privés, en France et en Europe.', 'Fertil’Innov takes part in R&D projects with public and private partners, in France and in Europe.', 'Fertil’Innov participa en proyectos de I+D con socios públicos y privados, en Francia y en Europa.'),
  projets: [
    { nom: 'ENDORSE', cadre: 'Interreg Sudoe' },
    { nom: 'SONARES', cadre: 'Université de Montpellier' },
    { nom: 'SYMBIOLEG', cadre: 'FranceAgriMer' },
    { nom: 'AGRIVERT', cadre: 'France Relance' },
    { nom: 'METALVERT', cadre: 'Université de Montpellier' },
    { nom: 'PHY2SUDOE', cadre: 'Interreg Sudoe' },
  ],
};

/** Nombre de réalisations présentées (compteur de la page Chiffres et de l'accueil). */
export const NB_REALISATIONS = FAMILLES.reduce((n, f) => n + f.projets.length, 0);

// Sites d'intervention : [nom du département, latitude, longitude]. Positions indicatives (centre du département),
// d'après la carte « Régions d'interventions » fournie ; à préciser site par site.
export const SITES = [
  ['Pas-de-Calais', 50.49, 2.4], ['Aisne', 49.56, 3.56], ['Yvelines', 48.8, 1.85], ['Seine-et-Marne', 48.6, 2.95],
  ['Côtes-d’Armor', 48.45, -2.85], ['Loire-Atlantique', 47.35, -1.7], ['Maine-et-Loire', 47.4, -0.55], ['Puy-de-Dôme', 45.75, 3.1],
  ['Rhône', 45.85, 4.6], ['Isère', 45.3, 5.6], ['Gironde', 44.85, -0.55], ['Lot-et-Garonne', 44.35, 0.5],
  ['Haute-Garonne', 43.4, 1.3], ['Tarn', 43.8, 2.2], ['Hérault', 43.6, 3.4], ['Gard', 43.93, 3.65], ['Bouches-du-Rhône', 43.5, 5.1],
];
export const SITES_OUTREMER = ['Martinique'];
