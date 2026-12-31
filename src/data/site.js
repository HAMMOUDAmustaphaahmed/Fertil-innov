// Contenu structuré du site (services, activités, formations, FAQ, blog, équipe,
// partenaires, réalisations, chiffres) en trois langues. Front ET backend.
// Le propriétaire modifie ces listes via le Chef (outil manage_list) ; les
// surcharges vivent dans site_settings.listes.<nom>. Pas de JSX ici.

const T = (fr, en, es) => ({ fr, en, es });

// ---------------------------------------------------------------------------
// Services (page Services + cartes de l'accueil). `id` sert d'ancre (#diagnostics).
// ---------------------------------------------------------------------------
export const SERVICES = [
  {
    id: 'diagnostics', icone: 'icon_4.svg', emoji: '🔬',
    titre: T('Diagnostic de vos sols', 'Diagnosis of your soils', 'Diagnóstico de sus suelos'),
    resume: T('Observation de terrain, inventaire de la végétation spontanée et analyses physiques, chimiques et biologiques : un état précis de vos sols, avec des recommandations ciblées.', 'Field observation, inventory of spontaneous vegetation and physical, chemical and biological analyses: a precise picture of your soils, with targeted recommendations.', 'Observación de campo, inventario de la vegetación espontánea y análisis físicos, químicos y biológicos: un estado preciso de sus suelos, con recomendaciones específicas.'),
    intro: T('Nos diagnostics sont fondés sur l’observation de vos sites, leur historique et un dialogue approfondi avec vous. Nous évaluons précisément l’état initial des milieux anthropisés.', 'Our diagnoses are based on observing your sites, their history and an in-depth dialogue with you. We precisely assess the initial state of anthropised environments.', 'Nuestros diagnósticos se basan en la observación de sus sitios, su historial y un diálogo profundo con usted. Evaluamos con precisión el estado inicial de los medios antropizados.'),
    points: [
      { emoji: '🔍', titre: T('Observation détaillée', 'Detailed observation', 'Observación detallada'), texte: T('Caractérisation visuelle et topographique, identification des signes de dégradation (érosion, compactage, pollution), expertise agropédologique.', 'Visual and topographic characterisation, identification of degradation signs (erosion, compaction, pollution), agro-pedological expertise.', 'Caracterización visual y topográfica, identificación de signos de degradación (erosión, compactación, contaminación), peritaje agroedafológico.') },
      { emoji: '🌿', titre: T('Évaluation de la diversité biologique', 'Biological diversity assessment', 'Evaluación de la diversidad biológica'), texte: T('Inventaire des espèces végétales spontanées.', 'Inventory of spontaneous plant species.', 'Inventario de las especies vegetales espontáneas.') },
      { emoji: '🦠', titre: T('Analyses poussées du sol', 'In-depth soil analyses', 'Análisis avanzados del suelo'), texte: T('Détection, diversité et fonctions des microorganismes, pour des recommandations ciblées : meilleure gestion des plantes invasives, valorisation du microbiote bénéfique…', 'Detection, diversity and functions of microorganisms, for targeted recommendations: better management of invasive plants, making the most of the beneficial microbiota…', 'Detección, diversidad y funciones de los microorganismos, para recomendaciones específicas: mejor gestión de las plantas invasoras, valorización de la microbiota beneficiosa…') },
      { emoji: '🧪', titre: T('Propriétés des sols', 'Soil properties', 'Propiedades del suelo'), texte: T('Analyses physiques, chimiques et biologiques.', 'Physical, chemical and biological analyses.', 'Análisis físicos, químicos y biológicos.') },
    ],
    stats: [{ valeur: '1–2', label: T('mois d’analyse', 'months of analysis', 'meses de análisis') }, { valeur: '100 %', label: T('personnalisé', 'tailored', 'personalizado') }],
    cta: T('Demander un diagnostic', 'Request a diagnosis', 'Solicitar un diagnóstico'),
    visible: true,
  },
  {
    id: 'microbiologie', icone: 'icon_5.svg', emoji: '🧫',
    titre: T('Microbiologie appliquée', 'Applied microbiology', 'Microbiología aplicada'),
    resume: T('Isolement et sélection de microorganismes bénéfiques, souchothèque indigène propre à chaque site et fertilisation biologique par biodynamisation.', 'Isolation and selection of beneficial microorganisms, an indigenous strain collection specific to each site and biological fertilisation through biodynamisation.', 'Aislamiento y selección de microorganismos beneficiosos, colección de cepas autóctonas propia de cada sitio y fertilización biológica por biodinamización.'),
    intro: T('Nous développons des solutions de diagnostic des sols fondées sur l’analyse de la flore microbienne pour améliorer la fertilisation des sols.', 'We develop soil diagnosis solutions based on the analysis of microbial flora to improve soil fertilisation.', 'Desarrollamos soluciones de diagnóstico de suelos basadas en el análisis de la flora microbiana para mejorar la fertilización.'),
    points: [
      { emoji: '🔬', titre: T('Analyses microbiologiques', 'Microbiological analyses', 'Análisis microbiológicos'), texte: T('Isolement et sélection de microorganismes bénéfiques, quantification, identification moléculaire par séquençage à haut débit.', 'Isolation and selection of beneficial microorganisms, quantification, molecular identification by high-throughput sequencing.', 'Aislamiento y selección de microorganismos beneficiosos, cuantificación, identificación molecular por secuenciación masiva.') },
      { emoji: '🧴', titre: T('Biodynamisation', 'Biodynamisation', 'Biodinamización'), texte: T('Une souchothèque indigène (bactéries fixatrices d’azote, PGPR, champignons mycorhiziens) spécifique à chaque site d’étude.', 'An indigenous strain collection (nitrogen-fixing bacteria, PGPR, mycorrhizal fungi) specific to each study site.', 'Una colección de cepas autóctonas (bacterias fijadoras de nitrógeno, PGPR, hongos micorrícicos) específica de cada sitio de estudio.') },
      { emoji: '📊', titre: T('Caractérisation avancée', 'Advanced characterisation', 'Caracterización avanzada'), texte: T('Abondance et diversité des communautés microbiennes pour des recommandations précises.', 'Abundance and diversity of microbial communities for precise recommendations.', 'Abundancia y diversidad de las comunidades microbianas para recomendaciones precisas.') },
      { emoji: '💧', titre: T('Fertilisation biologique', 'Biological fertilisation', 'Fertilización biológica'), texte: T('Biostimulation des symbioses racinaires, nutrition minérale optimisée via les micro-organismes bénéfiques, réduction des engrais de synthèse.', 'Biostimulation of root symbioses, optimised mineral nutrition through beneficial micro-organisms, less synthetic fertiliser.', 'Bioestimulación de simbiosis radiculares, nutrición mineral optimizada mediante microorganismos beneficiosos, menos fertilizantes de síntesis.') },
      { emoji: '🌍', titre: T('Notre engagement Éco+', 'Our Eco+ commitment', 'Nuestro compromiso Eco+'), texte: T('Moindre dépendance à l’irrigation, moins d’engrais de synthèse, vie du sol stimulée.', 'Less dependence on irrigation, less synthetic fertiliser, soil life stimulated.', 'Menor dependencia del riego, menos fertilizantes de síntesis, vida del suelo estimulada.') },
    ],
    stats: [{ valeur: '2–5', label: T('mois d’analyse', 'months of analysis', 'meses de análisis') }],
    cta: T('En savoir plus', 'Find out more', 'Saber más'),
    visible: true,
  },
  {
    id: 'biosolutions', icone: 'icon_1.svg', emoji: '🧪',
    titre: T('Biosolutions', 'Biosolutions', 'Biosoluciones'),
    resume: T('Analyses et essais pour valider l’efficacité de vos biostimulants et biofertilisants : quantification microbienne, mycorhization, tests biologiques.', 'Analyses and trials to validate the effectiveness of your biostimulants and biofertilisers: microbial quantification, mycorrhization, biological tests.', 'Análisis y ensayos para validar la eficacia de sus bioestimulantes y biofertilizantes: cuantificación microbiana, micorrización, pruebas biológicas.'),
    intro: T('Nous réalisons des analyses et des essais pour valider l’efficacité de vos biostimulants et biofertilisants.', 'We carry out analyses and trials to validate the effectiveness of your biostimulants and biofertilisers.', 'Realizamos análisis y ensayos para validar la eficacia de sus bioestimulantes y biofertilizantes.'),
    points: [
      { emoji: '🧫', titre: T('Quantification microbienne', 'Microbial quantification', 'Cuantificación microbiana'), texte: T('Dénombrement des bactéries et champignons : graines, sols, racines, produits.', 'Counting bacteria and fungi: seeds, soils, roots, products.', 'Recuento de bacterias y hongos: semillas, suelos, raíces, productos.') },
      { emoji: '🌱', titre: T('Mycorhization', 'Mycorrhization', 'Micorrización'), texte: T('Mesure du taux de mycorhization des racines.', 'Measuring the mycorrhization rate of roots.', 'Medición de la tasa de micorrización de las raíces.') },
      { emoji: '📈', titre: T('Tests biologiques', 'Biological tests', 'Pruebas biológicas'), texte: T('Essais d’efficacité et de compétitivité de souches sur plantes et sols, en conditions contrôlées.', 'Efficacy and competitiveness trials of strains on plants and soils, under controlled conditions.', 'Ensayos de eficacia y competitividad de cepas en plantas y suelos, en condiciones controladas.') },
    ],
    stats: [],
    cta: T('Tester mon produit', 'Test my product', 'Probar mi producto'),
    visible: true,
  },
  {
    id: 'phytomanagement', icone: 'icon_3.svg', emoji: '🌿',
    titre: T('Phytomanagement', 'Phytomanagement', 'Fitogestión'),
    resume: T('Création de technosols fertiles, activation de la vie microbienne et phytostabilisation pour réhabiliter et renaturer les sites dégradés.', 'Creation of fertile technosols, activation of microbial life and phytostabilisation to rehabilitate and renature degraded sites.', 'Creación de tecnosuelos fértiles, activación de la vida microbiana y fitoestabilización para rehabilitar y renaturalizar los sitios degradados.'),
    intro: T('Nous intervenons sur les sites industriels en activité ou en déprise, ainsi que sur les zones urbaines et périurbaines, pour une réhabilitation écologique.', 'We work on active or disused industrial sites, as well as urban and peri-urban areas, for ecological rehabilitation.', 'Intervenimos en sitios industriales activos o abandonados, así como en zonas urbanas y periurbanas, para una rehabilitación ecológica.'),
    points: [
      { emoji: '🏭', titre: T('Remédiation, réhabilitation, renaturation', 'Remediation, rehabilitation, renaturation', 'Remediación, rehabilitación, renaturalización'), texte: T('Création de technosol fertile, activation de la vie microbienne, phytostabilisation.', 'Creation of fertile technosol, activation of microbial life, phytostabilisation.', 'Creación de tecnosuelo fértil, activación de la vida microbiana, fitoestabilización.') },
      { emoji: '🌾', titre: T('Couverts végétaux adaptés', 'Adapted plant covers', 'Cubiertas vegetales adaptadas'), texte: T('Critères de sélection : espèces végétales locales, adaptation au climat, rôle écologique, durabilité des écosystèmes.', 'Selection criteria: local plant species, climate adaptation, ecological role, ecosystem durability.', 'Criterios de selección: especies vegetales locales, adaptación al clima, papel ecológico, durabilidad de los ecosistemas.') },
      { emoji: '♻️', titre: T('Un sol vivant', 'A living soil', 'Un suelo vivo'), texte: T('Stabilisation des polluants suivie par analyses, restauration de la biodiversité, sol vivant.', 'Pollutant stabilisation monitored by analyses, biodiversity restored, living soil.', 'Estabilización de los contaminantes seguida por análisis, restauración de la biodiversidad, suelo vivo.') },
    ],
    stats: [{ valeur: 'Phase 1', label: T('Laboratoire', 'Laboratory', 'Laboratorio') }, { valeur: 'Phase 2', label: T('In situ', 'In situ', 'In situ') }],
    cta: T('Réhabiliter mon site', 'Rehabilitate my site', 'Rehabilitar mi sitio'),
    visible: true,
  },
];

