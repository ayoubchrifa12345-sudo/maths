import {
  BacAnalysisData,
  CurriculumMatrixRow,
  FoundationModule,
  SourceEntry,
} from '../types/mathBook';

export const SOURCES_VERIFIEES: SourceEntry[] = [
  {
    id: 'src-cnp-math',
    titre: 'Manuels scolaires officiels de Mathématiques — 4ème année secondaire, Section Mathématiques (Tome 1 & Tome 2)',
    auteurOuInstitution: 'Centre National Pédagogique (CNP) — Ministère de l’Éducation, Tunisie',
    lien: 'https://www.cnp.com.tn',
    typeRessource: 'Officiel (Ministère / CNP)',
    rangAutorite: 1,
    conformiteTunisie: '100 % — Référentiel officiel national',
    interetPedagogique:
      'Définit les activités d’approche, les théorèmes exigibles, les notations officielles et la progression trimestrielle exacte de la section Mathématiques.',
  },
  {
    id: 'src-cnp-sciences',
    titre: 'Manuels scolaires officiels de Mathématiques — 4ème année secondaire, Section Sciences Expérimentales (Tome 1 & Tome 2)',
    auteurOuInstitution: 'Centre National Pédagogique (CNP) — Ministère de l’Éducation, Tunisie',
    lien: 'https://www.cnp.com.tn',
    typeRessource: 'Officiel (Ministère / CNP)',
    rangAutorite: 1,
    conformiteTunisie: '100 % — Référentiel officiel national',
    interetPedagogique:
      'Fixe le périmètre exact de la section Sciences Expérimentales (analyse, complexes sans similitudes indirectes, espace, probabilités et statistique à deux variables).',
  },
  {
    id: 'src-edunet',
    titre: 'Portail éducatif tunisien — Programmes officiels et documents d’accompagnement pédagogique',
    auteurOuInstitution: 'Ministère de l’Éducation (Tunisie) / Edunet',
    lien: 'https://www.edunet.tn',
    typeRessource: 'Officiel (Ministère / CNP)',
    rangAutorite: 1,
    conformiteTunisie: '100 % — Directives officielles d’inspection',
    interetPedagogique:
      'Précise les compétences attendues à l’examen national, les capacités exigibles et les commentaires pédagogiques destinés aux enseignants.',
  },
  {
    id: 'src-reviserbac',
    titre: 'Archives nationales des épreuves et corrigés du Baccalauréat tunisien (2009–2026)',
    auteurOuInstitution: 'ReviserBac.tn',
    lien: 'https://www.reviserbac.tn',
    typeRessource: 'Archives Baccalauréat',
    rangAutorite: 2,
    conformiteTunisie: 'Très élevée — Sujets officiels (Principale & Contrôle)',
    interetPedagogique:
      'Permet l’analyse longitudinale des thèmes récurrents, du barème officiel sur 20 points et des attentes de rédaction des jurys tunisiens.',
  },
  {
    id: 'src-bachub',
    titre: 'Annales officielles et épreuves corrigées du Baccalauréat tunisien par section',
    auteurOuInstitution: 'BacHub.tn',
    lien: 'https://www.bachub.tn',
    typeRessource: 'Archives Baccalauréat',
    rangAutorite: 2,
    conformiteTunisie: 'Très élevée — Sujets nationaux classés par section',
    interetPedagogique:
      'Utilisé pour croiser les structures d’exercices des sessions principales et de contrôle entre Bac Mathématiques et Bac Sciences Expérimentales.',
  },
  {
    id: 'src-devoir-tn',
    titre: 'Banque nationale des devoirs de contrôle et de synthèse des Lycées Pilotes (Ariana, Sfax, Sousse, Bourguiba, Menzah VIII)',
    auteurOuInstitution: 'Devoir.TN',
    lien: 'https://www.devoir.tn',
    typeRessource: 'Lycées Pilotes',
    rangAutorite: 2,
    conformiteTunisie: 'Très élevée — Évaluations trimestrielles réelles des Lycées Pilotes',
    interetPedagogique:
      'Référence majeure pour calibrer la difficulté des sections « Approfondissement — Niveau Lycée Pilote » et des problèmes transversaux multi-chapitres.',
  },
  {
    id: 'src-devoirat',
    titre: 'Séries d’exercices et devoirs corrigés par chapitre et par lycée',
    auteurOuInstitution: 'Devoirat.net',
    lien: 'https://www.devoirat.net',
    typeRessource: 'Lycées Pilotes',
    rangAutorite: 3,
    conformiteTunisie: 'Élevée — Alignée sur le découpage trimestriel tunisien',
    interetPedagogique:
      'Fournit une typologie fine des exercices classiques de devoirs de contrôle n°1, n°2 et de synthèse.',
  },
  {
    id: 'src-sigmaths',
    titre: 'Portail spécialisé en mathématiques du secondaire tunisien',
    auteurOuInstitution: 'Sigmaths.net',
    lien: 'https://www.sigmaths.net',
    typeRessource: 'Lycées Pilotes',
    rangAutorite: 3,
    conformiteTunisie: 'Élevée — Ressources d’enseignants tunisiens',
    interetPedagogique:
      'Apporte des éclairages méthodologiques sur l’arithmétique, les isométries, les similitudes et les coniques.',
  },
  {
    id: 'src-classi',
    titre: 'Devoirs de synthèse et séries d’excellence des Lycées Pilotes',
    auteurOuInstitution: 'Classi.tn',
    lien: 'https://www.classi.tn',
    typeRessource: 'Lycées Pilotes',
    rangAutorite: 3,
    conformiteTunisie: 'Élevée',
    interetPedagogique:
      'Source complémentaire pour l’analyse des problèmes de synthèse exigeants en 4ème Mathématiques.',
  },
  {
    id: 'src-bibmath',
    titre: 'Bibliothèque d’exercices et cours d’analyse, algèbre et probabilités (niveau Terminale / CPGE)',
    auteurOuInstitution: 'BibMath.net — Université de Lyon / Ressources francophones',
    lien: 'https://www.bibmath.net',
    typeRessource: 'Référence Francophone',
    rangAutorite: 4,
    conformiteTunisie: 'Complémentaire — Rigueur formelle et méthodes d’approfondissement',
    interetPedagogique:
      'Enrichit les démonstrations rigoureuses, les contre-exemples et la transition vers l’enseignement supérieur scientifique.',
  },
];

