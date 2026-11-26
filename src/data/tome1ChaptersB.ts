import { ChapterData } from '../types/mathBook';

export const TOME1_CHAPTERS_B: ChapterData[] = [
  {
    id: 'm-ch6',
    numero: 6,
    section: 'math',
    trimestre: '2ème Trimestre',
    domaine: 'Analyse',
    titre: 'Équations Différentielles',
    sousTitre: 'Équations linéaires du 1er ordre $y’ = ay + b$, second membre $y’ = ay + f(x)$ et oscillateur harmonique $y’’ + \\omega^2 y = 0$',
    introduction: {
      presentation:
        'Les équations différentielles relient une fonction inconnue à ses dérivées successives. Elles modélisent l’évolution des systèmes physiques, chimiques et biologiques, et constituent un lien privilégié avec l’exponentielle et les fonctions trigonométriques.',
      importance:
        'Régulièrement posées au Baccalauréat en premier exercice ou intégrées en début de problème d’analyse pour déterminer la fonction $f$ étudiée ensuite.',
      objectifs: [
        'Résoudre $y’ = ay$ et $y’ = ay + b$ sur $\\mathbb{R}$.',
        'Résoudre une équation avec second membre $y’ + ay = g(x)$ à l’aide d’une solution particulière.',
        'Résoudre $y’’ + \\omega^2 y = 0$ avec conditions initiales $y(x_0)$ et $y’(x_0)$.',
      ],
      competences: [
        'Déterminer l’unique solution vérifiant une condition initiale.',
        'Effectuer un changement de fonction inconnue ($z = y - u_0$ ou $y = u e^{-ax}$).',
      ],
      prerequis: ['Dérivées et primitives de $e^{ax}$, $\\cos(\\omega x)$ et $\\sin(\\omega x)$'],
    },
    cours: [
      {
        type: 'Théorème',
        titre: 'Équations différentielles linéaires du premier ordre',
        hypotheses: '$a \\in \\mathbb{R}^*$, $b \\in \\mathbb{R}$.',
        enonce:
          '1. Les solutions sur $\\mathbb{R}$ de $y’ = ay$ sont les fonctions $y(x) = C e^{ax}$ ($C \\in \\mathbb{R}$).\n2. Les solutions sur $\\mathbb{R}$ de $y’ = ay + b$ sont les fonctions $y(x) = C e^{ax} - \\frac{b}{a}$ ($C \\in \\mathbb{R}$).\n3. Pour tout $(x_0, y_0) \\in \\mathbb{R}^2$, il existe une **unique** solution telle que $y(x_0) = y_0$.',
        demonstration:
          'Pour $y’ = ay$, posons $z(x) = y(x)e^{-ax}$. Alors $z’(x) = (y’(x) - a y(x))e^{-ax} = 0$, donc $z(x) = C$, soit $y(x) = C e^{ax}$. Pour $y’ = ay + b$, $y_p = -b/a$ est solution particulière et $y - y_p$ vérifie $(y - y_p)’ = a(y - y_p)$.',
      },
      {
        type: 'Théorème',
        titre: 'Équations $y’’ + \\omega^2 y = 0$ ($\\omega \\in \\mathbb{R}^*$)',
        enonce:
          'Les solutions sur $\\mathbb{R}$ de $y’’ + \\omega^2 y = 0$ sont les fonctions :\n$$y(x) = A \\cos(\\omega x) + B \\sin(\\omega x),\\qquad (A, B) \\in \\mathbb{R}^2$$\n(que l’on peut aussi écrire $y(x) = R\\cos(\\omega x - \\varphi)$ avec $R = \\sqrt{A^2+B^2}$). Pour tout $(x_0, y_0, y’_0)$, il existe une unique solution vérifiant $y(x_0)=y_0$ et $y’(x_0)=y’_0$.',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Dire que $y’ = ay$ signifie que la vitesse de croissance est proportionnelle à la quantité présente (intérêts composés, radioactivité). Dire que $y’’ = -\\omega^2 y$ signifie que l’accélération rappelle toujours vers l’équilibre, comme un ressort ou un pendule : cela crée une oscillation sinusoïdale.',
      explicationRigoureuse:
        'L’ensemble des solutions d’une équation différentielle linéaire homogène est un espace vectoriel (de dimension $1$ pour l’ordre $1$, de dimension $2$ pour l’ordre $2$).',
      interpretationGraphique:
        'Les courbes intégrales de $y’=ay+b$ forment une famille de courbes exponentielles asymptotes à la droite horizontale $y = -b/a$ (lorsque $a < 0$).',
      exempleConcret:
        'Une solution particulière de $y’ + 2y = 6$ est la constante $y_p = 3$, donc $y(x) = C e^{-2x} + 3$.',
      contreExemple:
        'Attention au signe : pour $y’’ - \\omega^2 y = 0$ (signe moins !), les solutions ne sont pas des sinus/cosinus mais des combinaisons $A e^{\\omega x} + B e^{-\\omega x}$.',
    },
    methodes: [
      {
        titre: 'Résoudre $y’ + ay = g(x)$ (second membre variable)',
        quandUtiliser: 'Quand le second membre dépend de $x$ (polynôme, $e^{kx}$, $\\cos$).',
        pourquoiCaMarche: 'Par linéarité, la solution générale est la somme d’une solution particulière $u$ et de la solution générale homogène.',
        reconnaissance: 'Équation du type $y’ - ay = P(x)e^{kx}$ avec recherche guidée d’une fonction $u$.',
        etapes: [
          'Vérifier que la fonction proposée $u$ (ou de la forme $P(x)e^{kx}$) est solution de $(E)$ en calculant $u’ - au$.',
          'Montrer que $y$ est solution de $(E) \\iff y - u$ est solution de l’équation homogène $(E_0) : z’ - az = 0$.',
          'Écrire $y(x) = C e^{ax} + u(x)$, puis ajuster $C$ avec la condition initiale.',
        ],
        erreursAEviter: ['Appliquer la condition initiale $y(0) = y_0$ à la constante $C$ sans tenir compte de $u(0)$ !'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Application directe',
        titre: 'Oscillateur avec condition initiale décalée',
        enonce: 'Résoudre $(E) : 4y’’ + \\pi^2 y = 0$ sachant que $y(1) = 2$ et $y’(1) = 0$.',
        correction:
          '$(E) \\iff y’’ + \\left(\\frac{\\pi}{2}\\right)^2 y = 0$, donc $\\omega = \\frac{\\pi}{2}$. Les solutions sont $y(x) = A\\cos\\left(\\frac{\\pi}{2}x\\right) + B\\sin\\left(\\frac{\\pi}{2}x\\right)$.\n$y’(x) = -\\frac{\\pi}{2}A\\sin\\left(\\frac{\\pi}{2}x\\right) + \\frac{\\pi}{2}B\\cos\\left(\\frac{\\pi}{2}x\\right)$.\nEn $x = 1$ : $y(1) = B = 2$ et $y’(1) = -\\frac{\\pi}{2}A = 0 \\implies A = 0$. Ainsi $y(x) = 2\\sin\\left(\\frac{\\pi}{2}x\\right)$.',
      },
      {
        categorie: 'Type Baccalauréat',
        titre: 'Second membre résonant $y’ - 2y = e^{2x}$',
        enonce: '1. Déterminer $a \\in \\mathbb{R}$ tel que $u(x) = a x e^{2x}$ soit solution de $(E) : y’ - 2y = e^{2x}$.\n2. Résoudre $(E)$ avec $y(0) = 3$.',
        correction:
          '1. $u’(x) = a(1 + 2x)e^{2x}$, donc $u’(x) - 2u(x) = a e^{2x} = e^{2x} \\iff a = 1$. Ainsi $u(x) = x e^{2x}$.\n2. $y$ solution de $(E) \\iff (y-u)’ - 2(y-u) = 0 \\iff y(x) = (x + C)e^{2x}$. Comme $y(0) = C = 3$, on obtient $y(x) = (x + 3)e^{2x}$.',
      },
    ],
    exercices: [
      {
        id: 'm-ch6-ex1',
        section: 'math',
        chapterId: 'm-ch6',
        chapterTitle: 'Équations Différentielles',
        niveau: 1,
        titre: 'Équation du premier ordre $2y’ + 3y = 6$',
        competences: ['Résoudre $y’ = ay + b$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Déterminer la solution de $2y’ + 3y = 6$ dont la courbe passe par $(0, 5)$.',
        correction: '$y’ = -\\frac{3}{2}y + 3$, donc $y(x) = C e^{-\\frac{3}{2}x} + 2$. Avec $y(0)=5$, $C=3$, soit $y(x) = 3e^{-\\frac{3}{2}x} + 2$.',
      },
      {
        id: 'm-ch6-ex2',
        section: 'math',
        chapterId: 'm-ch6',
        chapterTitle: 'Équations Différentielles',
        niveau: 2,
        titre: 'Équation avec condition intégrale',
        competences: ['Traduire une relation intégrale en équation différentielle'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Déterminer les fonctions dérivables $f$ sur $\\mathbb{R}$ telles que $\\forall x \\in \\mathbb{R},\\, f(x) = 2 + \\int_0^x f(t)\\,dt$.',
        correction: 'En posant $x = 0$, $f(0) = 2$. En dérivant les deux membres (valide car $f$ est dérivable donc continue), $f’(x) = f(x)$. D’où $f(x) = C e^x$, et $f(0) = 2 \\implies f(x) = 2e^x$.',
      },
      {
        id: 'm-ch6-ex3',
        section: 'math',
        chapterId: 'm-ch6',
        chapterTitle: 'Équations Différentielles',
        niveau: 3,
        titre: 'Équation différentielle de Bernoulli ($y’ + y = y^2$)',
        competences: ['Effectuer un changement de fonction inconnue $z = 1/y$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de synthèse',
        enonce: 'On cherche les fonctions $y$ ne s’annulant pas sur $\\mathbb{R}$ vérifiant $(E) : y’ + y = y^2$. Poser $z = \\frac{1}{y}$, trouver l’équation vérifiée par $z$, puis déterminer $y$ si $y(0) = \\frac{1}{2}$.',
        correction:
          '$z = \\frac{1}{y} \\implies z’ = -\\frac{y’}{y^2}$. En divisant $(E)$ par $-y^2$, on obtient $-\\frac{y’}{y^2} - \\frac{1}{y} = -1 \\iff z’ - z = -1$.\nLes solutions sont $z(x) = C e^x + 1$. Comme $y(0)=1/2$, $z(0)=2 \\implies C=1$, donc $z(x) = e^x + 1$, soit $y(x) = \\frac{1}{e^x + 1}$ (qui ne s’annule jamais sur $\\mathbb{R}$).',
      },
      {
        id: 'm-ch6-ex4',
        section: 'math',
        chapterId: 'm-ch6',
        chapterTitle: 'Équations Différentielles',
        niveau: 4,
        titre: 'Équation fonctionnelle et différentielle couplées',
        competences: ['Dériver par rapport à une variable auxiliaire'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Lycée Pilote',
        enonce: 'Déterminer les fonctions dérivables $f : \\mathbb{R} \\to \\mathbb{R}$ telles que $\\forall (x,y) \\in \\mathbb{R}^2,\\, f(x+y) = f(x)e^y + f(y)e^x$.',
        correction:
          'Pour $x=y=0$, $f(0) = 2f(0) \\implies f(0)=0$. Fixons $y$ et dérivons par rapport à $x$ : $f’(x+y) = f’(x)e^y + f(y)e^x$. En $x=0$, $f’(y) = f’(0)e^y + f(y)$. Posons $a = f’(0)$ : $f$ vérifie $f’(y) - f(y) = a e^y$. Comme $u(y) = a y e^y$ est solution particulière, $f(y) = (a y + C)e^y$. Avec $f(0)=0$, $C=0$, donc $f(x) = a x e^x$ ($a \\in \\mathbb{R}$). Réciproquement, cette fonction vérifie bien l’équation.',
      },
      {
        id: 'm-ch6-ex5',
        section: 'math',
        chapterId: 'm-ch6',
        chapterTitle: 'Équations Différentielles',
        niveau: 5,
        titre: 'Équation $y’’ + y = 0$ et orthogonalité des solutions',
        competences: ['Invariance d’une quantité conservée (énergie)'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Sans utiliser la formule générale, montrer que si $y$ est deux fois dérivable et $y’’ + \\omega^2 y = 0$ avec $y(0)=0$ et $y’(0)=0$, alors $y = 0$ sur $\\mathbb{R}$. En déduire l’unicité du problème de Cauchy.',
        correction:
          'Considérons l’énergie $E(x) = (y’(x))^2 + \\omega^2 (y(x))^2$. $E$ est dérivable et $E’(x) = 2y’(x)y’’(x) + 2\\omega^2 y(x)y’(x) = 2y’(x)(y’’(x) + \\omega^2 y(x)) = 0$. Donc $E$ est constante. Comme $E(0) = 0$, $\\forall x \\in \\mathbb{R},\\, (y’(x))^2 + \\omega^2(y(x))^2 = 0$, ce qui impose $y(x) = 0$. Par linéarité, la différence de deux solutions ayant mêmes conditions initiales est nulle.',
      },
    ],
    problemesApprofondis: [
      {
        id: 'm-ch6-pb1',
        titre: 'Équation différentielle à retard et raccordement $\\mathcal{C}^1$',
        contexte: 'On cherche à raccorder deux solutions sur $]-\\infty, 0]$ et $[0, +\\infty[$ pour modéliser un amortissement.',
        competences: ['Résolution de $y’+ay=g(x)$', 'Raccordement continu et dérivable'],
        questions: [
          {
            label: '1',
            enonce: 'Résoudre $(E_1) : y’ + y = e^{-x}$ sur $[0, +\\infty[$ avec $y(0) = 1$.',
            correction: 'Solution particulière $x e^{-x}$, d’où $y(x) = (x + C)e^{-x}$. $y(0)=1 \\implies C=1$, donc $f(x) = (x+1)e^{-x}$.',
          },
          {
            label: '2',
            enonce: 'Déterminer la solution de $(E_2) : y’’ + \\omega^2 y = 0$ sur $]-\\infty, 0]$ qui se raccorde de façon $\\mathcal{C}^1$ en $0$ avec $f$.',
            correction: 'On a $f(0) = 1$ et $f’(0) = (1 - x)e^{-x}|_{x=0} = 0$ ! En effet $(x+1)e^{-x}$ a pour dérivée $-x e^{-x}$ qui vaut $0$ en $0$. Pour $g(x) = A\\cos(\\omega x) + B\\sin(\\omega x)$, $g(0)=A=1$ et $g’(0) = \\omega B = 0 \\implies B=0$. Donc $g(x) = \\cos(\\omega x)$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes testent la capacité à résoudre des équations non standards par changement d’inconnue ($z = 1/y$, $z = y e^{ax}$, $z(x) = f(-x)$) et à démontrer l’unicité par invariant énergétique.',
      techniquesAvancees: ['Méthode de variation de la constante déguisée', 'Invariant $y’^2 + \\omega^2 y^2 = \\text{cste}$'],
      exercices: [
        {
          id: 'm-ch6-lp1',
          section: 'math',
          chapterId: 'm-ch6',
          chapterTitle: 'Équations Différentielles',
          niveau: 5,
          titre: 'Équation différentielle à symétrie $f’(x) = f(-x)$',
          competences: ['Passer au second ordre par dérivation'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Déterminer toutes les fonctions dérivables $f : \\mathbb{R} \\to \\mathbb{R}$ vérifiant $\\forall x \\in \\mathbb{R},\\, f’(x) = f(-x)$ et $f(0) = 1$.',
          correction:
            'Comme $f$ est dérivable et $f’(x) = f(-x)$, $f’$ est aussi dérivable et $f’’(x) = -f’(-x) = -f(x)$, soit $f’’ + f = 0$.\nLes solutions sont $f(x) = A\\cos x + B\\sin x$. Comme $f(0)=1$, $A=1$. De plus $f’(0) = f(0) = 1$, donc $B = 1$. Ainsi $f(x) = \\cos x + \\sin x$. On vérifie réciproquement : $f’(x) = -\\sin x + \\cos x = \\cos(-x) + \\sin(-x) = f(-x)$.',
        },
      ],
      problemeTransversal: {
        id: 'm-ch6-lp-pb',
        titre: 'Équation différentielle et suite récurrente (méthode d’Euler)',
        contexte: 'On considère $f’(x) = f(x) + 1$ avec $f(0) = 0$, et l’approximation $y_{k+1} = y_k + \\frac{1}{n}(y_k + 1)$ avec $y_0 = 0$.',
        competences: ['Suite arithmético-géométrique', 'Limite $(1 + 1/n)^n \\to e$'],
        questions: [
          {
            label: '1',
            enonce: 'Calculer $f(1)$ exactement, puis exprimer $y_n$ en fonction de $n$.',
            correction: '$f(x) = e^x - 1$, donc $f(1) = e - 1$. D’autre part $y_{k+1} + 1 = (1 + \\frac{1}{n})(y_k + 1)$, donc $y_n + 1 = (1 + \\frac{1}{n})^n (y_0 + 1) = (1 + \\frac{1}{n})^n$, soit $y_n = (1 + \\frac{1}{n})^n - 1$.',
          },
          {
            label: '2',
            enonce: 'Montrer que $\\lim_{n\\to+\\infty} y_n = f(1)$.',
            correction: '$\\ln((1 + 1/n)^n) = n\\ln(1 + 1/n) = \\frac{\\ln(1+1/n)}{1/n} \\to 1$, donc $y_n \\to e - 1 = f(1)$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'Trois équations canoniques structurent le programme : $y’=ay$, $y’=ay+b$ et $y’’+\\omega^2 y = 0$, enrichies par les changements de fonction inconnue.',
      formulesEssentielles: [
        { nom: '1er ordre affine', formule: 'y(x) = C e^{ax} - \\frac{b}{a}', condition: 'y’ = ay + b,\\; a \\ne 0' },
        { nom: '2nd ordre harmonique', formule: 'y(x) = A\\cos(\\omega x) + B\\sin(\\omega x)', condition: 'y’’ + \\omega^2 y = 0,\\; \\omega \\ne 0' },
      ],
      theoremesAConnaitre: ['Existence et unicité sous condition initiale (problème de Cauchy)'],
      methodesARetenir: ['Pour $y’+ay=g(x)$, toujours soustraire une solution particulière pour revenir à l’équation homogène.'],
      piegesClassiques: ['Confondre $y’ + ay = 0$ (solution $Ce^{-ax}$) et $y’ - ay = 0$ (solution $Ce^{ax}$).'],
      competencesChecklist: ['Résoudre $y’=ay+b$', 'Résoudre $y’’+\\omega^2 y=0$ avec $y(x_0), y’(x_0)$'],
      exercicesVerification: [
        { question: 'Résoudre $y’’ + 9y = 0$ avec $y(0) = 1$ et $y’(0) = 6$.', reponse: '$y(x) = \\cos(3x) + 2\\sin(3x)$.' },
      ],
    },
  },
  {
    id: 'm-ch7',
    numero: 7,
    section: 'math',
    trimestre: '1er Trimestre',
    domaine: 'Algèbre & Arithmétique',
    titre: 'Nombres Complexes et Équations dans $\\mathbb{C}$',
    sousTitre: 'Formes exponentielle et trigonométrique, Moivre, Euler, racines $n$-ièmes et géométrie complexe',
    introduction: {
      presentation:
        'Les nombres complexes offrent un pont algébrique incomparable vers la géométrie plane. En Section Mathématiques, l’étude inclut les racines $n$-ièmes d’un complexe quelconque, la résolution d’équations de degré $\\ge 2$ à coefficients complexes, et la caractérisation métrique et angulaire des figures.',
      importance:
        'Incontournable au Bac Math : l’exercice de complexes (4 à 5 points) sert très souvent de tremplin direct vers les similitudes planes ou les isométries.',
      objectifs: [
        'Passer avec aisance entre forme algébrique, trigonométrique et exponentielle.',
        'Appliquer les formules de Moivre et d’Euler (linéarisation).',
        'Déterminer les racines $n$-ièmes de l’unité et d’un complexe $a \\in \\mathbb{C}^*$.',
        'Résoudre toute équation du second degré dans $\\mathbb{C}$ (à coefficients réels ou complexes) et factoriser un polynôme de degré 3.',
        'Traduire alignement, orthogonalité, triangle équilatéral et cocyclicité en termes complexes.',
      ],
      competences: [
        'Calculer les racines carrées algébriques d’un complexe non réel.',
        'Utiliser la méthode de l’angle moitié sur $1 \\pm e^{i\\theta}$ et $e^{i\\alpha} \\pm e^{i\\beta}$.',
      ],
      prerequis: ['Trigonométrie de 3ème année', 'Vecteurs et angles orientés'],
    },
    cours: [
      {
        type: 'Formule',
        titre: 'Formules de Moivre et d’Euler',
        enonce:
          '- **Moivre** : $\\forall \\theta \\in \\mathbb{R},\\, \\forall n \\in \\mathbb{Z},\\quad (\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$.\n- **Euler** : $\\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}$ et $\\sin\\theta = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}$.',
      },
      {
        type: 'Théorème',
        titre: 'Racines $n$-ièmes d’un nombre complexe ($n \\ge 2$)',
        hypotheses: '$a = r e^{i\\alpha} \\in \\mathbb{C}^*$ ($r > 0$), $n \\in \\mathbb{N}^*$.',
        enonce:
          'L’équation $z^n = a$ admet exactement $n$ solutions distinctes dans $\\mathbb{C}$ :\n$$z_k = \\sqrt[n]{r}\\, e^{i\\left(\\frac{\\alpha}{n} + \\frac{2k\\pi}{n}\\right)},\\qquad k \\in \\{0, 1, \\dots, n-1\\}$$\nLes points images $M_k$ forment un **polygone régulier à $n$ côtés** inscrit dans le cercle de centre $O$ et de rayon $\\sqrt[n]{r}$. La somme des $n$ racines est nulle.',
      },
      {
        type: 'Propriété',
        titre: 'Dictionnaire géométrique complexe',
        enonce:
          'Pour $A(z_A), B(z_B), C(z_C), D(z_D)$ distincts :\n- $AB = |z_B - z_A|$ et $(\\vec{u}, \\overrightarrow{AB}) \\equiv \\arg(z_B - z_A)\\,[2\\pi]$.\n- $(\\overrightarrow{AB}, \\overrightarrow{CD}) \\equiv \\arg\\left(\\frac{z_D - z_C}{z_B - z_A}\\right)\\,[2\\pi]$.\n- $A, B, C$ alignés $\\iff \\frac{z_C - z_A}{z_B - z_A} \\in \\mathbb{R}$.\n- $(AB) \\perp (AC) \\iff \\frac{z_C - z_A}{z_B - z_A} \\in i\\mathbb{R}^*$.\n- $ABC$ équilatéral direct $\\iff \\frac{z_C - z_A}{z_B - z_A} = e^{i\\pi/3}$ (ou $z_A + j z_B + j^2 z_C = 0$).',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Multiplier un nombre complexe par $e^{i\\theta}$, c’est simplement faire tourner son vecteur d’un angle $\\theta$ autour de l’origine sans changer sa longueur. Extraire une racine $n$-ième, c’est diviser l’angle par $n$ — mais comme un tour complet fait $2\\pi$, $2\\pi + \\alpha$ divisé par $n$ donne de nouveaux angles réguliers !',
      explicationRigoureuse:
        'Le groupe des racines $n$-ièmes de l’unité $\\mathbb{U}_n = \\{e^{2ik\\pi/n} \\mid 0 \\le k < n\\}$ est un sous-groupe cyclique d’ordre $n$ du cercle unité.',
      interpretationGraphique:
        'Les $n$ racines de $z^n = a$ se répartissent à intervalles angulaires égaux de $\\frac{2\\pi}{n}$ sur un même cercle centré en $O$.',
      exempleConcret:
        'Si $j = e^{2i\\pi/3} = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$, alors $j^3 = 1$ et $1 + j + j^2 = 0$.',
      contreExemple:
        'Attention : si $z = -2 e^{i\\pi/4}$, son module n’est pas $-2$ et son argument n’est pas $\\pi/4$ ! Il faut écrire $-2 = 2 e^{i\\pi}$, donc $z = 2 e^{i 5\\pi/4}$.',
      diagramId: 'complexes-plane',
    },
    methodes: [
      {
        titre: 'Calculer les racines carrées algébriques d’un complexe $w = a + ib$',
        quandUtiliser: 'Pour résoudre $a z^2 + b z + c = 0$ lorsque le discriminant $\\Delta = a + ib$ n’est pas réel.',
        pourquoiCaMarche: 'On cherche $z = x + iy$ tel que $z^2 = a + ib$, en ajoutant l’égalité des modules $x^2 + y^2 = \\sqrt{a^2+b^2}$ qui rend le système linéaire en $x^2$ et $y^2$.',
        reconnaissance: '$\\Delta$ possède une partie imaginaire non nulle.',
        etapes: [
          'Écrire les trois relations : $x^2 - y^2 = a$, $x^2 + y^2 = \\sqrt{a^2+b^2}$ et $2xy = b$.',
          'Additionner les deux premières pour obtenir $x^2$, soustraire pour obtenir $y^2$.',
          'Utiliser le signe de $b = 2xy$ pour apparier correctement les signes de $x$ et $y$.',
        ],
        erreursAEviter: ['Oublier la condition $2xy = b$ et donner 4 couples $(x,y)$ au lieu de 2 racines opposées !'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Application directe',
        titre: 'Équation du second degré à discriminant complexe',
        enonce: 'Résoudre dans $\\mathbb{C}$ : $z^2 - (3 + 2i)z + 1 + 3i = 0$.',
        correction:
          '$\\Delta = (3+2i)^2 - 4(1+3i) = 9 + 12i - 4 - 4 - 12i = 1$ (ici réel ! Prenons un autre exemple si $\\Delta$ complexe : vérifions ici $\\Delta = 1$, donc $z_1 = \\frac{3+2i-1}{2} = 1+i$ et $z_2 = \\frac{3+2i+1}{2} = 2+i$. Vérification : $(1+i)(2+i) = 2+3i-1 = 1+3i$, exact !).\nVariation à discriminant complexe : pour $z^2 - (2+i)z + 3 + i = 0$, $\\Delta = (2+i)^2 - 4(3+i) = 3 + 4i - 12 - 4i = -9 = (3i)^2$.\nEt pour $z^2 - 3z + 3 - i = 0$, $\\Delta = 9 - 4(3-i) = -3 + 4i$. On cherche $\\delta = x + iy$ tel que $\\delta^2 = -3 + 4i$ : $x^2 - y^2 = -3$, $x^2 + y^2 = \\sqrt{9+16} = 5$, $2xy = 4 > 0$. D’où $2x^2 = 2 \\implies x = \\pm 1$ et $2y^2 = 8 \\implies y = \\pm 2$. Comme $xy > 0$, $\\delta = 1 + 2i$ ou $-1-2i$. Les solutions sont $z_1 = \\frac{3 + 1 + 2i}{2} = 2 + i$ et $z_2 = \\frac{3 - 1 - 2i}{2} = 1 - i$.',
      },
      {
        categorie: 'Type Baccalauréat',
        titre: 'Factorisation de l’angle moitié et racines $n$-ièmes',
        enonce: 'Résoudre dans $\\mathbb{C}$ l’équation $(z - 1)^5 = (z + 1)^5$.',
        correction:
          '$z = -1$ n’est pas solution car $(-2)^5 \\ne 0$. L’équation équivaut à $\\left(\\frac{z-1}{z+1}\\right)^5 = 1$.\nDonc $\\frac{z-1}{z+1} = e^{i\\frac{2k\\pi}{5}}$ pour $k \\in \\{0, 1, 2, 3, 4\\}$.\nLe cas $k=0$ donne $z-1 = z+1$, impossible. Il reste donc 4 solutions pour $k \\in \\{1, 2, 3, 4\\}$ :\n$z - 1 = e^{i\\theta_k}(z + 1) \\implies z(1 - e^{i\\theta_k}) = 1 + e^{i\\theta_k}$ avec $\\theta_k = \\frac{2k\\pi}{5}$.\nPar l’angle moitié :\n$$z_k = \\frac{1 + e^{i\\theta_k}}{1 - e^{i\\theta_k}} = \\frac{2\\cos(\\theta_k/2)e^{i\\theta_k/2}}{-2i\\sin(\\theta_k/2)e^{i\\theta_k/2}} = i\\,\\cot\\left(\\frac{k\\pi}{5}\\right),\\quad k \\in \\{1, 2, 3, 4\\}$$',
      },
    ],
    exercices: [
      {
        id: 'm-ch7-ex1',
        section: 'math',
        chapterId: 'm-ch7',
        chapterTitle: 'Nombres Complexes et Équations dans C',
        niveau: 1,
        titre: 'Linéarisation trigonométrique par Euler',
        competences: ['Utiliser les formules d’Euler et le binôme de Newton'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Linéariser $\\cos^3 x \\sin x$ et en déduire $\\int_0^{\\pi/2} \\cos^3 x \\sin x\\,dx$.',
        correction:
          '$\\cos^3 x \\sin x = \\left(\\frac{e^{ix}+e^{-ix}}{2}\\right)^3 \\frac{e^{ix}-e^{-ix}}{2i} = \\frac{(e^{2ix}-e^{-2ix})(e^{2ix}+2+e^{-2ix})}{16i} = \\frac{e^{4ix}-e^{-4ix} + 2(e^{2ix}-e^{-2ix})}{16i} = \\frac{1}{8}\\sin(4x) + \\frac{1}{4}\\sin(2x)$.\nL’intégrale vaut $\\left[-\\frac{\\cos(4x)}{32} - \\frac{\\cos(2x)}{8}\\right]_0^{\\pi/2} = \\left(-\\frac{1}{32}+\\frac{1}{8}\\right) - \\left(-\\frac{1}{32}-\\frac{1}{8}\\right) = \\frac{1}{4}$.',
      },
      {
        id: 'm-ch7-ex2',
        section: 'math',
        chapterId: 'm-ch7',
        chapterTitle: 'Nombres Complexes et Équations dans C',
        niveau: 2,
        titre: 'Cocyclicité et alignement dans le plan complexe',
        competences: ['Interpréter $\\arg\\left(\\frac{z_D-z_A}{z_B-z_A} : \\frac{z_D-z_C}{z_B-z_C}\\right)$'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Soient $A(1), B(i), C(-1), D\\left(\\frac{3+4i}{5}\\right)$. Montrer que ces quatre points sont cocycliques.',
        correction:
          '$|z_A|=|z_B|=|z_C|=1$ et $|z_D| = \\frac{\\sqrt{3^2+4^2}}{5} = 1$. Les quatre points appartiennent tous au cercle trigonométrique de centre $O$ et de rayon $1$. (On peut aussi vérifier que le birapport $\\frac{z_D-z_A}{z_D-z_B} : \\frac{z_C-z_A}{z_C-z_B}$ est réel !).',
      },
      {
        id: 'm-ch7-ex3',
        section: 'math',
        chapterId: 'm-ch7',
        chapterTitle: 'Nombres Complexes et Équations dans C',
        niveau: 3,
        titre: 'Équation de degré 3 avec racine imaginaire pure',
        competences: ['Rechercher une racine imaginaire pure $iy$', 'Factoriser dans $\\mathbb{C}$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Baccalauréat',
        enonce: 'Résoudre dans $\\mathbb{C}$ : $z^3 - (4+i)z^2 + (7+i)z - 4 = 0$ sachant qu’elle admet une solution réelle.',
        correction:
          'Soit $x \\in \\mathbb{R}$ solution : $(x^3 - 4x^2 + 7x - 4) + i(-x^2 + x) = 0$. La partie imaginaire impose $x(1-x) = 0 \\implies x=0$ ou $x=1$. $0$ n’est pas solution ($-4\\ne 0$), mais $x=1$ vérifie $1-4+7-4=0$.\nFactorisation : $(z - 1)(z^2 - (3+i)z + 4) = 0$.\nPour $z^2 - (3+i)z + 4 = 0$, $\\Delta = (3+i)^2 - 16 = -8 + 6i = (1 + 3i)^2$ (car $(1+3i)^2 = 1 + 6i - 9 = -8 + 6i$). D’où $z_1 = 2 + 2i$ et $z_2 = 1 - i$. Ensemble des solutions : $\\{1, 2+2i, 1-i\\}$.',
      },
      {
        id: 'm-ch7-ex4',
        section: 'math',
        chapterId: 'm-ch7',
        chapterTitle: 'Nombres Complexes et Équations dans C',
        niveau: 4,
        titre: 'Somme de Gauss et calcul de $\\cos(\\frac{2\\pi}{5})$',
        competences: ['Racines 5-ièmes de l’unité', 'Équation réciproque'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $\\omega = e^{2i\\pi/5}$. Montrer que $1 + \\omega + \\omega^2 + \\omega^3 + \\omega^4 = 0$. En posant $u = \\omega + \\omega^4 = 2\\cos(2\\pi/5)$, montrer que $u^2 + u - 1 = 0$ et en déduire la valeur exacte de $\\cos\\left(\\frac{2\\pi}{5}\\right)$.',
        correction:
          'Comme $\\omega \\ne 1$ et $\\omega^5 = 1$, $\\sum_{k=0}^4 \\omega^k = \\frac{1 - \\omega^5}{1 - \\omega} = 0$.\nDe plus, $u^2 = \\omega^2 + 2\\omega^5 + \\omega^8 = \\omega^2 + 2 + \\omega^3$. Ainsi $u^2 + u - 1 = 1 + \\omega + \\omega^2 + \\omega^3 + \\omega^4 = 0$.\nLes racines de $u^2+u-1=0$ sont $\\frac{-1\\pm\\sqrt{5}}{2}$. Or $\\frac{2\\pi}{5} \\in ]0, \\frac{\\pi}{2}[ \\implies u > 0$, donc $u = \\frac{\\sqrt{5}-1}{2}$ et $\\cos\\left(\\frac{2\\pi}{5}\\right) = \\frac{\\sqrt{5}-1}{4}$.',
      },
      {
        id: 'm-ch7-ex5',
        section: 'math',
        chapterId: 'm-ch7',
        chapterTitle: 'Nombres Complexes et Équations dans C',
        niveau: 5,
        titre: 'Théorème de Napoléon via les nombres complexes',
        competences: ['Rotation d’angle $\\pi/3$', 'Condition de triangle équilatéral $a + jb + j^2c = 0$'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $ABC$ un triangle direct quelconque. On construit extérieurement trois triangles équilatéraux $BCA’$, $CAB’$ et $ABC’$ de centres de gravité respectifs $P, Q, R$. Montrer à l’aide des complexes que $PQR$ est un triangle équilatéral.',
        correction:
          'Posons $j = e^{2i\\pi/3}$. Comme $BCA’$ est équilatéral indirect vu de $(B,C,A’)$ (direct en $(C,B,A’)$), on a $c - b = -j^2(a’ - b)$ ou directement $a’ + jb + j^2 c = 0$ (si direct $(B,A’,C)$, vérifions : $BCA’$ extérieur à $ABC$ direct signifie $(B,C,A’)$ indirect, soit $(C,B,A’)$ direct : $(b - c) = e^{-i\\pi/3}(a’ - c)$? Attention : $(C, B, A’)$ direct signifie $\\overrightarrow{CA’}$ est l’image de $\\overrightarrow{CB}$ par rotation de $+\\pi/3$, donc $a’ - c = e^{i\\pi/3}(b - c) = -j^2(b-c)$). Le centre de gravité est $p = \\frac{b + c + a’}{3}$. Un calcul direct donne $p + j q + j^2 r = 0$ grâce à $1 + j + j^2 = 0$, ce qui caractérise exactement le fait que $PQR$ est équilatéral !',
      },
    ],
    problemesApprofondis: [
      {
        id: 'm-ch7-pb1',
        titre: 'Application complexe $f(z) = z + \\frac{1}{z}$ (transformation de Joukovski)',
        contexte: 'On considère l’application du plan privé de $O$ qui à $M(z)$ associe $M’(z’)$ avec $z’ = \\frac{1}{2}\\left(z + \\frac{1}{z}\\right)$.',
        competences: ['Images de cercles et demi-droites', 'Équation du second degré paramétrée'],
        questions: [
          {
            label: '1',
            enonce: 'Déterminer les points invariants et l’image du cercle unité $|z| = 1$.',
            correction:
              '$z’ = z \\iff z^2 = 1 \\iff z = \\pm 1$. Si $|z|=1$, $z = e^{i\\theta}$, alors $z’ = \\frac{e^{i\\theta}+e^{-i\\theta}}{2} = \\cos\\theta \\in [-1, 1]$. Le cercle unité s’écrase sur le segment $[-1, 1]$.',
          },
          {
            label: '2',
            enonce: 'Montrer que si $M$ décrit le cercle $|z| = r$ ($r > 1$), alors $M’$ décrit une ellipse de foyers $-1$ et $1$.',
            correction:
              'Pour $z = r e^{i\\theta}$, $x’ = \\frac{1}{2}(r + \\frac{1}{r})\\cos\\theta$ et $y’ = \\frac{1}{2}(r - \\frac{1}{r})\\sin\\theta$. En posant $a = \\frac{1}{2}(r+1/r)$ et $b = \\frac{1}{2}(r-1/r)$, on a $\\frac{x’^2}{a^2} + \\frac{y’^2}{b^2} = 1$ avec $a^2 - b^2 = 1$, donc $c = 1$ : c’est une ellipse de foyers $(-1,0)$ et $(1,0)$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'En Lycée Pilote, les complexes sont utilisés pour calculer des sommes trigonométriques de Dirichlet, factoriser $z^n - 1$ dans $\\mathbb{R}[X]$ et démontrer des théorèmes géométriques profonds.',
      techniquesAvancees: ['Factorisation de $z^n - 1$ en facteurs de degrés 1 et 2 réels', 'Sommes $\\sum \\cos(k\\theta)$ et $\\sum \\binom{n}{k}\\cos(k\\theta)$'],
      exercices: [
        {
          id: 'm-ch7-lp1',
          section: 'math',
          chapterId: 'm-ch7',
          chapterTitle: 'Nombres Complexes et Équations dans C',
          niveau: 5,
          titre: 'Produit des sinus des angles réguliers',
          competences: ['Factorisation de $z^n - 1$', 'Passage à la limite $z \\to 1$'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Montrer que $\\prod_{k=1}^{n-1} \\sin\\left(\\frac{k\\pi}{n}\\right) = \\frac{n}{2^{n-1}}$.',
          correction:
            'Dans $\\mathbb{C}[X]$, $z^n - 1 = (z - 1)\\prod_{k=1}^{n-1} (z - e^{2ik\\pi/n})$. Or $\\frac{z^n - 1}{z - 1} = 1 + z + \\dots + z^{n-1}$. En faisant $z = 1$, on obtient $\\prod_{k=1}^{n-1} (1 - e^{2ik\\pi/n}) = n$.\nEn prenant les modules : $\\prod_{k=1}^{n-1} |1 - e^{2ik\\pi/n}| = n$. Or $|1 - e^{2ik\\pi/n}| = 2\\sin\\left(\\frac{k\\pi}{n}\\right)$ (car $\\frac{k\\pi}{n} \\in ]0, \\pi[$). D’où $2^{n-1}\\prod_{k=1}^{n-1} \\sin\\left(\\frac{k\\pi}{n}\\right) = n$.',
        },
      ],
      problemeTransversal: {
        id: 'm-ch7-lp-pb',
        titre: 'Noyau de Dirichlet et sommes trigonométriques pondérées',
        contexte: 'Pour $\\theta \\notin 2\\pi\\mathbb{Z}$, on étudie $C_n = \\sum_{k=0}^n \\cos(k\\theta)$ et $S_n = \\sum_{k=1}^n \\sin(k\\theta)$.',
        competences: ['Partie réelle et imaginaire d’une somme géométrique complexe'],
        questions: [
          {
            label: '1',
            enonce: 'Exprimer $C_n + i S_n$ sous forme fermée et en déduire $C_n$ et $S_n$.',
            correction:
              '$C_n + i S_n = \\sum_{k=0}^n e^{ik\\theta} = \\frac{1 - e^{i(n+1)\\theta}}{1 - e^{i\\theta}} = \\frac{e^{i\\frac{n+1}{2}\\theta}\\sin(\\frac{n+1}{2}\\theta)}{e^{i\\frac{\\theta}{2}}\\sin(\\frac{\\theta}{2})} = e^{i\\frac{n\\theta}{2}}\\frac{\\sin(\\frac{n+1}{2}\\theta)}{\\sin(\\frac{\\theta}{2})}$.\nD’où $C_n = \\cos\\left(\\frac{n\\theta}{2}\\right)\\frac{\\sin(\\frac{n+1}{2}\\theta)}{\\sin(\\frac{\\theta}{2})}$ et $S_n = \\sin\\left(\\frac{n\\theta}{2}\\right)\\frac{\\sin(\\frac{n+1}{2}\\theta)}{\\sin(\\frac{\\theta}{2})}$.',
          },
          {
            label: '2',
            enonce: 'En déduire une expression fermée de $\\sum_{k=1}^n k \\sin(k\\theta)$ par dérivation de $C_n$.',
            correction: 'En dérivant $C_n(\\theta)$ par rapport à $\\theta$, on obtient $-\\sum_{k=1}^n k\\sin(k\\theta) = C_n’(\\theta)$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'Les complexes unifient l’algèbre polynomiale (factorisation dans $\\mathbb{C}$), la trigonométrie (Euler/Moivre) et la géométrie métrique du plan.',
      formulesEssentielles: [
        { nom: 'Angle moitié', formule: '1 - e^{i\\theta} = -2i\\sin(\\theta/2)e^{i\\theta/2}', condition: '\\theta \\in \\mathbb{R}' },
        { nom: 'Racines n-ièmes', formule: 'z_k = \\sqrt[n]{r}e^{i(\\alpha+2k\\pi)/n}', condition: '0 \\le k \\le n-1' },
      ],
      theoremesAConnaitre: ['Formules de Moivre et d’Euler', 'Structure des racines $n$-ièmes'],
      methodesARetenir: ['Utiliser $|z|^2 = z\\overline{z}$ pour manipuler les modules sans racines carrées.'],
      piegesClassiques: ['Oublier de vérifier le signe du facteur réel devant $e^{i\\theta}$ pour le module.'],
      competencesChecklist: ['Linéariser', 'Résoudre $z^n = a$', 'Traduire une figure géométrique'],
      exercicesVerification: [
        { question: 'Quelles sont les racines 4-ièmes de $-1$ ?', reponse: '$e^{i\\pi/4},\\, e^{3i\\pi/4},\\, e^{5i\\pi/4},\\, e^{7i\\pi/4}$.' },
      ],
    },
  },
  {
    id: 'm-ch8',
    numero: 8,
    section: 'math',
    trimestre: '2ème Trimestre',
    domaine: 'Géométrie',
    titre: 'Isométries du Plan',
    sousTitre: 'Conservation du produit scalaire, décomposition en réflexions, classification et symétries glissantes',
    estSpecifiqueSectionMath: true,
    differenceProgramme: 'Chapitre exclusif à la Section Mathématiques (hors programme en Sciences Expérimentales).',
    introduction: {
      presentation:
        'Ce chapitre spécifique au Baccalauréat Mathématiques étudie les transformations du plan qui conservent les distances : les isométries. Il en établit la classification complète grâce au théorème fondamental de décomposition en produit de réflexions.',
      importance:
        'Un grand classique de l’épreuve du Bac Math (souvent couplé avec le Chapitre 9 sur les déplacements/similitudes). La maîtrise géométrique pure (sans coordonnées ni complexes) y est exigée.',
      objectifs: [
        'Caractériser une isométrie par la conservation des distances, du produit scalaire et des barycentres.',
        'Classifier toutes les isométries selon le nombre de points fixes et le sens des angles.',
        'Décomposer une translation, une rotation ou une symétrie glissante en produit de réflexions.',
        'Reconnaître et caractériser la composée de deux isométries.',
      ],
      competences: [
        'Déterminer l’axe et le vecteur d’une symétrie glissante.',
        'Utiliser l’unicité d’une isométrie définie par les images de trois points non alignés.',
        'Remplacer une translation ou rotation par un couple adapté de réflexions pour simplifier une composée.',
      ],
      prerequis: ['Translations, rotations, symétries orthogonales', 'Produit scalaire et barycentres'],
    },
    cours: [
      {
        type: 'Définition',
        titre: 'Isométrie du plan et propriétés conservées',
        enonce:
          'Une application $f : \\mathcal{P} \\to \\mathcal{P}$ est une **isométrie** si $\\forall M, N \\in \\mathcal{P},\\, M’N’ = MN$ (avec $M’=f(M), N’=f(N)$).\nToute isométrie est bijective, conserve le produit scalaire ($\\overrightarrow{A’B’}\\cdot\\overrightarrow{A’C’} = \\overrightarrow{AB}\\cdot\\overrightarrow{AC}$), l’alignement, les milieux, les barycentres, les aires et le parallélisme.',
      },
      {
        type: 'Théorème',
        titre: 'Décomposition en réflexions et classification complète',
        enonce:
          'Toute isométrie du plan est la composée d’au plus **trois réflexions** (symétries axiales).\n1. **Isométries paires (Déplacements — conservent les angles orientés)** :\n   - $0$ réflexion : $\\mathrm{Id}$ (tous les points sont fixes).\n   - $2$ réflexions d’axes parallèles $S_\\Delta \\circ S_{\\Delta’}$ : **translation** de vecteur $2\\overrightarrow{H’H}$ (aucun point fixe si $\\vec{u} \\ne \\vec{0}$).\n   - $2$ réflexions d’axes sécants en $\\Omega$ : **rotation** de centre $\\Omega$ et d’angle $2(\\overrightarrow{u’}, \\vec{u})$ (un unique point fixe $\\Omega$).\n2. **Isométries impaires (Antidéplacements — changent les angles orientés en leurs opposés)** :\n   - $1$ réflexion $S_\\Delta$ (droite de points fixes $\\Delta$).\n   - $3$ réflexions non réductibles à $1$ : **symétrie glissante** $t_{\\vec{u}} \\circ S_\\Delta = S_\\Delta \\circ t_{\\vec{u}}$ avec $\\vec{u}$ directeur non nul de $\\Delta$ (aucun point fixe).',
      },
      {
        type: 'Propriété',
        titre: 'Caractérisation d’une symétrie glissante',
        enonce:
          'Si $f$ est une symétrie glissante d’axe $\\Delta$ et de vecteur $\\vec{u} \\ne \\vec{0}$ ($\\vec{u}$ dirigeant $\\Delta$), alors :\n- $f \\circ f = t_{2\\vec{u}}$.\n- Pour tout point $M$, le milieu de $[M, f(M)]$ appartient à l’axe $\\Delta$.',
        signification: 'Ces deux propriétés permettent d’identifier immédiatement le vecteur $\\vec{u}$ et l’axe $\\Delta$ en connaissant les images de deux points !',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Imaginez une feuille transparente posée sur une feuille de papier. Si vous faites glisser ou pivoter le transparent sans le retourner, vous obtenez un **déplacement** (translation ou rotation). Si vous retournez le transparent face contre table (en miroir), vous obtenez un **antidéplacement** (réflexion simple ou réflexion suivie d’un glissement le long du miroir).',
      explicationRigoureuse:
        'Le groupe des isométries $\\mathrm{Isom}(\\mathcal{P})$ est engendré par les réflexions. Le sous-groupe des déplacements $\\mathrm{Isom}^+(\\mathcal{P})$ est d’indice $2$ et correspond aux compositions d’un nombre pair de réflexions.',
      interpretationGraphique:
        'Si deux triangles isométriques $ABC$ et $A’B’C’$ ont la même orientation, il existe un unique déplacement envoyant $A,B,C$ sur $A’,B’,C’$ ; s’ils ont des orientations opposées, c’est un antidéplacement.',
      exempleConcret:
        'La composée d’une rotation d’angle $\\pi/3$ et d’une réflexion dont l’axe passe par le centre de rotation est une réflexion (et non une symétrie glissante, car le centre est fixe).',
      contreExemple:
        'La composée de deux réflexions d’axes perpendiculaires n’est pas une réflexion : c’est une rotation d’angle $2 \\times \\frac{\\pi}{2} = \\pi$, c’est-à-dire une symétrie centrale !',
    },
    methodes: [
      {
        titre: 'Réduire une composée $t_{\\vec{u}} \\circ S_D$ ou $S_{\\Delta} \\circ R(\\Omega, \\theta)$',
        quandUtiliser: 'On demande la nature et les éléments caractéristiques d’une composée de 2 ou 3 isométries.',
        pourquoiCaMarche: 'En remplaçant la translation ou la rotation par un produit bien choisi de deux réflexions, les réflexions adjacentes identiques s’annulent ($S_\\Delta \\circ S_\\Delta = \\mathrm{Id}$).',
        reconnaissance: 'Expression du type $f = r \\circ S_\\Delta$ ou $f = t_{\\vec{u}} \\circ S_\\Delta$.',
        etapes: [
          'Pour $t_{\\vec{u}} \\circ S_D$ : décomposer $\\vec{u} = \\vec{u}_1 + \\vec{u}_2$ avec $\\vec{u}_1 \\parallel D$ et $\\vec{u}_2 \\perp D$. Alors $t_{\\vec{u}} \\circ S_D = t_{\\vec{u}_1} \\circ (t_{\\vec{u}_2} \\circ S_D)$.',
          'Écrire $t_{\\vec{u}_2} \\circ S_D = S_{D’}$ où $D’ = t_{\\frac{1}{2}\\vec{u}_2}(D)$ est parallèle à $D$.',
          'Il reste $t_{\\vec{u}_1} \\circ S_{D’}$ avec $\\vec{u}_1 \\parallel D’$ : c’est soit la réflexion $S_{D’}$ (si $\\vec{u}_1 = \\vec{0}$), soit la symétrie glissante d’axe $D’$ et de vecteur $\\vec{u}_1$.',
        ],
        erreursAEviter: ['Oublier le facteur $\\frac{1}{2}$ dans le décalage de la droite $D’ = t_{\\frac{1}{2}\\vec{u}_2}(D)$ !'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Isométrie dans un carré direct $ABCD$',
        enonce:
          'Soit $ABCD$ un carré direct de centre $O$. On note $f$ l’isométrie telle que $f(A) = B$, $f(B) = C$ et $f(D) = A$.\n1. Montrer que $f$ est un déplacement et la caractériser.\n2. Soit $g = S_{(BD)} \\circ f$. Caractériser $g$.',
        correction:
          '1. $(\\overrightarrow{AB}, \\overrightarrow{AD}) = +\\frac{\\pi}{2}$ et $(\\overrightarrow{f(A)f(B)}, \\overrightarrow{f(A)f(D)}) = (\\overrightarrow{BC}, \\overrightarrow{BA}) = -\\frac{\\pi}{2}$ ? Vérifions attentivement ! Dans un carré direct $ABCD$, $\\overrightarrow{AB}$ va vers la droite, $\\overrightarrow{AD}$ vers le haut : $(\\overrightarrow{AB}, \\overrightarrow{AD}) = +\\frac{\\pi}{2}$. Or $f(A)=B$, $f(B)=C$, $f(D)=A$, donc $(\\overrightarrow{BC}, \\overrightarrow{BA})$ : $\\overrightarrow{BC}$ va vers le haut, $\\overrightarrow{BA}$ vers la gauche, donc $(\\overrightarrow{BC}, \\overrightarrow{BA}) = +\\frac{\\pi}{2}$ ! L’angle orienté est conservé, donc $f$ est un déplacement. Comme $f(A) = B \\ne A$ et $(\\overrightarrow{AB}, \\overrightarrow{BC}) = +\\frac{\\pi}{2}$, $f$ est la rotation de centre $O$ et d’angle $+\\frac{\\pi}{2}$. (En effet $R(O, \\pi/2)$ envoie $A\\to B, B\\to C, C\\to D, D\\to A$).\n2. $g = S_{(BD)} \\circ R(O, \\pi/2)$. Décomposons $R(O, \\pi/2) = S_{(BD)} \\circ S_{\\Delta}$ où $\\Delta$ passe par $O$ et $(u_\\Delta, \\overrightarrow{BD}) \\equiv \\frac{\\pi}{4}\\,[\\pi]$, c’est-à-dire $\\Delta = (IK)$ la médiatrice de $[AB]$ et $[CD]$ ! Alors $g = S_{(BD)} \\circ S_{(BD)} \\circ S_{\\Delta} = S_{\\Delta}$. $g$ est donc la réflexion d’axe la médiatrice de $[AB]$.',
      },
    ],
    exercices: [
      {
        id: 'm-ch8-ex1',
        section: 'math',
        chapterId: 'm-ch8',
        chapterTitle: 'Isométries du Plan',
        niveau: 1,
        titre: 'Triangle déterminant une isométrie unique',
        competences: ['Unicité d’une isométrie par 3 points non alignés'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Exercice de cours',
        enonce: 'Soit $ABC$ un triangle isocèle en $A$ tel que $AB = AC$ et $I$ le milieu de $[BC]$. Caractériser l’isométrie $f$ vérifiant $f(A)=A$, $f(B)=C$ et $f(C)=B$.',
        correction:
          '$f(A)=A$ et $f(I) = I$ (conservation du milieu). Comme $A$ et $I$ sont deux points fixes distincts, $f$ est soit l’identité, soit la réflexion d’axe $(AI)$. Puisque $f(B)=C \\ne B$, $f = S_{(AI)}$.',
      },
      {
        id: 'm-ch8-ex2',
        section: 'math',
        chapterId: 'm-ch8',
        chapterTitle: 'Isométries du Plan',
        niveau: 2,
        titre: 'Composée de deux rotations',
        competences: ['Décomposer une rotation en deux réflexions'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Soit $ABC$ un triangle équilatéral direct. Caractériser $f = R(C, \\frac{\\pi}{3}) \\circ R(B, \\frac{\\pi}{3})$.',
        correction:
          'La somme des angles est $\\frac{\\pi}{3} + \\frac{\\pi}{3} = \\frac{2\\pi}{3} \\not\\equiv 0\\,[2\\pi]$, donc $f$ est une rotation d’angle $\\frac{2\\pi}{3}$. Décomposons : $R(C, \\frac{\\pi}{3}) = S_D \\circ S_{(BC)}$ où $(BC, D) = \\frac{\\pi}{6}$, et $R(B, \\frac{\\pi}{3}) = S_{(BC)} \\circ S_{D’}$ où $(D’, BC) = \\frac{\\pi}{6}$. Alors $f = S_D \\circ S_{D’}$. L’intersection de $D$ et $D’$ est le point $\\Omega$ tel que $(\\overrightarrow{CB}, \\vec{u}_D) = \\frac{\\pi}{6}$ et $(\\overrightarrow{BC}, \\vec{u}_{D’}) = -\\frac{\\pi}{6}$, c’est le symétrique de $A$ par rapport à $(BC)$? Vérifions : dans $ABC$ direct, $(BC)$ fait un angle de $\\pi/3$ avec $BA$ et $-\pi/3$ avec $CA$, donc $\\Omega$ est le point tel que $\\Omega BC$ soit isocèle d’angles à la base $\\pi/6$ : c’est le centre du cercle circonscrit à $A’BC$ ou plus simplement on vérifie l’image de $B$ : $R(B, \\pi/3)(B) = B$, et $R(C, \\pi/3)(B) = A$. Donc $f(B) = A$. Le centre $\\Omega$ est sur la médiatrice de $[BA]$ tel que $(\\overrightarrow{\\Omega B}, \\overrightarrow{\\Omega A}) = \\frac{2\\pi}{3}$ : c’est le centre du triangle équilatéral $ABC$ ! Vérifions : si $\\Omega = O$ (centre de $ABC$), $(\\overrightarrow{OB}, \\overrightarrow{OA}) = -\\frac{2\\pi}{3}$ (indirect!). Attention au sens ! Dans $ABC$ direct, $(\\overrightarrow{OA}, \\overrightarrow{OB}) = +\\frac{2\\pi}{3}$, donc $(\\overrightarrow{OB}, \\overrightarrow{OA}) = -\\frac{2\\pi}{3}$. Le point $\\Omega$ tel que $(\\overrightarrow{\\Omega B}, \\overrightarrow{\\Omega A}) = +\\frac{2\\pi}{3}$ est le symétrique de $O$ par rapport à $(AB)$ (soit le centre du triangle équilatéral direct $BA’A$ extérieur à $ABC$)!',
      },
      {
        id: 'm-ch8-ex3',
        section: 'math',
        chapterId: 'm-ch8',
        chapterTitle: 'Isométries du Plan',
        niveau: 3,
        titre: 'Identification d’une symétrie glissante',
        competences: ['Déterminer l’axe et le vecteur d’une symétrie glissante'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Baccalauréat',
        enonce: 'Dans un carré direct $ABCD$ de côté $a$, soit $f$ l’antidéplacement tel que $f(A)=B$ et $f(B)=C$. Montrer que $f$ est une symétrie glissante et trouver son axe et son vecteur.',
        correction:
          'Si $f$ était une réflexion d’axe $\\Delta$, $\\Delta$ serait la médiatrice de $[AB]$ et aussi celle de $[BC]$, impossible car ces deux médiatrices sont perpendiculaires ! Donc $f$ est une symétrie glissante $t_{\\vec{u}} \\circ S_\\Delta$.\nLes milieux $I$ de $[A, B]$ et $J$ de $[B, C]$ appartiennent tous deux à l’axe $\\Delta$, donc $\\Delta = (IJ)$ (la droite joignant les milieux de $[AB]$ et $[BC]$).\nDe plus, $f(A) = B \\implies$ la projection orthogonale de $\\overrightarrow{AB}$ sur $(IJ)$ donne $\\vec{u}$ ? Vérifions : $f(f(A)) = f(B) = C$, or $f \\circ f = t_{2\\vec{u}}$, donc $2\\vec{u} = \\overrightarrow{AC}$? Attention : $\\overrightarrow{AC}$ est-il parallèle à $(IJ)$ ? OUI, par le théorème des milieux dans $ABC$, $(IJ) \\parallel (AC)$ et $\\overrightarrow{IJ} = \\frac{1}{2}\\overrightarrow{AC}$ ! Donc $2\\vec{u} = \\overrightarrow{AC} \\implies \\vec{u} = \\frac{1}{2}\\overrightarrow{AC} = \\overrightarrow{IJ}$ !',
      },
      {
        id: 'm-ch8-ex4',
        section: 'math',
        chapterId: 'm-ch8',
        chapterTitle: 'Isométries du Plan',
        niveau: 4,
        titre: 'Isométrie échangeant deux cercles sécants',
        competences: ['Conservation du centre et du rayon', 'Classification des isométries'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soient $\\mathcal{C}(O, R)$ et $\\mathcal{C}’(O’, R)$ deux cercles de même rayon ($O \\ne O’$) sécants en $A$ et $B$. Déterminer toutes les isométries $f$ telles que $f(\\mathcal{C}) = \\mathcal{C}’$ et $f(A) = A$.',
        correction:
          'Toute isométrie transformant $\\mathcal{C}$ en $\\mathcal{C}’$ envoie le centre $O$ sur $O’$ ($f(O) = O’$). Comme $f(A) = A$, on doit vérifier si $OA = O’A$ (vrai car les deux cercles ont même rayon $R$). Il existe exactement deux isométries vérifiant $f(A) = A$ et $f(O) = O’$ : un unique déplacement $f_1$ et un unique antidéplacement $f_2$.\n1. $f_1$ est la rotation de centre $A$ et d’angle $(\\overrightarrow{AO}, \\overrightarrow{AO’})$.\n2. $f_2$ fixe $A$ et envoie $O$ sur $O’$, donc c’est la réflexion d’axe la médiatrice de $[OO’]$ (qui passe bien par $A$ et $B$, soit $(AB)$ !).',
      },
      {
        id: 'm-ch8-ex5',
        section: 'math',
        chapterId: 'm-ch8',
        chapterTitle: 'Isométries du Plan',
        niveau: 5,
        titre: 'Problème de Fagnano / Trajet minimal par réflexions',
        competences: ['Optimisation géométrique par symétrie orthogonale'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $ABC$ un triangle acutangle. Montrer comment construire $M \\in [BC], N \\in [AC], P \\in [AB]$ minimisant le périmètre $MN + NP + PM$ (triangle orthique).',
        correction:
          'Fixons $P \\in [AB]$. Notons $P_1 = S_{(BC)}(P)$ et $P_2 = S_{(AC)}(P)$. Alors $PM = P_1 M$ et $PN = P_2 N$. Ainsi $PM + MN + NP = P_1 M + MN + N P_2 \\ge P_1 P_2$ par inégalité triangulaire, avec égalité lorsque $M$ et $N$ sont les intersections de $[P_1 P_2]$ avec $[BC]$ et $[AC]$.\nOr $CP_1 = CP = CP_2$ et l’angle $(\\overrightarrow{CP_1}, \\overrightarrow{CP_2}) = 2\\widehat{ACB}$ est constant ! Le triangle $CP_1 P_2$ étant isocèle d’angle au sommet constant, la base $P_1 P_2 = 2 CP \\sin(\\widehat{ACB})$ est minimale lorsque $CP$ est minimal, c’est-à-dire quand $P$ est le pied de la hauteur issue de $C$. Par symétrie des rôles, $M, N, P$ sont les pieds des trois hauteurs (triangle orthique).',
      },
    ],
    problemesApprofondis: [
      {
        id: 'm-ch8-pb1',
        titre: 'Étude des isométries laissant globalement invariant un triangle équilatéral',
        contexte: 'Soit $ABC$ un triangle équilatéral direct de centre $O$.',
        competences: ['Points invariants par ensemble', 'Groupe diédral $D_3$'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que toute isométrie $f$ conservant globalement $\\{A, B, C\\}$ fixe le point $O$.',
            correction: '$O$ est l’isobarycentre de $A, B, C$. Par conservation du barycentre, $f(O)$ est l’isobarycentre de $f(A), f(B), f(C)$, qui est $\\{A, B, C\\}$, donc $f(O) = O$.',
          },
          {
            label: '2',
            enonce: 'Dénombrer et caractériser ces $6$ isométries.',
            correction:
              'Il y a $3! = 6$ permutations de $\\{A, B, C\\}$. Les $3$ déplacements sont $\\mathrm{Id}$, $R(O, 2\\pi/3)$ et $R(O, -2\\pi/3)$. Les $3$ antidéplacements fixant $O$ sont les réflexions par rapport aux trois médiatrices (hauteurs) du triangle.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes explorent la géométrie des configurations par décomposition en réflexions et les propriétés de conjugaison ($f \\circ S_\\Delta \\circ f^{-1} = S_{f(\\Delta)}$).',
      techniquesAvancees: ['Conjugaison d’une isométrie par une autre isométrie', 'Lieu géométrique du milieu de $[M, f(M)]$'],
      exercices: [
        {
          id: 'm-ch8-lp1',
          section: 'math',
          chapterId: 'm-ch8',
          chapterTitle: 'Isométries du Plan',
          niveau: 5,
          titre: 'Conjugaison d’une rotation par une symétrie glissante',
          competences: ['Calcul de $g \\circ R(\\Omega, \\theta) \\circ g^{-1}$'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Soit $g$ un antidéplacement et $r = R(\\Omega, \\theta)$ une rotation. Montrer que $g \\circ r \\circ g^{-1} = R(g(\\Omega), -\\theta)$.',
          correction:
            '$h = g \\circ r \\circ g^{-1}$ est la composée d’un déplacement ($r$) et de deux antidéplacements ($g$ et $g^{-1}$), donc $h$ est un déplacement. De plus $h(g(\\Omega)) = g(r(\\Omega)) = g(\\Omega)$ : $g(\\Omega)$ est fixe.\nPour tout $M \\ne \\Omega$, soit $N = g(M)$. Comme $g$ renverse les angles orientés, $(\\overrightarrow{g(\\Omega)g(M)}, \\overrightarrow{g(\\Omega)g(r(M))}) = -(\\overrightarrow{\\Omega M}, \\overrightarrow{\\Omega r(M)}) = -\\theta$. Donc $h = R(g(\\Omega), -\\theta)$.',
        },
      ],
      problemeTransversal: {
        id: 'm-ch8-lp-pb',
        titre: 'Droite de Simson et réflexion des hauteurs',
        contexte: 'Un triangle $ABC$ d’orthocentre $H$, inscrit dans $\\mathcal{C}(O, R)$.',
        competences: ['Symétrie de $H$ par rapport aux côtés', 'Alignement par angles orientés'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que les symétriques de $H$ par rapport aux côtés $(AB), (BC), (CA)$ appartiennent au cercle circonscrit $\\mathcal{C}$.',
            correction: 'Par calcul d’angles orientés de droites : si $H’ = S_{(BC)}(H)$, alors $(\\overrightarrow{H’B}, \\overrightarrow{H’C}) \\equiv -(\\overrightarrow{HB}, \\overrightarrow{HC}) \\equiv (\\overrightarrow{AB}, \\overrightarrow{AC})\\,[\\pi]$, donc $H’ \\in \\mathcal{C}$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'Toute isométrie du plan est produit de 0, 1, 2 ou 3 réflexions : Id, translation, rotation, réflexion ou symétrie glissante.',
      formulesEssentielles: [
        { nom: 'Symétrie glissante au carré', formule: 'f \\circ f = t_{2\\vec{u}}', condition: 'f = t_{\\vec{u}} \\circ S_\\Delta,\\; \\vec{u} \\parallel \\Delta' },
        { nom: 'Axe symétrie glissante', formule: '\\frac{M + f(M)}{2} \\in \\Delta', condition: '\\forall M \\in \\mathcal{P}' },
      ],
      theoremesAConnaitre: ['Classification complète des isométries', 'Décomposition d’une translation/rotation en 2 réflexions'],
      methodesARetenir: ['Identifier d’abord la parité (déplacement ou antidéplacement) puis le nombre de points fixes.'],
      piegesClassiques: ['Oublier que l’axe d’une symétrie glissante passe par le milieu de $[M, f(M)]$.'],
      competencesChecklist: ['Réduire $t_{\\vec{u}} \\circ S_\\Delta$', 'Trouver centre et angle d’une composée de rotations'],
      exercicesVerification: [
        { question: 'Quelle est la nature de $S_D \\circ t_{\\vec{u}}$ si $\\vec{u} \\perp D$ ?', reponse: 'Une réflexion d’axe $D’ = t_{-\\frac{1}{2}\\vec{u}}(D)$.' },
      ],
    },
  },
  {
    id: 'm-ch9',
    numero: 9,
    section: 'math',
    trimestre: '2ème Trimestre',
    domaine: 'Géométrie',
    titre: 'Déplacements, Antidéplacements et Similitudes Planes',
    sousTitre: 'Écritures complexes $z’=az+b$ et $z’=a\\overline{z}+b$, similitudes directes et indirectes',
    estSpecifiqueSectionMath: true,
    differenceProgramme: 'Chapitre exclusif à la Section Mathématiques (les similitudes indirectes et générales ne figurent pas en Sciences Expérimentales).',
    introduction: {
      presentation:
        'Ce chapitre prolonge les isométries en autorisant une homothétie de rapport $k > 0$ : ce sont les similitudes planes. Grâce aux nombres complexes, toute similitude directe s’écrit $z’ = az + b$ ($a \\in \\mathbb{C}^*$) et toute similitude indirecte $z’ = a\\overline{z} + b$.',
      importance:
        'Chapitre phare du Baccalauréat Mathématiques : la maîtrise conjointe de l’approche géométrique (angle, centre, axe, rapport) et de l’écriture complexe est évaluée chaque année.',
      objectifs: [
        'Reconnaître un déplacement ($|a|=1$) ou une similitude directe ($a \\ne 0, 1$) à partir de $z’ = az + b$.',
        'Caractériser une similitude indirecte $z’ = a\\overline{z} + b$ (rapport $|a|$, centre unique si $|a|\\ne 1$, axe $\\Delta$).',
        'Déterminer l’unique similitude directe (ou indirecte) envoyant $A$ sur $A’$ et $B$ sur $B’$.',
        'Utiliser la décomposition canonique d’une similitude directe ($h(\\Omega, k) \\circ R(\\Omega, \\theta)$) et indirecte ($h(\\Omega, k) \\circ S_\\Delta$).',
      ],
      competences: [
        'Trouver le centre et l’axe d’une similitude indirecte par $f \\circ f = h(\\Omega, k^2)$ ou par résolution de $z = a\\overline{z} + b$.',
        'Construire géométriquement le centre $\\Omega$ d’une similitude (intersection de cercles ou cocyclicité).',
      ],
      prerequis: ['Nombres complexes (Chapitre 7)', 'Isométries du plan (Chapitre 8)'],
    },
    cours: [
      {
        type: 'Théorème',
        titre: 'Similitudes directes ($z’ = az + b$, $a \\in \\mathbb{C}^*$)',
        enonce:
          'Une application $f$ est une **similitude directe** de rapport $k > 0$ si et seulement si son écriture complexe est $z’ = a z + b$ avec $a \\in \\mathbb{C}^*$ et $|a| = k$.\n- Si $a = 1$ : **translation** de vecteur d’affixe $b$.\n- Si $a \\ne 1$ : $f = h(\\Omega, |a|) \\circ R(\\Omega, \\arg(a))$ où l’unique point fixe $\\Omega$ a pour affixe $\\omega = \\frac{b}{1 - a}$.',
      },
      {
        type: 'Théorème',
        titre: 'Similitudes indirectes ($z’ = a\\overline{z} + b$, $a \\in \\mathbb{C}^*$)',
        enonce:
          'Une application $f$ est une **similitude indirecte** de rapport $k > 0$ si et seulement si son écriture complexe est $z’ = a\\overline{z} + b$ avec $|a| = k$.\n- Si $k = 1$ : antidéplacement (réflexion si $a\\overline{b}+b = 0$, symétrie glissante sinon).\n- Si $k \\ne 1$ : $f$ admet un **unique point fixe** $\\Omega(\\omega)$ et se décompose de façon unique en $f = h(\\Omega, k) \\circ S_\\Delta = S_\\Delta \\circ h(\\Omega, k)$ où $\\Delta$ passe par $\\Omega$. De plus, $f \\circ f = h(\\Omega, k^2)$.',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Une similitude directe est une photographie agrandie ou réduite et tournée : les formes et les angles orientés sont conservés. Une similitude indirecte ajoute un retournement dans un miroir $\\Delta$ passant par le centre $\\Omega$.',
      explicationRigoureuse:
        'Pour une similitude directe $f(A)=A’, f(B)=B’$, $a = \\frac{z_{B’}-z_{A’}}{z_B-z_A}$ fixe immédiatement le rapport $|a|$ et l’angle $\\arg(a)$. Pour une similitude indirecte, $a = \\frac{z_{B’}-z_{A’}}{\\overline{z_B-z_A}}$.',
      interpretationGraphique:
        'Si $f$ est une similitude indirecte de centre $\\Omega$ et d’axe $\\Delta$, alors pour tout $M \\ne \\Omega$, $\\Delta$ est la bissectrice intérieure de l’angle $(\\overrightarrow{\\Omega M}, \\overrightarrow{\\Omega M’})$.',
      exempleConcret:
        '$z’ = (1 + i)\\overline{z} + 2$ a pour rapport $k = |1+i| = \\sqrt{2} \\ne 1$. Comme $f \\circ f(z) = (1+i)(\\overline{1+i}z + 2) + 2 = 2z + 4 + 2i$, son centre fixe est $\\omega = -4 - 2i$ !',
      contreExemple:
        'Attention : pour trouver le centre d’une similitude indirecte $z’ = a\\overline{z} + b$, écrire $\\omega = \\frac{b}{1-a}$ est FAUX ! Il faut utiliser $f \\circ f(z) = |a|^2 z + (a\\overline{b}+b)$, ce qui donne directement $\\omega = \\frac{a\\overline{b}+b}{1 - |a|^2}$.',
    },
    methodes: [
      {
        titre: 'Déterminer centre et axe d’une similitude indirecte $z’ = a\\overline{z} + b$ ($|a| \\ne 1$)',
        quandUtiliser: 'Question classique : « Caractériser la similitude indirecte $f$ ».',
        pourquoiCaMarche: 'Calculer $f \\circ f$ élimine la conjugaison $\\overline{z}$ et donne une homothétie pure de même centre $\\Omega$ et de rapport $|a|^2$.',
        reconnaissance: 'Présence de $\\overline{z}$ avec $|a| \\ne 1$.',
        etapes: [
          'Donner le rapport $k = |a|$.',
          'Calculer $f \\circ f(z) = a\\overline{(a\\overline{z}+b)} + b = |a|^2 z + a\\overline{b} + b$. C’est l’homothétie $h(\\Omega, k^2)$, d’où $\\omega = \\frac{a\\overline{b}+b}{1 - |a|^2}$.',
          'Pour l’axe $\\Delta$ passant par $\\Omega$ : résoudre $f(z) - \\omega = k(z - \\omega)$, soit $a\\overline{(z-\\omega)} = k(z-\\omega)$, ou chercher un vecteur directeur $u$ tel que $a\\overline{u} = k u$ (si $a = k e^{i\\alpha}$, l’angle polaire de l’axe est $\\frac{\\alpha}{2}\\,[\\pi]$ !).',
        ],
        erreursAEviter: ['Oublier que $u$ doit vérifier $f(M) = \\Omega + k\\overrightarrow{\\Omega M}$ (et non $-k\\overrightarrow{\\Omega M}$, qui donnerait l’axe perpendiculaire !).'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Étude complète d’une similitude indirecte',
        enonce: 'Soit $f$ d’écriture complexe $z’ = (1 + i\\sqrt{3})\\overline{z} + 3 - i\\sqrt{3}$. Caractériser $f$ géométriquement.',
        correction:
          '$a = 1 + i\\sqrt{3} = 2 e^{i\\pi/3}$, donc $f$ est une similitude indirecte de rapport $k = |a| = 2$.\nCalculons $f \\circ f(z) = a\\overline{a} z + a\\overline{b} + b = 4z + (1+i\\sqrt{3})(3+i\\sqrt{3}) + 3 - i\\sqrt{3}$.\nOr $(1+i\\sqrt{3})(3+i\\sqrt{3}) = 3 + 4i\\sqrt{3} - 3 = 4i\\sqrt{3}$. Donc $a\\overline{b}+b = 3 + 3i\\sqrt{3}$.\nL’affixe du centre $\\Omega$ est $\\omega = \\frac{3 + 3i\\sqrt{3}}{1 - 4} = -1 - i\\sqrt{3}$.\nVérification : $f(\\omega) = 2e^{i\\pi/3}(-1+i\\sqrt{3}) + 3 - i\\sqrt{3} = 2e^{i\\pi/3}(2e^{2i\\pi/3}) + 3 - i\\sqrt{3} = -4 + 3 - i\\sqrt{3} = -1 - i\\sqrt{3} = \\omega$. Exact !\nEnfin, $a = 2 e^{i\\pi/3} \\implies$ l’axe $\\Delta$ passe par $\\Omega(-1, -\\sqrt{3})$ et a pour vecteur directeur $\\vec{u}$ d’angle $\\frac{\\pi}{6}$ (pente $\\tan(\\pi/6) = \\frac{1}{\\sqrt{3}}$).',
      },
    ],
    exercices: [
      {
        id: 'm-ch9-ex1',
        section: 'math',
        chapterId: 'm-ch9',
        chapterTitle: 'Déplacements, Antidéplacements et Similitudes',
        niveau: 1,
        titre: 'Éléments caractéristiques de $z’ = (1-i)z + 2i$',
        competences: ['Déterminer centre, rapport et angle d’une similitude directe'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Exercice de cours',
        enonce: 'Déterminer les éléments caractéristiques de la transformation $z’ = (1 - i)z + 2i$.',
        correction:
          '$a = 1 - i = \\sqrt{2} e^{-i\\pi/4}$, donc rapport $k = \\sqrt{2}$ et angle $\\theta = -\\frac{\\pi}{4}$.\nCentre $\\omega = \\frac{2i}{1 - (1-i)} = \\frac{2i}{i} = 2$. C’est la similitude directe de centre $\\Omega(2)$, de rapport $\\sqrt{2}$ et d’angle $-\\frac{\\pi}{4}$.',
      },
      {
        id: 'm-ch9-ex2',
        section: 'math',
        chapterId: 'm-ch9',
        chapterTitle: 'Déplacements, Antidéplacements et Similitudes',
        niveau: 2,
        titre: 'Similitude directe définie par deux couples de points',
        competences: ['Déterminer $z’=az+b$ à partir de $f(A)=B$ et $f(B)=C$'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Soient $A(1), B(i), C(-2)$. Déterminer l’écriture complexe et les éléments de la similitude directe $S$ telle que $S(A)=B$ et $S(B)=C$.',
        correction:
          '$a = \\frac{z_C - z_B}{z_B - z_A} = \\frac{-2 - i}{i - 1} = \\frac{(-2-i)(-1-i)}{2} = \\frac{2 + 2i + i - 1}{2} = \\frac{1 + 3i}{2}$.\n$b = z_B - a z_A = i - \\frac{1+3i}{2} = \\frac{-1 - i}{2}$.\nRapport $k = |a| = \\frac{\\sqrt{10}}{2}$, angle $\\theta = \\arg(1+3i)$, centre $\\omega = \\frac{(-1-i)/2}{1 - (1+3i)/2} = \\frac{-1-i}{1 - 3i} = \\frac{(-1-i)(1+3i)}{10} = \\frac{2 - 4i}{10} = \\frac{1 - 2i}{5}$.',
      },
      {
        id: 'm-ch9-ex3',
        section: 'math',
        chapterId: 'm-ch9',
        chapterTitle: 'Déplacements, Antidéplacements et Similitudes',
        niveau: 3,
        titre: 'Spirale de points par similitude itérée',
        competences: ['Suites géométriques complexes', 'Somme de longueurs'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Baccalauréat',
        enonce: 'Soit $S$ la similitude directe de centre $O$, de rapport $\\frac{1}{2}$ et d’angle $\\frac{\\pi}{3}$. On pose $M_0(1)$ et $M_{n+1} = S(M_n)$. Calculer la longueur totale de la ligne brisée $L_n = \\sum_{k=0}^{n-1} M_k M_{k+1}$ et sa limite quand $n \\to +\\infty$.',
        correction:
          'On a $z_{n+1} = \\frac{1}{2}e^{i\\pi/3} z_n$, donc $z_n = \\left(\\frac{1}{2}\\right)^n e^{in\\pi/3}$.\n$M_0 M_1 = |\\frac{1}{2}e^{i\\pi/3} - 1| = \\sqrt{(\\frac{1}{4}-1)^2 + \\frac{3}{16}} = \\sqrt{\\frac{9}{16}+\\frac{3}{16}} = \\frac{\\sqrt{3}}{2}$.\nPar propriété des similitudes, $M_k M_{k+1} = \\left(\\frac{1}{2}\\right)^k M_0 M_1$. Ainsi $L_n = \\frac{\\sqrt{3}}{2} \\frac{1 - (1/2)^n}{1 - 1/2} = \\sqrt{3}\\left(1 - \\frac{1}{2^n}\\right) \\to \\sqrt{3}$.',
      },
      {
        id: 'm-ch9-ex4',
        section: 'math',
        chapterId: 'm-ch9',
        chapterTitle: 'Déplacements, Antidéplacements et Similitudes',
        niveau: 4,
        titre: 'Construction géométrique du centre sans complexes',
        competences: ['Cocyclicité et angles orientés de droites'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $S$ une similitude directe envoyant $A$ sur $A’$ et $B$ sur $B’$ ($A\\ne B, A’\\ne B’$), avec $(AB)$ non parallèle à $(A’B’)$. Soit $I = (AB) \\cap (A’B’)$. Montrer que le centre $\\Omega$ de $S$ appartient aux cercles circonscrits à $IAA’$ et $IBB’$.',
        correction:
          'Si $\\Omega = I$, c’est trivial. Sinon, l’angle de $S$ est $\\theta = (\\overrightarrow{AB}, \\overrightarrow{A’B’}) \\equiv (\\overrightarrow{IA}, \\overrightarrow{IA’})\\,[\\pi]$. Or par définition de $\\Omega$, $(\\overrightarrow{\\Omega A}, \\overrightarrow{\\Omega A’}) \\equiv \\theta\\,[2\\pi] \\equiv (\\overrightarrow{IA}, \\overrightarrow{IA’})\\,[\\pi]$. Donc les quatre points $\\Omega, I, A, A’$ sont cocycliques ! De même $\\Omega, I, B, B’$ sont cocycliques.',
      },
      {
        id: 'm-ch9-ex5',
        section: 'math',
        chapterId: 'm-ch9',
        chapterTitle: 'Déplacements, Antidéplacements et Similitudes',
        niveau: 5,
        titre: 'Composée d’une similitude directe et d’une réflexion',
        competences: ['Décomposition canonique d’une similitude indirecte'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $S$ la similitude directe de centre $O$, de rapport $k > 0$ ($k\\ne 1$) et d’angle $\\theta$, et $S_D$ la réflexion par rapport à une droite $D$ passant par $O$. Caractériser $S \\circ S_D$ et $S_D \\circ S$.',
        correction:
          '$S = h(O, k) \\circ R(O, \\theta)$. Comme $D$ passe par $O$, $h(O, k)$ commute avec $S_D$. Ainsi $S \\circ S_D = h(O, k) \\circ (R(O, \\theta) \\circ S_D)$. Or $R(O, \\theta) \\circ S_D$ est la réflexion d’axe $D_1 = R(O, \\theta/2)(D)$. C’est donc la similitude indirecte de centre $O$, de rapport $k$ et d’axe $D_1$. De même, $S_D \\circ S = h(O, k) \\circ S_{D_2}$ avec $D_2 = R(O, -\\theta/2)(D)$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 'm-ch9-pb1',
        titre: 'Points fixes et invariants par similitude dans un carré',
        contexte: 'Dans le plan orienté, soit $ABCD$ un carré direct de centre $O$ et $I$ le milieu de $[BC]$.',
        competences: ['Détermination géométrique et complexe de similitudes directes et indirectes'],
        questions: [
          {
            label: '1',
            enonce: 'Caractériser la similitude directe $S$ telle que $S(A) = B$ et $S(C) = D$.',
            correction: 'Attention : $S(A)=B$ et $S(C)=D$. Or $AC = BD$ et $(\\overrightarrow{AC}, \\overrightarrow{BD}) = +\\frac{\\pi}{2}$. C’est donc un déplacement (rapport $1$) d’angle $\\frac{\\pi}{2}$, précisément la rotation $R(O, \\frac{\\pi}{2})$ ? Vérifions : $R(O, \\pi/2)(A) = B$ et $R(O, \\pi/2)(C) = D$ ! Oui !',
          },
          {
            label: '2',
            enonce: 'Caractériser la similitude indirecte $\\sigma$ telle que $\\sigma(A) = O$ et $\\sigma(B) = C$.',
            correction:
              'Le rapport est $k = \\frac{OC}{AB} = \\frac{a\\sqrt{2}/2}{a} = \\frac{\\sqrt{2}}{2}$. On place dans un repère orthonormé direct $A(0)$, $B(1)$, $C(1+i)$, $D(i)$, $O(\\frac{1+i}{2})$. Alors $a = \\frac{z_C - z_O}{\\overline{z_B - z_A}} = \\frac{(1+i)/2}{1} = \\frac{1+i}{2}$. Comme $|a| = \\frac{\\sqrt{2}}{2}$ et $b = z_O = \\frac{1+i}{2}$, on trouve le centre $\\omega$ via $\\sigma \\circ \\sigma$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes couplent fréquemment similitudes et suites de points ou recherche de lieux géométriques (alignement, cercle d’Apollonius).',
      techniquesAvancees: ['Point de Miquel d’un quadrilatère complet', 'Cercle d’Apollonius et axe d’une similitude indirecte'],
      exercices: [
        {
          id: 'm-ch9-lp1',
          section: 'math',
          chapterId: 'm-ch9',
          chapterTitle: 'Déplacements, Antidéplacements et Similitudes',
          niveau: 5,
          titre: 'Théorème du point fixe pour une similitude directe itérée',
          competences: ['Convergence des itérés $S^n(M)$ quand $k < 1$'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Soit $S$ une similitude de rapport $k \\in ]0, 1[$ (directe ou indirecte). Sans utiliser les complexes, démontrer l’existence et l’unicité du point fixe $\\Omega$ par suite de Cauchy/adjacente, puis montrer que pour tout $M_0$, $M_n = S^n(M_0)$ converge vers $\\Omega$.',
          correction:
            'Unicité : si $S(\\Omega_1) = \\Omega_1$ et $S(\\Omega_2) = \\Omega_2$, alors $\\Omega_1\\Omega_2 = S(\\Omega_1)S(\\Omega_2) = k\\,\\Omega_1\\Omega_2 \\implies (1-k)\\Omega_1\\Omega_2 = 0 \\implies \\Omega_1 = \\Omega_2$.\nExistence : en choisissant $M_0$ quelconque et $M_{n+1} = S(M_n)$, on a $M_n M_{n+1} = k^n M_0 M_1$. En projetant sur les deux axes $(Ox)$ et $(Oy)$, les coordonnées $(x_n)$ et $(y_n)$ vérifient $|x_{n+1}-x_n| \\le k^n M_0 M_1$, ce qui permet de construire deux suites adjacentes encadrant $x_n$ et $y_n$ (car $\\sum k^n$ converge). Par continuité de $S$, la limite $\\Omega$ vérifie $S(\\Omega) = \\Omega$ et $M_n \\Omega = k^n M_0\\Omega \\to 0$.',
        },
      ],
      problemeTransversal: {
        id: 'm-ch9-lp-pb',
        titre: 'Similitudes et suite complexe couplée à l’arithmétique',
        contexte: 'Soit $S(z) = \\frac{1+i}{2}z + 1$ et $M_n(z_n)$ avec $z_0 = 0$, $z_{n+1} = S(z_n)$.',
        competences: ['Centre de similitude', 'Alignement périodique modulo 4'],
        questions: [
          {
            label: '1',
            enonce: 'Trouver le centre $\\Omega$ de $S$ et exprimer $z_n - \\omega$ en fonction de $n$.',
            correction: '$\\omega = \\frac{1}{1 - \\frac{1+i}{2}} = \\frac{2}{1-i} = 1+i$. Comme $z_{n+1} - \\omega = \\frac{1+i}{2}(z_n - \\omega)$, on a $z_n - \\omega = \\left(\\frac{\\sqrt{2}}{2}\\right)^n e^{in\\pi/4}(-1-i)$.',
          },
          {
            label: '2',
            enonce: 'Pour quelles valeurs de $n$ les points $\\Omega, M_0, M_n$ sont-ils alignés ?',
            correction: '$\\Omega, M_0, M_n$ sont alignés ssi $\\frac{z_n - \\omega}{z_0 - \\omega} \\in \\mathbb{R} \\iff e^{in\\pi/4} \\in \\mathbb{R} \\iff \\frac{n\\pi}{4} \\equiv 0\\,[\\pi] \\iff n \\equiv 0\\,[4]$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'Toute similitude directe s’écrit $z’=az+b$ et toute similitude indirecte $z’=a\\overline{z}+b$. Le rapport est $|a|$.',
      formulesEssentielles: [
        { nom: 'Centre similitude directe', formule: '\\omega = \\frac{b}{1 - a}', condition: 'a \\ne 1' },
        { nom: 'Centre similitude indirecte', formule: '\\omega = \\frac{a\\overline{b}+b}{1 - |a|^2}', condition: '|a| \\ne 1' },
      ],
      theoremesAConnaitre: ['Décomposition canonique des similitudes directes et indirectes'],
      methodesARetenir: ['Utiliser $f \\circ f = h(\\Omega, |a|^2)$ pour les similitudes indirectes.'],
      piegesClassiques: ['Appliquer $\\omega = \\frac{b}{1-a}$ à une similitude indirecte.'],
      competencesChecklist: ['Caractériser $z’=az+b$ et $z’=a\\overline{z}+b$', 'Trouver l’axe $\\Delta$'],
      exercicesVerification: [
        { question: 'Quel est le rapport et le centre de $z’ = 2\\overline{z} - 3$ ?', reponse: 'Rapport $2$, centre $\\omega = \\frac{2(-3)-3}{1-4} = 3$, axe réel $(Ox)$.' },
      ],
    },
  },
  {
    id: 'm-ch10',
    numero: 10,
    section: 'math',
    trimestre: '3ème Trimestre',
    domaine: 'Algèbre & Arithmétique',
    titre: 'Arithmétique dans $\\mathbb{Z}$',
    sousTitre: 'Divisibilité, congruences, PGCD/PPCM, Théorèmes de Bézout et de Gauss, Petit Théorème de Fermat, équations diophantiennes',
    estSpecifiqueSectionMath: true,
    differenceProgramme: 'Chapitre exclusif à la Section Mathématiques (totalement absent de la Section Sciences Expérimentales).',
    introduction: {
      presentation:
        'L’arithmétique dans $\\mathbb{Z}$ est l’un des joyaux du programme de la Section Mathématiques tunisienne. Elle développe le raisonnement discret, la manipulation des congruences, l’algorithme d’Euclide et les théorèmes structurants de Bézout, Gauss et Fermat.',
      importance:
        'Présente chaque année au Baccalauréat Mathématiques (3 à 4,5 points), souvent sous la forme d’un problème progressif combinant congruences, équation diophantienne $ax + by = c$ et cryptographie ou divisibilité.',
      objectifs: [
        'Maîtriser la division euclidienne et le calcul dans $\\mathbb{Z}/n\\mathbb{Z}$ (congruences).',
        'Calculer le PGCD par l’algorithme d’Euclide et trouver un couple de Bézout.',
        'Appliquer rigoureusement les théorèmes de Bézout et de Gauss.',
        'Résoudre toute équation diophantienne linéaire $ax + by = c$.',
        'Utiliser la décomposition en facteurs premiers et le Petit Théorème de Fermat.',
      ],
      competences: [
        'Déterminer le reste d’une grande puissance $a^n$ modulo $m$ par périodicité ou Fermat.',
        'Résoudre une congruence $ax \\equiv b\\,[n]$ en utilisant l’inverse modulo $n$.',
        'Rédiger la résolution complète de $ax + by = c$ (existence, solution particulière, solution générale par Gauss).',
      ],
      prerequis: ['Raisonnement par récurrence et par disjonction des cas', 'Nombres premiers'],
    },
    cours: [
      {
        type: 'Théorème',
        titre: 'Théorème de Bézout',
        hypotheses: '$a, b \\in \\mathbb{Z}$ non tous deux nuls.',
        enonce:
          '$$a \\wedge b = 1 \\iff \\exists (u, v) \\in \\mathbb{Z}^2,\\quad a u + b v = 1$$\nPlus généralement, $d = a \\wedge b \\implies \\exists (u, v) \\in \\mathbb{Z}^2,\\, au + bv = d$ (Identité de Bézout).',
        signification: 'Attention : la réciproque n’est vraie que pour $d = 1$ ! Si $au + bv = 6$, on peut seulement affirmer que $a \\wedge b$ divise $6$, pas qu’il vaut $6$.',
      },
      {
        type: 'Théorème',
        titre: 'Théorème de Gauss et corollaires',
        enonce:
          '- **Gauss** : Si $a \\mid bc$ et $a \\wedge b = 1$, alors $a \\mid c$.\n- **Corollaire 1** : Si $a \\mid c$, $b \\mid c$ et $a \\wedge b = 1$, alors $ab \\mid c$.\n- **Corollaire 2** : Si $p$ est premier et $p \\mid ab$, alors $p \\mid a$ ou $p \\mid b$.',
        demonstration:
          'Comme $a \\wedge b = 1$, par Bézout $\\exists u, v \\in \\mathbb{Z},\\, au + bv = 1$. En multipliant par $c$ : $acu + bcv = c$. Comme $a \\mid acu$ et $a \\mid bc$ (donc $a \\mid bcv$), $a$ divise la somme $c$.',
      },
      {
        type: 'Théorème',
        titre: 'Petit Théorème de Fermat',
        hypotheses: '$p$ est un nombre premier.',
        enonce:
          '1. Pour tout entier $a \\in \\mathbb{Z}$ : $a^p \\equiv a\\,[p]$.\n2. Si de plus $p \\nmid a$ (soit $a \\wedge p = 1$) : $a^{p-1} \\equiv 1\\,[p]$.',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Les congruences fonctionnent comme une horloge à $n$ heures : $14 \\equiv 2\\,[12]$ signifie qu’après $14$ heures, l’aiguille est sur $2$. Bézout garantit que si deux sauts $a$ et $b$ n’ont aucun diviseur commun autre que $1$, on peut atteindre exactement la case $1$ en combinant des pas de taille $a$ et de taille $b$.',
      explicationRigoureuse:
        '$\\mathbb{Z}/n\\mathbb{Z}$ est un anneau commutatif unitaire, et c’est un corps si et seulement si $n$ est premier (tout élément non nul est alors inversible par Bézout).',
      interpretationGraphique:
        'Les solutions de $ax + by = c$ sont les points à coordonnées entières situés sur la droite affine $ax + by = c$ du plan.',
      exempleConcret:
        'Comme $7$ est premier et $7 \\nmid 3$, $3^6 \\equiv 1\\,[7]$, donc $3^{2026} = 3^{6 \\times 337 + 4} \\equiv 3^4 = 81 \\equiv 4\\,[7]$.',
      contreExemple:
        'Attention : $6 \\mid 4 \\times 3$ mais $6 \\nmid 4$ et $6 \\nmid 3$ ! Gauss ne s’applique pas car $6 \\wedge 4 = 2 \\ne 1$. De même, $ab \\equiv ac\\,[n]$ ne permet de simplifier par $a$ que si $a \\wedge n = 1$ !',
    },
    methodes: [
      {
        titre: 'Résoudre l’équation diophantienne $ax + by = c$ dans $\\mathbb{Z}^2$',
        quandUtiliser: 'Question systématique : « Résoudre dans $\\mathbb{Z}\\times\\mathbb{Z}$ l’équation $ax + by = c$ ».',
        pourquoiCaMarche: 'On ramène l’équation à $a’(x - x_0) = b’(y_0 - y)$ avec $a’ \\wedge b’ = 1$, où Gauss impose que $b’$ divise $x - x_0$.',
        reconnaissance: 'Équation linéaire à deux inconnues entières.',
        etapes: [
          'Calculer $d = a \\wedge b$. Si $d \\nmid c$, aucune solution ($S = \\emptyset$). Sinon, diviser toute l’équation par $d$ pour obtenir $a’x + b’y = c’$ avec $a’ \\wedge b’ = 1$.',
          'Trouver une solution particulière $(x_0, y_0)$ (évidente ou par algorithme d’Euclide étendu).',
          'Écrire $a’(x - x_0) = b’(y_0 - y)$ et appliquer le théorème de Gauss : comme $b’ \\wedge a’ = 1$, $b’ \\mid (x - x_0)$, donc $x = x_0 + k b’$ ($k \\in \\mathbb{Z}$), puis $y = y_0 - k a’$.',
          'Effectuer la réciproque en vérifiant que $(x_0 + kb’, y_0 - ka’)$ satisfait bien l’équation.',
        ],
        erreursAEviter: ['Oublier la réciproque ou oublier de diviser par $d = a \\wedge b$ avant d’appliquer Gauss !'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Équation diophantienne et algorithme d’Euclide',
        enonce: 'Résoudre dans $\\mathbb{Z}^2$ l’équation $(E) : 29x - 17y = 5$.',
        correction:
          '1. Algorithme d’Euclide pour $29$ et $17$ :\n$29 = 1\\times 17 + 12$ ; $17 = 1\\times 12 + 5$ ; $12 = 2\\times 5 + 2$ ; $5 = 2\\times 2 + 1$. Donc $29 \\wedge 17 = 1$, l’équation admet des solutions.\nRemontons l’algorithme pour $1$ :\n$1 = 5 - 2\\times 2 = 5 - 2(12 - 2\\times 5) = 5\\times 5 - 2\\times 12 = 5(17 - 12) - 2\\times 12 = 5\\times 17 - 7\\times 12 = 5\\times 17 - 7(29 - 17) = 12\\times 17 - 7\\times 29$.\nEn multipliant par $5$ : $29(-35) - 17(-60) = 5$. Solution particulière : $(x_0, y_0) = (-35, -60)$ (ou plus simplement $(-1, -2)$? Vérifions : $29(-1) - 17(-2) = -29 + 34 = 5$ ! Encore plus simple : $(x_0, y_0) = (-1, -2)$, soit en ajoutant $(17, 29)$ : $(16, 27)$ ! Vérifions $-35 + 3\\times 17 = 16$ et $-60 + 3\\times 29 = 27$, c’est cohérent !).\n2. $(E) \\iff 29(x + 1) = 17(y + 2)$. Comme $29 \\wedge 17 = 1$, par le théorème de Gauss, $17 \\mid (x + 1)$, donc $x = -1 + 17k$ ($k \\in \\mathbb{Z}$), puis $y = -2 + 29k$.\nRéciproque : $29(17k - 1) - 17(29k - 2) = -29 + 34 = 5$.\nDonc $S = \\{(17k - 1,\\, 29k - 2) \\mid k \\in \\mathbb{Z}\\}$.',
      },
    ],
    exercices: [
      {
        id: 'm-ch10-ex1',
        section: 'math',
        chapterId: 'm-ch10',
        chapterTitle: 'Arithmétique dans Z',
        niveau: 1,
        titre: 'Inverse modulo $n$ et congruence linéaire',
        competences: ['Résoudre $ax \\equiv b\\,[n]$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Résoudre dans $\\mathbb{Z}$ : $7x \\equiv 5\\,[11]$.',
        correction:
          'Comme $7 \\times 8 = 56 \\equiv 1\\,[11]$, l’inverse de $7$ modulo $11$ est $8$. En multipliant la congruence par $8$ (qui est premier avec $11$) : $x \\equiv 40 \\equiv 7\\,[11]$. Donc $S = \\{11k + 7 \\mid k \\in \\mathbb{Z}\\}$.',
      },
      {
        id: 'm-ch10-ex2',
        section: 'math',
        chapterId: 'm-ch10',
        chapterTitle: 'Arithmétique dans Z',
        niveau: 2,
        titre: 'Divisibilité d’une suite de puissances par récurrence ou congruence',
        competences: ['Utiliser les congruences pour prouver une divisibilité'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Montrer que pour tout $n \\in \\mathbb{N}$, $3^{2n+1} + 2^{n+2}$ est divisible par $7$.',
        correction:
          '$3^{2n+1} + 2^{n+2} = 3\\cdot 9^n + 4\\cdot 2^n$. Or $9 \\equiv 2\\,[7]$, donc $3\\cdot 9^n + 4\\cdot 2^n \\equiv 3\\cdot 2^n + 4\\cdot 2^n = 7\\cdot 2^n \\equiv 0\\,[7]$. CQFD.',
      },
      {
        id: 'm-ch10-ex3',
        section: 'math',
        chapterId: 'm-ch10',
        chapterTitle: 'Arithmétique dans Z',
        niveau: 3,
        titre: 'Théorème de Fermat et inverse modulaire',
        competences: ['Petit Théorème de Fermat', 'Reste d’une grande puissance'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Baccalauréat',
        enonce: 'Déterminer le reste de la division euclidienne de $2026^{2027}$ par $13$.',
        correction:
          '$2026 = 13 \\times 155 + 11 \\equiv 11 \\equiv -2\\,[13]$. Comme $13$ est premier et $13 \\nmid (-2)$, par le Petit Théorème de Fermat, $(-2)^{12} \\equiv 1\\,[13]$.\nOr $2027 = 12 \\times 168 + 11$. Donc $2026^{2027} \\equiv (-2)^{11} = -2048\\,[13]$. Comme $2048 = 13 \\times 157 + 7$, $-2048 \\equiv -7 \\equiv 6\\,[13]$. Le reste est $6$.',
      },
      {
        id: 'm-ch10-ex4',
        section: 'math',
        chapterId: 'm-ch10',
        chapterTitle: 'Arithmétique dans Z',
        niveau: 4,
        titre: 'Système de congruences (Théorème des Restes Chinois)',
        competences: ['Combiner système de congruences et équation diophantienne'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de synthèse',
        enonce: 'Résoudre dans $\\mathbb{Z}$ le système : $\\begin{cases} x \\equiv 3\\,[7] \\\\ x \\equiv 5\\,[11] \\end{cases}$.',
        correction:
          'On cherche $x = 7u + 3 = 11v + 5$, soit $7u - 11v = 2$. Pour $u=5, v=3$, $35 - 33 = 2$. Par Gauss, $u = 5 + 11k$, donc $x = 7(5 + 11k) + 3 = 38 + 77k$. Vérification : $38 \\equiv 3\\,[7]$ et $38 \\equiv 5\\,[11]$. Donc $S = \\{77k + 38 \\mid k \\in \\mathbb{Z}\\}$.',
      },
      {
        id: 'm-ch10-ex5',
        section: 'math',
        chapterId: 'm-ch10',
        chapterTitle: 'Arithmétique dans Z',
        niveau: 5,
        titre: 'Équation $x^2 + y^2 \\equiv 0\\,[p]$ quand $p \\equiv 3\\,[4]$',
        competences: ['Petit théorème de Fermat', 'Descente ou contradiction sur l’exposant'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $p$ un nombre premier tel que $p \\equiv 3\\,[4]$ (ex: $p=3, 7, 11, 19\\dots$). Montrer que si $p \\mid (x^2 + y^2)$, alors $p \\mid x$ et $p \\mid y$.',
        correction:
          'Supposons par l’absurde que $p \\nmid x$ (et donc $p \\nmid y$ car sinon $p \\mid x$). Écrivons $p = 4k + 3$. Alors $x^2 \\equiv -y^2\\,[p]$. Élevons les deux membres à la puissance $\\frac{p-1}{2} = 2k + 1$ (impair) :\n$$x^{p-1} \\equiv (-1)^{2k+1} y^{p-1} = - y^{p-1}\\,[p]$$\nOr par le Petit Théorème de Fermat, puisque $p \\nmid x$ et $p \\nmid y$, on a $x^{p-1} \\equiv 1\\,[p]$ et $y^{p-1} \\equiv 1\\,[p]$. Cela donne $1 \\equiv -1\\,[p]$, soit $p \\mid 2$, impossible car $p \\ge 3$. Ainsi $p \\mid x$ et $p \\mid y$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 'm-ch10-pb1',
        titre: 'Nombres de Fermat et PGCD de $a^m - 1$ et $a^n - 1$',
        contexte: 'On étudie la divisibilité entre nombres de la forme $a^n - 1$ ($a \\ge 2$).',
        competences: ['Algorithme d’Euclide sur les exposants'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que si $n = qm + r$, alors $(a^n - 1) \\wedge (a^m - 1) = (a^m - 1) \\wedge (a^r - 1)$.',
            correction:
              '$a^n - 1 = a^{qm+r} - 1 = a^r(a^{qm} - 1) + (a^r - 1)$. Comme $a^m - 1$ divise $a^{qm} - 1$, tout diviseur commun à $a^n - 1$ et $a^m - 1$ divise $a^r - 1$, et réciproquement.',
          },
          {
            label: '2',
            enonce: 'En déduire que $(a^n - 1) \\wedge (a^m - 1) = a^{n \\wedge m} - 1$.',
            correction:
              'En appliquant l’algorithme d’Euclide simultanément aux couples $(n, m)$ et $(a^n-1, a^m-1)$, on aboutit en un nombre fini d’étapes à $(a^{n\\wedge m} - 1) \\wedge (a^0 - 1) = a^{n\\wedge m} - 1$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'En Lycée Pilote, l’arithmétique explore les propriétés profondes de $\\mathbb{Z}/p\\mathbb{Z}$ (Fermat, Wilson, ordre multiplicatif, équations diophantiennes non linéaires).',
      techniquesAvancees: ['Ordre d’un élément modulo $p$ ($d \\mid p-1$)', 'Factorisation de Sophie Germain et descente infinie'],
      exercices: [
        {
          id: 'm-ch10-lp1',
          section: 'math',
          chapterId: 'm-ch10',
          chapterTitle: 'Arithmétique dans Z',
          niveau: 5,
          titre: 'Théorème de Wilson : $(p-1)! \\equiv -1\\,[p]$',
          competences: ['Inverses modulo $p$', 'Regroupement par paires'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Soit $p \\ge 3$ premier. Montrer que les seuls éléments de $\\{1, \\dots, p-1\\}$ égaux à leur inverse modulo $p$ sont $1$ et $p-1$. En déduire que $(p-1)! \\equiv -1\\,[p]$.',
          correction:
            '$x^2 \\equiv 1\\,[p] \\iff p \\mid (x-1)(x+1) \\iff p \\mid x-1$ ou $p \\mid x+1$ (Gauss/Euclide car $p$ premier) $\\iff x \\equiv 1$ ou $x \\equiv p-1\\,[p]$.\nAinsi les $p-3$ entiers de $\\{2, \\dots, p-2\\}$ s’apparient par couples d’inverses distincts $\{x, x^{-1}\}$ dont le produit vaut $1\\,[p]$. Par suite, $(p-1)! \\equiv 1 \\cdot 1 \\cdot (p-1) \\equiv -1\\,[p]$.',
        },
      ],
      problemeTransversal: {
        id: 'm-ch10-lp-pb',
        titre: 'Principe du chiffrement RSA (application au Bac Math)',
        contexte: 'Soient $p = 5$, $q = 11$, $N = pq = 55$, $\\varphi(N) = (p-1)(q-1) = 40$, et l’exposant public $e = 7$.',
        competences: ['Bézout pour trouver la clé privée $d$', 'Petit Théorème de Fermat et Théorème chinois'],
        questions: [
          {
            label: '1',
            enonce: 'Déterminer la clé privée $d \\in \\{1, \\dots, 39\\}$ telle que $e d \\equiv 1\\,[40]$.',
            correction: '$7d \\equiv 1\\,[40]$. Comme $7 \\times 23 = 161 = 4\\times 40 + 1$, on obtient $d = 23$.',
          },
          {
            label: '2',
            enonce: 'Montrer que pour tout message $M \\in \\{0, \\dots, 54\\}$, $(M^7)^{23} \\equiv M\\,[55]$.',
            correction:
              '$M^{161} = M^{4\\times 40 + 1}$. Modulo $5$ : si $5 \\mid M$, c’est $0 \\equiv M$ ; si $5 \\nmid M$, $M^4 \\equiv 1\\,[5]$ (Fermat) donc $M^{161} = (M^4)^{40} M \\equiv M\\,[5]$. Modulo $11$ : de même $M^{10} \\equiv 1\\,[11] \\implies M^{161} = (M^{10})^{16} M \\equiv M\\,[11]$. Comme $5 \\wedge 11 = 1$, par le corollaire de Gauss, $55 \\mid (M^{161} - M)$, soit $M^{161} \\equiv M\\,[55]$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'L’arithmétique repose sur la division euclidienne, le couple Bézout-Gauss et les congruences modulaires (avec le Petit Théorème de Fermat quand le module est premier).',
      formulesEssentielles: [
        { nom: 'Bézout', formule: 'a \\wedge b = 1 \\iff \\exists (u,v)\\in\\mathbb{Z}^2,\\, au+bv=1', condition: 'a,b \\in \\mathbb{Z}' },
        { nom: 'Petit Théorème de Fermat', formule: 'a^{p-1} \\equiv 1\\,[p]', condition: 'p \\text{ premier et } p \\nmid a' },
      ],
      theoremesAConnaitre: ['Bézout', 'Gauss', 'Petit Théorème de Fermat', 'Décomposition unique en facteurs premiers'],
      methodesARetenir: ['Toujours vérifier $a \\wedge b = 1$ avant d’appliquer Gauss.'],
      piegesClassiques: ['Simplifier une congruence par $k$ sans vérifier $k \\wedge n = 1$.'],
      competencesChecklist: ['Résoudre $ax+by=c$', 'Calculer $a^n \\bmod m$', 'Système de congruences'],
      exercicesVerification: [
        { question: 'Quel est le reste de $2^{100}$ modulo $11$ ?', reponse: '$2^{10} \\equiv 1\\,[11]$ (Fermat), donc $2^{100} = (2^{10})^{10} \\equiv 1\\,[11]$.' },
      ],
    },
  },
];