// ---------------------------------------------------------------------------
// Expertise (page Expertise, ex-« Activités » : cartes + détail). La clé de liste reste « activites »
// (surcharges du propriétaire, outils du Chef). `images` : diaporama du détail ; `avantApres` : paires
// de photos avant / après ; `produits` : gamme présentée sous le texte.
// ---------------------------------------------------------------------------
export const ACTIVITES = [
  {
    id: 'biofertilisation', image: 'nodules-racines',
    images: ['plants-sachets-hd', 'nodules-loupe-hd', 'nodules-ronds-hd', 'mycelium-racine-hd', 'microscopie-mycorhizes-hd', 'petri-fluorescence'],
    titre: T('Biofertilisation intelligente', 'Smart biofertilisation', 'Biofertilización inteligente'),
    points: [T('Fertilisation du sol par biodynamisation', 'Soil fertilisation through biodynamisation', 'Fertilización del suelo por biodinamización')],
    sousTitre: T('Fertilisation du sol par biodynamisation', 'Soil fertilisation through biodynamisation', 'Fertilización del suelo por biodinamización'),
    texte: T('Fertil’Innov met la biodynamisation des sols au service de tous les usages : cultures agricoles, sites et sols pollués à réhabiliter, espaces à végétaliser, carrières… En réactivant les alliances naturelles entre les plantes et les microorganismes (bactéries symbiotiques, PGPR, champignons mycorhiziens), nous améliorons la nutrition des plantes, stimulons la vie du sol et favorisons l’installation d’une végétation durable. Le résultat : une meilleure absorption des nutriments, moins d’engrais de synthèse et une fertilité qui s’inscrit dans la durée, quel que soit le site.', 'Fertil’Innov puts soil biodynamisation to work for every use: farm crops, polluted sites and soils to rehabilitate, areas to be vegetated, quarries… By reactivating the natural alliances between plants and microorganisms (symbiotic bacteria, PGPR, mycorrhizal fungi), we improve plant nutrition, stimulate soil life and help lasting vegetation take hold. The result: better nutrient uptake, less synthetic fertiliser and fertility that lasts, whatever the site.', 'Fertil’Innov pone la biodinamización de los suelos al servicio de todos los usos: cultivos agrícolas, sitios y suelos contaminados por rehabilitar, espacios por revegetar, canteras… Al reactivar las alianzas naturales entre las plantas y los microorganismos (bacterias simbióticas, PGPR, hongos micorrícicos), mejoramos la nutrición de las plantas, estimulamos la vida del suelo y favorecemos la implantación de una vegetación duradera. El resultado: una mejor absorción de nutrientes, menos fertilizantes de síntesis y una fertilidad que perdura, sea cual sea el sitio.'),
    produits: [
      { nom: 'Natipulse R', type: T('bactéries symbiotiques', 'symbiotic bacteria', 'bacterias simbióticas'), texte: T('Favorise la fixation de l’azote et la nodulation des légumineuses.', 'Promotes nitrogen fixation and nodulation in legumes.', 'Favorece la fijación de nitrógeno y la nodulación de las leguminosas.') },
      { nom: 'Natipulse C', type: T('champignons mycorhiziens', 'mycorrhizal fungi', 'hongos micorrícicos'), texte: T('Étend le réseau racinaire pour améliorer l’absorption de l’eau et des nutriments.', 'Extends the root network to improve water and nutrient uptake.', 'Extiende la red radicular para mejorar la absorción de agua y nutrientes.') },
      { nom: 'Natipulse P', type: T('PGPR', 'PGPR', 'PGPR'), texte: T('Stimule la croissance des racines et rend les nutriments plus assimilables.', 'Stimulates root growth and makes nutrients more available.', 'Estimula el crecimiento de las raíces y hace los nutrientes más asimilables.') },
    ],
    stats: [],
    visible: true,
  },
  {
    id: 'rehabilitation', image: 'real-versant-revegetalise',
    avantApres: [['carriere-1-avant-hd', 'carriere-1-apres-hd'], ['carriere-2-avant-hd', 'carriere-2-apres-hd'], ['carriere-4-avant-hd', 'carriere-4-apres-hd']],
    titre: T('Réhabilitation écologique', 'Ecological rehabilitation', 'Rehabilitación ecológica'),
    points: [T('Sites et sols pollués', 'Polluted sites and soils', 'Sitios y suelos contaminados'), T('Sites d’extraction de granulats (carrières)', 'Aggregate extraction sites (quarries)', 'Sitios de extracción de áridos (canteras)'), T('Sites urbains et périurbains', 'Urban and peri-urban sites', 'Sitios urbanos y periurbanos')],
    sousTitre: T('Intervention en milieux anthropisés', 'Working in anthropised environments', 'Intervención en medios antropizados'),
    texte: T('Nous intervenons sur les sites industriels en activité ou en déprise, sur les sites urbains et périurbains : création de technosol fertile avec amendements adaptés, activation de la vie microbienne par inoculation, phytomanagement avec un suivi après travaux. Nos couverts végétaux sont choisis pour leur adaptation au climat, leur rôle écologique et leur durabilité.', 'We work on active or disused industrial sites and on urban and peri-urban sites: creation of fertile technosol with suitable amendments, activation of microbial life by inoculation, phytomanagement with post-works monitoring. Our plant covers are chosen for their climate adaptation, ecological role and durability.', 'Intervenimos en sitios industriales activos o abandonados y en sitios urbanos y periurbanos: creación de tecnosuelo fértil con enmiendas adecuadas, activación de la vida microbiana por inoculación, fitogestión con seguimiento tras las obras. Nuestras cubiertas vegetales se eligen por su adaptación al clima, su papel ecológico y su durabilidad.'),
    stats: [],
    visible: true,
  },
  {
    id: 'agriculture', image: 'essai-mais-pots',
    images: ['profil-cultural-fosse', 'profil-cultural', 'essai-champ', 'essai-serre-pots', 'essai-serre-plateaux'],
    titre: T('Agriculture régénérative', 'Regenerative agriculture', 'Agricultura regenerativa'),
    points: [T('Essais d’efficacité des biostimulants', 'Biostimulant efficacy trials', 'Ensayos de eficacia de bioestimulantes'), T('Santé des végétaux et des sols', 'Plant and soil health', 'Salud de las plantas y de los suelos'), T('Biodiversité microbienne locale', 'Local microbial biodiversity', 'Biodiversidad microbiana local')],
    sousTitre: T('Au service de l’ensemble du monde agricole', 'Serving the whole farming world', 'Al servicio de todo el mundo agrícola'),
    texte: T('Fertil’Innov met son expertise au service de l’ensemble du monde agricole, des exploitants aux fabricants de biostimulants et de produits de biocontrôle, pour mesurer l’impact des solutions sur la santé des végétaux et des sols. Nous testons leur efficacité sur la croissance et la nutrition des plantes, et analysons leurs effets sur la vie microbienne et la fertilité biologique des sols. Pour les agriculteurs qui souhaitent régénérer leurs parcelles, nous valorisons la biodiversité microbienne locale.', 'Fertil’Innov puts its expertise at the service of the whole farming world, from growers to manufacturers of biostimulants and biocontrol products, to measure the impact of solutions on plant and soil health. We test their effectiveness on plant growth and nutrition, and analyse their effects on microbial life and the biological fertility of soils. For farmers who want to regenerate their plots, we make the most of local microbial biodiversity.', 'Fertil’Innov pone su experiencia al servicio de todo el mundo agrícola, desde los agricultores hasta los fabricantes de bioestimulantes y productos de biocontrol, para medir el impacto de las soluciones en la salud de las plantas y de los suelos. Probamos su eficacia en el crecimiento y la nutrición de las plantas, y analizamos sus efectos en la vida microbiana y la fertilidad biológica de los suelos. Para los agricultores que desean regenerar sus parcelas, valorizamos la biodiversidad microbiana local.'),
    stats: [],
    visible: true,
  },
  {
    id: 'innovation', image: 'essai-chambre-culture',
    images: ['pipette-labo-hd', 'petri-boites', 'essai-legumineuses', 'nodules-racines', 'essai-ble-racines'],
    titre: T('Innovation continue', 'Continuous innovation', 'Innovación continua'),
    points: [T('R&D collaborative', 'Collaborative R&D', 'I+D colaborativa'), T('Équipe pluridisciplinaire', 'Multidisciplinary team', 'Equipo multidisciplinar'), T('Tests en conditions contrôlées', 'Tests under controlled conditions', 'Ensayos en condiciones controladas')],
    sousTitre: T('Recherche & développement permanent', 'Ongoing research & development', 'Investigación y desarrollo permanente'),
    texte: T('Fertil’Innov investit continuellement dans la recherche grâce à une équipe pluridisciplinaire et à des équipements avancés permettant de mener des tests en conditions contrôlées. Nous développons nos projets en partenariat avec des acteurs privés et publics (entreprises, laboratoires, organismes de recherche), dans le respect des normes et référentiels en vigueur.', 'Fertil’Innov invests continuously in research, with a multidisciplinary team and advanced equipment for running tests under controlled conditions. We develop our projects in partnership with private and public players (companies, laboratories, research bodies), in line with current standards and guidelines.', 'Fertil’Innov invierte continuamente en investigación gracias a un equipo multidisciplinar y a equipos avanzados que permiten realizar ensayos en condiciones controladas. Desarrollamos nuestros proyectos en colaboración con actores privados y públicos (empresas, laboratorios, organismos de investigación), respetando las normas y referencias vigentes.'),
    stats: [],
    visible: true,
  },
];