export const CURRICULUM_MATRIX: CurriculumMatrixRow[] = [
  {
    notion: 'Limites, continuité, TVI et théorème de la bijection',
    domaine: 'Analyse',
    statut: 'Commun',
    programmeMath: 'Étude approfondie, fonctions réciproques f⁻¹, continuité de la composée, prolongement par continuité, fonction racine n-ième.',
    programmeSciences: 'Limites usuelles, asymptotes, continuité sur un intervalle, TVI, bijection et courbe de f⁻¹ dans un repère orthonormé.',
    competencesExamen: 'Justifier l’existence et l’unicité d’une solution α à f(x)=k, encadrer α, dresser le tableau de f⁻¹.',
    erreursFrequentes: 'Oublier la continuité ou la stricte monotonie dans le TVI ; confondre bijection et continuité.',
  },
  {
    notion: 'Suites réelles et suites récurrentes uₙ₊₁ = f(uₙ)',
    domaine: 'Analyse',
    statut: 'Commun',
    programmeMath: 'Monotonie, suites adjacentes (théorème complet exigible), théorème du point fixe, suites définies implicitement fₙ(x)=0.',
    programmeSciences: 'Suites arithmétiques/géométriques, convergence monotone, suites récurrentes guidées et suites auxiliaires vₙ.',
    competencesExamen: 'Démontrer par récurrence un encadrement ou une monotonie, déterminer la limite ℓ par continuité de f.',
    erreursFrequentes: 'Passer à la limite avant de prouver la convergence ; oublier de vérifier l’appartenance de ℓ à l’intervalle.',
  },
  {
    notion: 'Dérivabilité, Théorème de Rolle et Accroissements Finis (TAF)',
    domaine: 'Analyse',
    statut: 'Adapté Sc. Exp',
    programmeMath: 'Dérivabilité en un point/à gauche/à droite, dérivée de f⁻¹ et g∘f, Théorème de Rolle, TAF et Inégalité des Accroissements Finis (IAF) complets.',
    programmeSciences: 'Dérivabilité, demi-tangentes verticales, dérivée de f⁻¹, utilisation de l’IAF principalement sous forme guidée pour majorer |uₙ₊₁ - ℓ|.',
    competencesExamen: 'Interpréter graphiquement f’d ≠ f’g, majorer |f(x)-f(y)| via l’IAF, relier suite et dérivée.',
    erreursFrequentes: 'Appliquer la formule (f⁻¹)’(y₀) = 1/f’(x₀) alors que f’(x₀)=0 ; oublier le point anguleux.',
  },
  {
    notion: 'Fonctions logarithme népérien (ln) et exponentielle (exp)',
    domaine: 'Analyse',
    statut: 'Commun',
    programmeMath: 'Définition intégrale de ln, exp comme bijection réciproque, fonctions aˣ = eˣˡⁿᵃ, croissances comparées, familles de fonctions fₙ.',
    programmeSciences: 'Propriétés algébriques, limites usuelles, croissances comparées, études de fonctions mixtes et modélisation.',
    competencesExamen: 'Lever les formes indéterminées (0·∞, ∞/∞), étudier les positions relatives et les tangentes.',
    erreursFrequentes: 'Écrire ln(a+b) = ln(a)+ln(b) ; oublier le domaine de définition avant de résoudre une équation.',
  },
  {
    notion: 'Primitives, Calcul Intégral, Aires et Volumes',
    domaine: 'Analyse',
    statut: 'Adapté Sc. Exp',
    programmeMath: 'Primitives, intégrale, IPP, changement de variable affine, inégalité de la moyenne, suites d’intégrales, aires et volumes de révolution.',
    programmeSciences: 'Primitives usuelles, linéarité, positivité, IPP, encadrement d’intégrales, calcul d’aires planes et suites simples.',
    competencesExamen: 'Calculer une intégrale par IPP, encadrer une intégrale pour obtenir une limite de suite, calculer une aire en u.a.',
    erreursFrequentes: 'Oublier la valeur absolue |f(x)-g(x)| dans le calcul d’aire ; erreur de signe lors de l’IPP.',
  },
  {
    notion: 'Équations différentielles (1er et 2nd ordre)',
    domaine: 'Analyse',
    statut: 'Commun',
    programmeMath: 'y’=ay, y’=ay+b, y’’+ω²y=0, équations avec second membre f(x) via changement de fonction auxiliaire.',
    programmeSciences: 'y’=ay, y’=ay+b, y’’+ω²y=0 avec conditions initiales, applications directes en physique et biologie.',
    competencesExamen: 'Résoudre l’équation homogène, déterminer la constante à l’aide de y(x₀)=y₀.',
    erreursFrequentes: 'Confondre les solutions de y’+ay=0 avec y’=ay ; oublier la solution particulière constante -b/a.',
  },
  {
    notion: 'Nombres complexes et équations dans ℂ',
    domaine: 'Algèbre & Arithmétique',
    statut: 'Adapté Sc. Exp',
    programmeMath: 'Formes algébrique/trigonométrique/exponentielle, Moivre, Euler, racines n-ièmes d’un complexe, équations de degré ≥ 2, géométrie avancée.',
    programmeSciences: 'Formes algébrique/trigonométrique/exponentielle, racines carrées, équations du 2nd degré, alignement, orthogonalité, cercles.',
    competencesExamen: 'Linéariser cosⁿθ, résoudre z²+bz+c=0 dans ℂ, caractériser un triangle (isocèle, rectangle, équilatéral).',
    erreursFrequentes: 'Confondre module et argument lorsque a < 0 dans a·e^(iθ) ; oublier le 2kπ pour les racines n-ièmes.',
  },
  {
    notion: 'Isométries du plan, Déplacements, Antidéplacements et Similitudes',
    domaine: 'Géométrie',
    statut: 'Spécifique Bac Math',
    programmeMath: 'Classification complète (Id, translation, rotation, réflexion, symétrie glissante), décomposition en réflexions, écritures complexes z’=az+b et z’=a z̄+b, similitudes directes et indirectes.',
    programmeSciences: 'Hors programme (seules les écritures complexes simples de translation et rotation peuvent apparaître en contexte complexe).',
    competencesExamen: 'Déterminer les éléments caractéristiques d’une isométrie ou similitude, reconnaître f∘g, déterminer un axe de symétrie glissante.',
    erreursFrequentes: 'Confondre le centre d’une similitude indirecte avec son axe ; mal calculer le vecteur d’une symétrie glissante.',
  },
  {
    notion: 'Arithmétique dans ℤ (Divisibilité, Bézout, Gauss, Congruences, Fermat)',
    domaine: 'Algèbre & Arithmétique',
    statut: 'Spécifique Bac Math',
    programmeMath: 'Division euclidienne, congruences, PGCD/PPCM, Algorithme d’Euclide, Théorèmes de Bézout et Gauss, nombres premiers, Petit Théorème de Fermat, équations diophantiennes.',
    programmeSciences: 'Hors programme.',
    competencesExamen: 'Résoudre ax+by=c, résoudre un système de congruences, déterminer des restes de puissances aⁿ mod m.',
    erreursFrequentes: 'Appliquer le théorème de Gauss sans vérifier que PGCD(a,b)=1 ; oublier la réciproque dans Bézout.',
  },
  {
    notion: 'Coniques (Parabole, Ellipse, Hyperbole)',
    domaine: 'Géométrie',
    statut: 'Spécifique Bac Math',
    programmeMath: 'Définition bifocale et par foyer/directrice, excentricité e, équations réduites, sommets, foyers, asymptotes, tangentes, représentation paramétrique.',
    programmeSciences: 'Hors programme.',
    competencesExamen: 'Identifier la nature d’une conique à partir de son équation, déterminer foyers/directrices/excentricité, écrire l’équation d’une tangente.',
    erreursFrequentes: 'Inverser a et b dans l’ellipse (grand axe selon Ox vs Oy) ; confondre c² = a² - b² (ellipse) et c² = a² + b² (hyperbole).',
  },
  {
    notion: 'Géométrie dans l’espace (Produits scalaire, vectoriel, plans, sphères)',
    domaine: 'Géométrie',
    statut: 'Commun',
    programmeMath: 'Produit scalaire, vectoriel et mixte, distance point-plan et point-droite, plans, droites, sphères et sections planes, lieux géométriques.',
    programmeSciences: 'Produit scalaire et vectoriel, équations de plans et droites, distance point-plan, sphère et intersection plan-sphère.',
    competencesExamen: 'Calculer une aire de triangle via ||AB ∧ AC||/2, prouver la non-coplanarité, déterminer le cercle intersection d’un plan et d’une sphère.',
    erreursFrequentes: 'Erreur de signe dans les composantes du produit vectoriel ; confondre vecteur normal et vecteur directeur.',
  },
  {
    notion: 'Probabilités discrètes, Loi binomiale, Lois continues et Statistique',
    domaine: 'Probabilités & Statistique',
    statut: 'Adapté Sc. Exp',
    programmeMath: 'Probabilités conditionnelles, Bayes, variables aléatoires, loi binomiale, loi uniforme, loi exponentielle, statistique à 2 variables en complément.',
    programmeSciences: 'Probabilités conditionnelles, loi binomiale, loi uniforme/exponentielle, et importance majeure de la Statistique à 2 variables (corrélation, régression linéaire, ajustements).',
    competencesExamen: 'Construire un arbre pondéré, calculer E(X) et V(X), calculer la droite de régression de y en x et estimer une valeur.',
    erreursFrequentes: 'Confondre P_A(B) et P(A∩B) ; inverser les variables lors d’un ajustement logarithmique z = ln(y).',
  },
];

