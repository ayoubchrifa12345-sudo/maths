import { ChapterData } from '../types/mathBook';

export const TOME2_CHAPTERS_B: ChapterData[] = [
  {
    id: 's-ch6',
    numero: 6,
    section: 'sciences',
    trimestre: '3ème Trimestre',
    domaine: 'Analyse',
    titre: 'Équations Différentielles et Modélisation',
    sousTitre: 'Équations $y’ = ay$, $y’ = ay + b$, $y’’ + \\omega^2 y = 0$ et applications en sciences expérimentales',
    differenceProgramme:
      'En Sciences Expérimentales, le programme privilégie les équations linéaires à coefficients constants ($y’=ay+b$, $y’’+\\omega^2 y=0$) et leur interprétation dans les phénomènes physiques, chimiques et biologiques.',
    introduction: {
      presentation:
        'Les équations différentielles traduisent mathématiquement les lois d’évolution temporelle rencontrées en physique (charge d’un condensateur, oscillateur harmonique) et en biologie/chimie (cinétique d’ordre 1, croissance bactérienne).',
      importance:
        'Souvent posées en premier exercice du Bac Sc. Exp. (2,5 à 3,5 points) ou en introduction au problème d’analyse.',
      objectifs: [
        'Résoudre $y’ = ay$ et $y’ = ay + b$ avec condition initiale $y(x_0) = y_0$.',
        'Vérifier qu’une fonction donnée est solution d’une équation avec second membre variable.',
        'Résoudre $y’’ + \\omega^2 y = 0$ avec conditions initiales $y(0)$ et $y’(0)$.',
      ],
      competences: [
        'Passer de $y’ + a y = b$ à $y(x) = C e^{-ax} + \\frac{b}{a}$.',
        'Utiliser $R\\cos(\\omega t - \\varphi)$ ou $A\\cos(\\omega t) + B\\sin(\\omega t)$.',
      ],
      prerequis: ['Exponentielle, cosinus et sinus'],
    },
    cours: [
      {
        type: 'Théorème',
        titre: 'Solutions des équations différentielles au programme',
        enonce:
          '1. **$y’ = ay$ ($a \\in \\mathbb{R}$)** : $y(x) = C e^{ax}$ ($C \\in \\mathbb{R}$).\n2. **$y’ = ay + b$ ($a \\ne 0$)** : $y(x) = C e^{ax} - \\frac{b}{a}$ ($C \\in \\mathbb{R}$).\n3. **$y’’ + \\omega^2 y = 0$ ($\\omega \\ne 0$)** : $y(x) = A\\cos(\\omega x) + B\\sin(\\omega x)$ ($(A, B) \\in \\mathbb{R}^2$).',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Pour $y’ = ay + b$ avec $a < 0$, la solution part de la valeur initiale $y(0)$ et rejoint exponentiellement la valeur d’équilibre $-b/a$ (comme un café chaud qui refroidit jusqu’à la température ambiante).',
      explicationRigoureuse:
        'Chaque condition initiale fixe un unique degré de liberté (une constante $C$ à l’ordre 1, deux constantes $A, B$ à l’ordre 2).',
      interpretationGraphique:
        'L’équilibre $y = -b/a$ est une asymptote horizontale en $+\\infty$ lorsque $a < 0$.',
      exempleConcret:
        'Circuit RC : $RC u_C’(t) + u_C(t) = E \\iff u_C’(t) = -\\frac{1}{RC}u_C(t) + \\frac{E}{RC}$, d’où $u_C(t) = E(1 - e^{-t/RC})$ si $u_C(0)=0$.',
      contreExemple:
        'Pour $y’ + 3y = 12$, attention à ne pas écrire $y(x) = C e^{3x} + 4$ ! Il faut réécrire $y’ = -3y + 12$, donc $y(x) = C e^{-3x} + 4$.',
    },
    methodes: [
      {
        titre: 'Résoudre une équation avec second membre $y’ - ay = g(x)$ via fonction auxiliaire $u$',
        quandUtiliser: 'Quand le second membre contient $x$ ou $e^{kx}$.',
        pourquoiCaMarche: 'La différence $z = y - u$ annule le second membre $g(x)$ et vérifie l’équation homogène $z’ = a z$.',
        reconnaissance: 'Question en deux temps : « Vérifier que $u$ est solution de $(E)$, puis montrer que $y$ est solution de $(E) \\iff y-u$ est solution de $(E_0)$ ».',
        etapes: [
          'Calculer $u’(x) - a u(x)$ et vérifier l’égalité avec $g(x)$.',
          'Écrire $(y - u)’ - a(y - u) = (y’ - ay) - (u’ - au) = g(x) - g(x) = 0$.',
          'Conclure $y(x) = u(x) + C e^{ax}$, puis calculer $C$ avec la condition initiale.',
        ],
        erreursAEviter: ['Calculer $C$ avant d’ajouter $u(x)$.'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Équation différentielle et refroidissement de Newton',
        enonce:
          'La température $\\theta(t)$ (en °C) d’un objet vérifie $\\theta’(t) = -0{,}1(\\theta(t) - 20)$ avec $\\theta(0) = 100$.\n1. Déterminer $\\theta(t)$ pour $t \\ge 0$.\n2. Au bout de combien de temps la température atteint-elle $40^\\circ\\text{C}$ ?',
        correction:
          '1. $\\theta’(t) = -0{,}1\\theta(t) + 2$. Solutions : $\\theta(t) = C e^{-0{,}1 t} + 20$. Avec $\\theta(0) = C + 20 = 100 \\implies C = 80$, donc $\\theta(t) = 80 e^{-0{,}1 t} + 20$.\n2. $80 e^{-0{,}1 t} + 20 = 40 \\iff e^{-0{,}1 t} = \\frac{20}{80} = \\frac{1}{4} \\iff -0{,}1 t = -\\ln 4 \\iff t = 10\\ln 4 \\approx 13{,}86$ min.',
      },
    ],
    exercices: [
      {
        id: 's-ch6-ex1',
        section: 'sciences',
        chapterId: 's-ch6',
        chapterTitle: 'Équations Différentielles',
        niveau: 1,
        titre: 'Équation du premier ordre avec condition',
        competences: ['Résoudre $y’ + 2y = 10$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Résoudre $y’ + 2y = 10$ avec $y(0) = 1$.',
        correction: '$y’ = -2y + 10 \\implies y(x) = C e^{-2x} + 5$. $y(0)=1 \\implies C = -4$, donc $y(x) = 5 - 4e^{-2x}$.',
      },
      {
        id: 's-ch6-ex2',
        section: 'sciences',
        chapterId: 's-ch6',
        chapterTitle: 'Équations Différentielles',
        niveau: 2,
        titre: 'Équation du second ordre $y’’ + 16y = 0$',
        competences: ['Résoudre $y’’ + \\omega^2 y = 0$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Trouver la solution de $y’’ + 16y = 0$ vérifiant $y(\\frac{\\pi}{8}) = 2$ et $y’(\\frac{\\pi}{8}) = -4$.',
        correction:
          '$\\omega = 4 \\implies y(x) = A\\cos(4x) + B\\sin(4x)$ et $y’(x) = -4A\\sin(4x) + 4B\\cos(4x)$.\nEn $x = \\pi/8$, $4x = \\pi/2$ : $y(\\pi/8) = B = 2$ et $y’(\\pi/8) = -4A = -4 \\implies A = 1$. Ainsi $y(x) = \\cos(4x) + 2\\sin(4x)$.',
      },
      {
        id: 's-ch6-ex3',
        section: 'sciences',
        chapterId: 's-ch6',
        chapterTitle: 'Équations Différentielles',
        niveau: 3,
        titre: 'Second membre $y’ + y = 2x + 1$',
        competences: ['Trouver une solution affine $ax + b$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Baccalauréat',
        enonce: 'Déterminer $a, b$ pour que $u(x) = ax + b$ soit solution de $y’ + y = 2x + 1$, puis résoudre l’équation avec $y(0) = 0$.',
        correction:
          '$u’(x) + u(x) = a + ax + b = ax + (a+b) = 2x + 1 \\implies a = 2$ et $b = -1$. D’où $u(x) = 2x - 1$.\nLa solution générale est $y(x) = C e^{-x} + 2x - 1$. Avec $y(0) = 0$, $C = 1$, soit $y(x) = e^{-x} + 2x - 1$.',
      },
      {
        id: 's-ch6-ex4',
        section: 'sciences',
        chapterId: 's-ch6',
        chapterTitle: 'Équations Différentielles',
        niveau: 4,
        titre: 'Modèle logistique (changement $z = 1/y$)',
        competences: ['Linéariser une équation de Verhulst'],
        typeRaisonnement: 'Synthèse & Modélisation',
        formatExamen: 'Devoir de synthèse',
        enonce: 'Une population $P(t) > 0$ vérifie $P’(t) = P(t)(1 - \\frac{P(t)}{100})$ avec $P(0) = 20$. Poser $z = \\frac{1}{P}$ et exprimer $P(t)$.',
        correction:
          '$z’ = -\\frac{P’}{P^2} = -\\frac{1}{P} + \\frac{1}{100} = -z + 0{,}01$. Donc $z(t) = C e^{-t} + 0{,}01$. Comme $z(0) = \\frac{1}{20} = 0{,}05$, $C = 0{,}04$. Ainsi $P(t) = \\frac{1}{0{,}01 + 0{,}04 e^{-t}} = \\frac{100}{1 + 4e^{-t}} \\to 100$.',
      },
      {
        id: 's-ch6-ex5',
        section: 'sciences',
        chapterId: 's-ch6',
        chapterTitle: 'Équations Différentielles',
        niveau: 5,
        titre: 'Équation intégrale conduisant à une équation différentielle',
        competences: ['Dériver une intégrale'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Trouver $f$ dérivable telle que $\\forall x \\in \\mathbb{R},\\, f(x) + \\int_0^x f(t)\\,dt = e^x$.',
        correction:
          'En $x=0$, $f(0) = 1$. En dérivant : $f’(x) + f(x) = e^x$. Une solution particulière est $u(x) = \\frac{1}{2}e^x$, donc $f(x) = C e^{-x} + \\frac{1}{2}e^x$. Comme $f(0)=1$, $C = \\frac{1}{2}$, soit $f(x) = \\frac{e^x + e^{-x}}{2} = \\cosh x$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 's-ch6-pb1',
        titre: 'Oscillateur et valeur moyenne quadratique',
        contexte: 'Soit $f$ la solution de $y’’ + 4y = 0$ telle que $f(0) = 1$ et $f’(0) = 2$.',
        competences: ['Résolution de $y’’+\\omega^2 y=0$', 'Mise sous forme $R\\cos(2x-\\varphi)$', 'Intégrale de $\\cos^2$'],
        questions: [
          {
            label: '1',
            enonce: 'Déterminer $f(x)$ et l’écrire sous la forme $R\\cos(2x - \\varphi)$.',
            correction: '$f(x) = \\cos(2x) + \\sin(2x) = \\sqrt{2}\\cos\\left(2x - \\frac{\\pi}{4}\\right)$.',
          },
          {
            label: '2',
            enonce: 'Calculer $\\frac{1}{\\pi}\\int_0^\\pi (f(x))^2\\,dx$.',
            correction: '$\\frac{1}{\\pi}\\int_0^\\pi 2\\cos^2(2x - \\frac{\\pi}{4})\\,dx = \\frac{1}{\\pi}\\int_0^\\pi (1 + \\cos(4x - \\frac{\\pi}{2}))\\,dx = 1$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes Sc. Exp. proposent des équations avec second membre résonant ($y’ - ay = e^{ax}$) ou des systèmes couplés simples.',
      techniquesAvancees: ['Transformation de $y’ - ay = e^{ax}$ en $(y e^{-ax})’ = 1$'],
      exercices: [
        {
          id: 's-ch6-lp1',
          section: 'sciences',
          chapterId: 's-ch6',
          chapterTitle: 'Équations Différentielles',
          niveau: 5,
          titre: 'Variation de la constante directe',
          competences: ['Multiplier par le facteur intégrant $e^{-ax}$'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Résoudre $y’ + 2y = e^{-2x} \\cos x$ avec $y(0) = 1$ en posant $z(x) = y(x)e^{2x}$.',
          correction:
            '$z’(x) = (y’(x) + 2y(x))e^{2x} = \\cos x$, donc $z(x) = \\sin x + C$. Ainsi $y(x) = (\\sin x + C)e^{-2x}$, et $y(0) = 1 \\implies C = 1$.',
        },
      ],
      problemeTransversal: {
        id: 's-ch6-lp-pb',
        titre: 'Modèle compartimental à deux réservoirs',
        contexte: 'Deux grandeurs vérifient $x’(t) = -x(t) + y(t)$ et $y’(t) = x(t) - y(t)$ avec $x(0)=10, y(0)=0$.',
        competences: ['Somme $S = x+y$ et différence $D = x-y$'],
        questions: [
          {
            label: '1',
            enonce: 'Former les équations vérifiées par $S(t) = x(t) + y(t)$ et $D(t) = x(t) - y(t)$, puis trouver $x(t)$ et $y(t)$.',
            correction: '$S’(t) = 0 \\implies S(t) = 10$. $D’(t) = -2 D(t) \\implies D(t) = 10 e^{-2t}$. D’où $x(t) = 5(1 + e^{-2t})$ et $y(t) = 5(1 - e^{-2t})$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'Maîtriser $y’=ay+b$ et $y’’+\\omega^2 y=0$ et vérifier soigneusement les conditions initiales.',
      formulesEssentielles: [
        { nom: '1er ordre', formule: 'y’=ay+b \\implies y=Ce^{ax}-\\frac{b}{a}', condition: 'a \\ne 0' },
        { nom: '2nd ordre', formule: 'y’’+\\omega^2 y=0 \\implies y=A\\cos(\\omega x)+B\\sin(\\omega x)', condition: '\\omega \\ne 0' },
      ],
      theoremesAConnaitre: ['Existence et unicité par condition initiale'],
      methodesARetenir: ['Toujours réécrire sous la forme $y’ = ay + b$ pour lire $a$ et $b$ sans erreur de signe.'],
      piegesClassiques: ['Oublier de dériver $\\cos(\\omega x)$ en $-\\omega\\sin(\\omega x)$ lors du calcul de $y’(0)$.'],
      competencesChecklist: ['Résoudre $y’=ay+b$', 'Résoudre $y’’+\\omega^2 y=0$'],
      exercicesVerification: [
        { question: 'Quelle est la limite en $+\\infty$ de la solution de $y’ + 0{,}5y = 4$ ?', reponse: '$4/0{,}5 = 8$.' },
      ],
    },
  },
  {
    id: 's-ch7',
    numero: 7,
    section: 'sciences',
    trimestre: '1er Trimestre',
    domaine: 'Géométrie',
    titre: 'Nombres Complexes et Géométrie',
    sousTitre: 'Formes algébrique, trigonométrique et exponentielle, racines carrées, équations du 2nd degré et ensembles de points',
    differenceProgramme:
      'Contrairement à la Section Mathématiques, la Section Sciences Expérimentales ne traite ni les racines $n$-ièmes générales ($n \\ge 3$ hors contexte guidé), ni les similitudes indirectes ou isométries générales. L’accent est mis sur les formes exponentielles, l’équation du 2nd degré dans $\\mathbb{C}$ et la géométrie des triangles/cercles.',
    introduction: {
      presentation:
        'Les nombres complexes offrent une méthode rapide et sûre pour résoudre les équations du second degré à discriminant négatif ou complexe, calculer des longueurs et des angles orientés, et identifier des lieux géométriques.',
      importance:
        'Présent dans 100 % des sujets du Baccalauréat Sciences Expérimentales (3,5 à 4,5 points).',
      objectifs: [
        'Calculer module, argument, conjugué et passer de la forme algébrique à la forme exponentielle.',
        'Calculer les racines carrées d’un nombre complexe $a + ib$.',
        'Résoudre $az^2 + bz + c = 0$ dans $\\mathbb{C}$ et factoriser $P(z)$ de degré 3.',
        'Interpréter géométriquement $|z_B - z_A|$, $\\arg\\left(\\frac{z_C-z_A}{z_B-z_A}\\right)$ et déterminer un ensemble de points.',
      ],
      competences: [
        'Justifier qu’un triangle est isocèle, rectangle ou équilatéral via le quotient $\\frac{z_C - z_A}{z_B - z_A}$.',
        'Identifier un cercle ($|z - z_A| = R$) ou une médiatrice ($|z - z_A| = |z - z_B|$).',
      ],
      prerequis: ['Trigonométrie et valeurs remarquables', 'Équations du 2nd degré dans $\\mathbb{R}$'],
    },
    cours: [
      {
        type: 'Formule',
        titre: 'Formules algébriques et exponentielles',
        enonce:
          '- $z = x + iy = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$ avec $r = |z| = \\sqrt{x^2+y^2}$ et $\\cos\\theta = \\frac{x}{r}$, $\\sin\\theta = \\frac{y}{r}$.\n- $z\\overline{z} = |z|^2$, $(r e^{i\\theta})^n = r^n e^{in\\theta}$ (Moivre).\n- **Angle moitié** : $1 + e^{i\\theta} = 2\\cos(\\frac{\\theta}{2})e^{i\\theta/2}$ et $1 - e^{i\\theta} = -2i\\sin(\\frac{\\theta}{2})e^{i\\theta/2}$.',
      },
      {
        type: 'Propriété',
        titre: 'Caractérisation géométrique',
        enonce:
          '- $\\frac{z_C - z_A}{z_B - z_A} = e^{\\pm i\\pi/3} \\iff ABC$ équilatéral.\n- $\\frac{z_C - z_A}{z_B - z_A} = \\pm i \\iff ABC$ rectangle isocèle en $A$.\n- $|z - z_A| = R \\iff M \\in \\mathcal{C}(A, R)$.\n- $|z - z_A| = |z - z_B| \\iff M \\in \\text{médiatrice de } [AB]$.',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Un complexe $z$ est un point du plan (ou un vecteur). Son module est sa longueur, son argument est sa direction (angle avec l’horizontale). Diviser deux différences $(z_C-z_A)/(z_B-z_A)$ divise les longueurs et soustrait les angles.',
      explicationRigoureuse:
        '$\\mathbb{C}$ s’identifie au plan euclidien orienté : la multiplication par $e^{i\\theta}$ est la rotation de centre $O$ et d’angle $\\theta$.',
      interpretationGraphique:
        'Voir le visualiseur interactif du plan complexe ci-dessous.',
      exempleConcret:
        'Si $z_A = 1$, $z_B = 1 + i$, $z_C = 2 + i$, alors $\\frac{z_C - z_B}{z_A - z_B} = \\frac{1}{-i} = i$, donc $ABC$ est rectangle isocèle en $B$.',
      contreExemple:
        '$|z - 2i| = |\\overline{z} + 2i|$ est identique à $|z - 2i| = |z - 2i|$? Non ! $|\\overline{z} + 2i| = |\\overline{z - 2i}| = |z - 2i|$ (toujours vrai !), alors que $|\\overline{z} - 2i| = |z + 2i|$. Toujours prendre le conjugué à l’intérieur du module !',
      diagramId: 'complexes-plane',
    },
    methodes: [
      {
        titre: 'Résoudre une équation de degré 3 avec une racine $z_0$ donnée ou évidente',
        quandUtiliser: 'Très fréquent au Bac Sc. Exp. : « Vérifier que $2i$ est solution de $P(z)=0$, puis achever la résolution ».',
        pourquoiCaMarche: 'On factorise $P(z) = (z - z_0)(az^2 + bz + c)$ puis on calcule les racines carrées du discriminant $\\Delta$.',
        reconnaissance: 'Polynôme $z^3 + \\alpha z^2 + \\beta z + \\gamma = 0$.',
        etapes: [
          'Vérifier $P(z_0) = 0$.',
          'Écrire $P(z) = (z - z_0)(z^2 + bz + c)$ et trouver $b, c$ par identification (ou division euclidienne).',
          'Calculer $\\Delta = b^2 - 4c$, trouver une racine carrée $\\delta$ de $\\Delta$, et calculer $z_1, z_2$.',
        ],
        erreursAEviter: ['Oublier la première racine $z_0$ dans l’ensemble final des solutions $S = \\{z_0, z_1, z_2\\}$.'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Équation de degré 3, forme exponentielle et triangle rectangle isocèle',
        enonce:
          'Soit $P(z) = z^3 - (4 + i)z^2 + (5 + 4i)z - 5i$.\n1. Montrer que $z_0 = i$ est solution de $P(z)=0$, puis résoudre $P(z)=0$.\n2. Placer $A(i), B(2+i), C(2-i)$ et montrer que $ABC$ est rectangle.',
        correction:
          '1. $P(i) = -i + (4+i) + 5i - 4 - 5i = 0$. Par identification : $P(z) = (z - i)(z^2 - 4z + 5)$.\nPour $z^2 - 4z + 5 = 0$, $\\Delta = 16 - 20 = -4 = (2i)^2$, donc $z_1 = 2 + i$ et $z_2 = 2 - i$. $S = \\{i, 2+i, 2-i\\}$.\n2. $\\frac{z_C - z_A}{z_B - z_A} = \\frac{2 - 2i}{2} = 1 - i$ (non ! Vérifions en $B$ : $\\frac{z_A - z_B}{z_C - z_B} = \\frac{-2}{-2i} = \\frac{1}{i} = -i$). Comme $\\frac{z_A - z_B}{z_C - z_B} = -i$, le triangle $ABC$ est rectangle isocèle en $B$ !',
      },
    ],
    exercices: [
      {
        id: 's-ch7-ex1',
        section: 'sciences',
        chapterId: 's-ch7',
        chapterTitle: 'Nombres Complexes et Géométrie',
        niveau: 1,
        titre: 'Forme exponentielle et puissance',
        competences: ['Passer en forme exponentielle', 'Appliquer $(r e^{i\\theta})^n$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Mettre $z_1 = 1 + i\\sqrt{3}$ et $z_2 = 1 - i$ sous forme exponentielle, puis calculer $(z_1 / z_2)^{12}$.',
        correction: '$z_1 = 2e^{i\\pi/3}$, $z_2 = \\sqrt{2}e^{-i\\pi/4}$. $\\frac{z_1}{z_2} = \\sqrt{2}e^{i 7\\pi/12}$. Donc $(z_1/z_2)^{12} = (\\sqrt{2})^{12} e^{i 7\\pi} = 64(-1) = -64$.',
      },
      {
        id: 's-ch7-ex2',
        section: 'sciences',
        chapterId: 's-ch7',
        chapterTitle: 'Nombres Complexes et Géométrie',
        niveau: 2,
        titre: 'Racines carrées d’un complexe et équation',
        competences: ['Résoudre $z^2 = 5 - 12i$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Déterminer les racines carrées de $5 - 12i$, puis résoudre $z^2 - (3 + 2i)z + 2 + 6i = 0$ ? Vérifions $\\Delta = (3+2i)^2 - 4(2+6i) = 9 + 12i - 4 - 8 - 24i = -3 - 12i$ ; prenons plutôt $z^2 - (3)z + 1 + 3i = 0 \\implies \\Delta = 9 - 4 - 12i = 5 - 12i$ !',
        correction:
          'Pour $\\delta = x+iy$ avec $\\delta^2 = 5 - 12i$ : $x^2 - y^2 = 5$, $x^2 + y^2 = \\sqrt{25+144} = 13$, $2xy = -12 < 0$. D’où $x^2 = 9, y^2 = 4$, et comme $xy < 0$, $\\delta = \\pm(3 - 2i)$.\nPour $z^2 - 3z + 1 + 3i = 0$, $\\Delta = 5 - 12i$, donc $z_1 = \\frac{3 + 3 - 2i}{2} = 3 - i$ et $z_2 = \\frac{3 - 3 + 2i}{2} = i$.',
      },
      {
        id: 's-ch7-ex3',
        section: 'sciences',
        chapterId: 's-ch7',
        chapterTitle: 'Nombres Complexes et Géométrie',
        niveau: 3,
        titre: 'Ensemble de points avec quotient complexe',
        competences: ['Traduire $\\arg\\left(\\frac{z - z_A}{z - z_B}\\right) \\equiv \\frac{\\pi}{2}\\,[\\pi]$'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Baccalauréat',
        enonce: 'Soient $A(1)$ et $B(i)$. Déterminer l’ensemble des points $M(z)$ ($z \\ne 1, i$) tels que $Z = \\frac{z - i}{z - 1}$ soit : a) réel ; b) imaginaire pur.',
        correction:
          'a) $Z \\in \\mathbb{R} \\iff M \\in (AB) \\setminus \\{A, B\\}$ (avec $Z=0$ en $B$ si on inclut $B$).\nb) $Z \\in i\\mathbb{R}^* \\iff (\\overrightarrow{MA}, \\overrightarrow{MB}) \\equiv \\frac{\\pi}{2}\\,[\\pi] \\iff M$ décrit le cercle de diamètre $[AB]$ privé de $A$ et $B$.',
      },
      {
        id: 's-ch7-ex4',
        section: 'sciences',
        chapterId: 's-ch7',
        chapterTitle: 'Nombres Complexes et Géométrie',
        niveau: 4,
        titre: 'Angle moitié et module maximum',
        competences: ['Factoriser $1 + e^{i\\theta}$'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Devoir de synthèse',
        enonce: 'Pour $\\theta \\in ]-\\pi, \\pi[$, déterminer la forme exponentielle de $z = 1 + \\cos\\theta + i\\sin\\theta = 1 + e^{i\\theta}$, puis résoudre $z_M$ tel que $OM$ soit maximal.',
        correction:
          '$1 + e^{i\\theta} = 2\\cos(\\frac{\\theta}{2})e^{i\\theta/2}$. Comme $\\frac{\\theta}{2} \\in ]-\\frac{\\pi}{2}, \\frac{\\pi}{2}[$, $\\cos(\\frac{\\theta}{2}) > 0$ : c’est donc la forme exponentielle, de module $2\\cos(\\frac{\\theta}{2})$ (maximal pour $\\theta=0$, valant $2$).',
      },
      {
        id: 's-ch7-ex5',
        section: 'sciences',
        chapterId: 's-ch7',
        chapterTitle: 'Nombres Complexes et Géométrie',
        niveau: 5,
        titre: 'Lieu d’un point image par inversion complexe',
        competences: ['Image d’une droite par $z’ = 1/z$'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'On pose $z’ = \\frac{1}{z}$ ($z \\ne 0$). Quel est l’ensemble des points $M’(z’)$ lorsque $M(z)$ décrit la droite d’équation $x = 1$ ?',
        correction:
          'Si $\\mathrm{Re}(z) = 1$, alors $z + \\overline{z} = 2$. En remplaçant $z = 1/z’$, on a $\\frac{1}{z’} + \\frac{1}{\\overline{z’}} = 2 \\iff z’ + \\overline{z’} = 2 z’ \\overline{z’} \\iff 2x’ = 2(x’^2 + y’^2) \\iff (x’ - \\frac{1}{2})^2 + y’^2 = \\frac{1}{4}$. C’est le cercle de diamètre $[OA]$ (où $A(1)$) privé de $O$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 's-ch7-pb1',
        titre: 'Parallélogramme, rotation et ensemble de points',
        contexte: 'Soient $A(2)$, $B(1+i\\sqrt{3})$, $C(1-i\\sqrt{3})$ et la rotation $r$ de centre $O$ et d’angle $\\frac{\\pi}{3}$.',
        competences: ['Écriture $z’ = e^{i\\pi/3} z$', 'Nature de quadrilatère'],
        questions: [
          {
            label: '1',
            enonce: 'Déterminer les affixes de $B’ = r(B)$ et $C’ = r(C)$ et montrer que $OABC’$? Montrer que $OBAC$ est un losange.',
            correction: '$|z_B|=2, |z_C|=2$, $\\overrightarrow{OB} + \\overrightarrow{OC} = (1+i\\sqrt{3}) + (1-i\\sqrt{3}) = 2 = \\overrightarrow{OA}$ et $OB = OC = 2$, donc $OBAC$ est un losange.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes Sc. Exp. testent la factorisation de $e^{i\\alpha} - e^{i\\beta}$ et les transformations $z’ = \\frac{z - a}{z - b}$ associées aux cercles.',
      techniquesAvancees: ['Utiliser $z + \\overline{z} = 2\\mathrm{Re}(z)$ et $z\\overline{z} = |z|^2$ pour trouver les équations cartésiennes de lieux'],
      exercices: [
        {
          id: 's-ch7-lp1',
          section: 'sciences',
          chapterId: 's-ch7',
          chapterTitle: 'Nombres Complexes et Géométrie',
          niveau: 5,
          titre: 'Équation paramétrique complexe',
          competences: ['Discuter la forme exponentielle selon un paramètre $\\theta \\in ]0, 2\\pi[$'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Résoudre dans $\\mathbb{C}$ : $z^2 - 2(1 + \\cos\\theta)z + 2(1 + \\cos\\theta) = 0$ pour $\\theta \\in ]0, \\pi[$.',
          correction:
            '$\\Delta’ = (1+\\cos\\theta)^2 - 2(1+\\cos\\theta) = (1+\\cos\\theta)(\\cos\\theta - 1) = -\\sin^2\\theta = (i\\sin\\theta)^2$.\nLes racines sont $z_1 = 1 + \\cos\\theta + i\\sin\\theta = 2\\cos(\\frac{\\theta}{2})e^{i\\theta/2}$ et $z_2 = \\overline{z_1} = 2\\cos(\\frac{\\theta}{2})e^{-i\\theta/2}$.',
        },
      ],
      problemeTransversal: {
        id: 's-ch7-lp-pb',
        titre: 'Complexes et suite géométrique de triangles',
        contexte: 'On définit $z_0 = 1$ et $z_{n+1} = \\frac{1 + i\\sqrt{3}}{4} z_n$.',
        competences: ['Module et argument de $z_n$', 'Alignement sur l’axe réel'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que le triangle $O M_n M_{n+1}$ est rectangle en $M_{n+1}$ et calculer l’aire $\\mathcal{A}_n$ de ce triangle.',
            correction:
              '$\\frac{1+i\\sqrt{3}}{4} = \\frac{1}{2}e^{i\\pi/3}$. Comme $OM_{n+1} = \\frac{1}{2}OM_n$ et l’angle vaut $\\frac{\\pi}{3}$, le triangle $OM_n M_{n+1}$ est la moitié d’un triangle équilatéral de côté $OM_n$ : il est rectangle en $M_{n+1}$ et $M_n M_{n+1} = \\frac{\\sqrt{3}}{2} OM_n$. Aire $= \\frac{\\sqrt{3}}{8} OM_n^2 = \\frac{\\sqrt{3}}{8} 4^{-n}$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'Forme exponentielle pour produits/puissances, forme algébrique pour sommes/racines carrées, quotients pour angles et alignements.',
      formulesEssentielles: [
        { nom: 'Angle moitié', formule: '1 - e^{i\\theta} = -2i\\sin(\\theta/2)e^{i\\theta/2}', condition: '\\theta \\in \\mathbb{R}' },
      ],
      theoremesAConnaitre: ['Formules de Moivre et d’Euler', 'Interprétation géométrique du module et de l’argument'],
      methodesARetenir: ['Identifier les racines carrées de $\\Delta$ via $x^2-y^2, x^2+y^2, 2xy$.'],
      piegesClassiques: ['Confondre $i$ (angle $+\\pi/2$) et $-1$ (angle $\\pi$).'],
      competencesChecklist: ['Résoudre $P(z)=0$', 'Caractériser un triangle ou un cercle'],
      exercicesVerification: [
        { question: 'Que vaut $(1 + i)^8$ ?', reponse: '$(\\sqrt{2}e^{i\\pi/4})^8 = 16 e^{2i\\pi} = 16$.' },
      ],
    },
  },
  {
    id: 's-ch8',
    numero: 8,
    section: 'sciences',
    trimestre: '2ème Trimestre',
    domaine: 'Géométrie',
    titre: 'Géométrie dans l’Espace',
    sousTitre: 'Produit scalaire, produit vectoriel, plans, droites, distances et sphères',
    differenceProgramme:
      'Programme très proche de la Section Mathématiques sur les vecteurs, plans, droites et sphères (avec un accent plus direct sur les calculs d’aires, volumes, distances point-plan et intersections sphère-plan).',
    introduction: {
      presentation:
        'Ce chapitre développe le calcul vectoriel dans l’espace orienté : produit scalaire (orthogonalité, plans), produit vectoriel (aires, normales, droites) et géométrie de la sphère.',
      importance:
        'Un exercice complet (3 à 4 points) au Baccalauréat Sciences Expérimentales.',
      objectifs: [
        'Calculer un produit scalaire et un produit vectoriel dans une base orthonormée directe.',
        'Déterminer l’équation cartésienne d’un plan et le paramétrage d’une droite.',
        'Calculer l’aire d’un triangle, le volume d’un tétraèdre et la distance d’un point à un plan.',
        'Étudier l’intersection d’une sphère et d’un plan.',
      ],
      competences: [
        'Trouver le projeté orthogonal $H$ d’un point sur un plan.',
        'Identifier l’ensemble des points $M$ vérifiant $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ (sphère de diamètre $[AB]$).',
      ],
      prerequis: ['Coordonnées dans l’espace', 'Produit scalaire'],
    },
    cours: [
      {
        type: 'Formule',
        titre: 'Produit vectoriel, distance et sphère',
        enonce:
          '- $\\vec{u}(x,y,z) \\wedge \\vec{v}(x’,y’,z’) = (yz’-zy’,\\, zx’-xz’,\\, xy’-yx’)$.\n- Aire de $ABC$ : $\\frac{1}{2}\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\|$.\n- Distance de $A$ au plan $P : ax+by+cz+d=0$ : $d(A, P) = \\frac{|ax_A+by_A+cz_A+d|}{\\sqrt{a^2+b^2+c^2}}$.\n- Sphère de diamètre $[AB]$ : $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$.',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Pour trouver le plan passant par trois points $A, B, C$, le produit vectoriel $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ fabrique automatiquement la direction perpendiculaire au plan, c’est-à-dire les coefficients $(a, b, c)$ de $ax+by+cz+d=0$ !',
      explicationRigoureuse:
        'Le volume du tétraèdre $ABCD$ vaut $\\frac{1}{3} \\times \\text{Aire}(ABC) \\times d(D, (ABC)) = \\frac{1}{6}|(\\overrightarrow{AB} \\wedge \\overrightarrow{AC}) \\cdot \\overrightarrow{AD}|$.',
      interpretationGraphique:
        'Couper une sphère de rayon $R$ par un plan situé à distance $h < R$ du centre donne un cercle de rayon $r = \\sqrt{R^2 - h^2}$ (théorème de Pythagore dans le triangle rectangle $\\Omega H M$).',
      exempleConcret:
        'L’équation $x^2+y^2+z^2 - 4x + 2y - 4 = 0 \\iff (x-2)^2 + (y+1)^2 + z^2 = 9$ est la sphère de centre $\\Omega(2,-1,0)$ et rayon $3$.',
      contreExemple:
        'Si $d(\\Omega, P) > R$, le plan et la sphère ne se coupent pas ($P \\cap \\mathcal{S} = \\emptyset$).',
    },
    methodes: [
      {
        titre: 'Déterminer le plan médiateur ou tangent à une sphère',
        quandUtiliser: 'Pour trouver le plan tangent en un point $A \\in \\mathcal{S}(\\Omega, R)$.',
        pourquoiCaMarche: 'Le rayon $[\\Omega A]$ est orthogonal au plan tangent en $A$.',
        reconnaissance: 'Question « Écrire l’équation du plan tangent à $\\mathcal{S}$ en $A$ ».',
        etapes: [
          'Calculer $\\vec{n} = \\overrightarrow{\\Omega A}$.',
          'Écrire $\\overrightarrow{AM} \\cdot \\overrightarrow{\\Omega A} = 0$.',
        ],
        erreursAEviter: ['Oublier de vérifier que $A$ appartient bien à la sphère si demandé.'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Tétraèdre, plan, volume et sphère tangente',
        enonce: 'Soient $A(1,0,2)$, $B(2,1,0)$, $C(0,2,1)$ et $D(3,3,3)$.\n1. Calculer $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ et en déduire l’équation de $(ABC)$.\n2. Calculer le volume de $ABCD$ et le rayon de la sphère de centre $D$ tangente à $(ABC)$.',
        correction:
          '1. $\\overrightarrow{AB}(1, 1, -2)$, $\\overrightarrow{AC}(-1, 2, -1)$. $\\overrightarrow{AB} \\wedge \\overrightarrow{AC} = (3, 3, 3) = 3(1, 1, 1)$.\nÉquation de $(ABC)$ : $x + y + z + d = 0$. Comme $A(1,0,2) \\in (ABC)$, $d = -3$, soit $x + y + z - 3 = 0$.\n2. $d(D, (ABC)) = \\frac{|3+3+3-3|}{\\sqrt{3}} = \\frac{6}{\\sqrt{3}} = 2\\sqrt{3}$.\nAire $(ABC) = \\frac{1}{2}\\|(3,3,3)\\| = \\frac{3\\sqrt{3}}{2}$. Volume $= \\frac{1}{3} \\times \\frac{3\\sqrt{3}}{2} \\times 2\\sqrt{3} = 3$.\nLa sphère de centre $D$ tangente à $(ABC)$ a pour rayon $R = d(D, (ABC)) = 2\\sqrt{3}$.',
      },
    ],
    exercices: [
      {
        id: 's-ch8-ex1',
        section: 'sciences',
        chapterId: 's-ch8',
        chapterTitle: 'Géométrie dans l’Espace',
        niveau: 1,
        titre: 'Sphère de diamètre $[AB]$',
        competences: ['Utiliser $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Trouver une équation de la sphère de diamètre $[AB]$ avec $A(1,-2,3)$ et $B(3,4,-1)$.',
        correction: 'Centre $\\Omega(2, 1, 1)$, rayon $R = \\frac{1}{2}\\sqrt{2^2+6^2+(-4)^2} = \\sqrt{14}$. Équation : $(x-2)^2 + (y-1)^2 + (z-1)^2 = 14$.',
      },
      {
        id: 's-ch8-ex2',
        section: 'sciences',
        chapterId: 's-ch8',
        chapterTitle: 'Géométrie dans l’Espace',
        niveau: 2,
        titre: 'Intersection droite et plan',
        competences: ['Injecter une représentation paramétrique dans un plan'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Trouver le point d’intersection de $D : \\begin{cases}x=1+t\\\\y=2-t\\\\z=3+2t\\end{cases}$ avec $P : 2x + y - z - 5 = 0$.',
        correction: '$2(1+t) + (2-t) - (3+2t) - 5 = 0 \\iff -t - 4 = 0 \\iff t = -4$, d’où le point $(-3, 6, -5)$.',
      },
      {
        id: 's-ch8-ex3',
        section: 'sciences',
        chapterId: 's-ch8',
        chapterTitle: 'Géométrie dans l’Espace',
        niveau: 3,
        titre: 'Section d’une sphère par un plan',
        competences: ['Calculer $h = d(\\Omega, P)$ et $r = \\sqrt{R^2 - h^2}$'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Baccalauréat',
        enonce: 'Soit $\\mathcal{S} : (x-1)^2 + y^2 + (z+2)^2 = 25$ et $P : 2x - y + 2z - 7 = 0$. Caractériser $\\mathcal{S} \\cap P$.',
        correction:
          '$\\Omega(1, 0, -2)$, $R = 5$. $h = d(\\Omega, P) = \\frac{|2 - 0 - 4 - 7|}{\\sqrt{4+1+4}} = \\frac{9}{3} = 3 < 5$.\nL’intersection est un cercle de rayon $r = \\sqrt{25 - 9} = 4$ et de centre $H = \\Omega + t\\vec{n} = (1+2t, -t, -2+2t)$ tel que $2(1+2t) - (-t) + 2(-2+2t) - 7 = 0 \\iff 9t - 9 = 0 \\iff t = 1$, soit $H(3, -1, 0)$.',
      },
      {
        id: 's-ch8-ex4',
        section: 'sciences',
        chapterId: 's-ch8',
        chapterTitle: 'Géométrie dans l’Espace',
        niveau: 4,
        titre: 'Plans tangents à une sphère parallèles à un plan donné',
        competences: ['Résoudre $d(\\Omega, P_m) = R$'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Devoir de synthèse',
        enonce: 'Trouver les plans parallèles à $P : x + 2y + 2z = 0$ et tangents à $\\mathcal{S}(O, 6)$.',
        correction: '$P_m : x + 2y + 2z + m = 0$. $d(O, P_m) = \\frac{|m|}{3} = 6 \\iff m = \\pm 18$. Plans : $x+2y+2z+18=0$ et $x+2y+2z-18=0$.',
      },
      {
        id: 's-ch8-ex5',
        section: 'sciences',
        chapterId: 's-ch8',
        chapterTitle: 'Géométrie dans l’Espace',
        niveau: 5,
        titre: 'Ensemble de points $\\mathcal{S}_m$ (famille de sphères)',
        competences: ['Discuter la nature de $x^2+y^2+z^2 - 2mx + 4y + 2m^2 - 5 = 0$'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Pour quelles valeurs de $m \\in \\mathbb{R}$ l’équation $x^2+y^2+z^2 - 2mx + 4y + 2m^2 - 5 = 0$ est-elle celle d’une sphère ?',
        correction:
          '$(x - m)^2 + (y + 2)^2 + z^2 = m^2 + 4 - 2m^2 + 5 = 9 - m^2$. C’est une sphère ssi $9 - m^2 > 0 \\iff m \\in ]-3, 3[$ (un point pour $m = \\pm 3$, vide pour $|m| > 3$).',
      },
    ],
    problemesApprofondis: [
      {
        id: 's-ch8-pb1',
        titre: 'Distance d’un point à une droite de l’espace et intersection sphère-droite',
        contexte: 'Soit $D$ passant par $A(1, 1, 0)$ de vecteur directeur $\\vec{u}(1, -1, 1)$ et $\\mathcal{S}(O, 3)$.',
        competences: ['Intersection droite-sphère par équation du 2nd degré en $t$'],
        questions: [
          {
            label: '1',
            enonce: 'Déterminer les points d’intersection de $D$ et $\\mathcal{S}$.',
            correction: 'Un point de $D$ est $(1+t, 1-t, t)$. Sur $\\mathcal{S}$ : $(1+t)^2 + (1-t)^2 + t^2 = 9 \\iff 3t^2 + 2 = 9 \\iff t = \\pm\\sqrt{7/3}$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes Sc. Exp. exploitent les tétraèdres réguliers, le pied de la hauteur et les familles de sphères $\\mathcal{S}_m$.',
      techniquesAvancees: ['Plan médiateur et lieu des centres des sphères passant par un cercle donné'],
      exercices: [
        {
          id: 's-ch8-lp1',
          section: 'sciences',
          chapterId: 's-ch8',
          chapterTitle: 'Géométrie dans l’Espace',
          niveau: 5,
          titre: 'Sphère passant par un cercle et un point extérieur',
          competences: ['Famille de sphères $\\mathcal{S} + \\lambda P = 0$'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Soit $\\mathcal{C}$ le cercle d’intersection de $\\mathcal{S}_0 : x^2+y^2+z^2=9$ et du plan $P : z = 1$. Trouver la sphère contenant $\\mathcal{C}$ et passant par $K(0, 0, 5)$.',
          correction:
            'Toute sphère passant par $\\mathcal{C}$ a une équation de la forme $x^2+y^2+z^2 - 9 + \\lambda(z - 1) = 0$. En passant par $K(0,0,5)$ : $25 - 9 + 4\\lambda = 0 \\implies \\lambda = -4$. D’où $x^2+y^2+z^2 - 4z - 5 = 0$, soit centre $(0, 0, 2)$ et rayon $3$.',
        },
      ],
      problemeTransversal: {
        id: 's-ch8-lp-pb',
        titre: 'Lieu du projeté orthogonal $H_m$ sur un plan variable $P_m$',
        contexte: 'Soit $P_m : x + m y + z = 1$ et $O(0,0,0)$.',
        competences: ['Droite fixe commune aux plans $P_m$'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que tous les plans $P_m$ contiennent une droite fixe $\\Delta$ et que le projeté $H_m$ de $O$ sur $P_m$ reste sur une sphère fixe.',
            correction: '$x + z - 1 = 0$ et $y = 0$ est la droite fixe $\\Delta$. Si $A(1/2, 0, 1/2) \\in \\Delta$, $\\overrightarrow{OH_m} \\perp \\overrightarrow{H_m A}$, donc $H_m$ appartient à la sphère de diamètre $[OA]$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'Le produit vectoriel donne les normales et aires ; la distance point-plan résout tangence et intersection sphère-plan.',
      formulesEssentielles: [
        { nom: 'Distance point-plan', formule: 'd(A,P) = \\frac{|ax_A+by_A+cz_A+d|}{\\sqrt{a^2+b^2+c^2}}', condition: 'P : ax+by+cz+d=0' },
      ],
      theoremesAConnaitre: ['Intersection plan-sphère ($r = \\sqrt{R^2-h^2}$)', 'Sphère de diamètre $[AB]$'],
      methodesARetenir: ['Chercher $H$ comme intersection de $(\\Omega, \\vec{n})$ et de $P$.'],
      piegesClassiques: ['Oublier la racine carrée dans $r = \\sqrt{R^2 - h^2}$.'],
      competencesChecklist: ['Calculer un volume', 'Trouver $H$ et $r$'],
      exercicesVerification: [
        { question: 'Quel est le rayon du cercle section d’une sphère de rayon $5$ à distance $4$ du centre ?', reponse: '$\\sqrt{25 - 16} = 3$.' },
      ],
    },
  },
  {
    id: 's-ch9',
    numero: 9,
    section: 'sciences',
    trimestre: '3ème Trimestre',
    domaine: 'Probabilités & Statistique',
    titre: 'Probabilités, Variables Aléatoires et Lois Usuelles',
    sousTitre: 'Probabilités conditionnelles, probabilités totales, loi binomiale, loi uniforme et loi exponentielle',
    differenceProgramme:
      'En Sciences Expérimentales, cet axe met l’accent sur les arbres pondérés appliqués aux situations expérimentales (tests médicaux, génétique, fiabilité), la loi binomiale et la loi exponentielle.',
    introduction: {
      presentation:
        'Ce chapitre maîtrise l’outil probabiliste : conditionnement, arbres, formule des probabilités totales, variables aléatoires discrètes (loi binomiale) et introduction aux lois continues (uniforme et exponentielle).',
      importance:
        'Un exercice incontournable (3 à 4 points) au Baccalauréat Sciences Expérimentales.',
      objectifs: [
        'Construire et lire un arbre pondéré.',
        'Calculer une probabilité conditionnelle et inverser un conditionnement (Bayes).',
        'Modéliser par une loi binomiale $\\mathcal{B}(n, p)$ et calculer $E(X), V(X)$.',
        'Calculer des probabilités avec une loi uniforme ou exponentielle $\\mathcal{E}(\\lambda)$.',
      ],
      competences: [
        'Savoir quand appliquer la loi binomiale (répétition indépendante).',
        'Utiliser l’événement contraire pour calculer « au moins un succès ».',
      ],
      prerequis: ['Dénombrement ($\\binom{n}{p}$)', 'Exponentielle et intégrale simple'],
    },
    cours: [
      {
        type: 'Formule',
        titre: 'Lois discrètes et continues essentielles',
        enonce:
          '- **Probabilités totales** : $P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)$.\n- **Loi binomiale $\\mathcal{B}(n, p)$** : $P(X=k) = \\binom{n}{k}p^k(1-p)^{n-k}$, $E(X)=np$, $V(X)=np(1-p)$.\n- **Loi exponentielle $\\mathcal{E}(\\lambda)$** : $P(X \\le t) = 1 - e^{-\\lambda t}$, $P(X > t) = e^{-\\lambda t}$, $E(X) = \\frac{1}{\\lambda}$.',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Un arbre pondéré se lit de gauche à droite en multipliant le long des branches, et on additionne les branches qui mènent au même résultat final.',
      explicationRigoureuse:
        'La somme des probabilités d’une loi discrète vaut $1$ ; pour une loi continue à densité $f$, c’est l’intégrale $\\int f(t)\\,dt$ qui vaut $1$.',
      interpretationGraphique:
        'Arbre pondéré pour le discret ; aire sous la courbe $y = \\lambda e^{-\\lambda t}$ pour la loi exponentielle.',
      exempleConcret:
        'Dépistage médical : la sensibilité $P_M(T)$ et la spécificité $P_{\\overline{M}}(\\overline{T})$ permettent de calculer la valeur prédictive positive $P_T(M)$.',
      contreExemple:
        'Un tirage **sans remise** dans une petite urne ne suit PAS une loi binomiale (car les épreuves ne sont pas indépendantes) !',
    },
    methodes: [
      {
        titre: 'Résoudre un problème d’arbre pondéré + loi binomiale',
        quandUtiliser: 'Structure quasi-systématique du Bac Sc. Exp.',
        pourquoiCaMarche: 'La première partie calcule la probabilité $p$ d’un succès sur un individu ; la seconde répète l’épreuve sur $n$ individus indépendants.',
        reconnaissance: 'Phrase clé : « On prélève au hasard et de façon indépendante $n$ objets (ou on assimile à un tirage avec remise) ».',
        etapes: [
          'Construire l’arbre pondéré de la Partie 1 et calculer $P(B)$ par probabilités totales.',
          'Calculer $P_B(A) = \\frac{P(A\\cap B)}{P(B)}$.',
          'En Partie 2, citer les paramètres $(n, p)$ de la loi binomiale et justifier l’indépendance.',
        ],
        erreursAEviter: ['Arrondir $p$ trop grossièrement avant de l’élever à la puissance $n$.'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Test biologique, probabilités totales et loi binomiale',
        enonce:
          'Dans une population, $4\\%$ des individus sont porteurs d’un virus ($V$). Un test est positif ($T$) avec probabilité $0{,}95$ si l’individu est porteur, et positif avec probabilité $0{,}02$ s’il ne l’est pas.\n1. Calculer $P(T)$ et $P_T(V)$.\n2. On teste $10$ personnes indépendamment. Calculer la probabilité qu’au moins une ait un test positif.',
        correction:
          '1. $P(T) = P(V)P_V(T) + P(\\overline{V})P_{\\overline{V}}(T) = 0{,}04 \\times 0{,}95 + 0{,}96 \\times 0{,}02 = 0{,}038 + 0{,}0192 = 0{,}0572$.\n$P_T(V) = \\frac{0{,}038}{0{,}0572} \\approx 0{,}664$.\n2. $X \\sim \\mathcal{B}(10, 0{,}0572)$. $P(X \\ge 1) = 1 - (1 - 0{,}0572)^{10} = 1 - 0{,}9428^{10} \\approx 0{,}445$.',
      },
    ],
    exercices: [
      {
        id: 's-ch9-ex1',
        section: 'sciences',
        chapterId: 's-ch9',
        chapterTitle: 'Probabilités et Variables Aléatoires',
        niveau: 1,
        titre: 'Arbre simple et formule des probabilités totales',
        competences: ['Construire un arbre à 2 niveaux'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Une usine a deux machines $M_1$ ($60\\%$ de la production, $2\\%$ de défauts) et $M_2$ ($40\\%$, $5\\%$ de défauts). Calculer la probabilité qu’une pièce choisie au hasard soit défectueuse ($D$).',
        correction: '$P(D) = 0{,}6\\times 0{,}02 + 0{,}4\\times 0{,}05 = 0{,}012 + 0{,}020 = 0{,}032$.',
      },
      {
        id: 's-ch9-ex2',
        section: 'sciences',
        chapterId: 's-ch9',
        chapterTitle: 'Probabilités et Variables Aléatoires',
        niveau: 2,
        titre: 'Loi d’une variable aléatoire discrète (jeu de dés)',
        competences: ['Calculer $E(X)$ et $V(X)$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'On lance un dé équilibré. On gagne $5$ DT si le résultat est $6$, $2$ DT s’il est pair différent de $6$, et on perd $3$ DT s’il est impair. Calculer le gain algébrique moyen $E(X)$.',
        correction: '$P(X=5)=1/6$, $P(X=2)=2/6$, $P(X=-3)=3/6$. $E(X) = \\frac{5 + 4 - 9}{6} = 0$ (jeu équitable).',
      },
      {
        id: 's-ch9-ex3',
        section: 'sciences',
        chapterId: 's-ch9',
        chapterTitle: 'Probabilités et Variables Aléatoires',
        niveau: 3,
        titre: 'Loi exponentielle et durée de vie',
        competences: ['Utiliser $P(X > t) = e^{-\\lambda t}$ et l’absence de mémoire'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Baccalauréat',
        enonce: 'La durée de vie d’un appareil suit $\\mathcal{E}(\\lambda)$ avec une moyenne de $5$ ans. Calculer $\\lambda$, $P(X \\le 5)$ et $P_{X > 2}(X > 7)$.',
        correction: '$E(X) = 1/\\lambda = 5 \\implies \\lambda = 0{,}2$. $P(X \\le 5) = 1 - e^{-1} \\approx 0{,}632$. Par absence de mémoire, $P_{X > 2}(X > 7) = P(X > 5) = e^{-1} \\approx 0{,}368$.',
      },
      {
        id: 's-ch9-ex4',
        section: 'sciences',
        chapterId: 's-ch9',
        chapterTitle: 'Probabilités et Variables Aléatoires',
        niveau: 4,
        titre: 'Choix d’urne puis tirage simultané',
        competences: ['Combiner dénombrement et probabilités conditionnelles'],
        typeRaisonnement: 'Synthèse & Modélisation',
        formatExamen: 'Devoir de synthèse',
        enonce: 'On choisit une urne $U_1$ ($3$ blanches, $2$ noires) avec proba $1/3$ ou $U_2$ ($2$ blanches, $4$ noires) avec proba $2/3$, puis on tire $2$ boules simultanément. Calculer la proba d’obtenir $2$ boules blanches.',
        correction:
          '$P_{U_1}(B) = \\frac{\\binom{3}{2}}{\\binom{5}{2}} = \\frac{3}{10}$, $P_{U_2}(B) = \\frac{\\binom{2}{2}}{\\binom{6}{2}} = \\frac{1}{15}$.\n$P(B) = \\frac{1}{3}\\cdot\\frac{3}{10} + \\frac{2}{3}\\cdot\\frac{1}{15} = \\frac{1}{10} + \\frac{2}{45} = \\frac{13}{90}$.',
      },
      {
        id: 's-ch9-ex5',
        section: 'sciences',
        chapterId: 's-ch9',
        chapterTitle: 'Probabilités et Variables Aléatoires',
        niveau: 5,
        titre: 'Recherche du paramètre $n$ maximal sous contrainte de probabilité',
        competences: ['Inéquation avec logarithme'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Un système possède $n$ composants en série (il fonctionne si tous fonctionnent), chacun ayant une fiabilité de $0{,}98$. Combien de composants au maximum peut-on mettre en série si la fiabilité globale doit rester $\\ge 0{,}85$ ?',
        correction: '$0{,}98^n \\ge 0{,}85 \\iff n \\ln(0{,}98) \\ge \\ln(0{,}85) \\iff n \\le \\frac{\\ln(0{,}85)}{\\ln(0{,}98)} \\approx 8{,}04$. Maximum $n = 8$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 's-ch9-pb1',
        titre: 'Chaîne de transmission binaire avec répétition',
        contexte: 'Un canal transmet $0$ ou $1$ avec une probabilité d’erreur $\\varepsilon = 0{,}1$ à chaque bit.',
        competences: ['Loi binomiale et règle de majorité'],
        questions: [
          {
            label: '1',
            enonce: 'Pour réduire les erreurs, on répète chaque bit $3$ fois et on décode à la majorité. Calculer la nouvelle probabilité d’erreur.',
            correction: 'Il y a erreur si $2$ ou $3$ bits sont inversés : $\\binom{3}{2}(0{,}1)^2(0{,}9) + (0{,}1)^3 = 0{,}027 + 0{,}001 = 0{,}028$ (divisée par plus de $3{,}5$ !).',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'En Lycée Pilote Sc. Exp., on combine fréquemment probabilité conditionnelle, suite $p_n$ et loi exponentielle avec paramètre inconnu à estimer.',
      techniquesAvancees: ['Optimisation du gain espéré d’un contrat en fonction d’un paramètre $k$'],
      exercices: [
        {
          id: 's-ch9-lp1',
          section: 'sciences',
          chapterId: 's-ch9',
          chapterTitle: 'Probabilités et Variables Aléatoires',
          niveau: 5,
          titre: 'Espérance d’un nombre aléatoire de tirages',
          competences: ['Conditionnement complet sur $N$'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'On tire une boule dans une urne contenant $n$ boules numérotées $1, \\dots, n$ jusqu’à obtenir $1$, avec un maximum de $3$ tirages avec remise. Calculer l’espérance du gain si l’on gagne $n$ dinars en cas de succès au $1$er coup, $n/2$ au $2$e, $0$ sinon.',
          correction: '$E(G) = n\\cdot\\frac{1}{n} + \\frac{n}{2}\\cdot\\left(1-\\frac{1}{n}\\right)\\frac{1}{n} = 1 + \\frac{n-1}{2n}$.',
        },
      ],
      problemeTransversal: {
        id: 's-ch9-lp-pb',
        titre: 'Couplage loi exponentielle et probabilités conditionnelles',
        contexte: 'Un capteur a deux modes de fabrication $A$ ($70\\%$, suit $\\mathcal{E}(0{,}1)$) et $B$ ($30\\%$, suit $\\mathcal{E}(0{,}5)$).',
        competences: ['Probabilités totales avec loi continue', 'Bayes'],
        questions: [
          {
            label: '1',
            enonce: 'Calculer la probabilité qu’un capteur dure plus de $4$ ans, puis la probabilité qu’il vienne de $A$ sachant qu’il a duré plus de $4$ ans.',
            correction: '$P(T > 4) = 0{,}7 e^{-0{,}4} + 0{,}3 e^{-2} \\approx 0{,}510$. $P_{T>4}(A) = \\frac{0{,}7 e^{-0{,}4}}{0{,}510} \\approx 0{,}92$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'Identifier clairement l’expérience, construire l’arbre pondéré, puis repérer s’il s’agit d’une loi binomiale ou exponentielle.',
      formulesEssentielles: [
        { nom: 'Bayes', formule: 'P_B(A) = \\frac{P(A)P_A(B)}{P(B)}', condition: 'P(B)>0' },
      ],
      theoremesAConnaitre: ['Probabilités totales', 'Loi binomiale', 'Loi exponentielle'],
      methodesARetenir: ['Passer à $1 - P(X=0)$ pour « au moins un ».'],
      piegesClassiques: ['Confondre $P_A(B)$ et $P_B(A)$.'],
      competencesChecklist: ['Arbre pondéré', 'Calcul de $E(X), V(X)$', 'Loi exponentielle'],
      exercicesVerification: [
        { question: 'Si $P(A)=0{,}4$ et $P_A(B)=0{,}5$, que vaut $P(A \\cap B)$ ?', reponse: '$0{,}4 \\times 0{,}5 = 0{,}2$.' },
      ],
    },
  },
  {
    id: 's-ch10',
    numero: 10,
    section: 'sciences',
    trimestre: '3ème Trimestre',
    domaine: 'Probabilités & Statistique',
    titre: 'Statistique à Deux Variables',
    sousTitre: 'Nuage de points, point moyen, covariance, corrélation linéaire, droites de régression et ajustements non affines',
    differenceProgramme:
      'Chapitre majeur de la Section Sciences Expérimentales (3 à 4 points fréquents au Bac Sc. Exp.), souvent appliqué à des données biologiques, chimiques ou démographiques nécessitant un changement de variable logarithmique $z = \\ln y$.',
    introduction: {
      presentation:
        'La statistique à deux variables permet de quantifier le lien entre deux grandeurs mesurées simultanément sur $n$ individus, d’en mesurer la force (coefficient de corrélation $r$) et d’établir une équation de prévision (droite des moindres carrés ou ajustement exponentiel).',
      importance:
        'Quasiment présent à chaque session du Baccalauréat Sciences Expérimentales (souvent en 1er ou 3ème exercice, sur 3 à 4 points faciles à sécuriser avec méthode).',
      objectifs: [
        'Représenter un nuage de points et placer le point moyen $G(\\bar{x}, \\bar{y})$.',
        'Calculer variances $V(X), V(Y)$, covariance $\\mathrm{Cov}(X, Y)$ et coefficient de corrélation $r$.',
        'Déterminer l’équation de la droite de régression de $y$ en $x$ (et de $x$ en $y$).',
        'Réaliser un ajustement exponentiel $y = k e^{ax}$ ou puissance $y = k x^a$ par changement de variable $Z = \\ln Y$.',
      ],
      competences: [
        'Interpréter $|r|$ proche de $1$ pour justifier un ajustement affine.',
        'Estimer une valeur future sans oublier d’inverser le changement de variable ($y = e^z$).',
      ],
      prerequis: ['Statistique à 1 variable', 'Fonctions $\\ln$ et $\\exp$'],
    },
    cours: [
      {
        type: 'Formule',
        titre: 'Paramètres d’une série statistique double $(x_i, y_i)_{1\\le i\\le n}$',
        enonce:
          '- Moyennes : $\\bar{x} = \\frac{1}{n}\\sum x_i$, $\\bar{y} = \\frac{1}{n}\\sum y_i$.\n- Variances : $V(X) = \\frac{1}{n}\\sum x_i^2 - \\bar{x}^2$, $V(Y) = \\frac{1}{n}\\sum y_i^2 - \\bar{y}^2$.\n- Covariance : $\\mathrm{Cov}(X, Y) = \\frac{1}{n}\\sum x_i y_i - \\bar{x}\\bar{y}$.\n- Corrélation : $r = \\frac{\\mathrm{Cov}(X, Y)}{\\sqrt{V(X)V(Y)}} \\in [-1, 1]$.\n- Droite de régression de $y$ en $x$ : $y = a x + b$ avec $a = \\frac{\\mathrm{Cov}(X, Y)}{V(X)}$ et $b = \\bar{y} - a\\bar{x}$.\n- Droite de régression de $x$ en $y$ : $x = a’ y + b’$ avec $a’ = \\frac{\\mathrm{Cov}(X, Y)}{V(Y)}$ et $b’ = \\bar{x} - a’\\bar{y}$.',
        signification: 'On vérifie toujours que $a \\cdot a’ = r^2$ !',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Si les points du nuage s’alignent presque sur une droite, $|r|$ est proche de $1$ (par ex. $0{,}98$) : un modèle affine est pertinent. Si les points suivent une courbe exponentielle, on prend le logarithme $\\ln(y_i)$ pour « redresser » la courbe en une droite !',
      explicationRigoureuse:
        'La droite de régression de $y$ en $x$ passe toujours par $G(\\bar{x}, \\bar{y})$ et minimise la somme des carrés des erreurs verticales.',
      interpretationGraphique:
        'Voir la simulation interactive ci-dessous montrant l’unicité du minimum de la somme des carrés des résidus au point de pente optimale $a = \\frac{\\mathrm{Cov}(X,Y)}{V(X)}$.',
      exempleConcret:
        'Croissance bactérienne : si $Z = \\ln Y$ est ajusté par $z = 0{,}35 x + 1{,}2$, alors $y = e^{1{,}2} e^{0{,}35 x} \\approx 3{,}32 e^{0{,}35 x}$.',
      contreExemple:
        'Pour estimer $y$ connaissant $x$, on utilise la droite de $y$ en $x$ ; pour estimer $x$ connaissant $y$, on utilise la droite de $x$ en $y$ (ou l’énoncé précise laquelle utiliser).',
      diagramId: 'stat-regression',
    },
    methodes: [
      {
        titre: 'Ajustement non linéaire par changement de variable $Z = \\ln Y$',
        quandUtiliser: 'Quand l’énoncé indique qu’un nuage a une allure exponentielle et propose $z_i = \\ln(y_i)$.',
        pourquoiCaMarche: 'Le logarithme transforme $y = k e^{\\alpha x}$ en $\\ln y = \\alpha x + \\ln k$, qui est linéaire en $x$ !',
        reconnaissance: 'Tableau avec une 3ème ligne $z_i = \\ln(y_i)$.',
        etapes: [
          'Calculer les $z_i = \\ln(y_i)$ (avec la précision demandée, souvent $10^{-2}$ ou $10^{-3}$).',
          'Calculer $r(X, Z)$ et la droite de régression $z = a x + b$ de $z$ en $x$.',
          'Revenir à $y$ : $y = e^{ax + b} = e^b \\cdot (e^a)^x$.',
        ],
        erreursAEviter: ['Oublier de revenir à $y = e^z$ lors de l’estimation finale !'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Ajustement affine et estimation',
        enonce:
          'On donne le tableau $(x_i, y_i)$ pour $i=1\\dots 5$ : $(1, 3)$, $(2, 5)$, $(3, 6)$, $(4, 9)$, $(5, 12)$.\n1. Calculer $\\bar{x}, \\bar{y}, V(X), V(Y), \\mathrm{Cov}(X, Y)$ et $r$.\n2. Écrire la droite de régression de $y$ en $x$ et estimer $y$ pour $x = 7$.',
        correction:
          '1. $\\bar{x} = 3$, $\\bar{y} = \\frac{3+5+6+9+12}{5} = 7$.\n$V(X) = \\frac{1+4+9+16+25}{5} - 9 = 11 - 9 = 2$.\n$V(Y) = \\frac{9+25+36+81+144}{5} - 49 = 59 - 49 = 10$.\n$\\frac{1}{5}\\sum x_i y_i = \\frac{3+10+18+36+60}{5} = \\frac{127}{5} = 25{,}4$. Donc $\\mathrm{Cov}(X, Y) = 25{,}4 - 3\\times 7 = 4{,}4$.\n$r = \\frac{4{,}4}{\\sqrt{2\\times 10}} = \\frac{4{,}4}{\\sqrt{20}} \\approx 0{,}984$ (forte corrélation positive !).\n2. $a = \\frac{4{,}4}{2} = 2{,}2$, $b = 7 - 2{,}2\\times 3 = 0{,}4$. Droite : $y = 2{,}2 x + 0{,}4$. Pour $x=7$, $y \\approx 2{,}2(7) + 0{,}4 = 15{,}8$.',
      },
    ],
    exercices: [
      {
        id: 's-ch10-ex1',
        section: 'sciences',
        chapterId: 's-ch10',
        chapterTitle: 'Statistique à Deux Variables',
        niveau: 1,
        titre: 'Point moyen et droite passant par $G$',
        competences: ['Vérifier qu’une droite passe par $G(\\bar{x}, \\bar{y})$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Une série double a pour point moyen $G(4, 10)$, $V(X) = 2{,}5$ et $\\mathrm{Cov}(X, Y) = -5$. Donner l’équation de la droite de régression de $y$ en $x$.',
        correction: '$a = \\frac{-5}{2{,}5} = -2$, $b = 10 - (-2)(4) = 18$, donc $y = -2x + 18$.',
      },
      {
        id: 's-ch10-ex2',
        section: 'sciences',
        chapterId: 's-ch10',
        chapterTitle: 'Statistique à Deux Variables',
        niveau: 2,
        titre: 'Calcul de $r$ à partir des deux droites de régression',
        competences: ['Utiliser $r^2 = a \\cdot a’$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Les deux droites de régression d’une série sont $y = 0{,}8 x + 2$ et $x = 1{,}05 y - 1$. Calculer $r$ et le point moyen $G$.',
        correction:
          'Comme $a = 0{,}8 > 0$ et $a’ = 1{,}05 > 0$, $r = +\\sqrt{0{,}8 \\times 1{,}05} = \\sqrt{0{,}84} \\approx 0{,}917$.\n$G$ est à l’intersection des deux droites : $x = 1{,}05(0{,}8x+2) - 1 = 0{,}84x + 1{,}1 \\implies 0{,}16x = 1{,}1 \\implies \\bar{x} = 6{,}875$ et $\\bar{y} = 7{,}5$.',
      },
      {
        id: 's-ch10-ex3',
        section: 'sciences',
        chapterId: 's-ch10',
        chapterTitle: 'Statistique à Deux Variables',
        niveau: 3,
        titre: 'Ajustement exponentiel en biologie',
        competences: ['Effectuer le changement $z = \\ln y$'],
        typeRaisonnement: 'Synthèse & Modélisation',
        formatExamen: 'Baccalauréat',
        enonce: 'Soit $z_i = \\ln(y_i)$ tel que la droite de régression de $z$ en $x$ est $z = 0{,}2 x + 1{,}5$. Exprimer $y$ en fonction de $x$ et trouver $x$ pour que $y$ dépasse $100$.',
        correction: '$y = e^{0{,}2 x + 1{,}5}$. $y > 100 \\iff 0{,}2 x + 1{,}5 > \\ln(100) \\approx 4{,}605 \\iff x > \\frac{3{,}105}{0{,}2} \\approx 15{,}53$.',
      },
      {
        id: 's-ch10-ex4',
        section: 'sciences',
        chapterId: 's-ch10',
        chapterTitle: 'Statistique à Deux Variables',
        niveau: 4,
        titre: 'Changement de variable hyperbolique $z = \\frac{1}{y}$',
        competences: ['Linéariser une relation rationnelle'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de synthèse',
        enonce: 'Une relation entre $x$ et $y$ conduit à poser $z = \\frac{1}{y}$, donnant $z = 0{,}05 x + 0{,}2$. Exprimer $y$ en fonction de $x$ et déterminer $\\lim_{x\\to+\\infty} y$.',
        correction: '$y = \\frac{1}{0{,}05 x + 0{,}2} = \\frac{20}{x + 4}$, donc $\\lim_{x\\to+\\infty} y = 0$.',
      },
      {
        id: 's-ch10-ex5',
        section: 'sciences',
        chapterId: 's-ch10',
        chapterTitle: 'Statistique à Deux Variables',
        niveau: 5,
        titre: 'Effet d’un changement d’échelle affine sur $r$ et $a$',
        competences: ['Propriétés d’invariance de la corrélation'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'On pose $X’ = 2X + 3$ et $Y’ = -5Y + 1$. Comment sont modifiés $\\mathrm{Cov}(X,Y)$ et le coefficient de corrélation $r$ ?',
        correction:
          '$\\mathrm{Cov}(X’, Y’) = 2\\times(-5)\\mathrm{Cov}(X, Y) = -10\\mathrm{Cov}(X, Y)$, et $\\sigma_{X’} = 2\\sigma_X$, $\\sigma_{Y’} = 5\\sigma_Y$. Donc $r(X’, Y’) = \\frac{-10\\mathrm{Cov}(X,Y)}{10\\sigma_X\\sigma_Y} = -r(X, Y)$ : $|r|$ est invariant par transformation affine !',
      },
    ],
    problemesApprofondis: [
      {
        id: 's-ch10-pb1',
        titre: 'Ajustement puissance $y = k x^\\alpha$ (loi allométrique)',
        contexte: 'On pose $u_i = \\ln(x_i)$ et $v_i = \\ln(y_i)$. La régression de $v$ en $u$ donne $v = 1{,}5 u - 0{,}7$.',
        competences: ['Double transformation logarithmique'],
        questions: [
          {
            label: '1',
            enonce: 'Exprimer $y$ en fonction de $x$ sous la forme $k x^\\alpha$.',
            correction: '$\\ln y = 1{,}5\\ln x - 0{,}7 = \\ln(x^{1{,}5}) - 0{,}7 \\implies y = e^{-0{,}7} x^{1{,}5} \\approx 0{,}497 x^{3/2}$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes Sc. Exp. vérifient la maîtrise théorique du point moyen, l’invariance de $|r|$ et les doubles transformations logarithmiques.',
      techniquesAvancees: ['Démonstration de $r^2 = a \\cdot a’$ et interprétation géométrique de l’angle entre les deux droites de régression'],
      exercices: [
        {
          id: 's-ch10-lp1',
          section: 'sciences',
          chapterId: 's-ch10',
          chapterTitle: 'Statistique à Deux Variables',
          niveau: 5,
          titre: 'Angle entre les deux droites de régression',
          competences: ['Interpréter $a \\cdot a’ = r^2$'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Montrer que les deux droites de régression $D_{y/x}$ et $D_{x/y}$ sont confondues si et seulement si $|r| = 1$.',
          correction:
            'Les deux droites passent par $G$. Le coefficient directeur de $D_{y/x}$ est $a$, et celui de $D_{x/y}$ (écrite sous la forme $y = \\frac{1}{a’}x + \\dots$) est $\\frac{1}{a’}$. Elles sont confondues ssi $a = \\frac{1}{a’} \\iff a\\cdot a’ = 1 \\iff r^2 = 1 \\iff |r| = 1$.',
        },
      ],
      problemeTransversal: {
        id: 's-ch10-lp-pb',
        titre: 'Statistique et suite géométrique d’observations',
        contexte: 'On observe $(x_i, y_i)$ où $x_i = i$ ($i=1\\dots n$) et $y_i = 2^i$.',
        competences: ['Calcul exact de corrélation après passage au logarithme'],
        questions: [
          {
            label: '1',
            enonce: 'Que vaut le coefficient de corrélation entre $X$ et $Z = \\ln Y$ ?',
            correction: '$z_i = i\\ln 2 = (\\ln 2) x_i$ : les points $(x_i, z_i)$ sont exactement alignés sur la droite $z = (\\ln 2)x$, donc $r(X, Z) = 1$ exactement !',
          },
        ],
      },
    },
    synthese: {
      resume: 'La covariance mesure la co-variation, $r$ mesure la qualité de l’alignement, et les changements de variable ramènent exponentielle et puissance à une droite.',
      formulesEssentielles: [
        { nom: 'Droite y en x', formule: 'y = ax + b,\\quad a = \\frac{\\mathrm{Cov}(X,Y)}{V(X)}', condition: 'b = \\bar{y} - a\\bar{x}' },
        { nom: 'Corrélation', formule: 'r = \\frac{\\mathrm{Cov}(X,Y)}{\\sigma_X\\sigma_Y}', condition: 'r^2 = a\\cdot a’' },
      ],
      theoremesAConnaitre: ['Passage par $G(\\bar{x}, \\bar{y})$', 'Linéarisation par $\\ln$'],
      methodesARetenir: ['Toujours vérifier la cohérence du signe de $a$, $a’$, $\\mathrm{Cov}$ et $r$ (tous de même signe !).'],
      piegesClassiques: ['Oublier de soustraire $\\bar{x}\\bar{y}$ dans la formule de la covariance.'],
      competencesChecklist: ['Calculer $V(X), \\mathrm{Cov}, r$', 'Réussir un ajustement $z = \\ln y$'],
      exercicesVerification: [
        { question: 'Si $a = 0{,}6$ et $a’ = 1{,}5$, que vaut $|r|$ ?', reponse: '$\\sqrt{0{,}6 \\times 1{,}5} = \\sqrt{0{,}9} \\approx 0{,}949$.' },
      ],
    },
  },
];
