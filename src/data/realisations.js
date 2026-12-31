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
          { image: 'avin-diagnostic-2018', legende: T('Diagnostic initial sur les haldes (2018)', 'Initial diagnosis on the tailings (2018)', 'Diagnóstico inicial en las escombreras (2018)') },
          { image: 'essai-pots-comparaison', legende: T('Essais en laboratoire', 'Laboratory trials', 'Ensayos de laboratorio') },
          { image: 'essai-serre-pots', legende: T('Essais en serre', 'Greenhouse trials', 'Ensayos en invernadero') },
          { image: 'avin-parcelles-2019', legende: T('Mise en place des parcelles pilotes (2019)', 'Setting up the pilot plots (2019)', 'Instalación de las parcelas piloto (2019)') },
          { image: 'avin-pepiniere-2020', legende: T('Pépinière sur le site (2020)', 'On-site nursery (2020)', 'Vivero en el sitio (2020)') },
          { image: 'real-parcelles-pilotes', legende: T('Pépinière de multiplication des semences', 'Seed multiplication nursery', 'Vivero de multiplicación de semillas') },
          { video: 'avinieres-terrassement', image: 'avin-terrassement', legende: T('Travaux de terrassement des haldes', 'Earthworks on the tailings', 'Movimiento de tierras en las escombreras') },
          { image: 'avin-suivi-2021', legende: T('Suivi de la végétation (2021)', 'Vegetation monitoring (2021)', 'Seguimiento de la vegetación (2021)') },
          { image: 'avin-parcelle-pilote', legende: T('Parcelle pilote végétalisée', 'Revegetated pilot plot', 'Parcela piloto revegetada') },
          { image: 'avin-halde-vegetalisee', legende: T('Halde végétalisée', 'Revegetated tailings', 'Escombrera revegetada') },
          { image: 'avin-couvert-2023', legende: T('Couvert végétal installé (2023)', 'Plant cover established (2023)', 'Cubierta vegetal instalada (2023)') },
          { image: 'real-prairie-fleurie', legende: T('Plantes indigènes en fleurs', 'Indigenous plants in flower', 'Plantas autóctonas en flor') },
        ],
      },
      {
        id: 'sites-pollues',
        titre: T('Autres sites et sols pollués', 'Other polluted sites and soils', 'Otros sitios y suelos contaminados'),
        texte: T('Là où l’exploitation minière a laissé des sols nus, nous réinstallons le vivant : sur l’ancienne mine de Saint-Sébastien-d’Aigrefeuille (Gard), nos parcelles d’essai montrent qu’un couvert végétal peut reprendre pied.', 'Where mining left bare ground, we bring life back: at the former Saint-Sébastien-d’Aigrefeuille mine (Gard, France), our trial plots show that plant cover can take hold again.', 'Donde la minería dejó suelos desnudos, devolvemos la vida: en la antigua mina de Saint-Sébastien-d’Aigrefeuille (Gard, Francia), nuestras parcelas de ensayo demuestran que una cubierta vegetal puede volver a arraigar.'),
        photos: [
          { image: 'st-sebastien-1', legende: T('Parcelle d’essai végétalisée sur le site minier', 'Revegetated trial plot on the mining site', 'Parcela de ensayo revegetada en el sitio minero') },
          { image: 'st-sebastien-2', legende: T('Parcelles d’essai', 'Trial plots', 'Parcelas de ensayo') },
          { image: 'st-sebastien-3', legende: T('Couvert végétal installé', 'Plant cover established', 'Cubierta vegetal instalada') },
        ],
      },
      {
        id: 'carrieres',
        titre: T('Revégétalisation de carrières', 'Quarry revegetation', 'Revegetación de canteras'),
        texte: T('Création de technosols fertiles et inoculation microbienne pour accélérer l’installation d’une végétation pérenne.', 'Creation of fertile technosols and microbial inoculation to speed up the establishment of lasting vegetation.', 'Creación de tecnosuelos fértiles e inoculación microbiana para acelerar la implantación de una vegetación perenne.'),
        mission: T('Diagnostic initial ; essais en laboratoire, revégétalisation et suivi après réhabilitation.', 'Initial diagnosis; laboratory trials, revegetation and post-rehabilitation monitoring.', 'Diagnóstico inicial; ensayos de laboratorio, revegetación y seguimiento tras la rehabilitación.'),
        avantApres: [['carriere-1-avant-hd', 'carriere-1-apres-hd'], ['carriere-2-avant-hd', 'carriere-2-apres-hd'], ['carriere-4-avant-hd', 'carriere-4-apres-hd']],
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
          { image: 'profil-diag-1', legende: T('Fosse pédologique', 'Soil pit', 'Calicata') },
          { image: 'profil-diag-2', legende: T('Lecture d’un profil de sol', 'Reading a soil profile', 'Lectura de un perfil de suelo') },
          { image: 'profil-diag-3', legende: T('Test bêche', 'Spade test', 'Prueba de la pala') },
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
          { image: 'essai-champ', legende: T('Essai au champ', 'Field trial', 'Ensayo de campo') },
          { image: 'essai-chambre-led', legende: T('Essai en chambre de culture', 'Growth-chamber trial', 'Ensayo en cámara de cultivo') },
          { image: 'plants-sachets-hd', legende: T('Essai en serre', 'Greenhouse trial', 'Ensayo en invernadero') },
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
  // Chaque projet : période, texte, financement, partenaires ; au besoin logo, photos et liens.
  projets: [
    {
      id: 'endorse', nom: 'ENDORSE', periode: '2025-2028',
      texte: T('ENDORSE promeut une approche d’économie circulaire pour transformer la gestion du phosphore, rendant la région SUDOE plus compétitive, innovante et durable.', 'ENDORSE promotes a circular-economy approach to transform phosphorus management, making the SUDOE region more competitive, innovative and sustainable.', 'ENDORSE promueve un enfoque de economía circular para transformar la gestión del fósforo, haciendo la región SUDOE más competitiva, innovadora y sostenible.'),
      financement: 'Interreg Sudoe',
      partenaires: 'CETAQUA ; Fondation du patrimoine naturel de Castille-et-León ; CETENMA ; Instituto Politécnico de Bragança ; ACUSHLA ; Chambre interdépartementale d’agriculture de la Charente-Maritime et des Deux-Sèvres ; VEOLIA',
      logo: 'logo-projet-endorse',
      photos: [
        { image: 'endorse-drone', legende: T('Plantation sur la parcelle d’essai (décembre 2026)', 'Planting on the trial plot (December 2026)', 'Plantación en la parcela de ensayo (diciembre de 2026)') },
        { image: 'endorse-plants', legende: T('Préparation des plants', 'Preparing the seedlings', 'Preparación de los plantones') },
        { image: 'endorse-plantation', legende: T('Mise en terre', 'Planting out', 'Plantación') },
        { image: 'endorse-serre', legende: T('Essais en serre', 'Greenhouse trials', 'Ensayos en invernadero') },
      ],
      liens: [
        { label: T('Site du projet', 'Project website', 'Sitio del proyecto'), url: 'https://endorsehub.eu/#what' },
        { label: T('ENDORSE sur LinkedIn', 'ENDORSE on LinkedIn', 'ENDORSE en LinkedIn'), url: 'https://www.linkedin.com/company/endorse-interreg-sudoe/posts/' },
      ],
    },
    {
      id: 'sonares', nom: 'SONARES', periode: '2025-2026',
      texte: T('Régénération biologique par transplantation de microorganismes autochtones bénéfiques : une solution fondée sur la nature pour la restauration écologique des sites pollués.', 'Biological regeneration by transplanting beneficial indigenous microorganisms: a nature-based solution for the ecological restoration of polluted sites.', 'Regeneración biológica mediante el trasplante de microorganismos autóctonos beneficiosos: una solución basada en la naturaleza para la restauración ecológica de sitios contaminados.'),
      financement: 'Companies on Campus ; Université de Montpellier',
      partenaires: 'CIRAD',
      logo: 'logo-projet-sonares',
      photos: [
        { image: 'sonares-drone', legende: T('Suivi des parcelles, vue aérienne (décembre 2026)', 'Monitoring the plots, aerial view (December 2026)', 'Seguimiento de las parcelas, vista aérea (diciembre de 2026)') },
        { image: 'real-avinieres-parcelles', legende: T('Parcelles d’essai sur la mine de Saint-Sébastien-d’Aigrefeuille', 'Trial plots at the Saint-Sébastien-d’Aigrefeuille mine', 'Parcelas de ensayo en la mina de Saint-Sébastien-d’Aigrefeuille') },
        { image: 'real-avinieres-chantier', legende: T('Préparation du site', 'Site preparation', 'Preparación del sitio') },
        { image: 'real-avinieres-equipe', legende: T('Mise en place des essais', 'Setting up the trials', 'Instalación de los ensayos') },
        { image: 'sonares-parcelles', legende: T('Parcelles prêtes pour la transplantation', 'Plots ready for transplanting', 'Parcelas listas para el trasplante') },
        { image: 'sonares-equipe', legende: T('Suivi des parcelles avec les partenaires', 'Monitoring the plots with our partners', 'Seguimiento de las parcelas con los socios') },
      ],
    },
    {
      id: 'symbioleg', nom: 'SymbioLeg', periode: '2024-2026',
      texte: T('Caractérisation de souches de rhizobia efficaces dans la symbiose avec les légumes secs et mise au point d’une technologie d’enrobage des semences permettant un usage direct en agriculture.', 'Characterisation of rhizobia strains that are effective in symbiosis with pulses, and development of a seed-coating technology for direct use in farming.', 'Caracterización de cepas de rizobios eficaces en la simbiosis con las legumbres y desarrollo de una tecnología de recubrimiento de semillas para un uso directo en agricultura.'),
      financement: 'Companies on Campus ; Université de Montpellier',
      partenaires: 'Semences de Provence ; Arterris ; Centor Europe ; Terres Inovia ; Legume Technology',
      photos: [
        { image: 'symbioleg-haricots', legende: T('Essai sur haricot', 'Bean trial', 'Ensayo en judía') },
        { image: 'symbioleg-serre', legende: T('Essais en serre', 'Greenhouse trials', 'Ensayos en invernadero') },
        { image: 'symbioleg-racines', fit: 'object-contain', legende: T('Comparaison de deux plants de pois chiche', 'Comparing two chickpea plants', 'Comparación de dos plantas de garbanzo') },
      ],
    },
    {
      id: 'agrivert', nom: 'Agrivert', periode: '2022-2024',
      texte: T('Recherche-développement de bioinoculants bactériens du pois chiche et du blé dur visant à enrichir l’offre de biotechnologies agricoles pour l’amélioration de la fertilité des sols.', 'Research and development of bacterial bioinoculants for chickpea and durum wheat, to broaden the range of agricultural biotechnologies that improve soil fertility.', 'Investigación y desarrollo de bioinoculantes bacterianos para el garbanzo y el trigo duro, con el fin de ampliar la oferta de biotecnologías agrícolas para mejorar la fertilidad de los suelos.'),
      financement: 'France Relance',
      partenaires: 'IRD',
      photos: [
        { image: 'agrivert-pots', legende: T('Essai sur blé dur', 'Durum wheat trial', 'Ensayo en trigo duro') },
        { image: 'agrivert-ble-racines', legende: T('Blé dur : comparaison des systèmes racinaires', 'Durum wheat: comparing root systems', 'Trigo duro: comparación de los sistemas radiculares') },
        { image: 'agrivert-pois-chiche', fit: 'object-contain', legende: T('Pois chiche : comparaison des plants', 'Chickpea: comparing the plants', 'Garbanzo: comparación de las plantas') },
        { image: 'essai-ble-racines', legende: T('Comparaison des systèmes racinaires', 'Comparing root systems', 'Comparación de los sistemas radiculares') },
        { image: 'essai-graminees', legende: T('Essais en serre', 'Greenhouse trials', 'Ensayos en invernadero') },
      ],
    },
    {
      id: 'metalvert', nom: 'Metalvert', periode: '2020-2022',
      texte: T('Mise au point d’inoculants bactériens pour le pois chiche et le blé dur : des souches sélectionnées pour stimuler les cultures, redonner de la fertilité aux sols et ouvrir la voie à de nouvelles solutions biologiques pour l’agriculture.', 'Development of bacterial inoculants for chickpea and durum wheat: strains selected to boost crops, restore soil fertility and pave the way for new biological solutions for farming.', 'Desarrollo de inoculantes bacterianos para el garbanzo y el trigo duro: cepas seleccionadas para estimular los cultivos, devolver la fertilidad a los suelos y abrir el camino a nuevas soluciones biológicas para la agricultura.'),
      financement: 'Companies on Campus ; Université de Montpellier',
      partenaires: 'IRD',
    },
    {
      id: 'phy2sudoe', nom: 'Phy2SUDOE', periode: '2020-2023',
      texte: T('Avancer dans l’application de stratégies innovantes de phytogestion dans les zones contaminées de l’espace SUDOE.', 'Advancing the application of innovative phytomanagement strategies in contaminated areas of the SUDOE region.', 'Avanzar en la aplicación de estrategias innovadoras de fitogestión en las zonas contaminadas del espacio SUDOE.'),
      financement: 'Interreg Sudoe',
      partenaires: 'NEIKER ; CSIC ; USC ; Centro de Estudios Ambientales ; CEA ; INRAE ; Département de la Charente ; Universidade Católica Portuguesa ; CloverStrategy',
      photos: [{ image: 'phy2sudoe-affiche', fit: 'object-contain', legende: T('Affiche du site des Avinières (emplacement NS2)', 'Poster of the Les Avinières site (location NS2)', 'Póster del sitio de Les Avinières (emplazamiento NS2)') }],
      liens: [
        { label: T('Site du projet', 'Project website', 'Sitio del proyecto'), url: 'https://www.phytosudoe.eu/en/' },
        { label: T('Voir l’affiche en grand', 'View the full-size poster', 'Ver el póster en grande'), url: '/images/phy2sudoe-affiche.webp' },
      ],
    },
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
  ['Côte-d’Or', 47.32, 5.04],
];
// Hors métropole : affiché dans un encart de la carte. [nom, latitude, longitude]
export const SITES_OUTREMER = [['Martinique', 14.64, -61.02]];