// ---------------------------------------------------------------------------
// Expertise scientifique (page Expertise)
// ---------------------------------------------------------------------------
export const EXPERTISE = [
  { id: 'microbiome', emoji: '🧬', titre: T('Microbiome du sol', 'Soil microbiome', 'Microbioma del suelo'),
    texte: T('Un gramme de sol contient 10⁹ microorganismes. Notre approche cible les bactéries bénéfiques (Rhizobium, Bacillus) et les champignons mycorhiziens qui augmentent la biodisponibilité des nutriments.', 'One gram of soil holds 10⁹ microorganisms. Our approach targets beneficial bacteria (Rhizobium, Bacillus) and mycorrhizal fungi that raise nutrient bioavailability.', 'Un gramo de suelo contiene 10⁹ microorganismos. Nuestro enfoque se centra en las bacterias beneficiosas (Rhizobium, Bacillus) y los hongos micorrícicos, que aumentan la biodisponibilidad de nutrientes.'),
    impact: T('Fixation symbiotique de l’azote via Rhizobium leguminosarum.', 'Symbiotic nitrogen fixation via Rhizobium leguminosarum.', 'Fijación simbiótica de nitrógeno mediante Rhizobium leguminosarum.'), visible: true },
  { id: 'cycles', emoji: '🌍', titre: T('Cycles biogéochimiques', 'Biogeochemical cycles', 'Ciclos biogeoquímicos'),
    texte: T('Carbone : nos interventions visent à augmenter le stock de carbone organique du sol, suivi dans le temps. Azote : réduction des nitrates lixiviés par optimisation des processus de nitrification et dénitrification.', 'Carbon: our interventions aim to raise soil organic carbon stocks, monitored over time. Nitrogen: less leached nitrate through optimised nitrification and denitrification.', 'Carbono: nuestras intervenciones buscan aumentar el stock de carbono orgánico del suelo, seguido en el tiempo. Nitrógeno: reducción de los nitratos lixiviados mediante la optimización de la nitrificación y desnitrificación.'),
    impact: T('Stock de carbone du sol suivi dans le temps.', 'Soil carbon stock monitored over time.', 'Stock de carbono del suelo seguido en el tiempo.'), visible: true },
  { id: 'hydro', emoji: '💧', titre: T('Hydromorphologie', 'Hydromorphology', 'Hidromorfología'),
    texte: T('Capacité de rétention : améliorée après inoculation microbienne grâce aux exopolysaccharides qui produisent une structure macro-agrégée stable. Besoins en eau : réduits grâce aux mycorhizes, qui augmentent la profondeur d’exploration racinaire.', 'Water retention: improved after microbial inoculation thanks to exopolysaccharides that build a stable macro-aggregated structure. Water needs: reduced thanks to mycorrhizae, which deepen root exploration.', 'Capacidad de retención: mejorada tras la inoculación microbiana gracias a los exopolisacáridos que generan una estructura macroagregada estable. Necesidades de agua: reducidas gracias a las micorrizas, que aumentan la profundidad de exploración radicular.'),
    impact: T('Moindre dépendance à l’irrigation.', 'Less dependence on irrigation.', 'Menor dependencia del riego.'), visible: true },
  { id: 'nutriments', emoji: '🔬', titre: T('Biodisponibilité des nutriments', 'Nutrient bioavailability', 'Biodisponibilidad de nutrientes'),
    texte: T('Phosphore : solubilisation microbienne (PSB), qui rend le phosphore assimilable. Potassium : mobilisation par Bacillus megaterium. Fer : chélation du Fe³⁺ en Fe²⁺ biodisponible.', 'Phosphorus: microbial solubilisation (PSB), making phosphorus available. Potassium: mobilisation by Bacillus megaterium. Iron: chelation of Fe³⁺ into bioavailable Fe²⁺.', 'Fósforo: solubilización microbiana (PSB), que hace asimilable el fósforo. Potasio: movilización por Bacillus megaterium. Hierro: quelación del Fe³⁺ en Fe²⁺ biodisponible.'),
    impact: T('Phosphore rendu assimilable par les microorganismes.', 'Phosphorus made available by microorganisms.', 'Fósforo asimilable gracias a los microorganismos.'), visible: true },
];

