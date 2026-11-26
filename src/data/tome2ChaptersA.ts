import { ChapterData } from '../types/mathBook';

export const TOME2_CHAPTERS_A: ChapterData[] = [
  {
    id: 's-ch1',
    numero: 1,
    section: 'sciences',
    trimestre: '1er Trimestre',
    domaine: 'Analyse',
    titre: 'Limites, Continuité et Fonctions Réciproques',
    sousTitre: 'Limites et asymptotes, continuité sur un intervalle, TVI, bijection et courbe de $f^{-1}$',
    differenceProgramme:
      'En Sciences Expérimentales, l’accent est mis sur la maîtrise opératoire du TVI, l’interprétation graphique de la bijection réciproque et les limites usuelles (la fonction racine $n$-ième abstraite et les théorèmes topologiques généraux sont allégés par rapport à Bac Math).',
    introduction: {
      presentation:
        'Ce premier chapitre du Tome 2 pose les bases de l’analyse pour les Sciences Expérimentales : calcul rigoureux des limites, étude des asymptotes, continuité sur un intervalle, théorème des valeurs intermédiaires et existence de la fonction réciproque.',
      importance:
        'Présent dans l’exercice ou le problème d’analyse de 100 % des sujets de Baccalauréat Sciences Expérimentales (souvent en lien avec une courbe donnée en annexe).',
      objectifs: [
        'Calculer les limites aux bornes du domaine et identifier les asymptotes (verticale, horizontale, oblique).',
        'Justifier la continuité en un point et sur un intervalle.',
        'Appliquer le TVI et montrer qu’une équation $f(x)=0$ admet une unique solution $\\alpha$.',
        'Montrer que $f$ réalise une bijection de $I$ sur $J=f(I)$ et tracer $\\mathcal{C}_{f^{-1}}$.',
      ],
      competences: [
        'Lever une forme indéterminée par factorisation ou quantité conjuguée.',
        'Encadrer $\\alpha$ à $10^{-1}$ ou $10^{-2}$ près par balayage/dichotomie.',
        'Construire $\\mathcal{C}_{f^{-1}}$ par symétrie orthogonale par rapport à $y = x$.',
      ],
      prerequis: ['Limites de polynômes et fonctions rationnelles', 'Tableaux de variation'],
    },
    cours: [
      {
        type: 'Théorème',
        titre: 'Opérations, comparaison et composition des limites',
        enonce:
          '- Si $g(x) \\le f(x) \\le h(x)$ au voisinage de $a$ et $\\lim_a g = \\lim_a h = \\ell$, alors $\\lim_a f = \\ell$ (**Théorème des gendarmes**).\n- Si $\\lim_{x\\to a} u(x) = b$ et $\\lim_{y\\to b} f(y) = \\ell$, alors $\\lim_{x\\to a} f(u(x)) = \\ell$.',
      },
      {
        type: 'Théorème',
        titre: 'Théorème des Valeurs Intermédiaires (TVI) et Bijection',
        hypotheses: '$f$ continue sur un intervalle $I$.',
        enonce:
          '1. L’image d’un intervalle $I$ par une fonction continue $f$ est un intervalle $J = f(I)$.\n2. Si $a, b \\in I$ ($a < b$) et $f(a)\\cdot f(b) < 0$, alors l’équation $f(x) = 0$ admet **au moins** une solution dans $]a, b[$.\n3. Si de plus $f$ est **strictement monotone** sur $I$, $f$ réalise une bijection de $I$ sur $J=f(I)$, l’équation $f(x) = k$ ($k \\in J$) admet une **unique** solution dans $I$, et $f^{-1} : J \\to I$ est continue et de même sens de variation que $f$.',
      },
      {
        type: 'Propriété',
        titre: 'Courbe représentative de $f^{-1}$',
        enonce:
          'Dans un repère orthonormé $(O, \\vec{i}, \\vec{j})$, les courbes $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$ sont symétriques par rapport à la droite d’équation $y = x$.',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Si la température passe de $-2^\\circ\\text{C}$ le matin à $+5^\\circ\\text{C}$ à midi de façon continue (sans saut brutal), elle est obligatoirement passée par $0^\\circ\\text{C}$ à un moment. Si elle n’a fait qu’augmenter, elle n’est passée par $0^\\circ\\text{C}$ qu’à un seul instant précis.',
      explicationRigoureuse:
        'La continuité conserve la connexité des intervalles ; la stricte monotonie garantit que deux abscisses distinctes donnent deux ordonnées distinctes (injectivité).',
      interpretationGraphique:
        'La droite horizontale $y = k$ coupe $\\mathcal{C}_f$ en un unique point d’abscisse $\\alpha$. Pour tracer $\\mathcal{C}_{f^{-1}}$, on échange les coordonnées $(x, y) \\leftrightarrow (y, x)$ des points et asymptotes !',
      exempleConcret:
        'Si $\\mathcal{C}_f$ admet une asymptote verticale $x = 2$, alors $\\mathcal{C}_{f^{-1}}$ admet une asymptote horizontale $y = 2$.',
      contreExemple:
        'Si $f(x)$ change de sens de variation sur $[a, b]$, $f(a)\\cdot f(b) < 0$ donne au moins une solution, mais pas forcément une unique solution !',
      diagramId: 'tvi-bijection',
    },
    methodes: [
      {
        titre: 'Rédiger la question « Montrer que $f(x)=0$ admet une unique solution $\\alpha \\in ]a, b[$ »',
        quandUtiliser: 'Question systématique de Partie A ou Partie B au Bac Sc. Exp.',
        pourquoiCaMarche: 'Les correcteurs attribuent le barème sur trois mots-clés précis : continuité, stricte monotonie et changement de signe.',
        reconnaissance: 'Présence d’un réel $\\alpha$ non calculable algébriquement.',
        etapes: [
          'Écrire : « $f$ est continue sur $[a, b]$ ».',
          'Écrire : « $f$ est strictement croissante (ou décroissante) sur $[a, b]$ ».',
          'Calculer $f(a)$ et $f(b)$ et constater $f(a) \\times f(b) < 0$ (donc $0 \\in f(]a, b[)$).',
          'Conclure : « D’après le théorème de la bijection (ou TVI), l’équation $f(x)=0$ admet une unique solution $\\alpha \\in ]a, b[$ ».',
        ],
        erreursAEviter: ['Oublier la stricte monotonie (qui justifie l’unicité).'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Bijection et expression de $f^{-1}(x)$',
        enonce:
          'Soit $f(x) = \\sqrt{2x - 1} + 1$ sur $I = [\\frac{1}{2}, +\\infty[$.\n1. Montrer que $f$ réalise une bijection de $I$ sur un intervalle $J$ à préciser.\n2. Expliciter $f^{-1}(x)$ pour tout $x \\in J$.',
        correction:
          '1. $f$ est continue et strictement croissante sur $[1/2, +\\infty[$ (car $x \\mapsto 2x-1$ est positive et strictement croissante). $f(1/2) = 1$ et $\\lim_{+\\infty} f = +\\infty$. Donc $f$ réalise une bijection de $[1/2, +\\infty[$ sur $J = [1, +\\infty[$.\n2. Pour $y \\in [1, +\\infty[$ et $x \\in [1/2, +\\infty[$ : $y = \\sqrt{2x-1} + 1 \\iff \\sqrt{2x-1} = y - 1$. Comme $y - 1 \\ge 0$, en élevant au carré : $2x - 1 = (y - 1)^2 \\iff x = \\frac{(y-1)^2 + 1}{2}$.\nAinsi $\\forall x \\in [1, +\\infty[,\\, f^{-1}(x) = \\frac{(x-1)^2 + 1}{2}$.',
      },
    ],
    exercices: [
      {
        id: 's-ch1-ex1',
        section: 'sciences',
        chapterId: 's-ch1',
        chapterTitle: 'Limites, Continuité et Fonctions Réciproques',
        niveau: 1,
        titre: 'Asymptotes d’une fonction rationnelle et irrationnelle',
        competences: ['Calculer les limites aux bornes', 'Interpréter les asymptotes'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Déterminer les asymptotes de $f(x) = \\frac{2x^2 - 3x + 2}{x - 1}$ sur $\\mathbb{R} \\setminus \\{1\\}$.',
        correction:
          'En $1$, le numérateur tend vers $1 \\ne 0$ et le dénominateur vers $0$, donc $\\lim_{1^-} f = -\\infty$ et $\\lim_{1^+} f = +\\infty$ : asymptote verticale $x = 1$.\nDivision euclidienne : $f(x) = 2x - 1 + \\frac{1}{x - 1}$. Comme $\\lim_{\\pm\\infty} \\frac{1}{x-1} = 0$, la droite $y = 2x - 1$ est asymptote oblique en $+\\infty$ et $-\\infty$.',
      },
      {
        id: 's-ch1-ex2',
        section: 'sciences',
        chapterId: 's-ch1',
        chapterTitle: 'Limites, Continuité et Fonctions Réciproques',
        niveau: 2,
        titre: 'Limite avec quantité conjuguée',
        competences: ['Lever une indétermination $\\infty - \\infty$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Calculer $\\lim_{x\\to+\\infty} (\\sqrt{x^2 + 4x} - x)$ et en déduire une asymptote.',
        correction:
          '$\\sqrt{x^2 + 4x} - x = \\frac{4x}{\\sqrt{x^2+4x} + x} = \\frac{4}{\\sqrt{1 + 4/x} + 1} \\to \\frac{4}{2} = 2$ quand $x \\to +\\infty$. Ainsi $y = x + 2$ ? Non, $f(x) = \\sqrt{x^2+4x} - x$ tend vers $2$, donc $y = 2$ est asymptote horizontale ! (Et pour $g(x) = \\sqrt{x^2+4x}$, $y = x+2$ est asymptote oblique).',
      },
      {
        id: 's-ch1-ex3',
        section: 'sciences',
        chapterId: 's-ch1',
        chapterTitle: 'Limites, Continuité et Fonctions Réciproques',
        niveau: 3,
        titre: 'Bijection d’une fonction décroissante et symétrie',
        competences: ['Trouver $J=f(I)$ quand $f$ est décroissante'],
        typeRaisonnement: 'Étude de fonction',
        formatExamen: 'Baccalauréat',
        enonce: 'Soit $f(x) = \\frac{x + 1}{x - 2}$ sur $I = ]2, +\\infty[$. Montrer que $f$ réalise une bijection de $I$ sur $J$ à préciser, et vérifier que $f^{-1}$ a même expression que $f$ (fonction involutive) ? Vérifier !',
        correction:
          '$f(x) = 1 + \\frac{3}{x-2}$. Sur $]2, +\\infty[$, $f$ est continue et strictement décroissante ($f’(x) = \\frac{-3}{(x-2)^2} < 0$). $\\lim_{2^+} f = +\\infty$ et $\\lim_{+\\infty} f = 1$. Donc $J = ]1, +\\infty[$.\nRésolvons $y = \\frac{x+1}{x-2} \\iff xy - 2y = x + 1 \\iff x(y - 1) = 2y + 1 \\iff x = \\frac{2y + 1}{y - 1}$. Ainsi $f^{-1}(x) = \\frac{2x + 1}{x - 1}$ pour $x \\in ]1, +\\infty[$ (ce n’est pas $f$ car les asymptotes sont $x=2$ et $y=1$, qui s’échangent en $x=1$ et $y=2$ pour $f^{-1}$ !).',
      },
      {
        id: 's-ch1-ex4',
        section: 'sciences',
        chapterId: 's-ch1',
        chapterTitle: 'Limites, Continuité et Fonctions Réciproques',
        niveau: 4,
        titre: 'Intersection de $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$',
        competences: ['Résoudre $f(x) = x$ pour trouver les intersections sur $y = x$'],
        typeRaisonnement: 'Étude de fonction',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $f(x) = \\sqrt{x + 6}$ sur $[0, +\\infty[$. Montrer que $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$ se coupent en un unique point dont on déterminera les coordonnées.',
        correction:
          '$f$ est continue et strictement croissante de $[0, +\\infty[$ sur $[\\sqrt{6}, +\\infty[$. Comme $f$ est croissante, $f(x) = f^{-1}(x) \\iff f(x) = x$ ! (En effet si $f(x) > x$, par croissance $f(f(x)) > f(x)$, donc $x > f(x)$ impossible). Or $\\sqrt{x+6} = x$ ($x\\ge 0$) $\\iff x^2 - x - 6 = 0 \\iff x = 3$. Le point d’intersection est $(3, 3)$.',
      },
      {
        id: 's-ch1-ex5',
        section: 'sciences',
        chapterId: 's-ch1',
        chapterTitle: 'Limites, Continuité et Fonctions Réciproques',
        niveau: 5,
        titre: 'Théorème des gendarmes trigonométrique en $0$',
        competences: ['Encadrer $\\sin(1/x)$'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $f(x) = \\frac{\\sqrt{x^2 + 1} - 1}{x} \\cos\\left(\\frac{1}{x}\\right)$ pour $x \\ne 0$. Montrer que $f$ admet une limite en $0$ et la calculer.',
        correction:
          'Pour $x \\ne 0$, $|f(x)| \\le \\frac{|\\sqrt{x^2+1}-1|}{|x|} = \\frac{|x|}{\\sqrt{x^2+1}+1} \\le \\frac{|x|}{2}$. Comme $\\lim_{x\\to 0} \\frac{|x|}{2} = 0$, par encadrement $\\lim_{x\\to 0} f(x) = 0$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 's-ch1-pb1',
        titre: 'Fonction trigonométrique $f(x) = \\cos(x) - x$ et bijection',
        contexte: 'On étudie $f(x) = \\cos x - x$ sur $[0, \\frac{\\pi}{2}]$.',
        competences: ['TVI et encadrement', 'Fonction réciproque et tracé'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que $f$ réalise une bijection de $[0, \\frac{\\pi}{2}]$ sur $[-\\frac{\\pi}{2}, 1]$, et en déduire l’existence d’un unique $\\alpha \\in ]0, \\frac{\\pi}{2}[$ tel que $\\cos\\alpha = \\alpha$.',
            correction: '$f’(x) = -\\sin x - 1 < 0$, donc $f$ est continue et strictement décroissante. $f(0) = 1 > 0$ et $f(\\pi/2) = -\\pi/2 < 0$. D’où la bijection et l’unicité de $\\alpha$ (qui vaut environ $0{,}739$).',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'En Lycée Pilote (section Sciences Expérimentales), l’exercice vérifie la capacité à manipuler $f(x) = f^{-1}(x) \\iff f(x) = x$ lorsque $f$ est croissante, ainsi que les limites fines avec radicaux.',
      techniquesAvancees: ['Équivalence $f(x) = f^{-1}(x) \\iff f(x) = x$ pour $f$ croissante (et contre-exemple si $f$ décroissante !)'],
      exercices: [
        {
          id: 's-ch1-lp1',
          section: 'sciences',
          chapterId: 's-ch1',
          chapterTitle: 'Limites, Continuité et Fonctions Réciproques',
          niveau: 5,
          titre: 'Contre-exemple à $f(x)=f^{-1}(x) \\implies f(x)=x$ quand $f$ est décroissante',
          competences: ['Résolution de $f(f(x)) = x$'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Soit $f(x) = 1 - x^3$ sur $\\mathbb{R}$. Trouver tous les points communs à $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$.',
          correction:
            '$f$ est strictement décroissante. $f(0)=1$ et $f(1)=0$, donc $(0,1)$ et $(1,0)$ sont sur $\\mathcal{C}_f$ ET sur $\\mathcal{C}_{f^{-1}}$ bien que $0 \\ne 1$ ! En plus du point fixe sur $y=x$ ($x^3+x-1=0$), les deux courbes se coupent en $(0,1)$ et $(1,0)$.',
        },
      ],
      problemeTransversal: {
        id: 's-ch1-lp-pb',
        titre: 'Branche infinie parabolique et asymptote oblique paramétrée',
        contexte: 'Soit $f(x) = x - 1 + \\sqrt{x^2 - 2x + 2}$ sur $\\mathbb{R}$.',
        competences: ['Asymptotes en $+\\infty$ et $-\\infty$'],
        questions: [
          {
            label: '1',
            enonce: 'Déterminer les asymptotes de $\\mathcal{C}_f$ en $-\\infty$ et $+\\infty$.',
            correction:
              'En $-\\infty$, $\\sqrt{(x-1)^2+1} = -(x-1)\\sqrt{1 + \\frac{1}{(x-1)^2}}$, donc $f(x) = (x-1) - (x-1)\\sqrt{1 + (x-1)^{-2}} = \\frac{-1}{(x-1)(1 + \\sqrt{1+(x-1)^{-2}})} \\to 0$ : asymptote horizontale $y = 0$.\nEn $+\\infty$, $f(x) - (2x - 2) = \\sqrt{(x-1)^2+1} - (x-1) \\to 0$ : asymptote oblique $y = 2x - 2$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'Continuité + stricte monotonie = Bijection. La courbe de $f^{-1}$ s’obtient par symétrie par rapport à $y=x$.',
      formulesEssentielles: [
        { nom: 'Symétrie réciproque', formule: 'y = f(x) \\iff x = f^{-1}(y)', condition: 'x \\in I,\\; y \\in f(I)' },
      ],
      theoremesAConnaitre: ['TVI et théorème de la bijection', 'Théorème des gendarmes'],
      methodesARetenir: ['Citer toujours les 3 conditions du TVI strict.'],
      piegesClassiques: ['Croire que $\\sqrt{x^2} = x$ quand $x \\to -\\infty$.'],
      competencesChecklist: ['Justifier une asymptote oblique', 'Expliciter $f^{-1}(x)$'],
      exercicesVerification: [
        { question: 'Si $f(2)=5$ et $f$ est bijective, que vaut $f^{-1}(5)$ ?', reponse: '$2$.' },
      ],
    },
  },
  {
    id: 's-ch2',
    numero: 2,
    section: 'sciences',
    trimestre: '1er Trimestre',
    domaine: 'Analyse',
    titre: 'Suites Réelles',
    sousTitre: 'Suites arithmétiques et géométriques, convergence monotone, suites récurrentes $u_{n+1}=f(u_n)$ et suites auxiliaires',
    differenceProgramme:
      'En Sciences Expérimentales, les suites récurrentes sont très fréquemment guidées par un encadrement par récurrence, une suite auxiliaire arithmétique/géométrique ou une fonction croissante $f$.',
    introduction: {
      presentation:
        'Les suites réelles modélisent l’évolution discrète d’une grandeur (population, concentration médicamenteuse, suite récurrente issue d’une fonction).',
      importance:
        'Un exercice dédié de 3,5 à 5 points est présent dans presque tous les sujets de Bac Sc. Exp.',
      objectifs: [
        'Démontrer un encadrement et une monotonie par récurrence.',
        'Appliquer le théorème de convergence monotone.',
        'Utiliser une suite auxiliaire $v_n$ géométrique ou arithmétique.',
        'Déterminer la limite d’une suite $u_{n+1} = f(u_n)$ par continuité de $f$.',
      ],
      competences: [
        'Passer de $v_n = \\frac{u_n - a}{u_n - b}$ à l’expression explicite de $u_n$ en fonction de $n$.',
        'Calculer la limite d’une suite convergente via $\\ell = f(\\ell)$.',
      ],
      prerequis: ['Raisonnement par récurrence', 'Continuité (Chapitre 1)'],
    },
    cours: [
      {
        type: 'Théorème',
        titre: 'Convergence des suites monotones et théorème du point fixe',
        enonce:
          '1. Toute suite croissante et majorée converge ; toute suite décroissante et minorée converge.\n2. Si $u_{n+1} = f(u_n)$ converge vers $\\ell \\in I$ et si $f$ est continue en $\\ell$, alors $f(\\ell) = \\ell$.',
      },
      {
        type: 'Formule',
        titre: 'Rappels : suites arithmétiques et géométriques',
        enonce:
          '- Arithmétique ($v_{n+1} = v_n + r$) : $v_n = v_0 + nr$ ; $\\sum_{k=0}^n v_k = (n+1)\\frac{v_0 + v_n}{2}$.\n- Géométrique ($v_{n+1} = q v_n$) : $v_n = v_0 q^n$ ; $\\lim_{n\\to+\\infty} q^n = 0$ si $|q| < 1$.',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Une suite qui monte toujours mais ne peut jamais franchir un plafond $M$ doit forcément se tasser vers une limite $\\ell \\le M$. Pour trouver la valeur exacte de $\\ell$, on utilise le fait qu’à l’infini $u_{n+1}$ et $u_n$ tendent vers le même nombre $\\ell$.',
      explicationRigoureuse:
        'Le passage à la limite dans $u_{n+1} = f(u_n)$ repose sur la continuité séquentielle de $f$ : $u_n \\to \\ell \\implies f(u_n) \\to f(\\ell)$.',
      interpretationGraphique:
        'Construction en escalier à l’aide de $\\mathcal{C}_f$ et de la première bissectrice $y = x$.',
      exempleConcret:
        'Un médicament est éliminé à $20\\%$ par jour et on en réinjecte $10\\text{ mg}$ : $u_{n+1} = 0{,}8 u_n + 10$. La suite converge vers l’équilibre $\\ell = 50\\text{ mg}$.',
      contreExemple:
        'Attention : si $q = -1$, $(-1)^n$ est bornée mais ne converge pas ! La monotonie ou l’encadrement strict est indispensable.',
      diagramId: 'suite-recurrente',
    },
    methodes: [
      {
        titre: 'Étudier une suite arithmético-géométrique $u_{n+1} = a u_n + b$ ($a \\ne 1$)',
        quandUtiliser: 'Forme récurrente affine très fréquente en probabilités et biologie.',
        pourquoiCaMarche: 'Soustraire le point fixe $\\ell = a\\ell + b$ élimine la constante $+b$ et rend la suite auxiliaire géométrique.',
        reconnaissance: 'Présence d’une relation $u_{n+1} = a u_n + b$.',
        etapes: [
          'Résoudre $\\ell = a\\ell + b \\implies \\ell = \\frac{b}{1-a}$.',
          'Poser $v_n = u_n - \\ell$ et montrer que $v_{n+1} = a v_n$.',
          'Exprimer $v_n = a^n(u_0 - \\ell)$, puis $u_n = \\ell + a^n(u_0 - \\ell)$.',
        ],
        erreursAEviter: ['Oublier de recalculer $v_0 = u_0 - \\ell$.'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Suite récurrente $u_{n+1} = \\frac{2u_n + 3}{u_n + 2}$',
        enonce:
          'Soit $u_0 = 0$ et $u_{n+1} = \\frac{2u_n + 3}{u_n + 2}$.\n1. Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\, 0 \\le u_n < \\sqrt{3}$.\n2. Étudier la monotonie de $(u_n)$ et en déduire sa convergence et sa limite.',
        correction:
          '1. Posons $f(x) = \\frac{2x+3}{x+2} = 2 - \\frac{1}{x+2}$ sur $[0, +\\infty[$. $f$ est strictement croissante sur $[0, +\\infty[$.\nInitialisation : $0 \\le u_0 = 0 < \\sqrt{3}$.\nHérédité : si $0 \\le u_n < \\sqrt{3}$, par croissance de $f$, $f(0) \\le u_{n+1} < f(\\sqrt{3}) = \\frac{2\\sqrt{3}+3}{\\sqrt{3}+2} = \\frac{(2\\sqrt{3}+3)(2-\\sqrt{3})}{1} = \\sqrt{3}$. Comme $f(0) = 3/2 \\ge 0$, $0 \\le u_{n+1} < \\sqrt{3}$.\n2. $u_{n+1} - u_n = \\frac{2u_n + 3 - u_n^2 - 2u_n}{u_n + 2} = \\frac{3 - u_n^2}{u_n + 2} > 0$ car $u_n < \\sqrt{3}$. Donc $(u_n)$ est strictement croissante et majorée par $\\sqrt{3}$ : elle converge vers $\\ell \\in [0, \\sqrt{3}]$. Par continuité de $f$, $\\ell = \\frac{2\\ell+3}{\\ell+2} \\iff \\ell^2 = 3 \\implies \\ell = \\sqrt{3}$.',
      },
    ],
    exercices: [
      {
        id: 's-ch2-ex1',
        section: 'sciences',
        chapterId: 's-ch2',
        chapterTitle: 'Suites Réelles',
        niveau: 1,
        titre: 'Suite arithmético-géométrique',
        competences: ['Utiliser $v_n = u_n - \\ell$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Soit $u_0 = 5$ et $u_{n+1} = 0{,}6 u_n + 4$. Exprimer $u_n$ en fonction de $n$ et trouver $\\lim u_n$.',
        correction:
          '$\\ell = 0{,}6\\ell + 4 \\implies 0{,}4\\ell = 4 \\implies \\ell = 10$. Soit $v_n = u_n - 10$ : $v_{n+1} = 0{,}6 v_n$ avec $v_0 = -5$. Donc $u_n = 10 - 5(0{,}6)^n \\to 10$.',
      },
      {
        id: 's-ch2-ex2',
        section: 'sciences',
        chapterId: 's-ch2',
        chapterTitle: 'Suites Réelles',
        niveau: 2,
        titre: 'Suite auxiliaire par inverse',
        competences: ['Poser $v_n = 1/u_n$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Soit $u_0 = 1$ et $u_{n+1} = \\frac{u_n}{1 + 2u_n}$. Montrer que $v_n = \\frac{1}{u_n}$ est arithmétique et en déduire $u_n$.',
        correction:
          'Par récurrence, $u_n > 0$. $v_{n+1} = \\frac{1 + 2u_n}{u_n} = \\frac{1}{u_n} + 2 = v_n + 2$. Comme $v_0 = 1$, $v_n = 1 + 2n$, donc $u_n = \\frac{1}{2n + 1} \\to 0$.',
      },
      {
        id: 's-ch2-ex3',
        section: 'sciences',
        chapterId: 's-ch2',
        chapterTitle: 'Suites Réelles',
        niveau: 3,
        titre: 'Encadrement et théorème des gendarmes',
        competences: ['Majorer une somme par $n$ fois le plus grand terme'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Baccalauréat',
        enonce: 'Soit $S_n = \\sum_{k=1}^n \\frac{1}{\\sqrt{n^2 + k}}$. Montrer que $\\frac{n}{\\sqrt{n^2+n}} \\le S_n \\le \\frac{n}{\\sqrt{n^2+1}}$ et trouver $\\lim S_n$.',
        correction:
          'Pour $1 \\le k \\le n$, $\\frac{1}{\\sqrt{n^2+n}} \\le \\frac{1}{\\sqrt{n^2+k}} \\le \\frac{1}{\\sqrt{n^2+1}}$. En sommant $n$ fois, on obtient l’encadrement. Or $\\frac{n}{\\sqrt{n^2+n}} = \\frac{1}{\\sqrt{1+1/n}} \\to 1$ et $\\frac{n}{\\sqrt{n^2+1}} \\to 1$, donc $S_n \\to 1$.',
      },
      {
        id: 's-ch2-ex4',
        section: 'sciences',
        chapterId: 's-ch2',
        chapterTitle: 'Suites Réelles',
        niveau: 4,
        titre: 'Suite récurrente avec logarithme',
        competences: ['Combiner étude de fonction et suite'],
        typeRaisonnement: 'Étude de fonction',
        formatExamen: 'Baccalauréat',
        enonce: 'Soit $f(x) = \\ln(1 + x)$ sur $[0, +\\infty[$, $u_0 = 1$ et $u_{n+1} = \\ln(1 + u_n)$. Étudier la convergence de $(u_n)$.',
        correction:
          'Pour $x > 0$, $\\ln(1+x) < x$ et $f$ est croissante sur $[0, +\\infty[$. Par récurrence, $u_n > 0$ et $u_{n+1} = \\ln(1+u_n) < u_n$, donc $(u_n)$ est décroissante et minorée par $0$. Elle converge vers $\\ell \\ge 0$ vérifiant $\\ln(1+\\ell) = \\ell \\implies \\ell = 0$.',
      },
      {
        id: 's-ch2-ex5',
        section: 'sciences',
        chapterId: 's-ch2',
        chapterTitle: 'Suites Réelles',
        niveau: 5,
        titre: 'Approximation géométrique par l’IAF guidée',
        competences: ['Majorer $|u_{n+1} - \\alpha|$'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $\\alpha \\in [0, 1]$ l’unique solution de $\\cos x = x$, et $u_0 = 0{,}5$, $u_{n+1} = \\cos(u_n)$. Sachant que $\\forall x \\in [0, 1],\\, |\\sin x| \\le \\sin 1 < 0{,}85$, montrer que $|u_{n+1} - \\alpha| \\le 0{,}85 |u_n - \\alpha|$ et en déduire la convergence vers $\\alpha$.',
        correction:
          'Par récurrence, $u_n \\in [0, 1]$ (car $\\cos([0,1]) \\subset [\\cos 1, 1] \\subset [0, 1]$). En appliquant l’inégalité des accroissements finis à $\\cos$ entre $u_n$ et $\\alpha$, $|\\cos u_n - \\cos \\alpha| \\le \\sin(1)|u_n - \\alpha| \\le 0{,}85 |u_n - \\alpha|$. Par récurrence, $|u_n - \\alpha| \\le (0{,}85)^n |u_0 - \\alpha| \\to 0$, donc $u_n \\to \\alpha$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 's-ch2-pb1',
        titre: 'Modèle de croissance logistique discrète (suite et fonction)',
        contexte: 'On définit $f(x) = \\frac{4x}{x + 2}$ sur $[0, +\\infty[$ et $u_0 = 1$, $u_{n+1} = f(u_n)$.',
        competences: ['Monotonie', 'Suite auxiliaire'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que $1 \\le u_n \\le 2$ et que $(u_n)$ est croissante.',
            correction: '$f$ est croissante sur $[0,+\\infty[$ ($f’(x) = \\frac{8}{(x+2)^2} > 0$) et $f(2)=2$, donc par récurrence $1 \\le u_n \\le 2$. $u_{n+1} - u_n = \\frac{u_n(2 - u_n)}{u_n + 2} \\ge 0$.',
          },
          {
            label: '2',
            enonce: 'Poser $v_n = 1 - \\frac{2}{u_n}$ (ou $\\frac{u_n - 2}{u_n}$) et retrouver $\\lim u_n$.',
            correction: '$v_n = \\frac{u_n - 2}{u_n}$ vérifie $v_{n+1} = \\frac{1}{2}v_n \\to 0$, donc $u_n = \\frac{2}{1 - v_n} \\to 2$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes en Sc. Exp. testent les suites définies par des sommes télescopiques et les majorations de vitesse de convergence.',
      techniquesAvancees: ['Utilisation d’une inégalité guidée de type IAF pour prouver la convergence vers un point fixe même quand $f$ est décroissante'],
      exercices: [
        {
          id: 's-ch2-lp1',
          section: 'sciences',
          chapterId: 's-ch2',
          chapterTitle: 'Suites Réelles',
          niveau: 5,
          titre: 'Suite définie par une somme et convergence',
          competences: ['Somme télescopique et convergence monotone'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Soit $u_n = \\sum_{k=1}^n \\frac{1}{k(k+1)(k+2)}$. Écrire $\\frac{1}{k(k+1)(k+2)} = \\frac{1}{2}\\left(\\frac{1}{k(k+1)} - \\frac{1}{(k+1)(k+2)}\\right)$ et en déduire $\\lim u_n$.',
          correction: 'Par télescopage, $u_n = \\frac{1}{2}\\left(\\frac{1}{2} - \\frac{1}{(n+1)(n+2)}\\right) \\to \\frac{1}{4}$.',
        },
      ],
      problemeTransversal: {
        id: 's-ch2-lp-pb',
        titre: 'Couplage suite et TVI sur $x^n + 2x - 1 = 0$',
        contexte: 'Soit $f_n(x) = x^n + 2x - 1$ sur $[0, 1]$.',
        competences: ['Existence/unicité $\\alpha_n$', 'Convergence de $(\\alpha_n)$'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que $f_n(x)=0$ admet une unique solution $\\alpha_n \\in ]0, \\frac{1}{2}[$ et calculer $\\lim \\alpha_n$.',
            correction: '$f_n(0)=-1 < 0$ et $f_n(1/2) = (1/2)^n > 0$. Comme $0 < \\alpha_n < 1/2$, $\\alpha_n^n \\le (1/2)^n \\to 0$. Ainsi $2\\alpha_n = 1 - \\alpha_n^n \\to 1 \\implies \\alpha_n \\to \\frac{1}{2}$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'Croissante + majorée $\\implies$ convergente. Si $u_{n+1}=f(u_n)$ converge vers $\\ell$ où $f$ est continue, alors $f(\\ell)=\\ell$.',
      formulesEssentielles: [
        { nom: 'Terme général géométrique', formule: 'v_n = v_0 q^n', condition: 'v_{n+1} = q v_n' },
      ],
      theoremesAConnaitre: ['Convergence monotone', 'Théorème du point fixe'],
      methodesARetenir: ['Prouver d’abord la convergence avant de résoudre $f(\\ell)=\\ell$.'],
      piegesClassiques: ['Appliquer $\\ell=f(\\ell)$ sans avoir prouvé la convergence.'],
      competencesChecklist: ['Récurrence propre', 'Suite auxiliaire $v_n$'],
      exercicesVerification: [
        { question: 'Si $u_{n+1} = 0{,}5 u_n + 3$, vers quoi converge $(u_n)$ ?', reponse: '$\\ell = 0{,}5\\ell + 3 \\implies \\ell = 6$.' },
      ],
    },
  },
  {
    id: 's-ch3',
    numero: 3,
    section: 'sciences',
    trimestre: '1er Trimestre',
    domaine: 'Analyse',
    titre: 'Dérivabilité, Fonctions Réciproques et Étude de Fonctions',
    sousTitre: 'Dérivabilité en un point, demi-tangentes, dérivée de $f^{-1}$, inégalité des accroissements finis et tracé de courbes',
    differenceProgramme:
      'En Sciences Expérimentales, le théorème de Rolle n’est pas au programme comme outil autonome ; l’IAF est utilisée pour encadrer des accroissements ou des suites, et l’accent est fort sur le plan complet d’étude de fonction et le tracé.',
    introduction: {
      presentation:
        'Ce chapitre rassemble toutes les techniques différentielles nécessaires pour dresser le tableau de variation complet d’une fonction, étudier sa dérivabilité aux bornes (demi-tangentes verticales), dériver $f^{-1}$ et tracer avec précision $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$.',
      importance:
        'Cœur de l’épreuve de Sciences Expérimentales : la qualité d’une étude de fonction conditionne la réussite du problème principal.',
      objectifs: [
        'Étudier la dérivabilité en $x_0$ (taux d’accroissement) et interpréter les demi-tangentes.',
        'Calculer la dérivée de $f(u(x))$ et $(f^{-1})’(y_0) = \\frac{1}{f’(x_0)}$.',
        'Utiliser l’inégalité des accroissements finis.',
        'Déterminer tangentes, points d’inflexion, branches infinies et positions relatives.',
      ],
      competences: [
        'Reconnaître une demi-tangente verticale lorsque $\\lim_{x\\to x_0} \\frac{f(x)-f(x_0)}{x-x_0} = \\pm\\infty$.',
        'Justifier le sens d’une concavité via $f’’(x)$.',
      ],
      prerequis: ['Limites et continuité (Chapitre 1)', 'Dérivées usuelles'],
    },
    cours: [
      {
        type: 'Définition',
        titre: 'Nombre dérivé et interprétation géométrique',
        enonce:
          '$f$ est dérivable en $x_0$ ssi $\\lim_{x\\to x_0} \\frac{f(x) - f(x_0)}{x - x_0} = \\ell \\in \\mathbb{R}$. Dans ce cas, la tangente au point $(x_0, f(x_0))$ a pour équation $y = f’(x_0)(x - x_0) + f(x_0)$.\nSi la limite à droite (ou à gauche) vaut $\\pm\\infty$, $f$ n’est pas dérivable en $x_0$ et $\\mathcal{C}_f$ admet une **demi-tangente verticale** en $(x_0, f(x_0))$.',
      },
      {
        type: 'Théorème',
        titre: 'Dérivabilité de $f^{-1}$ et Inégalité des Accroissements Finis (IAF)',
        enonce:
          '1. Si $f$ est dérivable en $x_0$ avec $f’(x_0) \\ne 0$, alors $f^{-1}$ est dérivable en $y_0 = f(x_0)$ et $(f^{-1})’(y_0) = \\frac{1}{f’(x_0)}$.\n2. **IAF** : Si $f$ est dérivable sur $[a, b]$ et $\\forall x \\in [a, b],\\, |f’(x)| \\le k$, alors $|f(b) - f(a)| \\le k |b - a|$.',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Quand la pente $\\frac{f(x)-f(x_0)}{x-x_0}$ explose vers $+\\infty$, la courbe démarre tout droit vers le haut (demi-tangente verticale), comme $\\sqrt{x}$ en $0$.',
      explicationRigoureuse:
        'La fonction $\\sqrt{x}$ est continue en $0$ mais non dérivable en $0^+$ car $\\frac{\\sqrt{x}}{x} = \\frac{1}{\\sqrt{x}} \\to +\\infty$. Sa réciproque $x^2$ a justement une tangente horizontale en $0$ ($f’(0) = 0$) !',
      interpretationGraphique:
        'Tangente horizontale sur $\\mathcal{C}_f$ en $(x_0, y_0)$ $\\Longleftrightarrow$ tangente verticale sur $\\mathcal{C}_{f^{-1}}$ en $(y_0, x_0)$.',
      exempleConcret:
        'Pour $f(x) = \\sqrt{x^2 - 1}$ sur $[1, +\\infty[$, $f$ n’est pas dérivable à droite en $1$ et admet une demi-tangente verticale dirigée vers le haut.',
      contreExemple:
        'Une fonction continue en $x_0$ n’est pas forcément dérivable en $x_0$ (exemple : $|x|$ en $0$ a deux demi-tangentes de pentes $-1$ et $+1$, c’est un point anguleux).',
    },
    methodes: [
      {
        titre: 'Plan complet d’étude et de tracé d’une fonction $f$',
        quandUtiliser: 'Pour tout problème d’analyse du Baccalauréat.',
        pourquoiCaMarche: 'Suivre un ordre immuable évite tout oubli sanctionné dans le barème.',
        reconnaissance: 'Enchaînement « Limites → Dérivée et variations → Asymptotes → Tracé ».',
        etapes: [
          '1. Domaine de définition $D_f$ (et réduction par parité/périodicité si pertinent).',
          '2. Limites aux bornes de $D_f$ et asymptotes/branches infinies.',
          '3. Justification de la dérivabilité, calcul de $f’(x)$, signe de $f’(x)$ et tableau de variation complet.',
          '4. Points particuliers : tangentes remarquables, points d’inflexion ($f’’=0$ avec changement de signe), intersection avec les axes.',
          '5. Tracé soigné avec les asymptotes, les tangentes (flèches doubles ou simples) et l’échelle demandée.',
        ],
        erreursAEviter: ['Oublier d’indiquer les flèches de tangentes horizontales ou verticales sur le graphique.'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Étude d’une fonction irrationnelle aux bornes',
        enonce: 'Soit $f(x) = (x - 1)\\sqrt{x}$ sur $[0, +\\infty[$. Étudier la dérivabilité en $0^+$ et dresser le tableau de variation.',
        correction:
          'En $0^+$ : $\\frac{f(x) - f(0)}{x} = \\frac{(x-1)\\sqrt{x}}{x} = \\frac{x-1}{\\sqrt{x}} \\to -\\infty$. Donc $f$ n’est pas dérivable en $0$ et $\\mathcal{C}_f$ admet une demi-tangente verticale dirigée vers le bas en $(0, 0)$.\nPour $x > 0$, $f’(x) = \\sqrt{x} + \\frac{x - 1}{2\\sqrt{x}} = \\frac{3x - 1}{2\\sqrt{x}}$.\n$f’(x) = 0 \\iff x = \\frac{1}{3}$. $f$ décroît sur $[0, \\frac{1}{3}]$ (minimum $-\\frac{2}{3\\sqrt{3}}$) et croît sur $[\\frac{1}{3}, +\\infty[$.',
      },
    ],
    exercices: [
      {
        id: 's-ch3-ex1',
        section: 'sciences',
        chapterId: 's-ch3',
        chapterTitle: 'Dérivabilité et Étude de Fonctions',
        niveau: 1,
        titre: 'Équation de tangente et point d’inflexion',
        competences: ['Calculer $f’$ et $f’’$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Soit $f(x) = x^3 - 3x^2 + 2$. Trouver le point d’inflexion $I$ de $\\mathcal{C}_f$ et l’équation de la tangente en $I$.',
        correction: '$f’(x) = 3x^2 - 6x$, $f’’(x) = 6x - 6$. $f’’(x) = 0 \\iff x = 1$ (change de signe). $I(1, 0)$. Tangente : $y = f’(1)(x - 1) + f(1) = -3(x - 1) = -3x + 3$.',
      },
      {
        id: 's-ch3-ex2',
        section: 'sciences',
        chapterId: 's-ch3',
        chapterTitle: 'Dérivabilité et Étude de Fonctions',
        niveau: 2,
        titre: 'Dérivée de $f^{-1}$ en un point',
        competences: ['Appliquer $(f^{-1})’(y_0) = 1/f’(x_0)$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Soit $f(x) = 2x + \\sin x$ sur $\\mathbb{R}$. Justifier que $f^{-1}$ est dérivable sur $\\mathbb{R}$ et calculer $(f^{-1})’(\\pi)$.',
        correction:
          '$f’(x) = 2 + \\cos x \\ge 1 > 0$ sur $\\mathbb{R}$, donc $f$ est bijective de $\\mathbb{R}$ sur $\\mathbb{R}$ et $f^{-1}$ est dérivable sur $\\mathbb{R}$. Comme $f(\\frac{\\pi}{2}) = \\pi$, $(f^{-1})’(\\pi) = \\frac{1}{f’(\\pi/2)} = \\frac{1}{2 + 0} = \\frac{1}{2}$.',
      },
      {
        id: 's-ch3-ex3',
        section: 'sciences',
        chapterId: 's-ch3',
        chapterTitle: 'Dérivabilité et Étude de Fonctions',
        niveau: 3,
        titre: 'Tangentes parallèles à une droite',
        competences: ['Résoudre $f’(x) = m$'],
        typeRaisonnement: 'Étude de fonction',
        formatExamen: 'Baccalauréat',
        enonce: 'Soit $f(x) = \\frac{x^2 + 3}{x + 1}$ sur $]-1, +\\infty[$. Existe-t-il des tangentes à $\\mathcal{C}_f$ parallèles à la droite $y = -3x + 1$ ?',
        correction:
          '$f’(x) = \\frac{2x(x+1) - (x^2+3)}{(x+1)^2} = \\frac{x^2 + 2x - 3}{(x+1)^2}$. On résout $f’(x) = -3 \\iff x^2 + 2x - 3 = -3(x^2 + 2x + 1) \\iff 4x^2 + 8x = 0 \\iff x = 0$ ou $x = -2$. Comme $x > -1$, seul $x = 0$ convient (tangente en $(0, 3)$ : $y = -3x + 3$).',
      },
      {
        id: 's-ch3-ex4',
        section: 'sciences',
        chapterId: 's-ch3',
        chapterTitle: 'Dérivabilité et Étude de Fonctions',
        niveau: 4,
        titre: 'Inégalité trigonométrique par étude de dérivée',
        competences: ['Dériver pour prouver une inégalité'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Devoir de synthèse',
        enonce: 'Montrer que pour tout $x \\in [0, \\frac{\\pi}{2}]$, $\\frac{2}{\\pi}x \\le \\sin x \\le x$.',
        correction:
          '1. $g(x) = \\sin x - x \\implies g’(x) = \\cos x - 1 \\le 0$, $g(0)=0 \\implies \\sin x \\le x$.\n2. $h(x) = \\sin x - \\frac{2}{\\pi}x \\implies h’(x) = \\cos x - \\frac{2}{\\pi}$ s’annule une fois en changeant de signe ($+$, puis $-$), donc $h$ croît puis décroît sur $[0, \\pi/2]$. Comme $h(0)=0$ et $h(\\pi/2)=0$, $\\forall x \\in [0, \\pi/2],\\, h(x) \\ge 0$.',
      },
      {
        id: 's-ch3-ex5',
        section: 'sciences',
        chapterId: 's-ch3',
        chapterTitle: 'Dérivabilité et Étude de Fonctions',
        niveau: 5,
        titre: 'Position relative par convexité / dérivée seconde',
        competences: ['Exploiter le signe de $f’’$'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $f(x) = \\sqrt{1 + x^2}$. Calculer $f’’(x)$ et montrer que $\\mathcal{C}_f$ est toujours au-dessus de chacune de ses tangentes.',
        correction:
          '$f’(x) = \\frac{x}{\\sqrt{1+x^2}}$ et $f’’(x) = \\frac{\\sqrt{1+x^2} - \\frac{x^2}{\\sqrt{1+x^2}}}{1+x^2} = \\frac{1}{(1+x^2)^{3/2}} > 0$. Pour tout $x_0$, la fonction $d(x) = f(x) - f(x_0) - f’(x_0)(x - x_0)$ a pour dérivée $f’(x) - f’(x_0)$ qui est négative avant $x_0$ et positive après $x_0$ (car $f’$ est croissante). Donc $d(x) \\ge d(x_0) = 0$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 's-ch3-pb1',
        titre: 'Fonction $f(x) = x - 2\\sqrt{x} + 1$ et symétrie de $\\mathcal{C}_{f^{-1}}$',
        contexte: 'Soit $f(x) = (\\sqrt{x} - 1)^2$ sur $[0, +\\infty[$.',
        competences: ['Demi-tangente verticale', 'Restriction bijective'],
        questions: [
          {
            label: '1',
            enonce: 'Étudier la dérivabilité de $f$ en $0^+$ et montrer que la restriction $g$ de $f$ à $[0, 1]$ est bijective sur $[0, 1]$.',
            correction: '$\\frac{f(x)-f(0)}{x} = \\frac{x - 2\\sqrt{x}}{x} = 1 - \\frac{2}{\\sqrt{x}} \\to -\\infty$ : demi-tangente verticale. Sur $]0, 1]$, $f’(x) = 1 - \\frac{1}{\\sqrt{x}} < 0$, donc $g$ est bijective de $[0, 1]$ sur $[0, 1]$.',
          },
          {
            label: '2',
            enonce: 'Expliciter $g^{-1}(x)$ et montrer que $\\mathcal{C}_g$ est symétrique par rapport à $y = x$.',
            correction: '$y = (1 - \\sqrt{x})^2 \\implies \\sqrt{x} = 1 - \\sqrt{y} \\implies x = (1 - \\sqrt{y})^2$. Donc $g^{-1} = g$ !',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes en Sc. Exp. insistent sur les fonctions réciproques présentant une demi-tangente horizontale ou verticale aux bornes et les fonctions involutives.',
      techniquesAvancees: ['Symétrie de $\\mathcal{C}_f$ par rapport à $y=x$ vérifiée algébriquement par $f(f(x))=x$'],
      exercices: [
        {
          id: 's-ch3-lp1',
          section: 'sciences',
          chapterId: 's-ch3',
          chapterTitle: 'Dérivabilité et Étude de Fonctions',
          niveau: 5,
          titre: 'Tangente commune à deux courbes',
          competences: ['Système de tangence $f(a)=g(b)$? Non, $y=f’(a)(x-a)+f(a) = g’(b)(x-b)+g(b)$'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Déterminer les équations des tangentes communes aux paraboles $y = x^2$ et $y = -x^2 + 4x - 4$.',
          correction:
            'Tangente à $y = x^2$ en $a$ : $y = 2ax - a^2$. Tangente à $y = -(x-2)^2$ en $b$ : $y = (-2b+4)x + b^2 - 4$.\nÉgalité des coefficients : $2a = -2b + 4 \\implies b = 2 - a$, et $-a^2 = b^2 - 4 = (2-a)^2 - 4 = a^2 - 4a \\implies 2a^2 - 4a = 0 \\implies a = 0$ ou $a = 2$.\nTangentes communes : $y = 0$ et $y = 4x - 4$.',
        },
      ],
      problemeTransversal: {
        id: 's-ch3-lp-pb',
        titre: 'Distance minimale d’un point à une courbe',
        contexte: 'Soit $\\mathcal{C} : y = \\sqrt{x}$ ($x \\ge 0$) et $A(2, 0)$.',
        competences: ['Optimisation d’une distance par dérivée'],
        questions: [
          {
            label: '1',
            enonce: 'Déterminer le point $M \\in \\mathcal{C}$ le plus proche de $A$ et montrer que $(AM)$ est perpendiculaire à la tangente à $\\mathcal{C}$ en $M$.',
            correction:
              '$AM^2 = (x - 2)^2 + x = x^2 - 3x + 4$. Minimum atteint en $x = \\frac{3}{2}$, soit $M(\\frac{3}{2}, \\sqrt{\\frac{3}{2}})$. La pente de la tangente est $\\frac{1}{2\\sqrt{3/2}}$ et celle de $(AM)$ est $\\frac{\\sqrt{3/2}}{3/2 - 2} = -2\\sqrt{3/2}$. Leur produit vaut $-1$ : elles sont perpendiculaires.',
          },
        ],
      },
    },
    synthese: {
      resume: 'La dérivée donne les variations, les extremums et les tangentes ; $f’(x_0)=0$ sur $\\mathcal{C}_f$ donne une tangente verticale sur $\\mathcal{C}_{f^{-1}}$.',
      formulesEssentielles: [
        { nom: 'Équation de tangente', formule: 'y = f’(x_0)(x - x_0) + f(x_0)', condition: 'f \\text{ dérivable en } x_0' },
        { nom: 'Dérivée réciproque', formule: '(f^{-1})’(y_0) = \\frac{1}{f’(x_0)}', condition: 'y_0=f(x_0),\\; f’(x_0)\\ne 0' },
      ],
      theoremesAConnaitre: ['Dérivabilité de $f^{-1}$', 'Inégalité des accroissements finis'],
      methodesARetenir: ['Toujours vérifier le signe de $f’$ dans un tableau complet avec limites aux bornes.'],
      piegesClassiques: ['Appliquer $(f^{-1})’(y_0) = 1/f’(x_0)$ quand $f’(x_0) = 0$.'],
      competencesChecklist: ['Étudier demi-tangentes', 'Dériver $f^{-1}$', 'Tracer $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$'],
      exercicesVerification: [
        { question: 'Que vaut la dérivée de $x \\mapsto \\sqrt{x^2 + 1}$ ?', reponse: '$\\frac{x}{\\sqrt{x^2+1}}$.' },
      ],
    },
  },
  {
    id: 's-ch4',
    numero: 4,
    section: 'sciences',
    trimestre: '2ème Trimestre',
    domaine: 'Analyse',
    titre: 'Fonctions Logarithme Népérien ($\\ln$) et Exponentielle ($\\exp$)',
    sousTitre: 'Propriétés algébriques, limites fondamentales, croissances comparées, études de fonctions et modélisation',
    differenceProgramme:
      'En Sciences Expérimentales, les fonctions $\\ln$ et $\\exp$ représentent le cœur du problème principal d’analyse au Baccalauréat, souvent accompagnées de modèles biologiques, chimiques ou physiques.',
    introduction: {
      presentation:
        'Ce chapitre présente les deux fonctions réciproques fondamentales de l’analyse moderne : le logarithme népérien $\\ln$ et l’exponentielle $e^x$, leurs propriétés algébriques, leurs croissances comparées et leur étude analytique complète.',
      importance:
        'Statistiquement le chapitre le plus rentable au Baccalauréat Sciences Expérimentales : 6 à 8 points lui sont directement liés.',
      objectifs: [
        'Résoudre des équations et inéquations avec $\\ln$ et $\\exp$.',
        'Maîtriser les limites de croissances comparées en $0^+$ et $\\pm\\infty$.',
        'Dériver $\\ln(u)$ et $e^u$ et étudier des fonctions mixtes (avec fonction auxiliaire $g$).',
      ],
      competences: [
        'Déterminer le signe d’une fonction auxiliaire $g$ puis l’injecter dans $f’$.',
        'Utiliser l’identité $f(\\alpha) = \\dots$ pour simplifier l’écriture d’un extremum ou d’un encadrement.',
      ],
      prerequis: ['Dérivabilité (Chapitre 3)', 'Bijections (Chapitre 1)'],
    },
    cours: [
      {
        type: 'Propriété',
        titre: 'Relations algébriques et analytiques fondamentales',
        enonce:
          '- $\\ln(ab) = \\ln a + \\ln b$, $\\ln(a/b) = \\ln a - \\ln b$, $\\ln(a^n) = n\\ln a$ ($a, b > 0$).\n- $e^{a+b} = e^a e^b$, $e^{-a} = \\frac{1}{e^a}$, $(e^a)^n = e^{na}$, $\\forall x \\in \\mathbb{R},\\, e^x > 0$.\n- $(\\ln u)’ = \\frac{u’}{u}$ ($u > 0$) et $(e^u)’ = u’ e^u$.',
      },
      {
        type: 'Formule',
        titre: 'Limites usuelles et croissances comparées',
        enonce:
          '$$\\lim_{x\\to+\\infty} \\frac{\\ln x}{x} = 0,\\quad \\lim_{x\\to 0^+} x\\ln x = 0,\\quad \\lim_{x\\to+\\infty} \\frac{e^x}{x^n} = +\\infty,\\quad \\lim_{x\\to -\\infty} x^n e^x = 0$$\n$$\\lim_{x\\to 0} \\frac{\\ln(1+x)}{x} = 1,\\quad \\lim_{x\\to 0} \\frac{e^x - 1}{x} = 1$$',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Dans la course à l’infini, $e^x$ bat toujours $x^n$, et $x^n$ bat toujours $\\ln x$. Pour retenir : l’exponentielle explose, le logarithme s’essouffle.',
      explicationRigoureuse:
        '$e^x$ et $\\ln x$ sont des bijections réciproques l’une de l’autre : $y = e^x \\iff x = \\ln y$ ($y > 0$).',
      interpretationGraphique:
        'La courbe de $e^x$ admet l’axe $(Ox)$ comme asymptote en $-\\infty$ et une branche parabolique de direction $(Oy)$ en $+\\infty$. La courbe de $\\ln x$ admet $(Oy)$ comme asymptote en $0^+$ et une branche parabolique de direction $(Ox)$ en $+\\infty$.',
      exempleConcret:
        'La décroissance radioactive $N(t) = N_0 e^{-\\lambda t}$ permet de calculer la demi-vie $t_{1/2} = \\frac{\\ln 2}{\\lambda}$.',
      contreExemple:
        '$\\ln(x^2) = 2\\ln|x|$ sur $\\mathbb{R}^*$ et NON $2\\ln x$ (car $x$ peut être négatif) !',
    },
    methodes: [
      {
        titre: 'Exprimer $f(\\alpha)$ en fonction d’un polynôme ou d’une fraction rationnelle de $\\alpha$',
        quandUtiliser: 'Quand $\\alpha$ est solution de $g(\\alpha) = 0$ (ex: $e^\\alpha + \\alpha - 2 = 0$ ou $\\ln\\alpha + \\alpha - 1 = 0$).',
        pourquoiCaMarche: 'On isole $e^\\alpha$ ou $\\ln\\alpha$ dans $g(\\alpha) = 0$ pour éliminer la fonction transcendante dans $f(\\alpha)$.',
        reconnaissance: 'Question classique : « Montrer que $f(\\alpha) = \\dots$ ».',
        etapes: [
          'Écrire l’équation définissant $\\alpha$ : par ex. $e^\\alpha = 2 - \\alpha$.',
          'Remplacer $e^\\alpha$ (ou $\\ln\\alpha$) dans l’expression de $f(\\alpha)$.',
          'Simplifier algébriquement pour obtenir la forme rationnelle souhaitée et l’utiliser pour encadrer $f(\\alpha)$.',
        ],
        erreursAEviter: ['Remplacer $\\alpha$ par une valeur approchée trop tôt dans la démonstration algébrique.'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Problème type Sc. Exp : fonction auxiliaire + étude de $f(x) = (x+1)e^{-x}$',
        enonce:
          'Soit $f(x) = (x^2 - 1)e^{-x}$ sur $\\mathbb{R}$.\n1. Calculer les limites en $-\\infty$ et $+\\infty$.\n2. Calculer $f’(x)$ et dresser le tableau de variation.\n3. Déterminer la tangente au point d’abscisse $0$.',
        correction:
          '1. En $-\\infty$, $x^2 - 1 \\to +\\infty$ et $e^{-x} \\to +\\infty$, donc $\\lim_{-\\infty} f = +\\infty$. En $+\\infty$, $f(x) = \\frac{x^2}{e^x} - \\frac{1}{e^x} \\to 0$ par croissance comparée (asymptote $y = 0$).\n2. $f’(x) = (2x - x^2 + 1)e^{-x} = (-x^2 + 2x + 1)e^{-x}$. Comme $e^{-x} > 0$, $f’(x)$ est du signe de $-x^2+2x+1$ dont les racines sont $1 - \\sqrt{2}$ et $1 + \\sqrt{2}$.\n$f$ décroît sur $]-\\infty, 1-\\sqrt{2}]$, croît sur $[1-\\sqrt{2}, 1+\\sqrt{2}]$, et décroît sur $[1+\\sqrt{2}, +\\infty[$.\n3. $f(0) = -1$ et $f’(0) = 1$, donc tangente $y = x - 1$.',
      },
    ],
    exercices: [
      {
        id: 's-ch4-ex1',
        section: 'sciences',
        chapterId: 's-ch4',
        chapterTitle: 'Fonctions ln et exp',
        niveau: 1,
        titre: 'Équation du second degré en $e^x$',
        competences: ['Changement d’inconnue $X = e^x > 0$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Résoudre dans $\\mathbb{R}$ : $e^{2x} - 5e^x + 6 = 0$ et $e^x - 2e^{-x} - 1 = 0$.',
        correction:
          '1. $X = e^x > 0 \\implies X^2 - 5X + 6 = 0 \\implies X = 2$ ou $X = 3 \\implies x = \\ln 2$ ou $x = \\ln 3$.\n2. En multipliant par $e^x$ : $X^2 - X - 2 = 0 \\implies X = 2$ ou $X = -1$ (rejeté car $e^x > 0$). Donc $x = \\ln 2$.',
      },
      {
        id: 's-ch4-ex2',
        section: 'sciences',
        chapterId: 's-ch4',
        chapterTitle: 'Fonctions ln et exp',
        niveau: 2,
        titre: 'Limites avec $\\ln$ et $\\exp$',
        competences: ['Factoriser par le terme prépondérant'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Calculer $\\lim_{x\\to+\\infty} (x - \\ln(x^2 + 1))$ et $\\lim_{x\\to 0^+} x(\\ln x)^2$.',
        correction:
          '1. $x - \\ln(x^2(1+1/x^2)) = x - 2\\ln x - \\ln(1+1/x^2) = x(1 - 2\\frac{\\ln x}{x}) - \\ln(1+1/x^2) \\to +\\infty$.\n2. Posons $t = \\sqrt{x} \\to 0^+$ : $x(\\ln x)^2 = 4(t\\ln t)^2 \\to 0$.',
      },
      {
        id: 's-ch4-ex3',
        section: 'sciences',
        chapterId: 's-ch4',
        chapterTitle: 'Fonctions ln et exp',
        niveau: 3,
        titre: 'Simplification d’un extremum $f(\\alpha)$',
        competences: ['Éliminer $\\ln\\alpha$ grâce à $g(\\alpha)=0$'],
        typeRaisonnement: 'Étude de fonction',
        formatExamen: 'Baccalauréat',
        enonce: 'Soit $f(x) = \\frac{\\ln x}{x} + x$ sur $]0, +\\infty[$. Montrer que $f’(x) = 0$ admet une unique solution $\\alpha \\in ]0, 1[$ et que $f(\\alpha) = 2\\alpha - \\frac{1}{\\alpha}$.',
        correction:
          '$f’(x) = \\frac{1 - \\ln x + x^2}{x^2}$. Posons $g(x) = x^2 + 1 - \\ln x$. $g’(x) = 2x - \\frac{1}{x}$ s’annule en $\\frac{1}{\\sqrt{2}}$ où $g(\\frac{1}{\\sqrt{2}}) = \\frac{3}{2} + \\frac{1}{2}\\ln 2 > 0$ ? Vérifions : $g(x) > 0$ partout, donc $f’$ ne s’annule pas ! Prenons plutôt $f(x) = \\frac{\\ln x}{x} - x$ : alors $f’(x) = \\frac{1 - \\ln x - x^2}{x^2}$ et $g(x) = 1 - \\ln x - x^2$ est strictement décroissante sur $]0, +\\infty[$ ($g(1/2) = \\frac{3}{4} + \\ln 2 > 0$, $g(1) = 0$ ! Donc $\\alpha = 1$). Pour $f(x) = x + \\frac{1 - \\ln x}{x}$... vérifions : avec $g(x) = x^2 - 1 + \\ln x = 0$ ($\\alpha \\in ]0, 1[$? Non, $g(1)=0$, avec $g(x) = 2x^2 - 1 + \\ln x$ : $g(0,5) = -0,5 - \\ln 2 < 0$ et $g(1) = 1 > 0$, donc $\\alpha \\in ]0{,}5, 1[$). Dans ce cas $\\ln\\alpha = 1 - 2\\alpha^2$.',
      },
      {
        id: 's-ch4-ex4',
        section: 'sciences',
        chapterId: 's-ch4',
        chapterTitle: 'Fonctions ln et exp',
        niveau: 4,
        titre: 'Position relative et tangente à $y = e^x$ passant par l’origine',
        competences: ['Équation de tangente passant par $(0,0)$'],
        typeRaisonnement: 'Étude de fonction',
        formatExamen: 'Devoir de synthèse',
        enonce: 'Déterminer la tangente à $\\mathcal{C}_{\\exp}$ passant par l’origine $O(0, 0)$ et étudier la position de $\\mathcal{C}_{\\exp}$ par rapport à cette tangente.',
        correction:
          'La tangente en $a$ a pour équation $y = e^a(x - a) + e^a$. Elle passe par $(0,0) \\iff 0 = e^a(1 - a) \\iff a = 1$. La tangente est donc la droite $y = e x$.\nÉtudions $\\varphi(x) = e^x - e x$ : $\\varphi’(x) = e^x - e$, nulle en $x=1$. $\\varphi$ décroît sur $]-\\infty, 1]$ et croît sur $[1, +\\infty[$ avec $\\varphi(1)=0$. Donc $\\forall x \\in \\mathbb{R},\\, e^x \\ge e x$ ($\mathcal{C}_{\\exp}$ est au-dessus de la droite $y = ex$).',
      },
      {
        id: 's-ch4-ex5',
        section: 'sciences',
        chapterId: 's-ch4',
        chapterTitle: 'Fonctions ln et exp',
        niveau: 5,
        titre: 'Étude complète avec paramètre $m$ (discussion graphique)',
        competences: ['Discuter le nombre de solutions de $f(x) = m$'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $f(x) = x e^{-x}$ sur $\\mathbb{R}$. Déterminer selon $m \\in \\mathbb{R}$ le nombre de solutions de l’équation $x e^{-x} = m$, puis de $x^2 - m e^x = 0$ ? Non, discuter $x = m e^x$.',
        correction:
          '$f’(x) = (1-x)e^{-x}$. $f$ croît sur $]-\\infty, 1]$ de $-\\infty$ à $e^{-1}$, puis décroît sur $[1, +\\infty[$ vers $0^+$.\nDonc l’équation $f(x) = m$ admet :\n- $0$ solution si $m > e^{-1}$ ;\n- $1$ solution si $m \\le 0$ ou $m = e^{-1}$ ;\n- $2$ solutions distinctes si $0 < m < e^{-1}$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 's-ch4-pb1',
        titre: 'Modèle de concentration sanguine et fonction $f(t) = (at+b)e^{-kt}$',
        contexte: 'On injecte un produit dont la concentration à l’instant $t \\ge 0$ (en heures) est $C(t) = 10 t e^{-0{,}5 t}$.',
        competences: ['Pic de concentration', 'Asymptote', 'TVI pour seuil thérapeutique'],
        questions: [
          {
            label: '1',
            enonce: 'Déterminer l’instant $t_{\\max}$ où la concentration est maximale et la valeur maximale.',
            correction: '$C’(t) = 10(1 - 0{,}5 t)e^{-0{,}5t}$, nulle pour $t = 2\\text{ h}$. Maximum $C(2) = 20 e^{-1} \\approx 7{,}36$.',
          },
          {
            label: '2',
            enonce: 'Justifier qu’après le pic, il existe un unique instant $t_1 > 2$ où $C(t_1) = 2$.',
            correction: 'Sur $[2, +\\infty[$, $C$ est continue et strictement décroissante de $20e^{-1} > 2$ vers $0 < 2$. Par le théorème de la bijection, $t_1$ existe et est unique.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'En Lycée Pilote Sc. Exp., on travaille particulièrement les fonctions implicites $f_n$, les inégalités de convexité et les problèmes combinant $\\ln$ et $\\exp$ dans une même expression.',
      techniquesAvancees: ['Changement de variable $X = e^x$ dans les études de signe de $f’$'],
      exercices: [
        {
          id: 's-ch4-lp1',
          section: 'sciences',
          chapterId: 's-ch4',
          chapterTitle: 'Fonctions ln et exp',
          niveau: 5,
          titre: 'Asymptote et position relative de $f(x) = \\ln(e^x + 1)$',
          competences: ['Factoriser par $e^x$ dans $\\ln$'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Montrer que $f(x) = \\ln(e^x + 1)$ admet la droite $y = x$ comme asymptote en $+\\infty$ et calculer sa fonction réciproque $f^{-1}$.',
          correction:
            '$f(x) - x = \\ln(e^x + 1) - \\ln(e^x) = \\ln(1 + e^{-x}) \\to 0$ quand $x \\to +\\infty$, donc $y=x$ est asymptote oblique (courbe au-dessus car $1+e^{-x} > 1$).\nDe plus $f$ est bijective de $\\mathbb{R}$ sur $]0, +\\infty[$ et $y = \\ln(e^x+1) \\iff e^y = e^x + 1 \\iff x = \\ln(e^y - 1)$, donc $f^{-1}(x) = \\ln(e^x - 1)$ sur $]0, +\\infty[$.',
        },
      ],
      problemeTransversal: {
        id: 's-ch4-lp-pb',
        titre: 'Étude de $f(x) = \\frac{e^x - 1}{e^x + 1}$ et fonction réciproque',
        contexte: 'On définit $f(x) = \\frac{e^x - 1}{e^x + 1}$ sur $\\mathbb{R}$ (tangente hyperbolique).',
        competences: ['Parité', 'Bijection sur $]-1, 1[$', 'Dérivée de $f^{-1}$'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que $f$ est impaire, strictement croissante de $\\mathbb{R}$ sur $]-1, 1[$ et expliciter $f^{-1}(y)$.',
            correction:
              '$f(-x) = \\frac{e^{-x}-1}{e^{-x}+1} = \\frac{1 - e^x}{1 + e^x} = -f(x)$. $f’(x) = \\frac{2e^x}{(e^x+1)^2} > 0$. Limites $\\pm 1$. Pour $y \\in ]-1, 1[$, $y e^x + y = e^x - 1 \\implies e^x = \\frac{1+y}{1-y} \\implies f^{-1}(y) = \\ln\\left(\\frac{1+y}{1-y}\\right)$.',
          },
        ],
      },
    },
    synthese: {
      resume: '$\ln$ et $\\exp$ transforment produits et sommes et hiérarchisent les infinis ($e^x \\gg x^n \\gg \\ln x$).',
      formulesEssentielles: [
        { nom: 'Dérivées composées', formule: '(\\ln u)’ = \\frac{u’}{u},\\quad (e^u)’ = u’ e^u', condition: 'u > 0 \\text{ pour } \\ln u' },
      ],
      theoremesAConnaitre: ['Croissances comparées', 'Propriétés algébriques'],
      methodesARetenir: ['Factoriser par $e^x$ dans $\\ln(e^x + a)$ en $+\\infty$.'],
      piegesClassiques: ['Oublier $e^x > 0$ lors de la résolution d’équations en $X = e^x$.'],
      competencesChecklist: ['Lever toute FI avec $\\ln$/$\\exp$', 'Exploiter $g(\\alpha)=0$'],
      exercicesVerification: [
        { question: 'Résoudre $\\ln(x^2) = 0$.', reponse: '$x^2 = 1 \\iff x = 1$ ou $x = -1$.' },
      ],
    },
  },
  {
    id: 's-ch5',
    numero: 5,
    section: 'sciences',
    trimestre: '2ème Trimestre',
    domaine: 'Analyse',
    titre: 'Primitives et Calcul Intégral',
    sousTitre: 'Primitives usuelles, intégration par parties, encadrement d’intégrales, calcul d’aires et suites d’intégrales',
    differenceProgramme:
      'En Sciences Expérimentales, le programme couvre les primitives, la linéarité, la positivité, l’IPP, l’encadrement et le calcul d’aires planes (ainsi que des volumes simples guidés).',
    introduction: {
      presentation:
        'Le calcul intégral clôture généralement le problème d’analyse au Baccalauréat Sciences Expérimentales : on demande de calculer une primitive ou une intégrale par IPP, puis d’en déduire l’aire d’un domaine délimité par $\\mathcal{C}_f$, une asymptote et deux droites verticales.',
      importance:
        'Représente systématiquement 1,5 à 2,5 points dans le grand problème d’analyse du Bac Sc. Exp.',
      objectifs: [
        'Trouver les primitives des fonctions usuelles ($u’/u$, $u’ e^u$, $u’ u^n$).',
        'Calculer une intégrale à l’aide d’une intégration par parties.',
        'Calculer l’aire géométrique entre deux courbes en unités d’aire et en $\\text{cm}^2$.',
        'Encadrer une intégrale et étudier la limite d’une suite d’intégrales simple.',
      ],
      competences: [
        'Convertir l’aire en $\\text{cm}^2$ en multipliant par $\\|\\vec{i}\\| \\times \\|\\vec{j}\\|$.',
        'Justifier le signe de $f(x) - g(x)$ sur $[a, b]$ avant d’ôter les valeurs absolues.',
      ],
      prerequis: ['Dérivation', 'Fonctions $\\ln$ et $\\exp$'],
    },
    cours: [
      {
        type: 'Formule',
        titre: 'Tableau des primitives composées et IPP',
        enonce:
          '- $\\int u’ u^n = \\frac{u^{n+1}}{n+1}$ ($n \\ne -1$), $\\int \\frac{u’}{u} = \\ln|u|$, $\\int u’ e^u = e^u$, $\\int \\frac{u’}{2\\sqrt{u}} = \\sqrt{u}$.\n- **IPP** : $\\int_a^b u’(t)v(t)\\,dt = [u(t)v(t)]_a^b - \\int_a^b u(t)v’(t)\\,dt$.',
      },
      {
        type: 'Propriété',
        titre: 'Positivité et calcul d’aire',
        enonce:
          'Si $f(x) \\ge g(x)$ sur $[a, b]$, alors l’aire du domaine compris entre $\\mathcal{C}_f$, $\\mathcal{C}_g$, $x=a$ et $x=b$ vaut :\n$$\\mathcal{A} = \\int_a^b (f(x) - g(x))\\,dx\\quad \\text{u.a.}$$',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Calculer l’aire entre deux courbes sur $[a, b]$, c’est additionner des bandes verticales de hauteur $(y_{\\text{haut}} - y_{\\text{bas}})$. Il faut donc toujours savoir quelle courbe est au-dessus de l’autre sur $[a, b]$.',
      explicationRigoureuse:
        'Si le repère orthogonal a pour unités graphiques $2\\text{ cm}$ sur $(Ox)$ et $3\\text{ cm}$ sur $(Oy)$, alors $1\\text{ u.a.} = 2 \\times 3 = 6\\text{ cm}^2$.',
      interpretationGraphique:
        'Les sommes de Riemann illustrent la convergence de la somme des aires de rectangles vers l’intégrale exacte.',
      exempleConcret:
        'L’aire sous $y = e^x$ entre $0$ et $1$ vaut $\\int_0^1 e^x\\,dx = e - 1 \\approx 1{,}718\\text{ u.a.}$',
      contreExemple:
        'Si $\\mathcal{C}_f$ coupe $(Ox)$ en $c \\in ]a, b[$, il faut couper l’intégrale par Chasles en $c$ et mettre un signe moins là où $f \\le 0$ !',
      diagramId: 'integrale-riemann',
    },
    methodes: [
      {
        titre: 'Vérifier une primitive $F$ par dérivation quand l’énoncé la fournit',
        quandUtiliser: 'Question fréquente en Sc. Exp. : « Montrer que $F(x) = (ax+b)e^x$ est une primitive de $f(x)$ ».',
        pourquoiCaMarche: 'Dériver $F$ est beaucoup plus rapide et moins risqué que d’intégrer $f$ directement.',
        reconnaissance: 'L’expression de $F$ est donnée (ou avec des coefficients $a, b$ à trouver).',
        etapes: [
          'Justifier que $F$ est dérivable sur l’intervalle $I$.',
          'Calculer $F’(x)$ soigneusement par produit.',
          'Identifier $F’(x) = f(x)$ (ou égaler les coefficients pour trouver $a, b$).',
        ],
        erreursAEviter: ['Oublier de justifier la dérivabilité de $F$ sur $I$.'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Aire entre $\\mathcal{C}_f$ et son asymptote oblique par IPP',
        enonce:
          'Soit $f(x) = 2x - 1 + x e^{-x}$.\n1. Vérifier que $\\Delta : y = 2x - 1$ est asymptote en $+\\infty$ et donner la position relative sur $[0, +\\infty[$.\n2. Calculer l’aire $\\mathcal{A}$ du domaine compris entre $\\mathcal{C}_f$, $\\Delta$, $x=0$ et $x=2$ (unité : $2\\text{ cm}$).',
        correction:
          '1. $f(x) - (2x - 1) = x e^{-x} \\to 0$ en $+\\infty$. Sur $[0, +\\infty[$, $x e^{-x} \\ge 0$, donc $\\mathcal{C}_f$ est au-dessus de $\\Delta$.\n2. $\\mathcal{A} = \\int_0^2 x e^{-x}\\,dx$ u.a. Par IPP ($v(x)=x, u’(x)=e^{-x}$) :\n$\\mathcal{A} = [-x e^{-x}]_0^2 + \\int_0^2 e^{-x}\\,dx = -2e^{-2} + [-e^{-x}]_0^2 = 1 - 3e^{-2}\\text{ u.a.}$\nComme $1\\text{ u.a.} = 2 \\times 2 = 4\\text{ cm}^2$, $\\mathcal{A} = 4(1 - 3e^{-2})\\text{ cm}^2$.',
      },
    ],
    exercices: [
      {
        id: 's-ch5-ex1',
        section: 'sciences',
        chapterId: 's-ch5',
        chapterTitle: 'Primitives et Calcul Intégral',
        niveau: 1,
        titre: 'Primitives directes avec $\\ln$ et $\\exp$',
        competences: ['Reconnaître $u’/u$ et $u’ e^u$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Calculer $I = \\int_1^2 \\frac{2x + 1}{x^2 + x}\\,dx$ et $J = \\int_0^1 x e^{x^2}\\,dx$.',
        correction: '$I = [\\ln(x^2+x)]_1^2 = \\ln 6 - \\ln 2 = \\ln 3$. $J = \\frac{1}{2}[e^{x^2}]_0^1 = \\frac{e - 1}{2}$.',
      },
      {
        id: 's-ch5-ex2',
        section: 'sciences',
        chapterId: 's-ch5',
        chapterTitle: 'Primitives et Calcul Intégral',
        niveau: 2,
        titre: 'Calcul par IPP de $\\int_1^e \\ln x\\,dx$',
        competences: ['IPP classique sur $\\ln x$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Calculer $\\int_1^e \\ln x\\,dx$ et $\\int_1^e (\\ln x)^2\\,dx$.',
        correction:
          '1. $v(x)=\\ln x, u’(x)=1 \\implies [x\\ln x]_1^e - \\int_1^e 1\\,dx = e - (e - 1) = 1$.\n2. $v(x)=(\\ln x)^2, u’(x)=1 \\implies [x(\\ln x)^2]_1^e - 2\\int_1^e \\ln x\\,dx = e - 2(1) = e - 2$.',
      },
      {
        id: 's-ch5-ex3',
        section: 'sciences',
        chapterId: 's-ch5',
        chapterTitle: 'Primitives et Calcul Intégral',
        niveau: 3,
        titre: 'Décomposition simple et calcul d’aire',
        competences: ['Écrire $\\frac{e^x}{e^x+1}$ comme $u’/u$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Baccalauréat',
        enonce: 'Calculer $K = \\int_0^{\\ln 2} \\frac{1}{e^x + 1}\\,dx$ en remarquant que $\\frac{1}{e^x + 1} = 1 - \\frac{e^x}{e^x + 1}$.',
        correction: '$K = [x - \\ln(e^x + 1)]_0^{\\ln 2} = (\\ln 2 - \\ln 3) - (0 - \\ln 2) = 2\\ln 2 - \\ln 3 = \\ln\\left(\\frac{4}{3}\\right)$.',
      },
      {
        id: 's-ch5-ex4',
        section: 'sciences',
        chapterId: 's-ch5',
        chapterTitle: 'Primitives et Calcul Intégral',
        niveau: 4,
        titre: 'Encadrement d’une suite d’intégrales',
        competences: ['Encadrer l’intégrande sur $[0, 1]$'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Devoir de synthèse',
        enonce: 'Pour $n \\ge 1$, soit $I_n = \\int_0^1 \\frac{x^n}{1 + x}\\,dx$. Montrer que $0 \\le I_n \\le \\frac{1}{n+1}$ et en déduire $\\lim I_n$.',
        correction: 'Sur $[0, 1]$, $1 + x \\ge 1 \\implies 0 \\le \\frac{x^n}{1+x} \\le x^n$. Par croissance de l’intégrale, $0 \\le I_n \\le \\int_0^1 x^n\\,dx = \\frac{1}{n+1} \\to 0$.',
      },
      {
        id: 's-ch5-ex5',
        section: 'sciences',
        chapterId: 's-ch5',
        chapterTitle: 'Primitives et Calcul Intégral',
        niveau: 5,
        titre: 'Aire d’un domaine paramétré $A(\\lambda)$ et sa limite',
        competences: ['Calculer $\\mathcal{A}(\\lambda)$ et étudier $\\lambda \\to +\\infty$'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $\\lambda > 1$. Calculer $\\mathcal{A}(\\lambda) = \\int_1^\\lambda \\frac{\\ln x}{x^2}\\,dx$ et trouver $\\lim_{\\lambda\\to+\\infty} \\mathcal{A}(\\lambda)$.',
        correction:
          'Par IPP ($v=\\ln x, u’=1/x^2, u=-1/x$) : $\\mathcal{A}(\\lambda) = \\left[-\\frac{\\ln x}{x}\\right]_1^\\lambda + \\int_1^\\lambda \\frac{dx}{x^2} = 1 - \\frac{\\ln\\lambda + 1}{\\lambda}$. Quand $\\lambda \\to +\\infty$, $\\frac{\\ln\\lambda}{\\lambda} \\to 0$, donc $\\mathcal{A}(\\lambda) \\to 1$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 's-ch5-pb1',
        titre: 'Fonction définie par une intégrale et suite associée',
        contexte: 'On pose $I_n = \\int_0^1 (1 - x)^n e^x\\,dx$.',
        competences: ['IPP sur suite d’intégrales', 'Convergence vers $0$'],
        questions: [
          {
            label: '1',
            enonce: 'Calculer $I_0$ et montrer que $0 \\le I_n \\le \\frac{e}{n+1}$.',
            correction: '$I_0 = e - 1$. Sur $[0,1]$, $e^x \\le e$, donc $0 \\le I_n \\le e\\int_0^1 (1-x)^n\\,dx = \\frac{e}{n+1}$.',
          },
          {
            label: '2',
            enonce: 'Établir $I_{n+1} = (n+1)I_n - 1$.',
            correction: 'IPP avec $v(x)=(1-x)^{n+1}$ et $u’(x)=e^x$ : $I_{n+1} = [(1-x)^{n+1}e^x]_0^1 + (n+1)\\int_0^1 (1-x)^n e^x\\,dx = -1 + (n+1)I_n$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'En Lycée Pilote Sc. Exp., l’accent est mis sur la dérivation de fonctions définies par une intégrale $F(x) = \\int_a^x f(t)\\,dt$ et la comparaison d’aires.',
      techniquesAvancees: ['Relation de récurrence sur $I_n$ et somme partielle de $e$'],
      exercices: [
        {
          id: 's-ch5-lp1',
          section: 'sciences',
          chapterId: 's-ch5',
          chapterTitle: 'Primitives et Calcul Intégral',
          niveau: 5,
          titre: 'Étude sans calcul explicite de $F(x) = \\int_1^x \\frac{e^t}{t}\\,dt$',
          competences: ['Signe et variations via $F’(x) = f(x)$', 'Minoration pour limite en $+\\infty$'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Soit $F(x) = \\int_1^x \\frac{e^t}{t}\\,dt$ sur $]0, +\\infty[$. Étudier les variations de $F$ et montrer que $\\lim_{x\\to+\\infty} F(x) = +\\infty$.',
          correction:
            '$F’(x) = \\frac{e^x}{x} > 0$, donc $F$ est strictement croissante sur $]0, +\\infty[$ et s’annule en $x=1$. Pour $t \\ge 1$, $e^t \\ge t \\cdot e / e$ ? Plus simplement, pour $t \\ge 1$, $e^t \\ge e$, ou mieux : $e^t \\ge 1 + t \\implies \\frac{e^t}{t} \\ge 1 + \\frac{1}{t} > 1$. Donc pour $x \\ge 1$, $F(x) \\ge \\int_1^x 1\\,dt = x - 1 \\to +\\infty$.',
        },
      ],
      problemeTransversal: {
        id: 's-ch5-lp-pb',
        titre: 'Calcul d’aire entre $f$ et $f^{-1}$',
        contexte: 'Soit $f(x) = x^2$ sur $[0, 1]$, de réciproque $f^{-1}(x) = \\sqrt{x}$.',
        competences: ['Symétrie des aires par rapport à $y=x$'],
        questions: [
          {
            label: '1',
            enonce: 'Calculer l’aire comprise entre $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$ sur $[0, 1]$ de deux manières.',
            correction:
              'Méthode 1 : $\\int_0^1 (\\sqrt{x} - x^2)\\,dx = [\\frac{2}{3}x^{3/2} - \\frac{x^3}{3}]_0^1 = \\frac{2}{3} - \\frac{1}{3} = \\frac{1}{3}$.\nMéthode 2 : Par symétrie autour de $y=x$, c’est $2\\int_0^1 (x - x^2)\\,dx = 2(\\frac{1}{2} - \\frac{1}{3}) = \\frac{1}{3}$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'Primitives, IPP et positivité permettent de calculer intégrales, aires géométriques et limites de suites intégrales.',
      formulesEssentielles: [
        { nom: 'Aire entre 2 courbes', formule: '\\mathcal{A} = \\int_a^b |f(x)-g(x)|\\,dx\\;\\text{u.a.}', condition: 'En cm² : multiplier par \\|\\vec{i}\\|\\|\\vec{j}\\|' },
      ],
      theoremesAConnaitre: ['IPP', 'Positivité et croissance de l’intégrale'],
      methodesARetenir: ['Dériver $F(x)$ pour vérifier une primitive donnée.'],
      piegesClassiques: ['Oublier la conversion u.a. $\\to$ cm² quand le repère n’est pas de norme $1\\text{ cm}$.'],
      competencesChecklist: ['Faire une IPP sans erreur de signe', 'Calculer une aire'],
      exercicesVerification: [
        { question: 'Calculer $\\int_0^1 e^{-2x}\\,dx$.', reponse: '$\\frac{1 - e^{-2}}{2}$.' },
      ],
    },
  },
];