export const BAC_ANALYSIS: BacAnalysisData = {
  presentation:
    'L’étude systématique des sujets du Baccalauréat tunisien (sessions principales et de contrôle de 2012 à 2026) révèle une architecture d’épreuve stable et très exigeante sur la rigueur de rédaction. En Section Mathématiques (durée 4h, coefficient 4), l’épreuve combine un grand problème d’analyse (6 à 8 pts) avec des exercices d’arithmétique, de nombres complexes/similitudes et de géométrie ou probabilités. En Section Sciences Expérimentales (durée 3h, coefficient 3), le poids de l’analyse (fonctions ln/exp, intégrales, suites) dépasse 45 % du barème, complété par les complexes, l’espace et les probabilités/statistiques.',
  chapitresDominants: [
    {
      domaine: 'Analyse (Fonctions, Suites, Intégrales, Éq. Diff.)',
      poidsMath: '7 à 9 pts / 20',
      poidsSciences: '8 à 10 pts / 20',
      typesQuestions:
        'Étude complète avec fonction auxiliaire, TVI et unicité de α, suite récurrente liée à f ou suite d’intégrales, calcul d’aire et IPP.',
    },
    {
      domaine: 'Nombres Complexes, Isométries & Similitudes',
      poidsMath: '4 à 5 pts / 20',
      poidsSciences: '3,5 à 4,5 pts / 20',
      typesQuestions:
        'Bac Math : équation complexe + similitude directe/indirecte ou composition d’isométries. Sc. Exp : équation du 2nd degré, forme exponentielle, nature de triangle et ensemble de points.',
    },
    {
      domaine: 'Arithmétique & Coniques (Bac Math uniquement)',
      poidsMath: '3,5 à 5 pts / 20',
      poidsSciences: '0 pt (hors programme)',
      typesQuestions:
        'Équation diophantienne ax+by=c, congruences de puissances, théorème de Fermat ; ou identification d’une conique, tangentes et lieu géométrique.',
    },
    {
      domaine: 'Géométrie dans l’Espace',
      poidsMath: '3 à 4 pts / 20',
      poidsSciences: '3 à 4 pts / 20',
      typesQuestions:
        'Volume du tétraèdre (produit mixte ou produit vectoriel), équation de plan, distance point-plan, intersection sphère-plan (cercle, centre, rayon).',
    },
    {
      domaine: 'Probabilités & Statistique à deux variables',
      poidsMath: '2,5 à 3,5 pts / 20',
      poidsSciences: '3 à 4 pts / 20',
      typesQuestions:
        'Arbre pondéré, probabilités totales, loi binomiale ou loi exponentielle ; en Sc. Exp, nuage de points, coefficient de corrélation et droite de régression.',
    },
  ],
  enchainementsClassiques: [
    'Partie A (Fonction auxiliaire g) → Signe de g(x) via TVI → Partie B (Étude de f où f’(x) s’exprime en fonction de g(x)) → Calcul d’aire par intégration par parties.',
    'Résolution d’une équation dans ℂ → Placement des points images → Caractérisation d’une transformation (rotation / similitude) → Détermination d’un ensemble de points (cercle ou médiatrice).',
    'Suites récurrentes uₙ₊₁ = f(uₙ) : encadrement par récurrence → monotonie → convergence → utilisation de l’IAF pour majorer |uₙ - α| par kⁿ|u₀ - α|.',
    'Équation différentielle y’ + ay = b → Détermination d’une solution particulière puis raccordement avec une courbe ou un calcul de probabilité exponentielle.',
  ],
  erreursCouteuses: [
    {
      erreur: 'Écrire une limite ou appliquer un théorème sans vérifier ses hypothèses (continuité, monotonie, signe, domaine).',
      impact: '-0,25 à -0,75 pt par question (sanction systématique des correcteurs tunisiens).',
      remede: 'Toujours rédiger en 3 temps : « On sait que… (hypothèses), Or… (théorème cité), Donc… (conclusion) ».',
    },
    {
      erreur: 'Confondre « f est continue et croissante » avec « strictement monotone » pour l’unicité dans le TVI.',
      impact: '-0,25 pt sur l’unicité de α.',
      remede: 'Vérifier et écrire explicitement « strictement croissante (ou décroissante) sur l’intervalle I ».',
    },
    {
      erreur: 'Oublier la justification de la convergence avant d’écrire ℓ = f(ℓ) pour une suite récurrente.',
      impact: 'Annulation de la moitié des points de la question.',
      remede: 'Prouver d’abord la convergence (monotone et bornée) puis utiliser la continuité de f en ℓ et uₙ ∈ I.',
    },
    {
      erreur: 'En arithmétique, appliquer le théorème de Gauss (a | bc ⇒ a | c) sans prouver que PGCD(a, b) = 1.',
      impact: 'Raisonnement invalidé (-0,5 pt).',
      remede: 'Toujours vérifier la coprimalité par Bézout ou calcul explicite du PGCD avant d’invoquer Gauss.',
    },
  ],
};