// ---------------------------------------------------------------------------
// Formations
// ---------------------------------------------------------------------------
export const FORMATIONS = [
  { id: 'analyse', emoji: '🔬', titre: T('Analyse microbiologique des sols', 'Soil microbiological analysis', 'Análisis microbiológico de suelos'),
    accroche: T('Maîtrisez les techniques avancées d’analyse', 'Master advanced analysis techniques', 'Domine las técnicas avanzadas de análisis'),
    texte: T('Formation complète sur les méthodes d’analyse et d’interprétation des données microbiologiques des sols pour optimiser la fertilité.', 'Comprehensive training in methods for analysing and interpreting soil microbiological data to optimise fertility.', 'Formación completa sobre los métodos de análisis e interpretación de datos microbiológicos del suelo para optimizar la fertilidad.'),
    duree: 2, tags: [], visible: true },
  { id: 'biofertilisation', emoji: '🌱', titre: T('Biofertilisation et biocontrôle', 'Biofertilisation and biocontrol', 'Biofertilización y biocontrol'),
    accroche: T('Solutions innovantes pour vos cultures', 'Innovative solutions for your crops', 'Soluciones innovadoras para sus cultivos'),
    texte: T('Apprenez à mettre en œuvre des solutions de biofertilisation et de biocontrôle dans vos systèmes de culture.', 'Learn to implement biofertilisation and biocontrol solutions in your cropping systems.', 'Aprenda a implementar soluciones de biofertilización y biocontrol en sus sistemas de cultivo.'),
    duree: 3, tags: [], visible: true },
  { id: 'phytomanagement', emoji: '♻️', titre: T('Phytomanagement, renaturation, ingénierie écologique', 'Phytomanagement, renaturation, ecological engineering', 'Fitogestión, renaturalización, ingeniería ecológica'),
    accroche: T('Réhabiliter les milieux anthropisés', 'Rehabilitating anthropised environments', 'Rehabilitar los medios antropizados'),
    texte: T('Réhabilitation des milieux anthropisés : théorie, cas pratiques et études de terrain.', 'Rehabilitation of anthropised environments: theory, case studies and field work.', 'Rehabilitación de los medios antropizados: teoría, casos prácticos y estudios de campo.'),
    duree: 2, tags: [], visible: true },
];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------
export const FAQ = [
  { id: 'fertiliser', emoji: '🌱', question: T('Peut-on fertiliser un sol naturellement ?', 'Can soil be fertilised naturally?', '¿Se puede fertilizar un suelo de forma natural?'),
    reponse: T('Oui : la biofertilisation remplace une grande partie des engrais de synthèse par des microorganismes qui rendent l’azote, le phosphore et le potassium disponibles pour la plante : c’est le principe de la biodynamisation. Fertiliser un sol naturellement, c’est nourrir la vie qui le compose plutôt que la plante seule. Grâce à nos produits Natipulse© R, Natipulse© P et Natipulse© C, nous activons les alliés microbiens du sol : les microorganismes fixateurs d’azote (Rhizobium, Frankia), les PGPR et les champignons mycorhiziens.', 'Yes: biofertilisation replaces a large share of synthetic fertilisers with microorganisms that make nitrogen, phosphorus and potassium available to the plant — this is the principle of biodynamisation. Fertilising soil naturally means feeding the life it contains rather than the plant alone. With our Natipulse© R, Natipulse© P and Natipulse© C products, we activate the soil’s microbial allies: nitrogen-fixing microorganisms (Rhizobium, Frankia), PGPR and mycorrhizal fungi.', 'Sí: la biofertilización sustituye gran parte de los fertilizantes de síntesis por microorganismos que ponen el nitrógeno, el fósforo y el potasio a disposición de la planta: es el principio de la biodinamización. Fertilizar un suelo de forma natural es nutrir la vida que lo compone y no solo la planta. Gracias a nuestros productos Natipulse© R, Natipulse© P y Natipulse© C, activamos los aliados microbianos del suelo: los microorganismos fijadores de nitrógeno (Rhizobium, Frankia), las PGPR y los hongos micorrícicos.'), visible: true },
  { id: 'agricole', emoji: '🌾', question: T('Peut-on appliquer vos solutions en milieu agricole ?', 'Can your solutions be used in farming?', '¿Se pueden aplicar sus soluciones en el medio agrícola?'),
    reponse: T('Oui, nous accompagnons les clients sur plusieurs volets complémentaires : la biostimulation, qui active les symbioses racinaires pour améliorer la nutrition des cultures ; le suivi de la nodulation et de la mycorhization ; et un conseil pour le suivi dans le temps de la qualité du sol.', 'Yes, we support clients on several complementary fronts: biostimulation, which activates root symbioses to improve crop nutrition; monitoring of nodulation and mycorrhization; and advice on tracking soil quality over time.', 'Sí, acompañamos a los clientes en varios aspectos complementarios: la bioestimulación, que activa las simbiosis radiculares para mejorar la nutrición de los cultivos; el seguimiento de la nodulación y de la micorrización; y un asesoramiento para el seguimiento de la calidad del suelo a lo largo del tiempo.'), visible: true },
  { id: 'pollution', emoji: '♻️', question: T('Peut-on appliquer vos solutions sur des sites et sols pollués ?', 'Can your solutions be applied to polluted sites and soils?', '¿Se pueden aplicar sus soluciones en sitios y suelos contaminados?'),
    reponse: T('Oui, grâce à trois stratégies complémentaires : la phytostabilisation pour immobiliser les polluants dans le sol et limiter leur dispersion ; la biodégradation des hydrocarbures, où les microorganismes décomposent ces polluants en composés moins nocifs ; et la rhizofiltration, où les racines captent et retiennent les polluants présents dans l’eau. Une analyse préalable du site permet de choisir la combinaison la mieux adaptée à chaque situation.', 'Yes, through three complementary strategies: phytostabilisation, to immobilise pollutants in the soil and limit their spread; biodegradation of hydrocarbons, where microorganisms break these pollutants down into less harmful compounds; and rhizofiltration, where roots capture and retain pollutants present in water. A prior analysis of the site makes it possible to choose the combination best suited to each situation.', 'Sí, gracias a tres estrategias complementarias: la fitoestabilización, para inmovilizar los contaminantes en el suelo y limitar su dispersión; la biodegradación de los hidrocarburos, en la que los microorganismos descomponen estos contaminantes en compuestos menos nocivos; y la rizofiltración, en la que las raíces captan y retienen los contaminantes presentes en el agua. Un análisis previo del sitio permite elegir la combinación más adecuada para cada situación.'), visible: true },
  { id: 'kpi', emoji: '📊', question: T('Comment mesurez-vous le succès d’une intervention ?', 'How do you measure the success of an intervention?', '¿Cómo miden el éxito de una intervención?'),
    reponse: T('Chaque intervention est évaluée sur des indicateurs concrets, mesurés avant et après traitement et comparés à une situation témoin : la vie microbienne du sol, la santé et la croissance des plantes, la fertilité et la structure du sol, la biodiversité, ainsi que la stabilisation des polluants sur les sites dégradés. Vous recevez un rapport d’impact clair, avec un suivi dans la durée pour vérifier que les résultats s’installent durablement.', 'Every intervention is assessed against concrete indicators, measured before and after treatment and compared with a control: soil microbial life, plant health and growth, soil fertility and structure, biodiversity, and the stabilisation of pollutants on degraded sites. You receive a clear impact report, with long-term monitoring to check that the results last.', 'Cada intervención se evalúa con indicadores concretos, medidos antes y después del tratamiento y comparados con una situación testigo: la vida microbiana del suelo, la salud y el crecimiento de las plantas, la fertilidad y la estructura del suelo, la biodiversidad, así como la estabilización de los contaminantes en los sitios degradados. Usted recibe un informe de impacto claro, con un seguimiento a lo largo del tiempo para comprobar que los resultados se consolidan de forma duradera.'), visible: true },
];

