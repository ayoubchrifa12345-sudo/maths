import { ChapterData } from '../types/mathBook';

export const TOME1_CHAPTERS_A: ChapterData[] = [
  {
    id: 'm-ch1',
    numero: 1,
    section: 'math',
    trimestre: '1er Trimestre',
    domaine: 'Analyse',
    titre: 'Limites, Continuité et Fonctions Réciproques',
    sousTitre: 'Théorème des valeurs intermédiaires, bijection, fonction racine n-ième et branches infinies',
    introduction: {
      presentation:
        'Ce chapitre inaugural pose les fondations de toute l’analyse en 4ème Mathématiques. Il généralise l’étude locale (limites, continuité en un point) à l’étude globale sur un intervalle (image d’un intervalle, théorème des valeurs intermédiaires, existence et régularité des fonctions réciproques).',
      importance:
        'Au Baccalauréat tunisien, la démonstration de l’existence et de l’unicité d’une solution $\\alpha$ à $f(x)=k$ ainsi que l’étude des fonctions réciproques interviennent dans plus de 80 % des problèmes d’analyse.',
      objectifs: [
        'Maîtriser les théorèmes de comparaison et de composition des limites.',
        'Justifier la continuité d’une fonction sur un intervalle et étudier un prolongement par continuité.',
        'Appliquer rigoureusement le TVI et le théorème de la bijection.',
        'Déterminer l’expression ou le tableau de variation de $f^{-1}$ et tracer $\\mathcal{C}_{f^{-1}}$.',
        'Construire et manipuler la fonction racine $n$-ième $x \\mapsto \\sqrt[n]{x}$.',
      ],
      competences: [
        'Lever une forme indéterminée par factorisation, quantité conjuguée ou changement de variable.',
        'Encadrer une racine $\\alpha$ à une précision donnée par dichotomie ou balayage.',
        'Justifier qu’une fonction réalise une bijection d’un intervalle $I$ sur $J=f(I)$.',
      ],
      prerequis: [
        'Limites usuelles de 3ème année (polynômes, fractions rationnelles, $\\frac{\\sin x}{x}$ en $0$).',
        'Sens de variation, extremums et résolution d’inéquations.',
      ],
    },
    cours: [
      {
        type: 'Théorème',
        titre: 'Théorèmes de comparaison et des gendarmes',
        hypotheses: 'Soient $f, g, h$ définies au voisinage de $a \\in \\overline{\\mathbb{R}}$ (sauf éventuellement en $a$).',
        enonce:
          '1. **Encadrement (Gendarmes)** : Si $g(x) \\le f(x) \\le h(x)$ au voisinage de $a$ et $\\lim_a g = \\lim_a h = \\ell \\in \\mathbb{R}$, alors $\\lim_a f = \\ell$.\n2. **Comparaison à l’infini** : Si $f(x) \\ge g(x)$ et $\\lim_a g = +\\infty$, alors $\\lim_a f = +\\infty$. Si $f(x) \\le g(x)$ et $\\lim_a g = -\\infty$, alors $\\lim_a f = -\\infty$.',
        signification: 'Permet de calculer des limites de fonctions oscillantes (comme $x\\sin(1/x)$) ou majorées/minorées sans calcul algébrique direct.',
      },
      {
        type: 'Théorème',
        titre: 'Continuité d’une fonction composée',
        hypotheses: '$f$ définie sur $I$, $g$ définie sur $J$ avec $f(I) \\subset J$, $a \\in I$.',
        enonce:
          'Si $f$ est continue en $a$ et $g$ est continue en $f(a)$, alors $g \\circ f$ est continue en $a$. En particulier, si $f$ est continue sur $I$ et $g$ est continue sur $J$, $g \\circ f$ est continue sur $I$.',
      },
      {
        type: 'Théorème',
        titre: 'Théorème des Valeurs Intermédiaires (TVI) et Théorème de la Bijection',
        hypotheses: '$f$ est continue sur un intervalle $I$ contenant $a$ et $b$ ($a < b$).',
        enonce:
          '1. **Image d’un intervalle** : L’image d’un intervalle $I$ par une fonction continue est un intervalle. Si $I=[a,b]$ est fermé borné, $f([a,b]) = [m, M]$ où $m=\\min_{[a,b]}f$ et $M=\\max_{[a,b]}f$.\n2. **TVI** : Pour tout réel $k$ compris entre $f(a)$ et $f(b)$, il existe au moins un $c \\in [a,b]$ tel que $f(c)=k$.\n3. **Théorème de la bijection** : Si de plus $f$ est **strictement monotone** sur $I$, alors $f$ réalise une bijection de $I$ sur $J = f(I)$. Sa bijection réciproque $f^{-1} : J \\to I$ est continue et de même sens de variation que $f$.',
        signification: 'La continuité garantit l’existence d’au moins une solution ; la stricte monotonie garantit l’unicité.',
        demonstration:
          'Unicité : si $c_1 \\ne c_2$ dans $I$, la stricte monotonie implique $f(c_1) \\ne f(c_2)$, donc deux antécédents distincts ne peuvent avoir la même image $k$. Continuité de $f^{-1}$ : admise au niveau du Baccalauréat ou établie via l’image d’intervalles ouverts dans le cas strictement monotone.',
      },
      {
        type: 'Définition',
        titre: 'Fonction racine n-ième ($n \\in \\mathbb{N}^*$)',
        hypotheses: '$n \\ge 1$, $x \\in [0, +\\infty[$.',
        enonce:
          'La fonction $x \\mapsto x^n$ est continue et strictement croissante sur $[0, +\\infty[$ à valeurs dans $[0, +\\infty[$. Elle admet donc une bijection réciproque appelée **fonction racine $n$-ième**, notée $x \\mapsto \\sqrt[n]{x} = x^{1/n}$.\n$$\\forall x \\ge 0,\\, \\forall y \\ge 0,\\quad y = \\sqrt[n]{x} \\iff y^n = x$$',
        signification: 'On généralise ensuite aux exposants rationnels $x^{p/q} = (\\sqrt[q]{x})^p$ pour $x>0$.',
      },
      {
        type: 'Formule',
        titre: 'Asymptotes et branches infinies',
        enonce:
          'Lorsque $\\lim_{x\\to\\pm\\infty} f(x) = \\pm\\infty$, on étudie $a = \\lim_{x\\to\\pm\\infty} \\frac{f(x)}{x}$ :\n- Si $a = 0$ : branche parabolique de direction $(Ox)$.\n- Si $a = \\pm\\infty$ : branche parabolique de direction $(Oy)$.\n- Si $a \\in \\mathbb{R}^*$, on étudie $b = \\lim_{x\\to\\pm\\infty} (f(x) - ax)$ : si $b \\in \\mathbb{R}$, la droite $y = ax+b$ est asymptote oblique ; si $b = \\pm\\infty$, branche parabolique de direction $y=ax$.',
        signification: 'Permet de prévoir l’allure géométrique exacte de $\\mathcal{C}_f$ à l’infini.',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Une fonction continue sur un intervalle peut être tracée sans lever le crayon. Si vous partez d’une altitude $f(a) < 0$ et arrivez à $f(b) > 0$, vous devez forcément traverser l’altitude $0$ au moins une fois. Si en plus vous ne faites que monter (strictement croissante), vous ne traversez le niveau $0$ qu’une seule fois.',
      explicationRigoureuse:
        'Topologiquement, l’image d’un connexe de $\\mathbb{R}$ (un intervalle) par une application continue est un connexe de $\\mathbb{R}$. La stricte monotonie assure l’injectivité sur $I$, et la définition de $J=f(I)$ assure la surjectivité, d’où le caractère bijectif.',
      interpretationGraphique:
        'Dans un repère orthonormé $(O,\\vec{i},\\vec{j})$, la courbe $\\mathcal{C}_{f^{-1}}$ est la symétrique de $\\mathcal{C}_f$ par rapport à la première bissectrice $\\Delta : y = x$.',
      exempleConcret:
        'Pour $f(x) = x^3 + x - 1$ sur $\\mathbb{R}$, $f$ est continue et strictement croissante ($f’(x) = 3x^2+1 > 0$). Comme $f(0)=-1 < 0$ et $f(1)=1 > 0$, l’équation $f(x)=0$ admet une unique solution $\\alpha \\in ]0, 1[$.',
      contreExemple:
        'La fonction $g(x) = \\frac{1}{x}$ vérifie $g(-1) = -1 < 0$ et $g(1) = 1 > 0$, mais $g(x)=0$ n’a aucune solution ! Pourquoi ? Parce que $g$ n’est pas continue sur $[-1, 1]$ (discontinue en $0$).',
      diagramId: 'tvi-bijection',
    },
    methodes: [
      {
        titre: 'Lever une forme indéterminée avec radicaux ou fonctions trigonométriques',
        quandUtiliser: 'Devant $\\infty - \\infty$ ou $\\frac{0}{0}$ contenant $\\sqrt{A(x)}$ ou $\\sin(u(x))$.',
        pourquoiCaMarche: 'La multiplication par la quantité conjuguée fait apparaître $A - B^2$, supprimant les racines ; pour les fonctions trigonométriques, on ramène au taux d’accroissement ou à $\\lim_{u\\to 0}\\frac{\\sin u}{u} = 1$.',
        reconnaissance: 'Présence de $\\sqrt{x^2+ax+b} - cx$ en $\\pm\\infty$, ou $1 - \\cos(x)$ en $0$.',
        etapes: [
          'En $\\pm\\infty$, factoriser d’abord par $|x|$ sous la racine : $\\sqrt{x^2+ax+b} = |x|\\sqrt{1+\\frac{a}{x}+\\frac{b}{x^2}}$.',
          'Si le coefficient dominant s’annule (ex: $\\sqrt{x^2+x} - x$ en $+\\infty$), multiplier numérateur et dénominateur par la quantité conjuguée.',
          'Conclure en vérifiant le signe du dénominateur.',
        ],
        erreursAEviter: [
          'Écrire $\\sqrt{x^2} = x$ lorsque $x \\to -\\infty$ ! En réalité $\\sqrt{x^2} = |x| = -x$ pour $x < 0$.',
          'Oublier que $\\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$ (et non $0$).',
        ],
        alternatives: 'Utiliser l’encadrement ou le taux de variation $f’(a)$ si l’expression est de la forme $\\frac{f(x)-f(a)}{x-a}$.',
      },
      {
        titre: 'Montrer que $f$ réalise une bijection et expliciter $f^{-1}$',
        quandUtiliser: 'Question explicite « Montrer que $f$ réalise une bijection de $I$ sur $J$ à préciser, puis déterminer $f^{-1}(x)$ ».',
        pourquoiCaMarche: 'Le théorème de la bijection donne l’existence de $f^{-1}$ sans nécessiter sa formule explicite, puis la résolution de $y=f(x)$ fournit son expression.',
        reconnaissance: 'Intervalle $I$ où $f’$ garde un signe constant (et ne s’annule qu’en des points isolés).',
        etapes: [
          'Justifier la continuité de $f$ sur $I$.',
          'Justifier la stricte monotonie sur $I$ (via le signe de $f’$ ou la composition).',
          'Calculer l’intervalle image $J = f(I)$ en prenant les valeurs ou limites aux bornes (attention à l’ordre des bornes si $f$ est décroissante !).',
          'Pour expliciter $f^{-1}(y)$, poser $x \\in I$ et $y \\in J$ et résoudre $f(x) = y$ en exprimant $x$ en fonction de $y$ grâce aux contraintes de signe de $x \\in I$.',
        ],
        erreursAEviter: [
          'Choisir le mauvais signe lors de l’extraction d’une racine carrée ($x = \\pm\\sqrt{\\dots}$). Toujours contrôler avec l’appartenance de $x$ à $I$.',
        ],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Fondamental',
        titre: 'Limite en $-\\infty$ avec valeur absolue cachée',
        enonce: 'Calculer $\\lim_{x\\to -\\infty} \\left(\\sqrt{4x^2 + 3x + 1} + 2x\\right)$.',
        correction:
          'Pour $x < 0$, $\\sqrt{4x^2 + 3x + 1} = |x|\\sqrt{4 + \\frac{3}{x} + \\frac{1}{x^2}} = -x\\sqrt{4 + \\frac{3}{x} + \\frac{1}{x^2}}$, donc on a une forme indéterminée $+\\infty - \\infty$.\nMultiplions par la quantité conjuguée :\n$$\\sqrt{4x^2+3x+1} + 2x = \\frac{(4x^2+3x+1) - 4x^2}{\\sqrt{4x^2+3x+1} - 2x} = \\frac{3x+1}{-x\\sqrt{4+\\frac{3}{x}+\\frac{1}{x^2}} - 2x}$$\nEn factorisant par $x$ ($x \\ne 0$) :\n$$= \\frac{x\\left(3 + \\frac{1}{x}\\right)}{x\\left(-\\sqrt{4+\\frac{3}{x}+\\frac{1}{x^2}} - 2\\right)} = \\frac{3 + \\frac{1}{x}}{-\\sqrt{4+\\frac{3}{x}+\\frac{1}{x^2}} - 2}$$\nPar passage à la limite quand $x \\to -\\infty$, on obtient $\\frac{3}{-2 - 2} = -\\frac{3}{4}$.',
      },
      {
        categorie: 'Type Baccalauréat',
        titre: 'TVI, bijection et encadrement sur $[0, +\\infty[$',
        enonce:
          'Soit $f$ définie sur $[0, +\\infty[$ par $f(x) = x\\sqrt{x+1} - 1$.\n1. Montrer que $f$ réalise une bijection de $[0, +\\infty[$ sur un intervalle $J$ à préciser.\n2. En déduire que l’équation $f(x) = 0$ admet une unique solution $\\alpha$ et vérifier que $0{,}7 < \\alpha < 0{,}8$.',
        correction:
          '1. $f$ est continue sur $[0, +\\infty[$ comme produit et somme de fonctions continues sur $[0, +\\infty[$. Sur $[0, +\\infty[$, les fonctions $x \\mapsto x$ et $x \\mapsto \\sqrt{x+1}$ sont positives et strictement croissantes, donc leur produit $x\\sqrt{x+1}$ est strictement croissant sur $[0, +\\infty[$, ainsi que $f$.\nOn a $f(0) = -1$ et $\\lim_{x\\to+\\infty} f(x) = +\\infty$. Par le théorème de la bijection, $f$ réalise une bijection de $[0, +\\infty[$ sur $J = [-1, +\\infty[$.\n2. Comme $0 \\in [-1, +\\infty[$, l’équation $f(x) = 0$ admet une unique solution $\\alpha \\in [0, +\\infty[$.\nCalculons $f(0{,}7) = 0{,}7\\sqrt{1{,}7} - 1$. Or $(0{,}7)^2 \\times 1{,}7 = 0{,}49 \\times 1{,}7 = 0{,}833 < 1$, donc $0{,}7\\sqrt{1{,}7} < 1$, soit $f(0{,}7) < 0$.\nDe même, $(0{,}8)^2 \\times 1{,}8 = 0{,}64 \\times 1{,}8 = 1{,}152 > 1$, donc $f(0{,}8) > 0$. Par stricte croissance de $f$, $0{,}7 < \\alpha < 0{,}8$.',
      },
      {
        categorie: 'Lycée Pilote',
        titre: 'Prolongement par continuité et bijection réciproque',
        enonce:
          'Soit $f$ définie sur $]0, +\\infty[$ par $f(x) = \\frac{\\sqrt{x^2+1}-1}{x}$.\n1. Montrer que $f$ est prolongeable par continuité en $0$. On note $\\tilde{f}$ ce prolongement.\n2. Montrer que $\\tilde{f}$ réalise une bijection de $[0, +\\infty[$ sur $[0, 1[$ et expliciter $\\tilde{f}^{-1}(y)$ pour $y \\in [0, 1[$.',
        correction:
          '1. Pour $x > 0$, $f(x) = \\frac{x^2}{x(\\sqrt{x^2+1}+1)} = \\frac{x}{\\sqrt{x^2+1}+1}$. Quand $x \\to 0^+$, $f(x) \\to 0$. Ainsi $\\tilde{f}(0) = 0$ prolonge $f$ par continuité sur $[0, +\\infty[$.\n2. Pour $x > 0$, $\\tilde{f}’(x) = \\frac{\\sqrt{x^2+1}+1 - x\\cdot\\frac{x}{\\sqrt{x^2+1}}}{(\\sqrt{x^2+1}+1)^2} = \\frac{1 + \\sqrt{x^2+1}}{\\sqrt{x^2+1}(\\sqrt{x^2+1}+1)^2} = \\frac{1}{\\sqrt{x^2+1}(\\sqrt{x^2+1}+1)} > 0$.\nDonc $\\tilde{f}$ est continue et strictement croissante sur $[0, +\\infty[$. De plus $\\tilde{f}(0)=0$ et $\\lim_{x\\to+\\infty} \\tilde{f}(x) = \\lim_{x\\to+\\infty} \\frac{1}{\\sqrt{1+1/x^2}+1/x} = 1$. Ainsi $\\tilde{f}$ est bijective de $[0, +\\infty[$ sur $[0, 1[$.\nPour $y \\in ]0, 1[$ et $x > 0$ : $\\frac{\\sqrt{x^2+1}-1}{x} = y \\iff \\sqrt{x^2+1} = xy + 1$. Comme $xy+1 > 0$, cela équivaut à $x^2+1 = x^2y^2 + 2xy + 1 \\iff x(1-y^2) = 2y$ (car $x > 0$). D’où $x = \\frac{2y}{1-y^2}$, formule encore valable pour $y=0$. Ainsi $\\forall y \\in [0, 1[,\\, \\tilde{f}^{-1}(y) = \\frac{2y}{1-y^2}$.',
      },
    ],
    exercices: [
      {
        id: 'm-ch1-ex1',
        section: 'math',
        chapterId: 'm-ch1',
        chapterTitle: 'Limites, Continuité et Fonctions Réciproques',
        niveau: 1,
        titre: 'Continuité d’une fonction définie par morceaux',
        competences: ['Étudier la continuité à gauche et à droite en un point', 'Déterminer un paramètre de raccordement'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce:
          'Soit $f$ définie sur $\\mathbb{R}$ par $f(x) = \\frac{\\sin(3x)}{x}$ si $x < 0$, $f(0) = a$, et $f(x) = \\sqrt{x+b} + 1$ si $x > 0$. Déterminer les réels $a$ et $b$ (avec $b \\ge 0$) pour que $f$ soit continue en $0$.',
        correction:
          'Calculons les limites à gauche et à droite en $0$ :\n- $\\lim_{x\\to 0^-} f(x) = \\lim_{x\\to 0^-} 3 \\frac{\\sin(3x)}{3x} = 3 \\times 1 = 3$.\n- $\\lim_{x\\to 0^+} f(x) = \\sqrt{b} + 1$.\nPour que $f$ soit continue en $0$, il faut et il suffit que $\\lim_{0^-} f = \\lim_{0^+} f = f(0)$, soit $a = 3$ et $\\sqrt{b} + 1 = 3 \\iff \\sqrt{b} = 2 \\iff b = 4$.',
      },
      {
        id: 'm-ch1-ex2',
        section: 'math',
        chapterId: 'm-ch1',
        chapterTitle: 'Limites, Continuité et Fonctions Réciproques',
        niveau: 2,
        titre: 'Théorème des gendarmes et partie entière',
        competences: ['Utiliser l’encadrement de la partie entière $E(x)$', 'Appliquer le théorème des gendarmes'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Déterminer $\\lim_{x\\to +\\infty} \\frac{E(x) + E(2x)}{x}$ et $\\lim_{x\\to 0} x\\, E\\left(\\frac{1}{x}\\right)$, où $E(x)$ désigne la partie entière de $x$.',
        correction:
          '1. Par définition de la partie entière, $\\forall t \\in \\mathbb{R},\\, t - 1 < E(t) \\le t$.\nAinsi, $x - 1 < E(x) \\le x$ et $2x - 1 < E(2x) \\le 2x$. En additionnant : $3x - 2 < E(x) + E(2x) \\le 3x$. Pour $x > 0$, en divisant par $x$ :\n$$3 - \\frac{2}{x} < \\frac{E(x) + E(2x)}{x} \\le 3$$\nPar le théorème des gendarmes, $\\lim_{x\\to +\\infty} \\frac{E(x) + E(2x)}{x} = 3$.\n2. Pour $x \\ne 0$, $\\frac{1}{x} - 1 < E\\left(\\frac{1}{x}\\right) \\le \\frac{1}{x}$.\n- Si $x > 0$, on multiplie par $x > 0$ : $1 - x < x E(1/x) \\le 1$.\n- Si $x < 0$, on multiplie par $x < 0$ (sens inversé) : $1 \\le x E(1/x) < 1 - x$.\nDans les deux cas, $|x E(1/x) - 1| \\le |x|$, donc par encadrement $\\lim_{x\\to 0} x E(1/x) = 1$.',
      },
      {
        id: 'm-ch1-ex3',
        section: 'math',
        chapterId: 'm-ch1',
        chapterTitle: 'Limites, Continuité et Fonctions Réciproques',
        niveau: 3,
        titre: 'Équation avec racine n-ième et bijection',
        competences: ['Manipuler $\\sqrt[n]{x}$', 'Appliquer le théorème de la bijection'],
        typeRaisonnement: 'Étude de fonction',
        formatExamen: 'Devoir de contrôle',
        enonce:
          'On considère sur $[0, +\\infty[$ la fonction $f(x) = \\sqrt[3]{x} + \\sqrt{x}$.\n1. Étudier la monotonie et les limites de $f$, puis montrer que $f$ réalise une bijection de $[0, +\\infty[$ sur $[0, +\\infty[$.\n2. Résoudre l’équation $f(x) = 12$ sans utiliser de calculatrice.',
        correction:
          '1. Les fonctions $x \\mapsto \\sqrt[3]{x}$ et $x \\mapsto \\sqrt{x}$ sont continues et strictement croissantes sur $[0, +\\infty[$. Leur somme $f$ est donc continue et strictement croissante sur $[0, +\\infty[$. Comme $f(0) = 0$ et $\\lim_{x\\to+\\infty} f(x) = +\\infty$, $f$ réalise une bijection de $[0, +\\infty[$ sur $[0, +\\infty[$.\n2. D’après la bijection, l’équation $f(x) = 12$ admet une unique solution dans $[0, +\\infty[$. Posons $t = \\sqrt[6]{x} \\ge 0$ (donc $x = t^6$). Alors $\\sqrt[3]{x} = t^2$ et $\\sqrt{x} = t^3$. L’équation devient $t^3 + t^2 = 12$.\nOn remarque que $t = 2$ est solution ($2^3 + 2^2 = 8 + 4 = 12$). Par unicité, $t = 2$, d’où $x = 2^6 = 64$.',
      },
      {
        id: 'm-ch1-ex4',
        section: 'math',
        chapterId: 'm-ch1',
        chapterTitle: 'Limites, Continuité et Fonctions Réciproques',
        niveau: 4,
        titre: 'Point fixe d’une fonction continue sur $[0, 1]$',
        competences: ['Construire une fonction auxiliaire adaptée au TVI', 'Rédiger une preuve théorique rigoureuse'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Lycée Pilote',
        enonce:
          'Soit $f : [0, 1] \\to [0, 1]$ une fonction continue telle que $f(0) > 0$ et $f(1) < 1$ (ou plus généralement sans hypothèse stricte : $f([0,1]) \\subset [0,1]$). Montrer qu’il existe au moins un réel $c \\in [0, 1]$ tel que $f(c) = c$.\nApplication : Si de plus $f$ est décroissante, montrer l’unicité de $c$.',
        correction:
          'Considérons la fonction auxiliaire $g(x) = f(x) - x$ définie sur $[0, 1]$.\n$g$ est continue sur $[0, 1]$ comme différence de deux fonctions continues.\nComme $f([0, 1]) \\subset [0, 1]$, on a $f(0) \\ge 0 \\implies g(0) = f(0) - 0 \\ge 0$, et $f(1) \\le 1 \\implies g(1) = f(1) - 1 \\le 0$.\nSi $g(0)=0$ ou $g(1)=0$, $c=0$ ou $c=1$ convient. Sinon $g(0) > 0$ et $g(1) < 0$, donc d’après le TVI appliqué à $g$ sur $[0, 1]$, il existe $c \\in ]0, 1[$ tel que $g(c) = 0$, soit $f(c) = c$.\n**Application** : Si $f$ est décroissante, alors $-x$ étant strictement décroissante, $g(x) = f(x) - x$ est strictement décroissante sur $[0, 1]$. L’équation $g(x) = 0$ admet donc au plus une solution. D’où l’unicité du point fixe $c$.',
      },
      {
        id: 'm-ch1-ex5',
        section: 'math',
        chapterId: 'm-ch1',
        chapterTitle: 'Limites, Continuité et Fonctions Réciproques',
        niveau: 5,
        titre: 'Théorème de la corde universelle (cas $n$)',
        competences: ['Démonstration d’existence par TVI avec fonction auxiliaire paramétrée'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce:
          'Soit $f : [0, 1] \\to \\mathbb{R}$ continue telle que $f(0) = f(1)$. Montrer que pour tout entier naturel $n \\ge 1$, il existe $c \\in \\left[0, 1 - \\frac{1}{n}\\right]$ tel que $f\\left(c + \\frac{1}{n}\\right) = f(c)$.',
        correction:
          'Posons sur $\\left[0, 1 - \\frac{1}{n}\\right]$ la fonction continue $g(x) = f\\left(x + \\frac{1}{n}\\right) - f(x)$.\nCalculons la somme télescopique :\n$$\\sum_{k=0}^{n-1} g\\left(\\frac{k}{n}\\right) = \\sum_{k=0}^{n-1} \\left(f\\left(\\frac{k+1}{n}\\right) - f\\left(\\frac{k}{n}\\right)\\right) = f(1) - f(0) = 0$$\nSi tous les termes $g(k/n)$ étaient strictement positifs, leur somme serait $> 0$ ; s’ils étaient tous strictement négatifs, leur somme serait $< 0$. Donc, ou bien un des termes est nul (ce qui donne $c = k/n$), ou bien il existe deux indices $i, j$ tels que $g(i/n) < 0$ et $g(j/n) > 0$. Par le TVI appliqué à la fonction continue $g$ entre $i/n$ et $j/n$, il existe $c \\in [0, 1 - 1/n]$ tel que $g(c) = 0$, soit $f(c + 1/n) = f(c)$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 'm-ch1-pb1',
        titre: 'Étude complète d’une fonction irrationnelle et de sa réciproque',
        contexte: 'On considère la fonction $f$ définie sur $[1, +\\infty[$ par $f(x) = x - \\sqrt{x^2 - 1}$.',
        competences: ['Branches infinies', 'Bijection réciproque', 'Symétrie des courbes'],
        questions: [
          {
            label: '1',
            enonce: 'Calculer $\\lim_{x\\to+\\infty} f(x)$ et interpréter graphiquement le résultat.',
            correction:
              'Pour $x \\ge 1$, $f(x) = \\frac{x^2 - (x^2-1)}{x + \\sqrt{x^2-1}} = \\frac{1}{x + \\sqrt{x^2-1}}$. Quand $x \\to +\\infty$, le dénominateur tend vers $+\\infty$, donc $\\lim_{x\\to+\\infty} f(x) = 0^+$. La droite d’équation $y = 0$ est asymptote horizontale à $\\mathcal{C}_f$ au voisinage de $+\\infty$.',
          },
          {
            label: '2',
            enonce: 'Montrer que $f$ réalise une bijection de $[1, +\\infty[$ sur un intervalle $J$ à déterminer.',
            correction:
              'D’après l’écriture $f(x) = \\frac{1}{x + \\sqrt{x^2-1}}$, la fonction $x \\mapsto x + \\sqrt{x^2-1}$ est continue, positive et strictement croissante sur $[1, +\\infty[$. Son inverse $f$ est donc continue et strictement décroissante sur $[1, +\\infty[$. Comme $f(1) = 1$ et $\\lim_{x\\to+\\infty} f(x) = 0$, $f$ réalise une bijection de $[1, +\\infty[$ sur $J = ]0, 1]$.',
          },
          {
            label: '3',
            enonce: 'Expliciter $f^{-1}(y)$ pour tout $y \\in ]0, 1]$.',
            correction:
              'Soit $y \\in ]0, 1]$ et $x \\ge 1$. $y = x - \\sqrt{x^2-1} \\iff \\sqrt{x^2-1} = x - y$. Or $x \\ge 1 \\ge y$, donc $x - y \\ge 0$. En élevant au carré : $x^2 - 1 = x^2 - 2xy + y^2 \\iff 2xy = y^2 + 1 \\iff x = \\frac{y^2+1}{2y} = \\frac{1}{2}\\left(y + \\frac{1}{y}\\right)$. Ainsi $f^{-1}(y) = \\frac{y^2+1}{2y}$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation:
        'Dans les devoirs des Lycées Pilotes (Ariana, Sfax, Bourguiba), ce chapitre sert à tester la capacité à combiner continuité, monotonie et suites ou équations fonctionnelles implicites.',
      techniquesAvancees: [
        'Utilisation d’une somme télescopique pour prouver un changement de signe dans le TVI.',
        'Étude de la continuité d’une fonction monotone par limites à gauche et à droite.',
        'Inversion analytique de fonctions rationnelles ou hyperboliques sans recours immédiat au logarithme.',
      ],
      exercices: [
        {
          id: 'm-ch1-lp1',
          section: 'math',
          chapterId: 'm-ch1',
          chapterTitle: 'Limites, Continuité et Fonctions Réciproques',
          niveau: 5,
          titre: 'Équation fonctionnelle continue multiplicative-additive',
          competences: ['Densité de $\\mathbb{Q}$ dans $\\mathbb{R}$ par suites', 'Continuité en un point'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce:
            'Soit $f : \\mathbb{R} \\to \\mathbb{R}$ continue en $0$ telle que $\\forall (x, y) \\in \\mathbb{R}^2,\\, f(x+y) = f(x) + f(y)$.\n1. Calculer $f(0)$ puis montrer que $f$ est impaire.\n2. Posons $a = f(1)$. Montrer que $\\forall n \\in \\mathbb{Z},\\, f(n) = an$, puis $\\forall r \\in \\mathbb{Q},\\, f(r) = ar$.\n3. En déduire que $f$ est continue partout et que $\\forall x \\in \\mathbb{R},\\, f(x) = ax$.',
          correction:
            '1. $f(0) = f(0+0) = 2f(0) \\implies f(0) = 0$. Puis $0 = f(x + (-x)) = f(x) + f(-x) \\implies f(-x) = -f(x)$.\n2. Par récurrence sur $n \\in \\mathbb{N}$, $f(n) = n f(1) = an$. Par imparité, pour $n \\in \\mathbb{Z}^-$, $f(n) = -f(-n) = an$. Pour $r = p/q$ ($p \\in \\mathbb{Z}, q \\in \\mathbb{N}^*$), $q f(p/q) = f(q \\cdot p/q) = f(p) = ap$, donc $f(r) = ar$.\n3. Pour $x_0 \\in \\mathbb{R}$ et $h \\to 0$, $f(x_0+h) - f(x_0) = f(h) \\to f(0) = 0$, donc $f$ est continue sur $\\mathbb{R}$. Tout réel $x$ est limite d’une suite rationnelle $(r_n)$ (par ex. $r_n = \\frac{E(10^n x)}{10^n}$). Par continuité de $f$, $f(x) = \\lim_{n\\to\\infty} f(r_n) = \\lim_{n\\to\\infty} a r_n = ax$.',
        },
      ],
      problemeTransversal: {
        id: 'm-ch1-lp-pb',
        titre: 'Famille d’équations implicites $x^n + x - 1 = 0$',
        contexte: 'Pour tout entier $n \\ge 1$, on définit $f_n(x) = x^n + x - 1$ sur $[0, +\\infty[$.',
        competences: ['TVI sur famille de fonctions', 'Monotonie et convergence de la suite des racines $(u_n)$'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que $f_n(x) = 0$ admet une unique solution $u_n \\in ]0, 1[$ et calculer $u_1$.',
            correction:
              '$f_n$ est continue et strictement croissante sur $[0, +\\infty[$ ($f_n’(x) = nx^{n-1} + 1 > 0$). Comme $f_n(0) = -1 < 0$ et $f_n(1) = 1 > 0$, il existe un unique $u_n \\in ]0, 1[$ tel que $f_n(u_n) = 0$. Pour $n=1$, $2u_1 - 1 = 0 \\implies u_1 = 1/2$.',
          },
          {
            label: '2',
            enonce: 'Comparer $f_{n+1}(u_n)$ et $0$, puis en déduire le sens de variation de $(u_n)$ et sa convergence.',
            correction:
              '$f_{n+1}(u_n) = u_n^{n+1} + u_n - 1$. Comme $u_n^n + u_n - 1 = 0$, on a $f_{n+1}(u_n) = u_n^{n+1} - u_n^n = u_n^n(u_n - 1) < 0$ (car $0 < u_n < 1$). Or $f_{n+1}(u_{n+1}) = 0$, donc $f_{n+1}(u_n) < f_{n+1}(u_{n+1})$. Par stricte croissance de $f_{n+1}$, $u_n < u_{n+1}$. $(u_n)$ est croissante et majorée par $1$, donc elle converge vers $\\ell \\in [1/2, 1]$.',
          },
          {
            label: '3',
            enonce: 'Déterminer $\\lim_{n\\to+\\infty} u_n$.',
            correction:
              'Supposons par l’absurde $\\ell < 1$. Alors $\\forall n, u_n \\le \\ell < 1$, donc $0 \\le u_n^n \\le \\ell^n \\to 0$. En passant à la limite dans $u_n^n + u_n = 1$, on obtient $0 + \\ell = 1$, soit $\\ell = 1$, contradiction ! Donc $\\lim_{n\\to+\\infty} u_n = 1$.',
          },
        ],
      },
    },
    synthese: {
      resume:
        'La continuité permet de garantir l’existence de solutions d’équations (TVI) et de conserver la structure d’intervalle. La stricte monotonie transforme l’existence en bijection, ouvrant l’accès à $f^{-1}$.',
      formulesEssentielles: [
        { nom: 'Équivalence racine n-ième', formule: 'y = \\sqrt[n]{x} \\iff y^n = x', condition: 'x \\ge 0,\\, y \\ge 0,\\, n \\in \\mathbb{N}^*' },
        { nom: 'Symétrie réciproque', formule: 'M(x,y) \\in \\mathcal{C}_f \\iff M’(y,x) \\in \\mathcal{C}_{f^{-1}}', condition: 'Repère orthonormé' },
        { nom: 'Asymptote oblique', formule: '\\lim_{x\\to\\infty} (f(x)-(ax+b)) = 0', condition: 'a \\in \\mathbb{R}^*,\\, b \\in \\mathbb{R}' },
      ],
      theoremesAConnaitre: [
        'Théorème des gendarmes et théorèmes de comparaison.',
        'Continuité d’une fonction composée.',
        'Théorème des valeurs intermédiaires (TVI) et Théorème de la bijection.',
      ],
      methodesARetenir: [
        'Toujours tester $\\sqrt{x^2} = |x|$ en $-\\infty$.',
        'Pour comparer deux racines implicites $u_n$ et $u_{n+1}$, évaluer $f_{n+1}(u_n)$ et utiliser la monotonie de $f_{n+1}$.',
      ],
      piegesClassiques: [
        'Oublier de vérifier la continuité sur tout le segment $[a,b]$ avant le TVI.',
        'Oublier d’inverser les bornes de $J=f(I)$ quand $f$ est strictement décroissante.',
      ],
      competencesChecklist: [
        'Je sais lever une forme indéterminée avec $\\sqrt{\\cdot}$ en $-\\infty$.',
        'Je sais rédiger l’unicité d’une solution via le théorème de la bijection.',
        'Je sais étudier une asymptote oblique et la position relative.',
      ],
      exercicesVerification: [
        { question: 'Calculer $\\lim_{x\\to -\\infty} \\frac{\\sqrt{x^2+1}}{x}$.', reponse: '$-1$ (car $\\sqrt{x^2} = -x$ pour $x < 0$).' },
        { question: 'Si $f$ est continue et strictement décroissante sur $]0, 2]$ avec $\\lim_{0^+} f = +\\infty$ et $f(2) = -3$, quel est $f(]0, 2])$ ?', reponse: '$[-3, +\\infty[$.' },
      ],
    },
  },
  {
    id: 'm-ch2',
    numero: 2,
    section: 'math',
    trimestre: '1er Trimestre',
    domaine: 'Analyse',
    titre: 'Suites Réelles',
    sousTitre: 'Convergence monotone, suites adjacentes, suites récurrentes $u_{n+1}=f(u_n)$ et théorème du point fixe',
    introduction: {
      presentation:
        'Les suites réelles constituent l’outil de discrétisation fondamental de l’analyse. En Section Mathématiques, l’étude ne se limite plus aux suites arithmétiques et géométriques : on maîtrise les suites adjacentes, les suites récurrentes non linéaires et les suites définies implicitement.',
      importance:
        'Présentes dans quasiment tous les sujets du Baccalauréat tunisien, soit en exercice autonome (sur 4 à 5 points), soit en dernière partie du problème d’analyse.',
      objectifs: [
        'Démontrer la convergence d’une suite monotone bornée ou encadrée.',
        'Utiliser le théorème des suites adjacentes pour établir la convergence vers une limite commune.',
        'Étudier une suite récurrente $u_{n+1} = f(u_n)$ selon le sens de variation de $f$.',
        'Manipuler les suites extraites $(u_{2n})$ et $(u_{2n+1})$ lorsque $f$ est décroissante.',
      ],
      competences: [
        'Raisonner par récurrence pour prouver un encadrement ou une monotonie.',
        'Appliquer le théorème du point fixe ($\\ell = f(\\ell)$).',
        'Relier deux suites adjacentes pour approximer des constantes comme $e$ ou $\\pi$.',
      ],
      prerequis: [
        'Suites arithmétiques et géométriques.',
        'Continuité et théorème des valeurs intermédiaires (Chapitre 1).',
      ],
    },
    cours: [
      {
        type: 'Théorème',
        titre: 'Théorème de convergence monotone',
        enonce:
          '- Toute suite réelle croissante et majorée est convergente vers $\\ell \\le M$ (où $M$ est tout majorant).\n- Toute suite réelle décroissante et minorée est convergente vers $\\ell \\ge m$.\n- Toute suite croissante non majorée tend vers $+\\infty$.',
      },
      {
        type: 'Définition',
        titre: 'Suites adjacentes',
        enonce:
          'Deux suites $(u_n)$ et $(v_n)$ sont dites **adjacentes** si et seulement si :\n1. $(u_n)$ est croissante et $(v_n)$ est décroissante.\n2. $\\lim_{n\\to+\\infty} (v_n - u_n) = 0$.',
      },
      {
        type: 'Théorème',
        titre: 'Théorème des suites adjacentes',
        hypotheses: '$(u_n)$ et $(v_n)$ sont adjacentes.',
        enonce:
          'Si $(u_n)$ et $(v_n)$ sont adjacentes, alors :\n1. Pour tout $n$, $u_n \\le v_n$.\n2. $(u_n)$ et $(v_n)$ convergent vers une **même limite** $\\ell \\in \\mathbb{R}$, et $\\forall n,\\, u_n \\le \\ell \\le v_n$.',
        demonstration:
          'Posons $w_n = v_n - u_n$. Comme $(v_n)$ décroît et $(u_n)$ croît, $w_{n+1} - w_n = (v_{n+1}-v_n) - (u_{n+1}-u_n) \\le 0$. $(w_n)$ est décroissante et tend vers $0$, donc $\\forall n, w_n \\ge 0$, c’est-à-dire $u_n \\le v_n$. Alors $(u_n)$ est croissante et majorée par $v_0$, donc elle converge vers $\\ell_1$ ; $(v_n)$ est décroissante et minorée par $u_0$, donc elle converge vers $\\ell_2$. Comme $v_n - u_n \\to 0$, $\\ell_2 - \\ell_1 = 0$, soit $\\ell_1 = \\ell_2 = \\ell$.',
      },
      {
        type: 'Théorème',
        titre: 'Théorème du point fixe (suites $u_{n+1} = f(u_n)$)',
        hypotheses: '$f$ continue sur un intervalle $I$ stable par $f$ ($f(I) \\subset I$), $u_0 \\in I$ et $u_{n+1} = f(u_n)$.',
        enonce:
          'Si $(u_n)$ converge vers un réel $\\ell \\in I$, alors $\\ell$ est un point fixe de $f$, c’est-à-dire $f(\\ell) = \\ell$.',
        signification: 'Attention : si $I$ est ouvert (ex: $]0,1[$), il faut vérifier que $\\ell \\in I$ ou que $f$ est continue en $\\ell$ sur l’intervalle fermé $\\overline{I}$.',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Deux suites adjacentes ressemblent à deux marcheurs : l’un avance toujours vers la droite, l’autre recule toujours vers la gauche, et la distance qui les sépare devient aussi petite que l’on veut. Ils doivent obligatoirement se rencontrer en un point unique $\\ell$.',
      explicationRigoureuse:
        'Le théorème des suites adjacentes traduit la complétude de $\\mathbb{R}$ (propriété de la borne supérieure). Il permet d’encadrer une limite inconnue $\\ell$ avec une erreur explicitement bornée par $|v_n - u_n|$.',
      interpretationGraphique:
        'Pour $u_{n+1} = f(u_n)$, on trace $\\mathcal{C}_f$ et la droite $y = x$. En partant de $u_0$ sur $(Ox)$, on monte verticalement jusqu’à $\\mathcal{C}_f$ (ordonnée $u_1$), puis on se projette horizontalement sur $y=x$ pour rabattre $u_1$ en abscisse. Si $f$ est croissante, on obtient un escalier ; si $f$ est décroissante, on obtient un escargot (spirale).',
      exempleConcret:
        'La suite $u_n = \\sum_{k=0}^n \\frac{1}{k!}$ et $v_n = u_n + \\frac{1}{n\\cdot n!}$ sont adjacentes et convergent vers $e$.',
      contreExemple:
        'Si $f$ n’est pas continue en $\\ell$, la limite $\\ell$ n’est pas nécessairement solution de $f(\\ell)=\\ell$. De même, si $(u_n)$ n’est pas prouvée convergente (ex : $u_{n+1} = 1 - u_n$ avec $u_0=0$ qui oscille $0, 1, 0, 1$), résoudre $x = 1 - x$ donne $x=1/2$ qui n’est pourtant pas la limite !',
      diagramId: 'suite-recurrente',
    },
    methodes: [
      {
        titre: 'Étudier la monotonie de $u_{n+1} = f(u_n)$ lorsque $f$ est croissante vs décroissante',
        quandUtiliser: 'Pour toute suite définie par récurrence simple $u_{n+1} = f(u_n)$.',
        pourquoiCaMarche: 'Si $f$ est croissante, $u_n \\le u_{n+1} \\implies f(u_n) \\le f(u_{n+1})$, ce qui conserve l’ordre par récurrence. Si $f$ est décroissante, $f \\circ f$ est croissante !',
        reconnaissance: 'Relation $u_{n+1} = f(u_n)$ sans dépendance explicite en $n$.',
        etapes: [
          '**Cas 1 ($f$ croissante sur $I$)** : Calculer $u_1 - u_0$. Si $u_1 \\ge u_0$, montrer par récurrence que $(u_n)$ est croissante ; si $u_1 \\le u_0$, elle est décroissante.',
          '**Cas 2 ($f$ décroissante sur $I$)** : $(u_n)$ n’est généralement pas monotone. Étudier les sous-suites $(u_{2n})$ et $(u_{2n+1})$ qui vérifient $x_{n+1} = (f \\circ f)(x_n)$ avec $f \\circ f$ croissante !',
          'Si $(u_{2n})$ et $(u_{2n+1})$ convergent vers la même limite $\\ell$, alors $(u_n)$ converge vers $\\ell$.',
        ],
        erreursAEviter: [
          'Affirmer que $u_{n+1} - u_n$ a le signe de $f(x) - x$ sans avoir prouvé au préalable que $(u_n)$ est monotone (c’est circulaire : si $f$ est croissante, $u_1 \\ge u_0$ suffit par récurrence, mais on peut aussi utiliser le signe de $f(x)-x$ uniquement pour connaître $u_{n+1}-u_n$ à chaque rang).',
        ],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Fondamental',
        titre: 'Suite récurrente croissante et point fixe',
        enonce: 'Soit $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = \\sqrt{u_n + 2}$. Montrer que $(u_n)$ converge et calculer sa limite.',
        correction:
          'Posons $f(x) = \\sqrt{x+2}$ sur $[0, +\\infty[$. $f$ est continue et strictement croissante sur $[0, +\\infty[$.\n1. Montrons par récurrence que $\\forall n \\in \\mathbb{N},\\, 0 \\le u_n \\le u_{n+1} \\le 2$.\n- Initialisation ($n=0$) : $u_0 = 1$ et $u_1 = \\sqrt{3} \\approx 1{,}732$, donc $0 \\le u_0 \\le u_1 \\le 2$.\n- Hérédité : Supposons $0 \\le u_n \\le u_{n+1} \\le 2$. Par croissance de $f$ sur $[0, +\\infty[$, $f(0) \\le f(u_n) \\le f(u_{n+1}) \\le f(2)$, soit $\\sqrt{2} \\le u_{n+1} \\le u_{n+2} \\le 2$, d’où $0 \\le u_{n+1} \\le u_{n+2} \\le 2$.\n2. La suite $(u_n)$ est croissante et majorée par $2$, donc elle converge vers $\\ell \\in [1, 2]$.\n3. Comme $f$ est continue en $\\ell$, $\\ell = f(\\ell) = \\sqrt{\\ell + 2} \\iff \\ell^2 - \\ell - 2 = 0$ (avec $\\ell \\ge 0$). Les racines sont $2$ et $-1$. Comme $\\ell \\ge 1$, on conclut $\\lim_{n\\to+\\infty} u_n = 2$.',
      },
      {
        categorie: 'Lycée Pilote',
        titre: 'Irrationalité de $e$ via deux suites adjacentes',
        enonce:
          'On pose $u_n = \\sum_{k=0}^n \\frac{1}{k!}$ et $v_n = u_n + \\frac{1}{n\\cdot n!}$ pour $n \\ge 1$.\n1. Montrer que $(u_n)$ et $(v_n)$ sont adjacentes (on note $e$ leur limite commune).\n2. En déduire que $e \\notin \\mathbb{Q}$.',
        correction:
          '1. $u_{n+1} - u_n = \\frac{1}{(n+1)!} > 0$, donc $(u_n)$ est strictement croissante.\n$v_{n+1} - v_n = \\frac{1}{(n+1)!} + \\frac{1}{(n+1)(n+1)!} - \\frac{1}{n\\cdot n!} = \\frac{n(n+1) + n - (n+1)^2}{n(n+1)(n+1)!} = \\frac{-1}{n(n+1)(n+1)!} < 0$, donc $(v_n)$ est strictement décroissante.\nDe plus, $v_n - u_n = \\frac{1}{n\\cdot n!} \\to 0$. Ainsi $(u_n)$ et $(v_n)$ sont adjacentes et convergent vers $e$ avec $\\forall n \\ge 1,\\, u_n < e < v_n$.\n2. Supposons par l’absurde $e = \\frac{p}{q}$ avec $p \\in \\mathbb{N}$ et $q \\in \\mathbb{N}^*$. Prenons $n = q$ (ou $n = \\max(q, 2)$) : $u_n < \\frac{p}{q} < u_n + \\frac{1}{n\\cdot n!}$. Multiplions par $n!$ : $n! u_n < \\frac{p \\cdot n!}{q} < n! u_n + \\frac{1}{n}$. Or $n! u_n = \\sum_{k=0}^n \\frac{n!}{k!} \\in \\mathbb{Z}$ et $\\frac{p\\cdot n!}{q} \\in \\mathbb{Z}$ (car $q \\mid n!$). Il existerait donc un entier strictement compris entre un entier $N$ et $N + \\frac{1}{n}$ (où $\\frac{1}{n} \\le 1$), ce qui est impossible ! Donc $e \\notin \\mathbb{Q}$.',
      },
    ],
    exercices: [
      {
        id: 'm-ch2-ex1',
        section: 'math',
        chapterId: 'm-ch2',
        chapterTitle: 'Suites Réelles',
        niveau: 1,
        titre: 'Encadrement et théorème des gendarmes',
        competences: ['Majorer une somme par le nombre de termes'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Étudier la convergence de $u_n = \\sum_{k=1}^n \\frac{n}{n^2 + k}$ pour $n \\ge 1$.',
        correction:
          'Pour tout $k \\in \\{1, \\dots, n\\}$, $n^2 + 1 \\le n^2 + k \\le n^2 + n$, donc $\\frac{n}{n^2+n} \\le \\frac{n}{n^2+k} \\le \\frac{n}{n^2+1}$.\nEn sommant sur les $n$ termes : $\\frac{n^2}{n^2+n} \\le u_n \\le \\frac{n^2}{n^2+1}$. Or les deux bornes tendent vers $1$ quand $n \\to +\\infty$. Par le théorème des gendarmes, $\\lim_{n\\to+\\infty} u_n = 1$.',
      },
      {
        id: 'm-ch2-ex2',
        section: 'math',
        chapterId: 'm-ch2',
        chapterTitle: 'Suites Réelles',
        niveau: 2,
        titre: 'Suite homographique et suite auxiliaire géométrique',
        competences: ['Construire une suite auxiliaire géométrique', 'Exprimer $u_n$ en fonction de $n$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Soit $u_0 = 2$ et $u_{n+1} = \\frac{3u_n + 2}{u_n + 4}$. Poser $v_n = \\frac{u_n - 1}{u_n + 2}$ (après avoir montré $u_n > 1$). En déduire la limite de $(u_n)$.',
        correction:
          'Par récurrence, $u_n > 1$ car $u_{n+1} - 1 = \\frac{2(u_n - 1)}{u_n + 4} > 0$.\nCalculons $v_{n+1} = \\frac{\\frac{3u_n+2}{u_n+4} - 1}{\\frac{3u_n+2}{u_n+4} + 2} = \\frac{2u_n - 2}{5u_n + 10} = \\frac{2}{5}\\frac{u_n-1}{u_n+2} = \\frac{2}{5}v_n$.\n$(v_n)$ est géométrique de raison $q = 2/5$ et $v_0 = 1/4$, donc $v_n = \\frac{1}{4}\\left(\\frac{2}{5}\\right)^n \\to 0$. Comme $u_n = \\frac{1 + 2v_n}{1 - v_n}$, on en déduit $\\lim_{n\\to+\\infty} u_n = 1$.',
      },
      {
        id: 'm-ch2-ex3',
        section: 'math',
        chapterId: 'm-ch2',
        chapterTitle: 'Suites Réelles',
        niveau: 3,
        titre: 'Suite récurrente avec fonction décroissante ($f \\circ f$)',
        competences: ['Étudier $(u_{2n})$ et $(u_{2n+1})$', 'Appliquer le théorème des suites adjacentes'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Devoir de synthèse',
        enonce: 'Soit $u_0 = 0$ et $u_{n+1} = \\frac{1}{1 + u_n^2}$. Montrer que $(u_{2n})$ et $(u_{2n+1})$ sont adjacentes et déterminer $\\lim u_n$.',
        correction:
          'Posons $f(x) = \\frac{1}{1+x^2}$ sur $[0, 1]$. $f$ est décroissante sur $[0, 1]$ et $f([0,1]) = [1/2, 1] \\subset [0, 1]$, donc $g = f \\circ f$ est croissante sur $[0, 1]$.\nCalculons $u_0 = 0$, $u_1 = 1$, $u_2 = 1/2$, $u_3 = 4/5$. On a $u_0 < u_2 < u_3 < u_1$.\nPar récurrence et croissance de $g$, $(u_{2n})$ est croissante, $(u_{2n+1})$ est décroissante, et $\\forall n, u_{2n} \\le u_{2n+1}$.\nElles convergent respectivement vers $\\ell_1$ et $\\ell_2$ dans $[0, 1]$ vérifiant $f(\\ell_1) = \\ell_2$ et $f(\\ell_2) = \\ell_1$. Or $\\ell_2 - \\ell_1 = \\frac{1}{1+\\ell_1^2} - \\frac{1}{1+\\ell_2^2} = \\frac{(\\ell_2-\\ell_1)(\\ell_2+\\ell_1)}{(1+\\ell_1^2)(1+\\ell_2^2)}$. Si $\\ell_1 \\ne \\ell_2$, on aurait $(1+\\ell_1^2)(1+\\ell_2^2) = \\ell_1 + \\ell_2$. Or $\\ell_1, \\ell_2 \\in [1/2, 1]$ donnent $(1+\\ell_1^2)(1+\\ell_2^2) \\ge \\frac{25}{16}$ et $\\ell_1 + \\ell_2$... vérification plus fine : pour $\\ell_1 < \\ell_2$ dans $[1/2, 1]$, $g(x) - x = 0$ n’a qu’une racine : en effet $\\frac{1}{1 + (1+x^2)^{-2}} - x = 0 \\iff \\frac{(1+x^2)^2}{(1+x^2)^2 + 1} = x$, soit $P(x) = x(1+x^2)^2 + x - (1+x^2)^2 = 0$, ou plus simplement $g’(x) = f’(f(x))f’(x) > 0$... Vérifions : $f’(x) = \\frac{-2x}{(1+x^2)^2}$. Sur $[1/2, 1]$, $|f’(x)| \\le \\frac{2\\cdot 1}{(1 + 1/4)^2}$ ? Max de $\\frac{2x}{(1+x^2)^2}$ est atteint en $x = 1/\\sqrt{3}$ et vaut $\\frac{3\\sqrt{3}}{8} \\approx 0{,}6495 < 1$ ! Par l’IAF, $|\\ell_2 - \\ell_1| = |f(\\ell_1) - f(\\ell_2)| \\le 0{,}65 |\\ell_1 - \\ell_2| \\implies \\ell_1 = \\ell_2 = \\ell$. Ainsi les deux sous-suites convergent vers l’unique solution $\\ell$ de $\\ell^3 + \\ell - 1 = 0$.',
      },
      {
        id: 'm-ch2-ex4',
        section: 'math',
        chapterId: 'm-ch2',
        chapterTitle: 'Suites Réelles',
        niveau: 4,
        titre: 'Moyenne arithmético-géométrique de Gauss',
        competences: ['Suites adjacentes', 'Inégalité arithmético-géométrique'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Lycée Pilote',
        enonce:
          'Soient $0 < a_0 < b_0$. On définit $a_{n+1} = \\sqrt{a_n b_n}$ et $b_{n+1} = \\frac{a_n + b_n}{2}$. Montrer que $(a_n)$ et $(b_n)$ sont adjacentes.',
        correction:
          'Pour tous $x, y > 0$, $b_{n+1} - a_{n+1} = \\frac{a_n + b_n - 2\\sqrt{a_n b_n}}{2} = \\frac{(\\sqrt{b_n} - \\sqrt{a_n})^2}{2} \\ge 0$. Par récurrence, $0 < a_n \\le b_n$.\nDe plus, $a_{n+1} = \\sqrt{a_n b_n} \\ge \\sqrt{a_n^2} = a_n$ (croissante), et $b_{n+1} = \\frac{a_n+b_n}{2} \\le \\frac{b_n+b_n}{2} = b_n$ (décroissante).\nEnfin, $b_{n+1} - a_{n+1} = \\frac{a_n + b_n}{2} - \\sqrt{a_n b_n} \\le \\frac{a_n + b_n}{2} - a_n = \\frac{b_n - a_n}{2}$. Par récurrence, $0 \\le b_n - a_n \\le \\frac{b_0 - a_0}{2^n} \\to 0$. Les suites $(a_n)$ et $(b_n)$ sont donc adjacentes et convergent vers une même limite $M(a_0, b_0)$.',
      },
      {
        id: 'm-ch2-ex5',
        section: 'math',
        chapterId: 'm-ch2',
        chapterTitle: 'Suites Réelles',
        niveau: 5,
        titre: 'Lemme de Cesàro',
        competences: ['Manipulation de quantificateurs $\\varepsilon$-$N$', 'Convergence des moyennes arithmétiques'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $(u_n)_{n\\ge 1}$ une suite réelle convergeant vers $\\ell \\in \\mathbb{R}$. Montrer que $v_n = \\frac{1}{n}\\sum_{k=1}^n u_k$ converge aussi vers $\\ell$.',
        correction:
          'Quitte à poser $u’_n = u_n - \\ell$, on peut supposer $\\ell = 0$. Soit $\\varepsilon > 0$. Il existe $N_0 \\in \\mathbb{N}^*$ tel que $\\forall k > N_0,\\, |u_k| \\le \\frac{\\varepsilon}{2}$.\nPour $n > N_0$, par inégalité triangulaire :\n$$|v_n| \\le \\frac{1}{n}\\sum_{k=1}^{N_0} |u_k| + \\frac{1}{n}\\sum_{k=N_0+1}^n |u_k| \\le \\frac{C}{n} + \\frac{n - N_0}{n}\\frac{\\varepsilon}{2} \\le \\frac{C}{n} + \\frac{\\varepsilon}{2}$$\noù $C = \\sum_{k=1}^{N_0} |u_k|$ est une constante. Comme $\\frac{C}{n} \\to 0$, il existe $N_1 \\ge N_0$ tel que $\\forall n \\ge N_1,\\, \\frac{C}{n} \\le \\frac{\\varepsilon}{2}$. Alors $\\forall n \\ge N_1,\\, |v_n| \\le \\varepsilon$. Donc $v_n \\to 0$, et dans le cas général $v_n \\to \\ell$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 'm-ch2-pb1',
        titre: 'Approximation diophantienne de $\\sqrt{2}$ par une suite récurrente',
        contexte: 'On définit $(u_n)$ par $u_0 = 1$ et $u_{n+1} = \\frac{1}{2}\\left(u_n + \\frac{2}{u_n}\\right)$ (méthode de Héron).',
        competences: ['Inégalité de convexité / identité remarquable', 'Vitesse de convergence quadratique'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que pour tout $n \\ge 1$, $u_n \\ge \\sqrt{2}$ et étudier la monotonie de $(u_n)_{n\\ge 1}$.',
            correction:
              '$u_{n+1} - \\sqrt{2} = \\frac{u_n^2 + 2 - 2\\sqrt{2}u_n}{2u_n} = \\frac{(u_n - \\sqrt{2})^2}{2u_n} \\ge 0$ dès que $u_n > 0$. Comme $u_0 = 1 > 0$, par récurrence $u_n > 0$ et pour tout $n \\ge 1$, $u_n \\ge \\sqrt{2}$.\nDe plus, $u_{n+1} - u_n = \\frac{2 - u_n^2}{2u_n} \\le 0$ pour $n \\ge 1$. Ainsi $(u_n)_{n\\ge 1}$ est décroissante et minorée par $\\sqrt{2}$.',
          },
          {
            label: '2',
            enonce: 'Montrer que pour tout $n \\ge 1$, $0 \\le u_{n+1} - \\sqrt{2} \\le \\frac{1}{2\\sqrt{2}}(u_n - \\sqrt{2})^2$, puis en déduire $u_n - \\sqrt{2} \\le 2\\sqrt{2}\\left(\\frac{u_1 - \\sqrt{2}}{2\\sqrt{2}}\\right)^{2^{n-1}}$.',
            correction:
              'Comme $u_n \\ge \\sqrt{2}$, $2u_n \\ge 2\\sqrt{2}$, donc $u_{n+1} - \\sqrt{2} = \\frac{(u_n - \\sqrt{2})^2}{2u_n} \\le \\frac{(u_n - \\sqrt{2})^2}{2\\sqrt{2}}$. En divisant par $2\\sqrt{2}$ : $\\frac{u_{n+1}-\\sqrt{2}}{2\\sqrt{2}} \\le \\left(\\frac{u_n-\\sqrt{2}}{2\\sqrt{2}}\\right)^2$. Une récurrence immédiate donne le résultat. Pour $n=4$, $u_4$ approche $\\sqrt{2}$ à mieux que $10^{-11}$ près !',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation:
        'Les Lycées Pilotes privilégient les suites définies par des sommes partielles, des produits télescopiques, le lemme de Cesàro et l’étude de la vitesse de convergence (géométrique ou quadratique).',
      techniquesAvancees: [
        'Télescopage après transformation logarithmique ou décomposition en éléments simples.',
        'Extraction de sous-suites paires et impaires.',
        'Utilisation du lemme de l’escalier (Cesàro) sur $u_{n+1} - u_n \\to \\ell \\implies \\frac{u_n}{n} \\to \\ell$.',
      ],
      exercices: [
        {
          id: 'm-ch2-lp1',
          section: 'math',
          chapterId: 'm-ch2',
          chapterTitle: 'Suites Réelles',
          niveau: 5,
          titre: 'Convergence d’un produit infini par télescopage',
          competences: ['Identités remarquables', 'Passage au logarithme ou télescopage rationnel'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Calculer la limite de $P_n = \\prod_{k=2}^n \\left(1 - \\frac{1}{k^2}\\right)$ et de $Q_n = \\prod_{k=1}^n \\left(1 + \\frac{1}{2^{2^k}}\\right)$ ? (Calculer d’abord $P_n$ exactement, puis pour $Q_n$ multiplier par $(1 - \\frac{1}{4})$).',
          correction:
            '1. $1 - \\frac{1}{k^2} = \\frac{(k-1)(k+1)}{k^2}$. Donc $P_n = \\frac{1\\cdot 3}{2^2}\\cdot\\frac{2\\cdot 4}{3^2}\\cdots\\frac{(n-1)(n+1)}{n^2} = \\frac{1}{2}\\cdot\\frac{n+1}{n} \\to \\frac{1}{2}$.\n2. Posons $x = \\frac{1}{2}$. Multiplions $Q_n$ par $(1 - x^2) = \\frac{3}{4}$ : $(1-x^2)(1+x^2)(1+x^4)\\cdots(1+x^{2^n}) = 1 - x^{2^{n+1}}$. Donc $Q_n = \\frac{4}{3}\\left(1 - \\left(\\frac{1}{2}\\right)^{2^{n+1}}\\right) \\to \\frac{4}{3}$.',
        },
      ],
      problemeTransversal: {
        id: 'm-ch2-lp-pb',
        titre: 'Suite harmonique alternée et série harmonique',
        contexte: 'On définit $H_n = \\sum_{k=1}^n \\frac{1}{k}$ et $A_n = \\sum_{k=1}^n \\frac{(-1)^{k-1}}{k}$.',
        competences: ['Divergence de $(H_n)$', 'Suites adjacentes $(A_{2n})$ et $(A_{2n+1})$'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que $H_{2n} - H_n \\ge \\frac{1}{2}$ et en déduire que $\\lim_{n\\to+\\infty} H_n = +\\infty$.',
            correction:
              '$H_{2n} - H_n = \\sum_{k=n+1}^{2n} \\frac{1}{k} \\ge n \\cdot \\frac{1}{2n} = \\frac{1}{2}$. Comme $(H_n)$ est croissante, si elle convergeait vers $\\ell$, on aurait $\\lim (H_{2n} - H_n) = \\ell - \\ell = 0 \\ge 1/2$, absurde. Donc $H_n \\to +\\infty$.',
          },
          {
            label: '2',
            enonce: 'Montrer que $(A_{2n})$ et $(A_{2n+1})$ sont adjacentes et que $A_{2n} = H_{2n} - H_n$.',
            correction:
              '$A_{2n+2} - A_{2n} = \\frac{1}{2n+1} - \\frac{1}{2n+2} > 0$ et $A_{2n+3} - A_{2n+1} = -\\frac{1}{2n+2} + \\frac{1}{2n+3} < 0$, avec $A_{2n+1} - A_{2n} = \\frac{1}{2n+1} \\to 0$. Elles convergent vers une limite commune (qui vaut $\\ln 2$). Enfin $A_{2n} = \\sum_{k=1}^{2n} \\frac{1}{k} - 2\\sum_{k=1}^n \\frac{1}{2k} = H_{2n} - H_n$.',
          },
        ],
      },
    },
    synthese: {
      resume:
        'Deux piliers gouvernent les suites en Bac Math : la convergence monotone/adjacente (qui prouve l’existence d’une limite sans la connaître) et le point fixe $f(\\ell)=\\ell$ (qui permet de la calculer).',
      formulesEssentielles: [
        { nom: 'Somme géométrique', formule: '\\sum_{k=0}^n q^k = \\frac{1-q^{n+1}}{1-q}', condition: 'q \\ne 1' },
        { nom: 'Critère suites adjacentes', formule: 'u_n \\nearrow,\\; v_n \\searrow,\\; \\lim(v_n - u_n)=0', condition: 'Implique \\lim u_n = \\lim v_n = \\ell' },
      ],
      theoremesAConnaitre: ['Convergence monotone', 'Suites adjacentes', 'Théorème du point fixe', 'Comparaison / gendarmes'],
      methodesARetenir: ['Prouver d’abord la convergence avant d’écrire $\\ell = f(\\ell)$.'],
      piegesClassiques: ['Appliquer $\\ell=f(\\ell)$ à une suite divergente ou à une fonction discontinue.'],
      competencesChecklist: ['Récurrence propre (Initialisation, Hérédité, Conclusion)', 'Étude de $u_{2n}$ et $u_{2n+1}$'],
      exercicesVerification: [
        { question: 'Si $(u_n)$ est croissante et $\\forall n, u_n < 3$, peut-elle tendre vers $3$ ?', reponse: 'Oui, la limite $\\ell$ vérifie $\\ell \\le 3$ (passage à la limite large).' },
      ],
    },
  },
  {
    id: 'm-ch3',
    numero: 3,
    section: 'math',
    trimestre: '1er Trimestre',
    domaine: 'Analyse',
    titre: 'Dérivabilité, Théorème des Accroissements Finis et Étude de Fonctions',
    sousTitre: 'Dérivée d’une réciproque, Rolle, TAF, Inégalité des Accroissements Finis (IAF), convexité',
    introduction: {
      presentation:
        'Ce chapitre développe les outils différentiels propres à la Section Mathématiques : dérivabilité de $f^{-1}$, théorème de Rolle, théorème des accroissements finis (TAF) et son inégalité (IAF), ainsi que l’étude des points d’inflexion et de la convexité.',
      importance:
        'L’Inégalité des Accroissements Finis est le pont privilégié entre le chapitre des fonctions dérivables et celui des suites récurrentes pour démontrer des convergences géométriques ($|u_n - \\alpha| \\le k^n |u_0 - \\alpha|$).',
      objectifs: [
        'Étudier la dérivabilité en un point (à gauche/droite, demi-tangentes verticales).',
        'Calculer la dérivée d’une fonction composée et de la fonction réciproque $f^{-1}$.',
        'Énoncer et appliquer le théorème de Rolle, le TAF et l’IAF.',
        'Étudier la convexité via le signe de $f’’$ et justifier des inégalités de convexité.',
      ],
      competences: [
        'Déterminer $(f^{-1})’(y_0)$ sans connaître l’expression de $f^{-1}$.',
        'Majorer $|f(x)-f(y)|$ par $M|x-y|$ via l’IAF.',
        'Démontrer l’existence d’un zéro de $f’$ par le théorème de Rolle.',
      ],
      prerequis: ['Limites, continuité, bijection (Chapitre 1)', 'Tableau des dérivées usuelles'],
    },
    cours: [
      {
        type: 'Théorème',
        titre: 'Dérivabilité de la fonction réciproque $f^{-1}$',
        hypotheses: '$f$ est continue et strictement monotone sur $I$, $x_0 \\in I$ et $y_0 = f(x_0)$.',
        enonce:
          'Si $f$ est dérivable en $x_0$ et $f’(x_0) \\ne 0$, alors $f^{-1}$ est dérivable en $y_0$ et :\n$$(f^{-1})’(y_0) = \\frac{1}{f’(x_0)} = \\frac{1}{f’(f^{-1}(y_0))}$$\nSi $f’(x_0) = 0$, alors $\\mathcal{C}_{f^{-1}}$ admet une tangente (ou demi-tangente) verticale au point $(y_0, x_0)$.',
      },
      {
        type: 'Théorème',
        titre: 'Théorème de Rolle',
        hypotheses: '$f$ est continue sur $[a, b]$, dérivable sur $]a, b[$, et $f(a) = f(b)$.',
        enonce: 'Il existe au moins un réel $c \\in ]a, b[$ tel que $f’(c) = 0$.',
        signification: 'Géométriquement, si la courbe revient à la même hauteur en $a$ et $b$ sans cassure, elle admet au moins une tangente horizontale.',
      },
      {
        type: 'Théorème',
        titre: 'Théorème des Accroissements Finis (TAF) et Inégalité (IAF)',
        hypotheses: '$f$ est continue sur $[a, b]$ et dérivable sur $]a, b[$ ($a < b$).',
        enonce:
          '1. **TAF** : Il existe au moins $c \\in ]a, b[$ tel que $f(b) - f(a) = f’(c)(b - a)$.\n2. **IAF** : S’il existe $m, M \\in \\mathbb{R}$ tels que $\\forall x \\in ]a, b[,\\, m \\le f’(x) \\le M$, alors :\n$$m(b - a) \\le f(b) - f(a) \\le M(b - a)$$\nEn particulier, si $|f’(x)| \\le k$ sur $I$, alors $\\forall (x, y) \\in I^2,\\, |f(x) - f(y)| \\le k |x - y|$.',
        demonstration:
          'Appliquer Rolle à $\\varphi(x) = f(x) - f(a) - \\frac{f(b)-f(a)}{b-a}(x-a)$ qui vérifie $\\varphi(a) = \\varphi(b) = 0$. Il existe $c \\in ]a,b[$ tel que $\\varphi’(c) = 0$, d’où $f’(c) = \\frac{f(b)-f(a)}{b-a}$.',
      },
      {
        type: 'Définition',
        titre: 'Convexité, concavité et point d’inflexion',
        enonce:
          'Soit $f$ deux fois dérivable sur $I$.\n- Si $f’’ \\ge 0$ sur $I$, $f$ est **convexe** sur $I$ ($\mathcal{C}_f$ est au-dessus de ses tangentes).\n- Si $f’’ \\le 0$ sur $I$, $f$ est **concave** sur $I$ ($\mathcal{C}_f$ est en dessous de ses tangentes).\n- Si $f’’$ s’annule en $x_0$ **en changeant de signe**, le point $(x_0, f(x_0))$ est un **point d’inflexion** (la tangente traverse la courbe).',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Le TAF dit simplement que si vous parcourez $120\\text{ km}$ en $1\\text{ h}$, il y a forcément un instant $c$ où votre compteur de vitesse affichait exactement $120\\text{ km/h}$ (la vitesse moyenne). L’IAF dit que si votre vitesse n’a jamais dépassé $90\\text{ km/h}$, vous avez parcouru au plus $90 \\times t\\text{ km}$.',
      explicationRigoureuse:
        'Le TAF relie la variation globale $f(b)-f(a)$ à la variation locale $f’(c)$. Il fonde l’étude des fonctions lipschitziennes ($|f’| \\le k$) et la contraction vers un point fixe quand $k < 1$.',
      interpretationGraphique:
        'Il existe un point $(c, f(c))$ où la tangente à $\\mathcal{C}_f$ est parallèle à la sécante reliant $(a, f(a))$ à $(b, f(b))$.',
      exempleConcret:
        'Pour montrer $\\forall x > 0,\\, \\frac{x}{1+x} < \\ln(1+x) < x$, on applique le TAF à $t \\mapsto \\ln(1+t)$ sur $[0, x]$ : $\\ln(1+x) = \\frac{x}{1+c}$ avec $0 < c < x$.',
      contreExemple:
        'La fonction $f(x) = |x|$ sur $[-1, 1]$ vérifie $f(-1) = f(1) = 1$, mais $f’$ ne s’annule jamais sur $]-1, 1[$ ! Cela ne contredit pas Rolle car $f$ n’est pas dérivable en $0$.',
    },
    methodes: [
      {
        titre: 'Majorer $|u_n - \\alpha|$ grâce à l’Inégalité des Accroissements Finis',
        quandUtiliser: 'On a une suite $u_{n+1} = f(u_n)$ et un point fixe $\\alpha = f(\\alpha)$ sur un intervalle $I$.',
        pourquoiCaMarche: 'En écrivant $|u_{n+1} - \\alpha| = |f(u_n) - f(\\alpha)| \\le k |u_n - \\alpha|$ avec $k < 1$, la distance à $\\alpha$ diminue géométriquement.',
        reconnaissance: 'Question demandant : « Montrer que $|f’(x)| \\le k$ sur $I$, puis en déduire $|u_{n+1} - \\alpha| \\le k |u_n - \\alpha|$ ».',
        etapes: [
          'Montrer que $\\forall n,\\, u_n \\in I$ et $\\alpha \\in I$.',
          'Majorer $|f’(x)| \\le k$ (avec $0 < k < 1$) sur $I$ en étudiant les variations de $f’$.',
          'Appliquer l’IAF à $f$ entre $u_n$ et $\\alpha$ : $|f(u_n) - f(\\alpha)| \\le k |u_n - \\alpha|$.',
          'Conclure par récurrence que $|u_n - \\alpha| \\le k^n |u_0 - \\alpha| \\to 0$ car $0 < k < 1$.',
        ],
        erreursAEviter: [
          'Oublier que l’IAF s’applique sur l’intervalle $[u_n, \\alpha]$ ou $[\\alpha, u_n]$ sans avoir à savoir lequel est le plus grand grâce aux valeurs absolues.',
        ],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Application directe',
        titre: 'Calcul de $(f^{-1})’$ sans expliciter $f^{-1}$',
        enonce: 'Soit $f(x) = x^3 + 2x + 1$ sur $\\mathbb{R}$. Justifier que $f^{-1}$ est dérivable en $4$ et calculer $(f^{-1})’(4)$.',
        correction:
          '$f$ est dérivable sur $\\mathbb{R}$ et $f’(x) = 3x^2 + 2 > 0$, donc $f$ réalise une bijection de $\\mathbb{R}$ sur $\\mathbb{R}$.\nCherchons $x_0$ tel que $f(x_0) = 4$ : $x_0 = 1$ convient ($1+2+1=4$). Comme $f’(1) = 5 \\ne 0$, $f^{-1}$ est dérivable en $4$ et :\n$$(f^{-1})’(4) = \\frac{1}{f’(1)} = \\frac{1}{5}$$',
      },
      {
        categorie: 'Type Baccalauréat',
        titre: 'Preuve d’inégalité double par le TAF',
        enonce: 'À l’aide du TAF, démontrer que $\\forall x > 0,\\quad \\frac{x}{\\sqrt{1+x}} < 2(\\sqrt{1+x} - 1) < x$.',
        correction:
          'Soit $x > 0$. Considérons $g(t) = 2\\sqrt{1+t}$ sur $[0, x]$. $g$ est continue sur $[0, x]$ et dérivable sur $]0, x[$ avec $g’(t) = \\frac{1}{\\sqrt{1+t}}$.\nD’après le TAF, il existe $c \\in ]0, x[$ tel que $g(x) - g(0) = g’(c)(x - 0)$, soit :\n$$2(\\sqrt{1+x} - 1) = \\frac{x}{\\sqrt{1+c}}$$\nOr $0 < c < x \\implies 1 < \\sqrt{1+c} < \\sqrt{1+x} \\implies \\frac{1}{\\sqrt{1+x}} < \\frac{1}{\\sqrt{1+c}} < 1$. En multipliant par $x > 0$, on obtient $\\frac{x}{\\sqrt{1+x}} < 2(\\sqrt{1+x}-1) < x$.',
      },
    ],
    exercices: [
      {
        id: 'm-ch3-ex1',
        section: 'math',
        chapterId: 'm-ch3',
        chapterTitle: 'Dérivabilité, TAF et Étude de Fonctions',
        niveau: 1,
        titre: 'Dérivabilité à gauche et à droite',
        competences: ['Calculer le taux d’accroissement', 'Interpréter des demi-tangentes'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Étudier la dérivabilité en $1$ de $f(x) = (x-1)\\sqrt{|x^2-1|}$. Interpréter graphiquement.',
        correction:
          'Pour $x \\ne 1$, $\\frac{f(x) - f(1)}{x - 1} = \\sqrt{|x^2 - 1|}$. Quand $x \\to 1$, $\\sqrt{|x^2-1|} \\to 0$. Ainsi $f$ est dérivable en $1$ et $f’(1) = 0$ : la courbe admet une tangente horizontale au point $(1, 0)$.',
      },
      {
        id: 'm-ch3-ex2',
        section: 'math',
        chapterId: 'm-ch3',
        chapterTitle: 'Dérivabilité, TAF et Étude de Fonctions',
        niveau: 2,
        titre: 'Dérivée d’une fonction composée avec racine',
        competences: ['Dériver $x \\mapsto f(u(x))$', 'Étudier un point d’inflexion'],
        typeRaisonnement: 'Étude de fonction',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Soit $f(x) = \\frac{x}{1 + x^2}$ sur $\\mathbb{R}$. Déterminer les points d’inflexion de $\\mathcal{C}_f$.',
        correction:
          '$f’(x) = \\frac{1 - x^2}{(1+x^2)^2}$.\n$f’’(x) = \\frac{-2x(1+x^2)^2 - (1-x^2)\\cdot 4x(1+x^2)}{(1+x^2)^4} = \\frac{2x(x^2 - 3)}{(1+x^2)^3}$.\n$f’’(x)$ s’annule en changeant de signe en $0$, $\\sqrt{3}$ et $-\\sqrt{3}$. La courbe admet donc trois points d’inflexion : $(0,0)$, $(\\sqrt{3}, \\frac{\\sqrt{3}}{4})$ et $(-\\sqrt{3}, -\\frac{\\sqrt{3}}{4})$.',
      },
      {
        id: 'm-ch3-ex3',
        section: 'math',
        chapterId: 'm-ch3',
        chapterTitle: 'Dérivabilité, TAF et Étude de Fonctions',
        niveau: 3,
        titre: 'IAF et suite récurrente trigonométrique',
        competences: ['Appliquer l’IAF avec $k < 1$', 'Prouver la convergence géométrique'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Baccalauréat',
        enonce:
          'Soit $u_0 = 0$ et $u_{n+1} = \\frac{1}{2}\\cos(u_n)$.\n1. Montrer que $f(x) = \\frac{1}{2}\\cos x$ possède un unique point fixe $\\alpha \\in [0, \\frac{1}{2}]$.\n2. Montrer que $|u_{n+1} - \\alpha| \\le \\frac{1}{2}|u_n - \\alpha|$, puis déterminer $\\lim u_n$.',
        correction:
          '1. $g(x) = \\frac{1}{2}\\cos x - x$ est continue et strictement décroissante sur $[0, 1/2]$ ($g’(x) = -\\frac{1}{2}\\sin x - 1 < 0$). $g(0)=1/2 > 0$ et $g(1/2) = \\frac{1}{2}(\\cos(1/2) - 1) < 0$. D’où l’unicité de $\\alpha \\in ]0, 1/2[$.\n2. Pour tout $x \\in [0, 1/2]$, $|f’(x)| = \\frac{1}{2}|\\sin x| \\le \\frac{1}{2}\\sin(1/2) < \\frac{1}{2}$. Par récurrence $u_n \\in [0, 1/2]$. Par l’IAF, $|u_{n+1} - \\alpha| \\le \\frac{1}{2}|u_n - \\alpha|$. Par récurrence, $|u_n - \\alpha| \\le \\left(\\frac{1}{2}\\right)^n |u_0 - \\alpha| \\to 0$, donc $u_n \\to \\alpha$.',
      },
      {
        id: 'm-ch3-ex4',
        section: 'math',
        chapterId: 'm-ch3',
        chapterTitle: 'Dérivabilité, TAF et Étude de Fonctions',
        niveau: 4,
        titre: 'Théorème de Rolle et racines de polynômes dérivés',
        competences: ['Appliquer le théorème de Rolle de manière itérée'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $P(x) = (x^2 - 1)^n$ pour $n \\ge 1$. En appliquant le théorème de Rolle de façon répétée, montrer que le polynôme de Legendre $P^{(n)}(x)$ possède exactement $n$ racines distinctes dans $]-1, 1[$.',
        correction:
          '$P$ admet $-1$ et $1$ comme racines d’ordre $n$. Donc $P(-1)=P(1)=0$. Par Rolle, $P’$ s’annule en un point $c_1 \\in ]-1, 1[$. Or $P’(-1)=P’(1)=0$ (racine d’ordre $n-1$). Donc $P’$ s’annule sur les trois points $-1 < c_1 < 1$. Par Rolle appliqué à $P’$ sur $[-1, c_1]$ et $[c_1, 1]$, $P’’$ possède deux racines dans $]-1, 1[$ (plus $-1$ et $1$ si $n \\ge 3$). Par récurrence jusqu’à l’ordre $n$, $P^{(n)}$ possède au moins $n$ racines distinctes dans $]-1, 1[$. Comme $\\deg P^{(n)} = 2n - n = n$, il possède exactement $n$ racines simples dans $]-1, 1[$.',
      },
      {
        id: 'm-ch3-ex5',
        section: 'math',
        chapterId: 'm-ch3',
        chapterTitle: 'Dérivabilité, TAF et Étude de Fonctions',
        niveau: 5,
        titre: 'Théorème de Darboux (propriété des valeurs intermédiaires pour $f’$)',
        competences: ['Démonstration avancée avec fonction auxiliaire et extremums'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $f : [a, b] \\to \\mathbb{R}$ dérivable sur $[a, b]$ (sans supposer $f’$ continue) telle que $f’(a) < 0 < f’(b)$. Montrer qu’il existe $c \\in ]a, b[$ tel que $f’(c) = 0$.',
        correction:
          'Comme $f$ est dérivable sur $[a, b]$, $f$ y est continue, donc $f$ atteint son minimum global en un point $c \\in [a, b]$.\nOr $f’(a) < 0$, donc pour $x > a$ assez proche de $a$, $\\frac{f(x)-f(a)}{x-a} < 0 \\implies f(x) < f(a)$, donc le minimum ne peut être en $a$.\nDe même $f’(b) > 0$, donc pour $x < b$ assez proche de $b$, $\\frac{f(x)-f(b)}{x-b} > 0 \\implies f(x) < f(b)$, donc le minimum n’est pas en $b$.\nAinsi $c \\in ]a, b[$. Comme $f$ admet un minimum local en $c$ et est dérivable en $c$, $f’(c) = 0$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 'm-ch3-pb1',
        titre: 'Fonction trigonométrique réciproque $\\arctan$ et identités de Machin',
        contexte: 'On définit sur $\\mathbb{R}$ la bijection réciproque de $\\tan : ]-\\frac{\\pi}{2}, \\frac{\\pi}{2}[ \\to \\mathbb{R}$, notée $f$.',
        competences: ['Dérivation de $f^{-1}$', 'Constante d’intégration via dérivée nulle'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que $f$ est dérivable sur $\\mathbb{R}$ et que $\\forall x \\in \\mathbb{R},\\, f’(x) = \\frac{1}{1+x^2}$.',
            correction:
              'Posons $g(t) = \\tan t$ sur $I = ]-\\pi/2, \\pi/2[$. $g’(t) = 1 + \\tan^2 t > 0$ sur $I$. Donc $f = g^{-1}$ est dérivable sur $\\mathbb{R}$ et $f’(x) = \\frac{1}{g’(f(x))} = \\frac{1}{1 + \\tan^2(f(x))} = \\frac{1}{1 + x^2}$.',
          },
          {
            label: '2',
            enonce: 'Montrer que $\\forall x > 0,\\, f(x) + f\\left(\\frac{1}{x}\\right) = \\frac{\\pi}{2}$.',
            correction:
              'Posons $h(x) = f(x) + f(1/x)$ sur $]0, +\\infty[$. $h$ est dérivable et $h’(x) = \\frac{1}{1+x^2} + \\left(-\\frac{1}{x^2}\\right)\\frac{1}{1+1/x^2} = \\frac{1}{1+x^2} - \\frac{1}{x^2+1} = 0$. Donc $h$ est constante sur $]0, +\\infty[$. Or $h(1) = 2f(1) = 2\\cdot\\frac{\\pi}{4} = \\frac{\\pi}{2}$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation:
        'Les problèmes de Lycée Pilote exploitent intensivement le théorème de Rolle généralisé (à l’infini ou sur fonctions auxiliaires exponentielles) et les conséquences de la convexité.',
      techniquesAvancees: [
        'Construction de fonctions auxiliaires du type $\\varphi(x) = f(x)e^{\\lambda x}$ pour appliquer Rolle.',
        'Preuve d’inégalités convexes (inégalité de Jensen discrète).',
      ],
      exercices: [
        {
          id: 'm-ch3-lp1',
          section: 'math',
          chapterId: 'm-ch3',
          chapterTitle: 'Dérivabilité, TAF et Étude de Fonctions',
          niveau: 5,
          titre: 'Théorème de Rolle avec paramètre exponentiel',
          competences: ['Choix de fonction auxiliaire', 'Théorème de Rolle'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Soit $f : [a, b] \\to \\mathbb{R}$ continue sur $[a, b]$, dérivable sur $]a, b[$, telle que $f(a)=f(b)=0$. Montrer que pour tout réel $k$, il existe $c \\in ]a, b[$ tel que $f’(c) + k f(c) = 0$.',
          correction:
            'Considérons $\\varphi(x) = e^{kx} f(x)$ sur $[a, b]$. $\\varphi$ est continue sur $[a,b]$, dérivable sur $]a,b[$, et $\\varphi(a) = \\varphi(b) = 0$. Par le théorème de Rolle, il existe $c \\in ]a, b[$ tel que $\\varphi’(c) = 0$. Or $\\varphi’(x) = e^{kx}(f’(x) + k f(x))$. Comme $e^{kc} > 0$, on obtient $f’(c) + k f(c) = 0$.',
        },
      ],
      problemeTransversal: {
        id: 'm-ch3-lp-pb',
        titre: 'Inégalité de convexité et moyenne pondérée',
        contexte: 'Soit $f$ deux fois dérivable sur $I$ avec $f’’ \\ge 0$.',
        competences: ['Position par rapport aux tangentes', 'Inégalité de Jensen'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que pour tous $x, x_0 \\in I$, $f(x) \\ge f(x_0) + f’(x_0)(x - x_0)$.',
            correction:
              'Posons $d(x) = f(x) - f(x_0) - f’(x_0)(x - x_0)$. $d’(x) = f’(x) - f’(x_0)$. Comme $f’’ \\ge 0$, $f’$ est croissante, donc $d’(x) \\le 0$ pour $x \\le x_0$ et $d’(x) \\ge 0$ pour $x \\ge x_0$. $d$ atteint son minimum en $x_0$ avec $d(x_0) = 0$, d’où $d(x) \\ge 0$.',
          },
          {
            label: '2',
            enonce: 'En déduire que $\\forall a, b \\in I,\\, \\forall \\lambda \\in [0, 1],\\, f(\\lambda a + (1-\\lambda)b) \\le \\lambda f(a) + (1-\\lambda)f(b)$.',
            correction:
              'Appliquons l’inégalité précédente avec $x_0 = \\lambda a + (1-\\lambda)b$ pour $x = a$ puis $x = b$ :\n$f(a) \\ge f(x_0) + f’(x_0)(a - x_0)$ (multiplié par $\\lambda \\ge 0$)\n$f(b) \\ge f(x_0) + f’(x_0)(b - x_0)$ (multiplié par $1-\\lambda \\ge 0$).\nEn additionnant, le terme $\\lambda(a-x_0) + (1-\\lambda)(b-x_0) = \\lambda a + (1-\\lambda)b - x_0 = 0$ disparaît, donnant $\\lambda f(a) + (1-\\lambda)f(b) \\ge f(x_0)$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'La dérivabilité permet de passer du local au global : le TAF mesure l’accroissement fini par la dérivée, l’IAF contrôle la convergence des suites, et $f’’$ gouverne la convexité.',
      formulesEssentielles: [
        { nom: 'Dérivée de f⁻¹', formule: '(f^{-1})’(y_0) = \\frac{1}{f’(x_0)}', condition: 'y_0 = f(x_0),\\; f’(x_0)\\ne 0' },
        { nom: 'IAF', formule: '|f(b)-f(a)| \\le k |b-a|', condition: '|f’| \\le k \\text{ sur } [a,b]' },
      ],
      theoremesAConnaitre: ['Dérivée de $f^{-1}$', 'Théorème de Rolle', 'TAF et IAF'],
      methodesARetenir: ['Pour prouver $g(x)=0$ a une racine, penser soit au TVI (sur $g$), soit à Rolle (sur une primitive de $g$).'],
      piegesClassiques: ['Appliquer Rolle/TAF sans vérifier la continuité aux bornes fermées $a$ et $b$.'],
      competencesChecklist: ['Calculer $(f^{-1})’(y_0)$', 'Prouver $|u_n - \\alpha| \\le k^n |u_0 - \\alpha|$'],
      exercicesVerification: [
        { question: 'Si $f(x) = x^5 + x$, calculer $(f^{-1})’(2)$.', reponse: '$f(1)=2$, $f’(1)=6$, donc $(f^{-1})’(2) = 1/6$.' },
      ],
    },
  },
  {
    id: 'm-ch4',
    numero: 4,
    section: 'math',
    trimestre: '2ème Trimestre',
    domaine: 'Analyse',
    titre: 'Fonctions Logarithmes, Exponentielles et Puissances',
    sousTitre: 'Définition intégrale de $\\ln$, bijection $\\exp$, croissances comparées et familles $f_n$',
    introduction: {
      presentation:
        'Ce chapitre introduit les deux fonctions transcendantes majeures de l’analyse : le logarithme népérien $\\ln$ (défini comme primitive de $1/x$ s’annulant en $1$) et sa bijection réciproque $\\exp$, puis les puissances réelles $a^x = e^{x\\ln a}$.',
      importance:
        'Au Baccalauréat tunisien, le grand problème d’analyse (6 à 8 points) porte presque systématiquement sur une fonction mixte combinant $\\ln(x)$ ou $e^x$ avec des polynômes, des suites ou des intégrales.',
      objectifs: [
        'Maîtriser les propriétés algébriques et analytiques de $\\ln$ et $\\exp$.',
        'Utiliser les limites de croissances comparées sans erreur.',
        'Étudier les fonctions $x \\mapsto a^x$ et $x \\mapsto x^\\alpha$ ($\\alpha \\in \\mathbb{R}$).',
        'Étudier des familles paramétrées de fonctions $(f_n)$ ou $(f_m)$.',
      ],
      competences: [
        'Résoudre équations et inéquations avec $\\ln$ et $\\exp$.',
        'Lever toute forme indéterminée par changement de variable ou croissance comparée.',
      ],
      prerequis: ['Bijections réciproques (Chapitre 1)', 'Dérivabilité (Chapitre 3)'],
    },
    cours: [
      {
        type: 'Définition',
        titre: 'Fonction logarithme népérien ($\\ln$) et exponentielle ($\\exp$)',
        enonce:
          '1. $\\ln$ est l’unique primitive de $x \\mapsto \\frac{1}{x}$ sur $]0, +\\infty[$ qui s’annule en $1$. Elle est continue, dérivable, strictement croissante et bijective de $]0, +\\infty[$ sur $\\mathbb{R}$.\n2. $\\exp : \\mathbb{R} \\to ]0, +\\infty[$ est la bijection réciproque de $\\ln$, notée $x \\mapsto e^x$. Elle vérifie $(e^x)’ = e^x$ et $e^0 = 1$.',
      },
      {
        type: 'Formule',
        titre: 'Croissances comparées et limites remarquables',
        enonce:
          'Pour tout $\\alpha > 0$ :\n$$\\lim_{x\\to+\\infty} \\frac{e^x}{x^\\alpha} = +\\infty,\\quad \\lim_{x\\to -\\infty} |x|^\\alpha e^x = 0,\\quad \\lim_{x\\to+\\infty} \\frac{\\ln x}{x^\\alpha} = 0,\\quad \\lim_{x\\to 0^+} x^\\alpha \\ln x = 0$$\nEt en $0$ et $1$ :\n$$\\lim_{x\\to 0} \\frac{e^x - 1}{x} = 1,\\quad \\lim_{x\\to 0} \\frac{\\ln(1+x)}{x} = 1,\\quad \\lim_{x\\to 1} \\frac{\\ln x}{x - 1} = 1$$',
        signification: 'L’exponentielle l’emporte toujours sur toute puissance de $x$, qui l’emporte elle-même sur toute puissance de $\\ln x$.',
      },
      {
        type: 'Définition',
        titre: 'Puissances réelles et logarithme de base $a$',
        hypotheses: '$a > 0$, $a \\ne 1$, $x \\in \\mathbb{R}$.',
        enonce: '$a^x = e^{x \\ln a}$ et $\\log_a(x) = \\frac{\\ln x}{\\ln a}$ (pour $x > 0$).',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Le logarithme transforme les multiplications en additions ($\\ln(ab) = \\ln a + \\ln b$), ce qui écrase les très grands nombres. L’exponentielle fait exactement l’inverse : elle transforme les additions en multiplications ($e^{a+b} = e^a e^b$), provoquant une croissance explosive.',
      explicationRigoureuse:
        '$\\ln$ est un isomorphisme continu du groupe multiplicatif $(]0, +\\infty[, \\times)$ sur le groupe additif $(\\mathbb{R}, +)$.',
      interpretationGraphique:
        'Les courbes de $\\ln(x)$ et $e^x$ sont symétriques par rapport à $y = x$. Elles se situent respectivement sous la droite $y = x - 1$ et au-dessus de la droite $y = x + 1$.',
      exempleConcret:
        '$e^x \\ge x + 1$ pour tout $x \\in \\mathbb{R}$ (la courbe de $\\exp$ est convexe et au-dessus de sa tangente en $0$).',
      contreExemple:
        '$\\lim_{x\\to +\\infty} \\frac{\\ln(x^2+1)}{x}$ tend vers $0$, mais $\\lim_{x\\to +\\infty} \\frac{\\ln(e^{2x}+1)}{x} = 2$ car $\\ln(e^{2x}+1) = 2x + \\ln(1+e^{-2x})$ !',
    },
    methodes: [
      {
        titre: 'Étudier une famille de fonctions $f_n(x)$ avec $\\ln$ ou $\\exp$',
        quandUtiliser: 'Problème du type $f_n(x) = x - n + \\ln x$ ou $f_n(x) = x^n e^{-x}$.',
        pourquoiCaMarche: 'On étudie $f_n$ pour $n$ fixé, puis on relie les extremums ou les zéros $\\alpha_n$ entre eux.',
        reconnaissance: 'Présence d’un entier $n \\in \\mathbb{N}^*$ dans la formule de $f_n$.',
        etapes: [
          'Traiter $n$ comme une constante réelle pour calculer $f_n’(x)$ et les limites aux bornes.',
          'Pour localiser le zéro $\\alpha_n$, évaluer $f_n$ en des valeurs simples indépendantes de $n$ (ex: $1$, $e$, $n$).',
          'Pour montrer que $(\\alpha_n)$ est monotone, calculer $f_{n+1}(\\alpha_n)$ en utilisant $f_n(\\alpha_n) = 0$.',
        ],
        erreursAEviter: ['Dériver par rapport à $n$ au lieu de dériver par rapport à $x$.'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Application directe',
        titre: 'Calcul de limite avec changement de variable',
        enonce: 'Calculer $\\lim_{x\\to +\\infty} x\\left(e^{1/x} - 1\\right)$ et $\\lim_{x\\to +\\infty} \\left(1 + \\frac{a}{x}\\right)^x$.',
        correction:
          '1. Posons $t = \\frac{1}{x}$. Quand $x \\to +\\infty$, $t \\to 0^+$. Alors $x(e^{1/x} - 1) = \\frac{e^t - 1}{t} \\to 1$.\n2. $\\left(1 + \\frac{a}{x}\\right)^x = \\exp\\left(x \\ln\\left(1 + \\frac{a}{x}\\right)\\right)$. Or $x \\ln\\left(1 + \\frac{a}{x}\\right) = a \\frac{\\ln(1 + a/x)}{a/x} \\to a \\times 1 = a$. Par continuité de $\\exp$, la limite vaut $e^a$.',
      },
      {
        categorie: 'Type Baccalauréat',
        titre: 'Fonction auxiliaire et étude de $f(x) = \\frac{x}{e^x - 1}$ (prolongée en $0$)',
        enonce: 'Soit $f(x) = \\frac{x}{e^x - 1}$ pour $x \\ne 0$ et $f(0)=1$. Étudier la continuité et la dérivabilité en $0$ et le sens de variation de $f$.',
        correction:
          '$\\lim_{x\\to 0} \\frac{e^x - 1}{x} = 1 \\implies \\lim_{x\\to 0} f(x) = 1 = f(0)$, donc $f$ est continue en $0$.\nPour $x \\ne 0$, $f’(x) = \\frac{e^x - 1 - x e^x}{(e^x - 1)^2} = \\frac{(1 - x)e^x - 1}{(e^x - 1)^2}$.\nPosons $g(x) = (1-x)e^x - 1$. $g’(x) = -x e^x$, donc $g$ croît sur $]-\\infty, 0]$ et décroît sur $[0, +\\infty[$, avec $g(0)=0$. Ainsi $\\forall x \\in \\mathbb{R},\\, g(x) \\le 0$, donc $f$ est décroissante sur $\\mathbb{R}$.',
      },
    ],
    exercices: [
      {
        id: 'm-ch4-ex1',
        section: 'math',
        chapterId: 'm-ch4',
        chapterTitle: 'Logarithmes, Exponentielles et Puissances',
        niveau: 1,
        titre: 'Équations et inéquations logarithmiques',
        competences: ['Déterminer l’ensemble de validité', 'Utiliser la stricte croissance de $\\ln$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Résoudre dans $\\mathbb{R}$ : $\\ln(2x - 1) \\le \\ln(x + 3) - \\ln 2$.',
        correction:
          'Validité : $2x - 1 > 0$ et $x + 3 > 0 \\iff x > \\frac{1}{2}$.\nL’inéquation équivaut à $\\ln(2(2x - 1)) \\le \\ln(x + 3) \\iff 4x - 2 \\le x + 3 \\iff 3x \\le 5 \\iff x \\le \\frac{5}{3}$. Donc $S = \\left]\\frac{1}{2}, \\frac{5}{3}\\right]$.',
      },
      {
        id: 'm-ch4-ex2',
        section: 'math',
        chapterId: 'm-ch4',
        chapterTitle: 'Logarithmes, Exponentielles et Puissances',
        niveau: 2,
        titre: 'Limites de croissances comparées',
        competences: ['Factoriser par le terme dominant'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Calculer $\\lim_{x\\to+\\infty} \\frac{e^{2x} - x^5}{e^x + \\ln x}$ et $\\lim_{x\\to 0^+} x^x$.',
        correction:
          '1. $\\frac{e^{2x} - x^5}{e^x + \\ln x} = \\frac{e^{2x}(1 - x^5 e^{-2x})}{e^x(1 + e^{-x}\\ln x)} = e^x \\frac{1 - x^5 e^{-2x}}{1 + e^{-x}\\ln x} \\to +\\infty$.\n2. $x^x = e^{x\\ln x}$. Or $\\lim_{x\\to 0^+} x\\ln x = 0$, donc $\\lim_{x\\to 0^+} x^x = e^0 = 1$.',
      },
      {
        id: 'm-ch4-ex3',
        section: 'math',
        chapterId: 'm-ch4',
        chapterTitle: 'Logarithmes, Exponentielles et Puissances',
        niveau: 3,
        titre: 'Comparaison de $e^\\pi$ et $\\pi^e$',
        competences: ['Étudier une fonction auxiliaire $\\frac{\\ln x}{x}$'],
        typeRaisonnement: 'Étude de fonction',
        formatExamen: 'Devoir de synthèse',
        enonce: 'Étudier les variations de $g(x) = \\frac{\\ln x}{x}$ sur $]0, +\\infty[$ et en déduire lequel des deux nombres $e^\\pi$ ou $\\pi^e$ est le plus grand.',
        correction:
          '$g’(x) = \\frac{1 - \\ln x}{x^2}$. $g$ croît sur $]0, e]$ et décroît sur $[e, +\\infty[$, avec un maximum absolu en $e$.\nComme $\\pi > e$, on a $g(\\pi) < g(e)$, soit $\\frac{\\ln \\pi}{\\pi} < \\frac{\\ln e}{e} = \\frac{1}{e}$. En multipliant par $e\\pi > 0$ : $e\\ln\\pi < \\pi \\iff \\ln(\\pi^e) < \\ln(e^\\pi) \\iff \\pi^e < e^\\pi$.',
      },
      {
        id: 'm-ch4-ex4',
        section: 'math',
        chapterId: 'm-ch4',
        chapterTitle: 'Logarithmes, Exponentielles et Puissances',
        niveau: 4,
        titre: 'Famille de fonctions $f_n(x) = x - n + \\frac{n\\ln x}{x}$',
        competences: ['Localisation de racine $\\alpha_n$', 'Équivalent asymptotique de $\\alpha_n$'],
        typeRaisonnement: 'Synthèse & Modélisation',
        formatExamen: 'Lycée Pilote',
        enonce: 'Pour $n \\ge 1$, soit $f_n(x) = x - n + \\ln x$ sur $]0, +\\infty[$. Montrer que $f_n(x)=0$ admet une unique solution $\\alpha_n$, que $\\alpha_n \\to +\\infty$ et que $\\lim_{n\\to+\\infty} \\frac{\\alpha_n}{n} = 1$.',
        correction:
          '$f_n$ est continue et strictement croissante de $]0, +\\infty[$ sur $\\mathbb{R}$, donc $\\alpha_n$ existe et est unique. Comme $f_n(n) = \\ln n \\ge 0$, on a $\\alpha_n \\le n$.\nDe plus $f_n(n - \\ln n) = -\\ln n + \\ln(n - \\ln n) < 0$ pour $n \\ge 2$, donc $n - \\ln n < \\alpha_n \\le n$. Ainsi $\\alpha_n \\to +\\infty$ et $1 - \\frac{\\ln n}{n} < \\frac{\\alpha_n}{n} \\le 1$, d’où $\\lim \\frac{\\alpha_n}{n} = 1$.',
      },
      {
        id: 'm-ch4-ex5',
        section: 'math',
        chapterId: 'm-ch4',
        chapterTitle: 'Logarithmes, Exponentielles et Puissances',
        niveau: 5,
        titre: 'Inégalité de Young et inégalité de Hölder élémentaire',
        competences: ['Concavité de $\\ln$'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soient $p, q > 1$ tels que $\\frac{1}{p} + \\frac{1}{q} = 1$. En utilisant la concavité de $\\ln$, démontrer que pour tous réels $a, b > 0$ : $ab \\le \\frac{a^p}{p} + \\frac{b^q}{q}$.',
        correction:
          '$\\ln’’(x) = -\\frac{1}{x^2} < 0$, donc $\\ln$ est concave sur $]0, +\\infty[$. Avec $\\lambda = \\frac{1}{p} \\in ]0, 1[$ et $1-\\lambda = \\frac{1}{q}$, on a :\n$$\\ln\\left(\\frac{1}{p}a^p + \\frac{1}{q}b^q\\right) \\ge \\frac{1}{p}\\ln(a^p) + \\frac{1}{q}\\ln(b^q) = \\ln a + \\ln b = \\ln(ab)$$\nPar croissance de l’exponentielle, $ab \\le \\frac{a^p}{p} + \\frac{b^q}{q}$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 'm-ch4-pb1',
        titre: 'Étude complète de $f(x) = \\frac{\\ln x}{x^2 - 1}$ et prolongement',
        contexte: 'On définit $f(x) = \\frac{\\ln x}{x^2 - 1}$ pour $x \\in ]0, 1[ \\cup ]1, +\\infty[$ et $f(1) = \\frac{1}{2}$.',
        competences: ['Prolongement par continuité', 'Étude du signe d’une fonction auxiliaire', 'Asymptotes'],
        questions: [
          {
            label: '1',
            enonce: 'Justifier la continuité de $f$ en $1$ et calculer les limites en $0^+$ et $+\\infty$.',
            correction:
              'En $1$, $\\frac{\\ln x}{x^2-1} = \\frac{\\ln x}{x-1}\\cdot\\frac{1}{x+1} \\to 1 \\times \\frac{1}{2} = \\frac{1}{2} = f(1)$. En $0^+$, $\\ln x \\to -\\infty$ et $x^2-1 \\to -1$, donc $f(x) \\to +\\infty$. En $+\\infty$, $f(x) \\sim \\frac{\\ln x}{x^2} \\to 0^+$.',
          },
          {
            label: '2',
            enonce: 'Calculer $f’(x)$ pour $x \\ne 1$ et montrer que $f$ est strictement décroissante sur $]0, +\\infty[$.',
            correction:
              '$f’(x) = \\frac{\\frac{x^2-1}{x} - 2x\\ln x}{(x^2-1)^2} = \\frac{x^2 - 1 - 2x^2\\ln x}{x(x^2-1)^2}$. Posons $g(x) = 1 - \\frac{1}{x^2} - 2\\ln x$. Alors $g’(x) = \\frac{2}{x^3} - \\frac{2}{x} = \\frac{2(1 - x^2)}{x^3}$. $g$ croît sur $]0,1]$ et décroît sur $[1,+\\infty[$ avec $g(1)=0$. Donc $\\forall x \\ne 1,\\, g(x) < 0$, d’où $x^2 g(x) = x^2 - 1 - 2x^2\\ln x < 0$. Ainsi $f’(x) < 0$ et $f$ est strictement décroissante sur $]0, +\\infty[$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes combinent fréquemment l’étude de familles de fonctions $f_n$ avec le comportement asymptotique de la suite $(\\alpha_n)$ des zéros ou des extremums.',
      techniquesAvancees: [
        'Développement asymptotique de $\\alpha_n$ à deux termes.',
        'Inégalités de convexité sur $\\ln$ et $\\exp$.',
      ],
      exercices: [
        {
          id: 'm-ch4-lp1',
          section: 'math',
          chapterId: 'm-ch4',
          chapterTitle: 'Logarithmes, Exponentielles et Puissances',
          niveau: 5,
          titre: 'Dérivée en $0$ de $x \\mapsto e^{-1/x^2}$ (fonction plate)',
          competences: ['Croissance comparée en $0$', 'Récurrence sur la dérivée $n$-ième'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Soit $f(x) = e^{-1/x^2}$ pour $x \\ne 0$ et $f(0) = 0$. Montrer que $f$ est dérivable en $0$ et calculer $f’(0)$.',
          correction:
            'Pour $x \\ne 0$, $\\frac{f(x) - f(0)}{x} = \\frac{e^{-1/x^2}}{x}$. Posons $t = \\frac{1}{x}$. Quand $x \\to 0^+$, $t \\to +\\infty$ et $\\frac{f(x)}{x} = t e^{-t^2} \\to 0$ par croissance comparée. Même résultat quand $x \\to 0^-$ ($t \\to -\\infty$). Donc $f$ est dérivable en $0$ et $f’(0) = 0$.',
        },
      ],
      problemeTransversal: {
        id: 'm-ch4-lp-pb',
        titre: 'Équation $x e^x = n$ et fonction de Lambert',
        contexte: 'Pour tout $n \\ge 1$, soit $\\alpha_n$ l’unique solution positive de $x e^x = n$.',
        competences: ['Croissance de $\\alpha_n$', 'Équivalent $\\alpha_n \\sim \\ln n$'],
        questions: [
          {
            label: '1',
            enonce: 'Justifier l’existence de $\\alpha_n$ et montrer que $\\lim_{n\\to+\\infty} \\alpha_n = +\\infty$.',
            correction:
              '$x \\mapsto x e^x$ est continue et strictement croissante de $[0, +\\infty[$ sur $[0, +\\infty[$, d’où l’unicité de $\\alpha_n$. Comme $n+1 > n$, $\\alpha_{n+1} > \\alpha_n$. Si $(\\alpha_n)$ était majorée par $M$, $n = \\alpha_n e^{\\alpha_n} \\le M e^M$, absurde. Donc $\\alpha_n \\to +\\infty$.',
          },
          {
            label: '2',
            enonce: 'En prenant le logarithme de $\\alpha_n e^{\\alpha_n} = n$, montrer que $\\lim_{n\\to+\\infty} \\frac{\\alpha_n}{\\ln n} = 1$.',
            correction:
              '$\\ln(\\alpha_n) + \\alpha_n = \\ln n \\implies \\frac{\\ln \\alpha_n}{\\alpha_n} + 1 = \\frac{\\ln n}{\\alpha_n}$. Comme $\\alpha_n \\to +\\infty$, $\\frac{\\ln \\alpha_n}{\\alpha_n} \\to 0$, donc $\\frac{\\ln n}{\\alpha_n} \\to 1$, soit $\\lim_{n\\to+\\infty} \\frac{\\alpha_n}{\\ln n} = 1$.',
          },
        ],
      },
    },
    synthese: {
      resume: '$\ln$ et $\\exp$ sont des bijections réciproques qui gouvernent les croissances comparées et permettent de définir les puissances réelles $a^x$.',
      formulesEssentielles: [
        { nom: 'Dérivée de ln|u|', formule: '(\\ln|u|)’ = \\frac{u’}{u}', condition: 'u(x) \\ne 0' },
        { nom: 'Dérivée de e^u', formule: '(e^u)’ = u’ e^u', condition: 'u \\text{ dérivable}' },
        { nom: 'Croissances comparées', formule: '\\lim_{+\\infty} \\frac{e^x}{x^n} = +\\infty,\\; \\lim_{+\\infty} \\frac{\\ln x}{x^n} = 0', condition: 'n > 0' },
      ],
      theoremesAConnaitre: ['Propriétés algébriques de $\\ln$ et $\\exp$', 'Croissances comparées'],
      methodesARetenir: ['Toujours poser $t = \\dots$ pour revenir aux limites en $0$ ou $+\\infty$.'],
      piegesClassiques: ['Oublier le domaine $u(x) > 0$ pour $\\ln(u(x))$.'],
      competencesChecklist: ['Résoudre avec $\\ln$ et $\\exp$', 'Étudier une famille $f_n$'],
      exercicesVerification: [
        { question: 'Calculer $\\lim_{x\\to 0^+} x(\\ln x)^2$.', reponse: '$0$ (poser $t = \\sqrt{x}$).' },
      ],
    },
  },
  {
    id: 'm-ch5',
    numero: 5,
    section: 'math',
    trimestre: '2ème Trimestre',
    domaine: 'Analyse',
    titre: 'Primitives et Calcul Intégral',
    sousTitre: 'Intégration par parties, changement de variable affine, inégalité de la moyenne, aires et volumes',
    introduction: {
      presentation:
        'Le calcul intégral relie le calcul différentiel (recherche de primitives) à la mesure géométrique (aires planes et volumes de solides de révolution). En Bac Mathématiques, l’étude des suites définies par des intégrales $I_n = \\int_a^b f_n(t)\\,dt$ et des fonctions définies par une intégrale $F(x) = \\int_a^{u(x)} f(t)\\,dt$ est centrale.',
      importance:
        'Systématiquement évalué en fin de problème d’analyse ou en exercice dédié (3 à 4 points au Bac).',
      objectifs: [
        'Déterminer les primitives usuelles et composées.',
        'Appliquer la linéarité, la relation de Chasles, la positivité et l’inégalité de la moyenne.',
        'Maîtriser l’intégration par parties (IPP) et le changement de variable affine.',
        'Calculer une aire entre deux courbes et un volume de révolution autour de $(Ox)$.',
        'Dériver une fonction du type $F(x) = \\int_a^{u(x)} f(t)\\,dt$.',
      ],
      competences: [
        'Trouver une relation de récurrence entre $I_{n+1}$ et $I_n$ par IPP.',
        'Encadrer une intégrale pour en déduire la limite d’une suite.',
      ],
      prerequis: ['Dérivées usuelles', 'Fonctions $\\ln$, $\\exp$ et trigonométrie'],
    },
    cours: [
      {
        type: 'Théorème',
        titre: 'Théorème fondamental de l’analyse',
        hypotheses: '$f$ continue sur un intervalle $I$, $a \\in I$.',
        enonce:
          'La fonction $F(x) = \\int_a^x f(t)\\,dt$ est l’unique primitive de $f$ sur $I$ s’annulant en $a$ : elle est dérivable sur $I$ et $F’(x) = f(x)$.\nSi $u$ est dérivable sur $J$ à valeurs dans $I$, alors $G(x) = \\int_a^{u(x)} f(t)\\,dt$ est dérivable sur $J$ et $G’(x) = u’(x)\\, f(u(x))$.',
      },
      {
        type: 'Théorème',
        titre: 'Intégration par parties (IPP) et Inégalité de la moyenne',
        enonce:
          '1. **IPP** : Si $u, v$ sont dérivables à dérivées continues sur $[a, b]$ :\n$$\\int_a^b u’(t)v(t)\\,dt = \\Big[u(t)v(t)\\Big]_a^b - \\int_a^b u(t)v’(t)\\,dt$$\n2. **Inégalité de la moyenne** : Si $m \\le f(t) \\le M$ sur $[a, b]$ ($a < b$), alors :\n$$m(b - a) \\le \\int_a^b f(t)\\,dt \\le M(b - a)$$',
      },
      {
        type: 'Formule',
        titre: 'Aires planes et volumes de révolution',
        enonce:
          '- **Aire entre $\\mathcal{C}_f$ et $\\mathcal{C}_g$ sur $[a, b]$** : $\\mathcal{A} = \\int_a^b |f(t) - g(t)|\\,dt$ (en unités d’aire u.a.).\n- **Volume engendré par rotation de $\\mathcal{C}_f$ autour de $(Ox)$ sur $[a, b]$** : $V = \\pi \\int_a^b (f(t))^2\\,dt$ (en unités de volume u.v.).',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'L’intégrale $\\int_a^b f(t)\\,dt$ additionne une infinité de rectangles infiniment fins de hauteur $f(t)$ et de largeur $dt$. Si $f \\ge 0$, c’est exactement l’aire sous la courbe.',
      explicationRigoureuse:
        'Pour $f$ continue sur $[a, b]$, les sommes de Riemann $\\frac{b-a}{n}\\sum_{k=0}^{n-1} f(a + k\\frac{b-a}{n})$ convergent vers $\\int_a^b f(t)\\,dt$ lorsque $n \\to +\\infty$.',
      interpretationGraphique:
        'La valeur moyenne $\\mu = \\frac{1}{b-a}\\int_a^b f(t)\\,dt$ est la hauteur du rectangle de base $[a,b]$ ayant exactement la même aire algébrique que sous $\\mathcal{C}_f$.',
      exempleConcret:
        'Volume d’une sphère de rayon $R$ : rotation du demi-cercle $f(x) = \\sqrt{R^2-x^2}$ sur $[-R, R]$, donnant $V = \\pi \\int_{-R}^R (R^2-x^2)\\,dx = \\frac{4}{3}\\pi R^3$.',
      contreExemple:
        '$\\int_{-1}^1 x^3\\,dx = 0$ alors que la fonction n’est pas nulle : l’intégrale mesure une aire **algébrique**, tandis que l’aire géométrique vaut $\\int_{-1}^1 |x^3|\\,dx = \\frac{1}{2}$.',
      diagramId: 'integrale-riemann',
    },
    methodes: [
      {
        titre: 'Choisir l’ordre de dérivation dans une IPP (règle ALPES)',
        quandUtiliser: 'Intégrale d’un produit : $x^n e^x$, $x^n \\ln x$, $x \\cos x$, $e^x \\sin x$.',
        pourquoiCaMarche: 'On dérive en priorité les fonctions dont la dérivée se simplifie ($\ln x$, polynômes) et on intègre celles qui se reproduisent ($e^x$, $\\sin x$, $\\cos x$).',
        reconnaissance: 'Produit de deux fonctions de natures différentes.',
        etapes: [
          'Dériver en priorité selon l’ordre **A**rctan/Réciproques → **L**ogarithme → **P**olynôme → **E**xponentielle → **S**inus/Cosinus.',
          'Cas spécial $\\int \\ln x\\,dx$ : poser $v(x) = \\ln x$ et $u’(x) = 1$.',
          'Cas spécial $\\int e^{ax}\\cos(bx)\\,dx$ : réaliser deux IPP successives pour retrouver l’intégrale initiale $I$ et résoudre une équation du 1er degré en $I$.',
        ],
        erreursAEviter: ['Oublier le signe moins devant la seconde intégrale ou les bornes du crochet $[uv]_a^b$.'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Application directe',
        titre: 'Intégration par parties de $\\int_1^e x \\ln x\\,dx$',
        enonce: 'Calculer $I = \\int_1^e x \\ln x\\,dx$.',
        correction:
          'Posons $v(x) = \\ln x \\implies v’(x) = \\frac{1}{x}$ et $u’(x) = x \\implies u(x) = \\frac{x^2}{2}$.\n$$I = \\left[\\frac{x^2}{2}\\ln x\\right]_1^e - \\int_1^e \\frac{x^2}{2}\\cdot\\frac{1}{x}\\,dx = \\frac{e^2}{2} - \\frac{1}{2}\\left[\\frac{x^2}{2}\\right]_1^e = \\frac{e^2}{2} - \\frac{e^2 - 1}{4} = \\frac{e^2 + 1}{4}$$',
      },
      {
        categorie: 'Type Baccalauréat',
        titre: 'Suite d’intégrales de Wallis / exponentielles',
        enonce: 'Pour $n \\in \\mathbb{N}$, on pose $I_n = \\int_0^1 x^n e^{-x}\\,dx$.\n1. Calculer $I_0$ et montrer que $0 \\le I_n \\le \\frac{1}{n+1}$. En déduire $\\lim I_n$.\n2. Établir une relation entre $I_{n+1}$ et $I_n$.',
        correction:
          '1. $I_0 = \\int_0^1 e^{-x}\\,dx = [-e^{-x}]_0^1 = 1 - e^{-1}$.\nPour $x \\in [0, 1]$, $0 \\le e^{-x} \\le 1$, donc $0 \\le x^n e^{-x} \\le x^n$. Par positivité/croissance de l’intégrale, $0 \\le I_n \\le \\int_0^1 x^n\\,dx = \\frac{1}{n+1}$. Par encadrement, $\\lim_{n\\to+\\infty} I_n = 0$.\n2. Par IPP sur $I_{n+1}$ avec $v(x) = x^{n+1}$ et $u’(x) = e^{-x}$ ($u(x) = -e^{-x}$) :\n$$I_{n+1} = \\Big[-x^{n+1}e^{-x}\\Big]_0^1 + (n+1)\\int_0^1 x^n e^{-x}\\,dx = -e^{-1} + (n+1)I_n$$',
      },
    ],
    exercices: [
      {
        id: 'm-ch5-ex1',
        section: 'math',
        chapterId: 'm-ch5',
        chapterTitle: 'Primitives et Calcul Intégral',
        niveau: 1,
        titre: 'Primitives composées usuelles',
        competences: ['Reconnaître $u’/u$, $u’e^u$, $u’ u^n$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Calculer $A = \\int_0^1 \\frac{x}{x^2+1}\\,dx$ et $B = \\int_0^{\\pi/2} \\sin x \\cos^3 x\\,dx$.',
        correction:
          '$A = \\frac{1}{2}[\\ln(x^2+1)]_0^1 = \\frac{\\ln 2}{2}$.\n$B = -\\int_0^{\\pi/2} (-\\sin x)\\cos^3 x\\,dx = \\left[-\\frac{\\cos^4 x}{4}\\right]_0^{\\pi/2} = \\frac{1}{4}$.',
      },
      {
        id: 'm-ch5-ex2',
        section: 'math',
        chapterId: 'm-ch5',
        chapterTitle: 'Primitives et Calcul Intégral',
        niveau: 2,
        titre: 'Dérivée d’une fonction définie par une intégrale',
        competences: ['Dériver $\\int_a^{u(x)} f(t)\\,dt$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Calculer la dérivée sur $]0, +\\infty[$ de $G(x) = \\int_x^{x^2} \\frac{e^t}{t}\\,dt$.',
        correction:
          'Soit $F$ une primitive de $t \\mapsto \\frac{e^t}{t}$ sur $]0, +\\infty[$. Alors $G(x) = F(x^2) - F(x)$, donc :\n$$G’(x) = 2x F’(x^2) - F’(x) = 2x\\frac{e^{x^2}}{x^2} - \\frac{e^x}{x} = \\frac{2e^{x^2} - e^x}{x}$$',
      },
      {
        id: 'm-ch5-ex3',
        section: 'math',
        chapterId: 'm-ch5',
        chapterTitle: 'Primitives et Calcul Intégral',
        niveau: 3,
        titre: 'Volume d’un tore / solide de révolution',
        competences: ['Formule $V = \\pi \\int_a^b f(x)^2\\,dx$'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Devoir de synthèse',
        enonce: 'Calculer le volume du solide engendré par la rotation autour de $(Ox)$ de la courbe $y = e^{-x}$ pour $x \\in [0, 1]$, puis sa limite lorsque $1$ est remplacé par $A \\to +\\infty$.',
        correction:
          '$V(A) = \\pi \\int_0^A (e^{-x})^2\\,dx = \\pi \\int_0^A e^{-2x}\\,dx = \\pi \\left[-\\frac{e^{-2x}}{2}\\right]_0^A = \\frac{\\pi}{2}(1 - e^{-2A})$. Pour $A=1$, $V(1) = \\frac{\\pi}{2}(1 - e^{-2})$. Quand $A \\to +\\infty$, $V(A) \\to \\frac{\\pi}{2}$.',
      },
      {
        id: 'm-ch5-ex4',
        section: 'math',
        chapterId: 'm-ch5',
        chapterTitle: 'Primitives et Calcul Intégral',
        niveau: 4,
        titre: 'Sommes de Riemann et limite de suite',
        competences: ['Reconnaître une somme de Riemann'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Lycée Pilote',
        enonce: 'Calculer $\\lim_{n\\to+\\infty} \\sum_{k=1}^n \\frac{n}{n^2 + k^2}$.',
        correction:
          '$\\sum_{k=1}^n \\frac{n}{n^2 + k^2} = \\frac{1}{n}\\sum_{k=1}^n \\frac{1}{1 + (k/n)^2}$. C’est la somme de Riemann de la fonction continue $f(x) = \\frac{1}{1+x^2}$ sur $[0, 1]$. Elle converge vers $\\int_0^1 \\frac{dx}{1+x^2} = [\\arctan x]_0^1 = \\frac{\\pi}{4}$.',
      },
      {
        id: 'm-ch5-ex5',
        section: 'math',
        chapterId: 'm-ch5',
        chapterTitle: 'Primitives et Calcul Intégral',
        niveau: 5,
        titre: 'Intégrales de Wallis et équivalent de $\\binom{2n}{n}$',
        competences: ['Relation de récurrence sur $W_n$', 'Monotonie et encadrement'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'On pose $W_n = \\int_0^{\\pi/2} \\sin^n t\\,dt$. Montrer que $(n+2)W_{n+2} = (n+1)W_n$, puis que $(n+1)W_{n+1}W_n = \\frac{\\pi}{2}$. En déduire $\\lim_{n\\to+\\infty} \\frac{W_{n+1}}{W_n} = 1$.',
        correction:
          'Par IPP sur $W_{n+2}$ avec $u’(t) = \\sin t$ et $v(t) = \\sin^{n+1} t$ :\n$W_{n+2} = [-\\cos t \\sin^{n+1} t]_0^{\\pi/2} + (n+1)\\int_0^{\\pi/2} \\cos^2 t \\sin^n t\\,dt = (n+1)(W_n - W_{n+2})$, d’où $(n+2)W_{n+2} = (n+1)W_n$.\nLa suite $a_n = (n+1)W_{n+1}W_n$ est constante : $a_{n+1} = (n+2)W_{n+2}W_{n+1} = (n+1)W_n W_{n+1} = a_n = a_0 = W_1 W_0 = 1 \\cdot \\frac{\\pi}{2} = \\frac{\\pi}{2}$.\nComme $0 \\le \\sin t \\le 1$ sur $[0, \\pi/2]$, $W_{n+2} \\le W_{n+1} \\le W_n$, donc $\\frac{W_{n+2}}{W_n} \\le \\frac{W_{n+1}}{W_n} \\le 1$. Or $\\frac{W_{n+2}}{W_n} = \\frac{n+1}{n+2} \\to 1$, donc $\\frac{W_{n+1}}{W_n} \\to 1$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 'm-ch5-pb1',
        titre: 'Irrationalité de $\\pi$ (preuve élémentaire de Niven) — guidée',
        contexte: 'Pour $n \\in \\mathbb{N}^*$, on considère $P_n(x) = \\frac{x^n(1-x)^n}{n!}$ et $I_n = \\int_0^1 P_n(x)\\sin(\\pi x)\\,dx$.',
        competences: ['IPP successives', 'Inégalité de la moyenne', 'Raisonnement par l’absurde'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que $0 < I_n \\le \\frac{1}{n!}$, d’où $\\lim_{n\\to+\\infty} I_n = 0$.',
            correction:
              'Sur $]0, 1[$, $0 < x(1-x) \\le \\frac{1}{4} < 1$ et $0 < \\sin(\\pi x) \\le 1$. Donc $0 < I_n < \\frac{1}{n!}\\int_0^1 dx = \\frac{1}{n!} \\to 0$.',
          },
          {
            label: '2',
            enonce: 'Si l’on suppose par l’absurde $\\pi = \\frac{a}{b}$ ($a, b \\in \\mathbb{N}^*$), justifier via des IPP sur $a^n I_n$ qu’on aboutit à un entier strictement compris entre $0$ et $1$ pour $n$ assez grand.',
            correction:
              'Toutes les dérivées $P_n^{(k)}(0)$ et $P_n^{(k)}(1)$ sont des entiers. En intégrant par parties deux fois de suite, $\\pi^2 I_n$ s’exprime en fonction de valeurs entières et de $-\\int_0^1 P_n’’(x)\\sin(\\pi x)\\,dx$. Par récurrence, $\\pi^{2n+1} I_n$ est un entier, donc $b^{2n+1} \\pi^{2n+1} I_n = a^{2n+1} I_n$ serait un entier strictement positif (car $I_n > 0$) inférieur à $\\frac{a^{2n+1}}{n!} < 1$ pour $n$ assez grand, ce qui est absurde !',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes approfondissent les liens entre intégrales, sommes de Riemann, inégalités de Cauchy-Schwarz et suites d’intégrales.',
      techniquesAvancees: [
        'Inégalité de Cauchy-Schwarz intégrale : $\\left(\\int_a^b fg\\right)^2 \\le \\left(\\int_a^b f^2\\right)\\left(\\int_a^b g^2\\right)$ via le discriminant d’un trinôme en $\\lambda$.',
        'Utilisation d’un changement de variable affine $t = a + b - x$ (symétrie).',
      ],
      exercices: [
        {
          id: 'm-ch5-lp1',
          section: 'math',
          chapterId: 'm-ch5',
          chapterTitle: 'Primitives et Calcul Intégral',
          niveau: 5,
          titre: 'Changement de variable symétrique $t = \\frac{\\pi}{2} - x$',
          competences: ['Symétrie sur $[0, \\pi/2]$'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Calculer sans chercher de primitive : $I = \\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x}\\,dx$.',
          correction:
            'Effectuons le changement de variable affine $t = \\frac{\\pi}{2} - x$ ($dt = -dx$). Alors $\\sin x = \\cos t$ et $\\cos x = \\sin t$, donc $I = \\int_0^{\\pi/2} \\frac{\\cos t}{\\cos t + \\sin t}\\,dt$.\nEn sommant les deux expressions : $2I = \\int_0^{\\pi/2} \\frac{\\sin x + \\cos x}{\\sin x + \\cos x}\\,dx = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2}$, donc $I = \\frac{\\pi}{4}$.',
        },
      ],
      problemeTransversal: {
        id: 'm-ch5-lp-pb',
        titre: 'Inégalité de Cauchy-Schwarz pour les intégrales',
        contexte: 'Soient $f, g$ continues sur $[a, b]$.',
        competences: ['Trinôme positif et discriminant', 'Application à une minoration d’intégrale'],
        questions: [
          {
            label: '1',
            enonce: 'En considérant $P(\\lambda) = \\int_a^b (f(t) + \\lambda g(t))^2\\,dt$, montrer que $\\left(\\int_a^b f(t)g(t)\\,dt\\right)^2 \\le \\left(\\int_a^b f(t)^2\\,dt\\right)\\left(\\int_a^b g(t)^2\\,dt\\right)$.',
            correction:
              '$P(\\lambda) = A\\lambda^2 + 2B\\lambda + C \\ge 0$ pour tout $\\lambda \\in \\mathbb{R}$, avec $A = \\int g^2$, $B = \\int fg$, $C = \\int f^2$. Si $A = 0$, $g = 0$ et l’inégalité est triviale. Si $A > 0$, le trinôme étant toujours $\\ge 0$, son discriminant réduit $\\Delta’ = B^2 - AC \\le 0$, d’où $B^2 \\le AC$.',
          },
          {
            label: '2',
            enonce: 'En déduire que si $f > 0$ sur $[a, b]$, alors $\\left(\\int_a^b f(t)\\,dt\\right)\\left(\\int_a^b \\frac{1}{f(t)}\\,dt\\right) \\ge (b - a)^2$.',
            correction:
              'Appliquer Cauchy-Schwarz à $\\sqrt{f(t)}$ et $\\frac{1}{\\sqrt{f(t)}}$ : leur produit vaut $1$, dont l’intégrale est $b - a$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'L’intégrale mesure l’aire algébrique, satisfait linéarité, positivité et IPP, et permet d’étudier des suites asymptotiques et des volumes.',
      formulesEssentielles: [
        { nom: 'IPP', formule: '\\int_a^b u’v = [uv]_a^b - \\int_a^b uv’', condition: 'u, v \\text{ de classe } \\mathcal{C}^1' },
        { nom: 'Volume de révolution', formule: 'V = \\pi \\int_a^b f(x)^2\\,dx', condition: 'Rotation autour de (Ox)' },
      ],
      theoremesAConnaitre: ['Théorème fondamental de l’analyse', 'Inégalité de la moyenne', 'IPP'],
      methodesARetenir: ['Utiliser ALPES pour l’IPP', 'Penser à $t = a+b-x$ pour les intégrales symétriques.'],
      piegesClassiques: ['Oublier la valeur absolue $|f-g|$ dans le calcul d’aire.'],
      competencesChecklist: ['IPP simple et double', 'Encadrer une suite d’intégrales'],
      exercicesVerification: [
        { question: 'Calculer $\\int_0^{\\pi} \\sin x\\,dx$.', reponse: '$[-\\cos x]_0^\\pi = 2$.' },
      ],
    },
  },
];