export const FONDEMENTS_PAR_SECTION: Record<'math' | 'sciences', FoundationModule[]> = {
  math: [
    {
      id: 'f-math-logique',
      titre: 'Logique mathématique, quantificateurs et modes de raisonnement',
      categorie: 'Logique & Raisonnement',
      contenu:
        'En Section Mathématiques, la maîtrise des quantificateurs ($\\forall$, $\\exists$, $\\exists !$) et des schémas de démonstration est évaluée dans chaque exercice. La négation d’une proposition universelle $(\\forall x \\in E,\\, P(x))$ est $(\\exists x \\in E,\\, \\overline{P(x)})$. On distingue cinq raisonnements fondamentaux : le raisonnement direct, la contraposée ($P \\Rightarrow Q$ équivaut à $\\overline{Q} \\Rightarrow \\overline{P}$), le raisonnement par l’absurde (supposer $P$ vraie et $Q$ fausse pour aboutir à une contradiction), le raisonnement par disjonction des cas (indispensable en arithmétique avec les congruences), et le raisonnement par récurrence (simple, double ou forte).',
      exemples: [
        {
          titre: 'Récurrence forte et arithmétique',
          enonce: 'Montrer que tout entier naturel $n \\ge 2$ admet au moins un diviseur premier.',
          solution:
            'Initialisation : pour $n=2$, $2$ est premier et divise $2$. Hérédité (récurrence forte) : soit $n \\ge 2$. Supposons que tout entier $k$ tel que $2 \\le k \\le n$ possède un diviseur premier. Considérons $n+1$ : si $n+1$ est premier, il est son propre diviseur premier. Sinon, $n+1 = ab$ avec $2 \\le a \\le n$ et $2 \\le b \\le n$. Par hypothèse de récurrence forte, $a$ admet un diviseur premier $p$, qui divise donc aussi $n+1$. CQFD.',
        },
        {
          titre: 'Raisonnement par analyse-synthèse (équations fonctionnelles)',
          enonce: 'Déterminer toutes les fonctions $f : \\mathbb{R} \\to \\mathbb{R}$ telles que $\\forall x \\in \\mathbb{R},\\, f(x) + 2f(-x) = 3x$.',
          solution:
            '**Analyse** : Soit $f$ une solution. En remplaçant $x$ par $-x$, on obtient $f(-x) + 2f(x) = -3x$. En multipliant par 2 : $2f(-x) + 4f(x) = -6x$. En soustrayant l’équation initiale, $3f(x) = -9x$, d’où $f(x) = -3x$.\n**Synthèse** : Réciproquement, pour $f(x) = -3x$, on a $f(x)+2f(-x) = -3x + 2(3x) = 3x$. Ainsi l’unique solution est $f : x \\mapsto -3x$.',
        },
      ],
    },
    {
      id: 'f-math-algebre',
      titre: 'Identités remarquables, sommes et trigonométrie analytique',
      categorie: 'Techniques Algébriques',
      contenu:
        'Les calculs de limites, d’intégrales et de nombres complexes exigent une fluidité parfaite sur :\n- Factorisation de $a^n - b^n = (a-b)\\sum_{k=0}^{n-1} a^{n-1-k}b^k$ (utile pour les suites géométriques et l’arithmétique).\n- Sommes classiques : $\\sum_{k=1}^n k = \\frac{n(n+1)}{2}$, $\\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}$, somme géométrique $\\sum_{k=0}^n q^k = \\frac{1-q^{n+1}}{1-q}$ ($q \\ne 1$).\n- Trigonométrie : $\\cos(a\\pm b)$, $\\sin(a\\pm b)$, formules de duplication $\\cos(2x) = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$, transformation somme-produit et angle moitié $1 - e^{i\\theta} = -2i\\sin(\\frac{\\theta}{2})e^{i\\theta/2}$.',
      exemples: [
        {
          titre: 'Factorisation par l’angle moitié (incontournable au Bac Math)',
          enonce: 'Mettre $z = 1 + e^{i\\theta}$ sous forme exponentielle pour $\\theta \\in ]-\\pi, \\pi[$.',
          solution:
            '$$1 + e^{i\\theta} = e^{i\\frac{\\theta}{2}}\\left(e^{-i\\frac{\\theta}{2}} + e^{i\\frac{\\theta}{2}}\\right) = 2\\cos\\left(\\frac{\\theta}{2}\\right)e^{i\\frac{\\theta}{2}}$$\nComme $\\theta \\in ]-\\pi, \\pi[$, on a $\\frac{\\theta}{2} \\in ]-\\frac{\\pi}{2}, \\frac{\\pi}{2}[$, donc $\\cos(\\frac{\\theta}{2}) > 0$. Le module est $2\\cos(\\frac{\\theta}{2})$ et un argument est $\\frac{\\theta}{2}$.',
        },
      ],
    },
    {
      id: 'f-math-redaction',
      titre: 'Exigences de rédaction et rigueur formelle du Baccalauréat',
      categorie: 'Rédaction & Rigueur',
      contenu:
        'Une copie de Baccalauréat Mathématiques se distingue par la précision des domaines de validité et l’enchaînement logique explicite. Avant toute dérivation, justifier que la fonction est dérivable sur l’intervalle considéré (somme, produit, composée de fonctions usuelles dérivables). Pour les suites, distinguer soigneusement le rang $n$ de la variable réelle $x$.',
      exemples: [
        {
          titre: 'Rédaction canonique d’une inégalité',
          enonce: 'Comparer $\\ln(1+x)$ et $x$ pour tout $x \\in ]-1, +\\infty[$.',
          solution:
            'Posons $\\varphi(x) = \\ln(1+x) - x$ sur $]-1, +\\infty[$. $\\varphi$ est dérivable sur $]-1, +\\infty[$ et $\\varphi’(x) = \\frac{1}{1+x} - 1 = \\frac{-x}{1+x}$. Comme $1+x > 0$, $\\varphi’(x)$ est du signe de $-x$. Ainsi $\\varphi$ est croissante sur $]-1, 0]$ et décroissante sur $[0, +\\infty[$. Elle admet donc un maximum global en $0$ égal à $\\varphi(0) = 0$. Par conséquent, $\\forall x > -1,\\, \\ln(1+x) \\le x$.',
        },
      ],
    },
  ],
  sciences: [
    {
      id: 'f-sc-logique',
      titre: 'Raisonnement par récurrence, équivalences et implication',
      categorie: 'Logique & Raisonnement',
      contenu:
        'En Section Sciences Expérimentales, le raisonnement par récurrence est l’outil central du chapitre sur les suites réelles, tandis que l’équivalence logique ($\\Leftrightarrow$) gouverne la résolution d’équations et d’inéquations logarithmiques et exponentielles. Attention : élever au carré ou multiplier par une expression dont on ignore le signe ne préserve pas l’équivalence.',
      exemples: [
        {
          titre: 'Domaine de validité et résolution rigoureuse',
          enonce: 'Résoudre dans $\\mathbb{R}$ l’équation $\\ln(x+2) + \\ln(x-1) = \\ln(4)$.',
          solution:
            'Condition d’existence : $x+2 > 0$ et $x-1 > 0$, soit $x \\in ]1, +\\infty[$.\nSur $]1, +\\infty[$, l’équation équivaut à $\\ln((x+2)(x-1)) = \\ln(4)$, soit $x^2 + x - 2 = 4$, c’est-à-dire $x^2 + x - 6 = 0$.\nLes racines sont $x_1 = 2$ et $x_2 = -3$. Or $-3 \\notin ]1, +\\infty[$. L’ensemble des solutions est donc $S = \\{2\\}$.',
        },
      ],
    },
    {
      id: 'f-sc-calcul',
      titre: 'Maîtrise du calcul algébrique, trigonométrique et des dérivées',
      categorie: 'Techniques Algébriques',
      contenu:
        'Avant d’aborder l’analyse de Terminale, il est impératif de maîtriser sans erreur :\n- Le signe du trinôme $ax^2+bx+c$ et du binôme $ax+b$.\n- Les identités remarquables et la mise sous forme canonique.\n- Les formules de dérivation : $(uv)’ = u’v + uv’$, $(u/v)’ = \\frac{u’v - uv’}{v^2}$, $(u^n)’ = n u’ u^{n-1}$, $(\\sqrt{u})’ = \\frac{u’}{2\\sqrt{u}}$.\n- Les valeurs remarquables de $\\cos$ et $\\sin$ en $0, \\frac{\\pi}{6}, \\frac{\\pi}{4}, \\frac{\\pi}{3}, \\frac{\\pi}{2}$ (indispensables pour les nombres complexes).',
      exemples: [
        {
          titre: 'Dérivée d’une fonction irrationnelle',
          enonce: 'Calculer la dérivée de $f(x) = x\\sqrt{4 - x^2}$ sur $]-2, 2[$.',
          solution:
            'Sur $]-2, 2[$, $4 - x^2 > 0$, donc $x \\mapsto \\sqrt{4-x^2}$ est dérivable. Par produit :\n$$f’(x) = 1\\cdot\\sqrt{4-x^2} + x\\cdot\\frac{-2x}{2\\sqrt{4-x^2}} = \\frac{4 - x^2 - x^2}{\\sqrt{4-x^2}} = \\frac{4 - 2x^2}{\\sqrt{4-x^2}}$$\nOn remarque immédiatement que $f’(x)$ s’annule en $\\pm\\sqrt{2}$.',
        },
      ],
    },
    {
      id: 'f-sc-lecture',
      titre: 'Lecture graphique et rédaction structurée à l’examen',
      categorie: 'Rédaction & Rigueur',
      contenu:
        'Dans les sujets de Sciences Expérimentales, de nombreuses questions s’appuient sur une courbe donnée en annexe ou sur un tableau de variation. Il faut savoir lire graphiquement : les asymptotes, les extremums, le signe de $f(x)$, le signe de $f’(x)$ (pente de la tangente), et justifier algébriquement chaque résultat lorsque la question demande « par le calcul ».',
      exemples: [
        {
          titre: 'Justifier une asymptote oblique',
          enonce: 'Soit $f(x) = 2x - 1 + \\frac{3}{e^x + 1}$. Montrer que $y = 2x - 1$ est asymptote en $+\\infty$.',
          solution:
            'On calcule $f(x) - (2x - 1) = \\frac{3}{e^x + 1}$. Or $\\lim_{x\\to+\\infty} e^x = +\\infty$, donc $\\lim_{x\\to+\\infty} \\frac{3}{e^x + 1} = 0$. Ainsi, la droite d’équation $y = 2x - 1$ est asymptote oblique à $\\mathcal{C}_f$ au voisinage de $+\\infty$. De plus, comme $\\frac{3}{e^x + 1} > 0$, la courbe est située strictement au-dessus de son asymptote.',
        },
      ],
    },
  ],
};