// ---------------------------------------------------------------------------
// Blog / actualités
// ---------------------------------------------------------------------------
export const BLOG = [
  { id: 'interview', image: '', categorie: T('Interview', 'Interview', 'Entrevista'), date: '2023-03-24', duree: 0, audio: true,
    titre: T('Notre CEO partage son expertise sur la microbiologie des sols', 'Our CEO shares her expertise on soil microbiology', 'Nuestra CEO comparte su experiencia en microbiología de suelos'),
    texte: T('Interview exclusive sur SansTransition où Souhir Soussou explique l’importance de l’innovation microbienne.', 'Exclusive interview on SansTransition where Souhir Soussou explains the importance of microbial innovation.', 'Entrevista exclusiva en SansTransition donde Souhir Soussou explica la importancia de la innovación microbiana.'),
    lien: 'https://hearthis.at/sanstransition-7h/sans-transition-vendredi-24-mars/', visible: true },
  { id: 'pollutec', image: 'blog-pollutec', categorie: T('Innovation', 'Innovation', 'Innovación'), date: '2024-12-05', duree: 4,
    titre: T('Clôture inspirante de Pollutec 2025', 'An inspiring close to Pollutec 2025', 'Cierre inspirador de Pollutec 2025'),
    texte: T('Retour sur notre participation avec CRISALID et le pôle AXELERA autour des enjeux de réhabilitation des sols.', 'A look back at our participation with CRISALID and the AXELERA cluster on soil rehabilitation challenges.', 'Balance de nuestra participación con CRISALID y el polo AXELERA en torno a los retos de la rehabilitación de suelos.'),
    lien: 'https://fr.linkedin.com/posts/fertil-innov-environnement_pollutec2025-environnement-crisalid-activity-7383133899066941440-Jw9J', visible: true },
  { id: 'carnoules', image: 'blog-carnoules', categorie: T('Recherche', 'Research', 'Investigación'), date: '2024-11-15', duree: 3,
    titre: T('Projet SONARES : essais sur l’ancienne mine de Carnoulès', 'SONARES project: trials at the former Carnoulès mine', 'Proyecto SONARES: ensayos en la antigua mina de Carnoulès'),
    texte: T('Une journée d’essais ensoleillée avec notre équipe et nos partenaires pour le projet de réhabilitation.', 'A sunny day of trials with our team and partners for the rehabilitation project.', 'Una jornada soleada de ensayos con nuestro equipo y nuestros socios para el proyecto de rehabilitación.'),
    lien: 'https://fr.linkedin.com/posts/fertil-innov-environnement_sonares-hortsys-companyandcampus-activity-7392590170132344832-CQgM', visible: true },
  { id: 'arnica', image: 'blog-arnica', categorie: T('Agriculture', 'Agriculture', 'Agricultura'), date: '2024-10-10', duree: 5,
    titre: T('Valoriser les plantes de montagne grâce aux microorganismes', 'Adding value to mountain plants with microorganisms', 'Valorizar las plantas de montaña gracias a los microorganismos'),
    texte: T('Accompagnement d’ALTIFLORE dans la culture d’arnica et d’argousier : la symbiose racinaire au cœur de notre expertise.', 'Supporting ALTIFLORE in growing arnica and sea buckthorn: root symbiosis at the heart of our expertise.', 'Acompañamiento a ALTIFLORE en el cultivo de árnica y espino amarillo: la simbiosis radicular en el centro de nuestra experiencia.'),
    lien: 'https://fr.linkedin.com/posts/fertil-innov-environnement_microbiologie-symbiose-agro%C3%A9cologie-activity-7325133574653841409-zjD8', visible: true },
  { id: 'endorse', image: 'blog-endorse', categorie: T('Innovation', 'Innovation', 'Innovación'), date: '2024-09-08', duree: 4,
    titre: T('Projet européen ENDORSE : récupération du phosphore', 'European ENDORSE project: phosphorus recovery', 'Proyecto europeo ENDORSE: recuperación del fósforo'),
    texte: T('Kick-off du projet Interreg Sudoe pour développer des fertilisants durables à partir de déchets organiques.', 'Kick-off of the Interreg Sudoe project to develop sustainable fertilisers from organic waste.', 'Arranque del proyecto Interreg Sudoe para desarrollar fertilizantes sostenibles a partir de residuos orgánicos.'),
    lien: 'https://www.linkedin.com/posts/fertil-innov-environnement_endorse-endorse-interregsudoe-activity-7354516908672442368-MjTH', visible: true },
  { id: 'biostimulants', image: 'blog-biostimulants', categorie: T('Recherche', 'Research', 'Investigación'), date: '2024-09-01', duree: 6,
    titre: T('Contrôle microbiologique des biostimulants', 'Microbiological control of biostimulants', 'Control microbiológico de los bioestimulantes'),
    texte: T('L’importance de quantifier et suivre les microorganismes vivants pour garantir leur performance agronomique.', 'Why quantifying and tracking living microorganisms matters to guarantee their agronomic performance.', 'La importancia de cuantificar y seguir los microorganismos vivos para garantizar su rendimiento agronómico.'),
    lien: 'https://fr.linkedin.com/posts/fertil-innov-environnement_biostimulants-biocontr%C3%B4le-microbiologie-activity-7354503814902652929-Ay0M', visible: true },
];

// ---------------------------------------------------------------------------
// Équipe
// ---------------------------------------------------------------------------
export const EQUIPE = [
  { id: 'souhir', image: 'equipe-souhir', nom: 'Dr Souhir Soussou', role: T('Fondatrice et directrice', 'Founder and director', 'Fundadora y directora'), texte: T('Expertise en microbiologie et remédiation des sols. Direction stratégique et innovation.', 'Expertise in microbiology and soil remediation. Strategic leadership and innovation.', 'Experta en microbiología y remediación de suelos. Dirección estratégica e innovación.'), linkedin: 'https://www.linkedin.com/in/souhir-soussou-96401970/', visible: true },
  { id: 'alexandre', image: 'equipe-alexandre', nom: 'Alexandre Geoffroy', role: T('Ingénieur de recherche', 'Research engineer', 'Ingeniero de investigación'), texte: T('Expert en symbioses mycorhiziennes et biologie moléculaire appliquée.', 'Expert in mycorrhizal symbioses and applied molecular biology.', 'Experto en simbiosis micorrícicas y biología molecular aplicada.'), linkedin: 'https://www.linkedin.com/in/alexandre-geoffroy-58925868/', visible: true },
  { id: 'johanna', image: 'equipe-johanna', nom: 'Johanna Finck', role: T('Technicienne de laboratoire', 'Laboratory technician', 'Técnica de laboratorio'), texte: T('Suivi des expérimentations et récolte des données de terrain.', 'Monitoring experiments and collecting field data.', 'Seguimiento de los experimentos y recogida de datos de campo.'), linkedin: 'https://www.linkedin.com/in/johanna-manifacier-finck-703627153/', visible: true },
  { id: 'jeanclaude', image: 'equipe-jeanclaude', nom: 'Jean-Claude Cleyet-Marel', role: T('Expert senior', 'Senior expert', 'Experto sénior'), texte: T('Ancien directeur de recherche à l’INRA. Spécialiste en phytoremédiation.', 'Former research director at INRA. Phytoremediation specialist.', 'Antiguo director de investigación en el INRA. Especialista en fitorremediación.'), linkedin: false, visible: true },
];

// ---------------------------------------------------------------------------
// Photos de laboratoire des services (page Services), par identifiant de service. Seuls les services de laboratoire
// en ont : ces photos (microbiologie, mycorhization, nodules) n'illustrent ni le diagnostic de terrain ni le phytomanagement.
export const SERVICE_PHOTOS = {
  microbiologie: [
    { image: 'labo-colonie-bacterienne', legende: T('Isolement d’une souche bactérienne', 'Isolating a bacterial strain', 'Aislamiento de una cepa bacteriana') },
    { image: 'petri-boites', legende: T('Cultures de microorganismes sur milieux sélectifs', 'Microorganism cultures on selective media', 'Cultivos de microorganismos en medios selectivos') },
    { image: 'labo-pipette-multicanaux', legende: T('Préparation des échantillons pour l’analyse', 'Preparing samples for analysis', 'Preparación de las muestras para el análisis') },
    { image: 'nodules-racines-gros-plan', legende: T('Nodules fixateurs d’azote sur des racines', 'Nitrogen-fixing nodules on roots', 'Nódulos fijadores de nitrógeno en raíces') },
  ],
  biosolutions: [
    { image: 'petri-fluorescence', legende: T('Dénombrement de bactéries sous lumière UV', 'Counting bacteria under UV light', 'Recuento de bacterias bajo luz UV') },
    { image: 'labo-coloration-racines', legende: T('Coloration des racines pour mesurer la mycorhization', 'Staining roots to measure mycorrhization', 'Tinción de raíces para medir la micorrización') },
    { image: 'nodules-ronds-hd', legende: T('Nodules observés à la loupe', 'Nodules seen under the stereo microscope', 'Nódulos observados con lupa') },
    { image: 'nodules-loupe-hd', legende: T('Nodules sur une racine, à la loupe', 'Nodules on a root, under the stereo microscope', 'Nódulos en una raíz, con lupa') },
  ],
};

// Partenaires (logos public/images/logo-*.webp, rognés et ramenés à la même surface visuelle sur une toile 480 × 240)
// ---------------------------------------------------------------------------
// `groupe` : 'partenaire' (recherche, institutions, réseaux) ou 'client' (ceux qui nous font confiance).
// `rangee` : ligne du bandeau des clients (2 = semences et agrofourniture). `rev` : révision de cette liste ;
// une liste enregistrée en base avant cette révision est ignorée (voir api/_lib/settings.js).
export const PARTENAIRES_REV = 3;
// [identifiant, nom, logo] ; les identifiants existants ne changent pas.
const PARTENAIRES_SCIENTIFIQUES = [
  ['p6', 'CIRAD', 'cirad'], ['p3', 'IRD', 'ird'], ['p5', 'INRAE', 'inrae'], ['p4', 'L’Institut Agro', 'institut-agro'], ['p7', 'Université de Montpellier', 'universite-montpellier'],
  ['p8', 'Agro Valo Méditerranée', 'agro-valo'], ['p9', 'Région Occitanie', 'occitanie'], ['p10', 'France Active', 'france-active'], ['p11', 'Initiative', 'initiative'],
  ['p12', 'Agri Sud-Ouest Innovation', 'agri-sud-ouest'], ['p13', 'Axelera', 'axelera'], ['p14', 'Crisalid', 'crisalid'], ['p15', 'Interreg Sudoe', 'interreg-sudoe'],
  ['p16', 'Celesta-lab', 'celesta-lab'], ['p17', 'Semences Sauvages Picard', 'semences-picard'], ['p18', 'Phytosem', 'phytosem'], ['p19', 'Office National des Forêts', 'onf'],
  ['p20', 'Alpes Azur Environnement', 'alpes-azur'], ['p21', 'Naudet Pépinières', 'naudet'],
];
const CLIENTS = [
  [
    ['p22', 'ADEME', 'ademe'], ['p25', 'BRGM', 'brgm'], ['p28', 'Rio Tinto', 'rio-tinto'], ['p31', 'SNCF', 'sncf'], ['p32', 'Serea', 'serea'], ['p33', 'Antea Group', 'antea'],
    ['p34', 'Ginger Burgeap', 'ginger-burgeap'], ['p35', 'Neo-Eco', 'neo-eco'], ['p36', 'Bureau Veritas', 'bureau-veritas'],
  ],
  [
    ['p23', 'BASF', 'basf'], ['p24', 'Bayer', 'bayer'], ['p26', 'Lallemand', 'lallemand'], ['p37', 'Staphyt', 'staphyt'], ['p38', 'HM Clause', 'hm-clause'],
    ['p39', 'Vilmorin Mikado', 'vilmorin-mikado'], ['p40', 'Vertal', 'vertal'], ['p41', 'Lidea', 'lidea'], ['p42', 'Aegilops', 'aegilops'],
  ],
];
const logo = (groupe, rangee) => ([id, nom, fichier]) => ({ id, nom, groupe, rangee, image: `logo-${fichier}`, rev: PARTENAIRES_REV, visible: true });
export const PARTENAIRES = [
  ...PARTENAIRES_SCIENTIFIQUES.map(logo('partenaire', 1)),
  ...CLIENTS.flatMap((ligne, i) => ligne.map(logo('client', i + 1))),
];

// ---------------------------------------------------------------------------
// Réalisations (accueil)
// ---------------------------------------------------------------------------
// Trois familles, chacune renvoie vers la page « Nos réalisations » (ancre = id). `points` : projets présentés.
export const REALISATIONS = [
  { id: 'rehabilitation', image: 'real-avinieres-apres', categorie: T('Sites miniers et carrières', 'Mining sites and quarries', 'Sitios mineros y canteras'), titre: T('Réhabilitation écologique', 'Ecological rehabilitation', 'Rehabilitación ecológica'), lieu: '',
    points: [T('Phytostabilisation des haldes de Saint-Laurent-le-Minier', 'Phytostabilisation of the Saint-Laurent-le-Minier tailings', 'Fitoestabilización de las escombreras de Saint-Laurent-le-Minier'), T('Réhabilitation de carrières', 'Quarry rehabilitation', 'Rehabilitación de canteras')], visible: true },
  { id: 'agriculture', image: 'champ-lavande', categorie: T('Parcelles et essais', 'Plots and trials', 'Parcelas y ensayos'), titre: T('Agriculture régénérative', 'Regenerative agriculture', 'Agricultura regenerativa'), lieu: '',
    points: [T('Analyses agropédologiques et profils culturaux', 'Agro-pedological analyses and soil profiles', 'Análisis agroedafológicos y perfiles de cultivo'), T('Essais en serre pour évaluer l’effet d’un biostimulant', 'Greenhouse trials to assess the effect of a biostimulant', 'Ensayos en invernadero para evaluar el efecto de un bioestimulante')], visible: true },
  { id: 'innovation', image: 'essai-chambre-culture', categorie: T('Recherche', 'Research', 'Investigación'), titre: T('Innovation continue', 'Continuous innovation', 'Innovación continua'), lieu: '',
    points: [T('R&D collaborative', 'Collaborative R&D', 'I+D colaborativa')], visible: true },
];

// ---------------------------------------------------------------------------
// Pourquoi nous / processus / chiffres (accueil + page Chiffres)
// ---------------------------------------------------------------------------
// « Pourquoi nous » : bloc retiré de l'accueil (liste gardée vide pour les outils du propriétaire).
export const POURQUOI = [];

export const PROCESSUS = [
  { id: 'diagnostic', emoji: '🗺️', titre: T('Diagnostic de terrain', 'Field diagnosis', 'Diagnóstico de campo'), texte: T('Prélèvements, analyses agropédologiques et microbiologiques, caractérisation de votre site ou de vos parcelles.', 'Sampling, agro-pedological and microbiological analyses, characterisation of your site or plots.', 'Muestreo, análisis agroedafológicos y microbiológicos, caracterización de su sitio o de sus parcelas.') },
  { id: 'rapport', emoji: '📋', titre: T('Rapport personnalisé', 'Personalised report', 'Informe personalizado'), texte: T('Un rapport complet avec un plan d’action sur mesure.', 'A complete report with a tailored action plan.', 'Un informe completo con un plan de acción a medida.') },
  { id: 'oeuvre', emoji: '⚗️', titre: T('Mise en œuvre', 'Implementation', 'Puesta en marcha'), texte: T('Application de nos solutions Natipulse©, inoculations, création de technosols ou phytostabilisation selon votre besoin.', 'Application of our Natipulse© solutions, inoculations, creation of technosols or phytostabilisation, depending on your need.', 'Aplicación de nuestras soluciones Natipulse©, inoculaciones, creación de tecnosuelos o fitoestabilización según su necesidad.') },
  { id: 'suivi', emoji: '📈', titre: T('Suivi et résultats', 'Monitoring and results', 'Seguimiento y resultados'), texte: T('Mesure des indicateurs avant et après intervention, et rapport d’impact avec un suivi dans la durée.', 'Indicators measured before and after the intervention, and an impact report with long-term monitoring.', 'Medición de los indicadores antes y después de la intervención, e informe de impacto con un seguimiento a lo largo del tiempo.') },
];

// Chiffres modifiables par le propriétaire (outil set_chiffres).
export const CHIFFRES = {
  projets: 117, projetsObjectif: 150, hectares: 325, hectaresObjectif: 500,
  satisfaction: 97, annees: 12, co2Tonnes: 850, arbresEquivalent: 12000,
  formations: 45, partenaires: 30, arbresPlantes: 3200,
  progression: [{ annee: 2021, pct: 12 }, { annee: 2022, pct: 34 }, { annee: 2023, pct: 55 }, { annee: 2024, pct: 73 }, { annee: 2025, pct: 91 }],
  sites: 200, projetsTotal: 357, rendement: 40, eau: 70, biodiversite: 40, co2Min: 4, co2Max: 4,
};

/** Valeur d'un champ multilingue dans une langue (repli : français, puis chaîne brute). */
export function L(v, lang = 'fr') {
  if (v == null) return '';
  if (typeof v !== 'object') return String(v);
  return v[lang] || v.fr || Object.values(v)[0] || '';
}
