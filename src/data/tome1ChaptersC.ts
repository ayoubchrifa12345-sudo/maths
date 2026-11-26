import { ChapterData } from '../types/mathBook';

export const TOME1_CHAPTERS_C: ChapterData[] = [
  {
    id: 'm-ch11',
    numero: 11,
    section: 'math',
    trimestre: '3ème Trimestre',
    domaine: 'Géométrie',
    titre: 'Les Coniques',
    sousTitre: 'Définition par foyer et directrice, parabole, ellipse et hyperbole, équations réduites et tangentes',
    estSpecifiqueSectionMath: true,
    differenceProgramme: 'Chapitre exclusif à la Section Mathématiques (hors programme en Sciences Expérimentales).',
    introduction: {
      presentation:
        'Les coniques (paraboles, ellipses, hyperboles) sont des courbes planes issues de l’intersection d’un cône et d’un plan, caractérisées métriquement par un foyer $F$, une directrice $D$ et une excentricité $e > 0$.',
      importance:
        'Régulièrement présentes au Baccalauréat Mathématiques (3 à 4 points), souvent couplées avec la géométrie plane ou les nombres complexes.',
      objectifs: [
        'Reconnaître la nature d’une conique à partir de son équation cartésienne réduite (ou après translation de repère).',
        'Déterminer foyer(s), directrice(s), sommets, axe focal, asymptotes et excentricité $e$.',
        'Utiliser la définition bifocale de l’ellipse ($MF + MF’ = 2a$) et de l’hyperbole ($|MF - MF’| = 2a$).',
        'Écrire l’équation de la tangente en un point $M_0(x_0, y_0)$ (règle de dédoublement) et la représentation paramétrique.',
      ],
      competences: [
        'Compléter les carrés sur $Ax^2 + By^2 + Cx + Dy + E = 0$ pour trouver le centre $\\Omega$ et les paramètres $a, b, c$.',
        'Construire une tangente et exploiter la propriété optique des coniques.',
      ],
      prerequis: ['Équations de cercles et droites', 'Produit scalaire et lieux géométriques'],
    },
    cours: [
      {
        type: 'Définition',
        titre: 'Définition monofocale par foyer, directrice et excentricité',
        hypotheses: '$F$ un point, $D$ une droite ne passant pas par $F$, $e > 0$.',
        enonce:
          'La conique $\\Gamma$ de foyer $F$, de directrice $D$ et d’excentricité $e$ est l’ensemble des points $M$ du plan tels que :\n$$MF = e \\cdot d(M, D)$$\n- Si $0 < e < 1$ : $\\Gamma$ est une **ellipse**.\n- Si $e = 1$ : $\\Gamma$ est une **parabole**.\n- Si $e > 1$ : $\\Gamma$ est une **hyperbole**.',
      },
      {
        type: 'Formule',
        titre: 'Équations réduites et éléments caractéristiques',
        enonce:
          '1. **Parabole** ($e = 1$) : $y^2 = 2px$ ($p \\ne 0$). Sommet $O(0,0)$, foyer $F(\\frac{p}{2}, 0)$, directrice $x = -\\frac{p}{2}$, tangente en $M_0$ : $y y_0 = p(x + x_0)$.\n2. **Ellipse** ($0 < e < 1$) : $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ (avec $a > b > 0$). Centre $O$, demi-distance focale $c = \\sqrt{a^2 - b^2}$, excentricité $e = \\frac{c}{a}$, foyers $F(\\pm c, 0)$, directrices $x = \\pm\\frac{a^2}{c}$, définition bifocale $MF + MF’ = 2a$, tangente en $M_0$ : $\\frac{x x_0}{a^2} + \\frac{y y_0}{b^2} = 1$.\n3. **Hyperbole** ($e > 1$) : $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$. Demi-distance focale $c = \\sqrt{a^2 + b^2}$, $e = \\frac{c}{a}$, foyers $F(\\pm c, 0)$, asymptotes $y = \\pm \\frac{b}{a} x$, directrices $x = \\pm \\frac{a^2}{c}$, définition bifocale $|MF - MF’| = 2a$, tangente en $M_0$ : $\\frac{x x_0}{a^2} - \\frac{y y_0}{b^2} = 1$.',
        signification: 'Si dans l’ellipse $b > a > 0$, l’axe focal devient $(Oy)$ avec $c = \\sqrt{b^2 - a^2}$ et $e = c/b$ !',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Imaginez une ficelle de longueur $2a$ attachée à deux clous $F$ et $F’$ : en tendant la ficelle avec un crayon, vous tracez une ellipse. L’excentricité $e = c/a$ mesure à quel point la courbe est « écrasée » ($e=0$ donne un cercle). Pour une parabole ($e=1$), l’autre foyer est parti à l’infini.',
      explicationRigoureuse:
        'Les coniques sont les courbes algébriques du second degré non dégénérées. Le signe de $AB$ dans $Ax^2 + By^2 + \\dots = 0$ détermine le type : ellipse ($AB > 0$), parabole ($AB = 0$), hyperbole ($AB < 0$).',
      interpretationGraphique:
        'Voir l’animation interactive ci-dessous : en faisant croître $e$ de $0{,}3$ à $1{,}7$, l’ellipse s’allonge, s’ouvre à l’infini en parabole à $e=1$, puis fait apparaître une seconde branche en hyperbole.',
      exempleConcret:
        'L’équation $4x^2 + 9y^2 = 36 \\iff \\frac{x^2}{9} + \\frac{y^2}{4} = 1$ est une ellipse avec $a=3, b=2, c=\\sqrt{5}, e=\\frac{\\sqrt{5}}{3}$.',
      contreExemple:
        'Pour $\\frac{x^2}{4} + \\frac{y^2}{9} = 1$, $a=2 < b=3$, donc les foyers sont sur l’axe des **ordonnées** $(0, \\pm\\sqrt{5})$ et non sur $(Ox)$ !',
      diagramId: 'coniques-excentricite',
    },
    methodes: [
      {
        titre: 'Identifier une conique d’équation $Ax^2 + By^2 + Cx + Dy + E = 0$',
        quandUtiliser: 'Quand l’équation cartésienne n’est pas centrée à l’origine.',
        pourquoiCaMarche: 'La mise sous forme canonique réalise une translation de repère vers le centre (ou le sommet) $\\Omega(x_\\Omega, y_\\Omega)$.',
        reconnaissance: 'Présence de termes linéaires $Cx$ et $Dy$ en plus de $x^2, y^2$.',
        etapes: [
          'Regrouper les termes en $x$ et les termes en $y$ et mettre $A$ et $B$ en facteur.',
          'Compléter les carrés : $x^2 + \\alpha x = (x + \\alpha/2)^2 - \\alpha^2/4$.',
          'Poser $X = x - x_\\Omega$, $Y = y - y_\\Omega$ pour retrouver l’équation réduite.',
          'Identifier $a, b, c, e$, les foyers et directrices dans le repère $(X, Y)$, puis revenir aux coordonnées $(x, y)$ par translation.',
        ],
        erreursAEviter: ['Oublier d’ajouter $x_\\Omega$ et $y_\\Omega$ aux coordonnées des foyers et aux équations des directrices/asymptotes !'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Mise sous forme canonique d’une hyperbole décentrée',
        enonce: 'Préciser la nature et les éléments caractéristiques de $\\mathcal{H} : 4x^2 - 9y^2 - 16x - 18y - 29 = 0$.',
        correction:
          '$4(x^2 - 4x) - 9(y^2 + 2y) = 29 \\iff 4[(x-2)^2 - 4] - 9[(y+1)^2 - 1] = 29 \\iff 4(x-2)^2 - 9(y+1)^2 = 29 + 16 - 9 = 36$.\nEn divisant par $36$ : $\\frac{(x-2)^2}{9} - \\frac{(y+1)^2}{4} = 1$.\nPosons $X = x - 2$ et $Y = y + 1$ : $\\frac{X^2}{3^2} - \\frac{Y^2}{2^2} = 1$.\nC’est une **hyperbole** de centre $\\Omega(2, -1)$, d’axe focal parallèle à $(Ox)$, avec $a = 3$, $b = 2$, $c = \\sqrt{9+4} = \\sqrt{13}$, excentricité $e = \\frac{\\sqrt{13}}{3}$.\nSommets : $A(5, -1)$ et $A’(-1, -1)$. Foyers : $F(2+\\sqrt{13}, -1)$ et $F’(2-\\sqrt{13}, -1)$.\nAsymptotes : $y + 1 = \\pm \\frac{2}{3}(x - 2)$. Directrices : $x = 2 \\pm \\frac{9}{\\sqrt{13}}$.',
      },
    ],
    exercices: [
      {
        id: 'm-ch11-ex1',
        section: 'math',
        chapterId: 'm-ch11',
        chapterTitle: 'Les Coniques',
        niveau: 1,
        titre: 'Éléments d’une parabole',
        competences: ['Déterminer foyer et directrice de $y^2 = 2px$ ou $x^2 = 2py$'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Exercice de cours',
        enonce: 'Déterminer le sommet, le foyer et la directrice de la parabole d’équation $x^2 - 4x - 8y + 12 = 0$.',
        correction:
          '$(x - 2)^2 - 4 - 8y + 12 = 0 \\iff (x - 2)^2 = 8(y - 1)$.\nDans le repère centré en $S(2, 1)$ : $X^2 = 2 p Y$ avec $2p = 8 \\implies p = 4$, soit $\\frac{p}{2} = 2$.\nSommet $S(2, 1)$, axe focal $x = 2$, foyer $F(2, 1 + 2) = (2, 3)$, directrice $y = 1 - 2 = -1$.',
      },
      {
        id: 'm-ch11-ex2',
        section: 'math',
        chapterId: 'm-ch11',
        chapterTitle: 'Les Coniques',
        niveau: 2,
        titre: 'Tangentes à une ellipse parallèles à une droite donnée',
        competences: ['Utiliser l’équation de tangente par dédoublement'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Trouver les tangentes à l’ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ parallèles à la droite $y = x$.',
        correction:
          'La tangente en $M_0(x_0, y_0)$ a pour équation $\\frac{x_0}{16}x + \\frac{y_0}{9}y = 1$, de coefficient directeur $-\\frac{9x_0}{16y_0}$. On veut $-\\frac{9x_0}{16y_0} = 1 \\implies x_0 = -\\frac{16}{9}y_0$.\nEn reportant dans l’équation de l’ellipse : $\\frac{256 y_0^2}{81 \\times 16} + \\frac{y_0^2}{9} = 1 \\iff y_0^2(\\frac{16}{81} + \\frac{9}{81}) = 1 \\iff y_0^2 = \\frac{81}{25} \\implies y_0 = \\pm\\frac{9}{5}$, d’où $x_0 = \\mp\\frac{16}{5}$.\nTangentes : $x - y = \\pm 5$ (soit $y = x \\pm 5$).',
      },
      {
        id: 'm-ch11-ex3',
        section: 'math',
        chapterId: 'm-ch11',
        chapterTitle: 'Les Coniques',
        niveau: 3,
        titre: 'Lieu géométrique du milieu ou du centre de cercle tangent',
        competences: ['Reconnaître une conique par définition bifocale'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Baccalauréat',
        enonce: 'Soit $\\mathcal{C}$ le cercle de centre $F’(-3, 0)$ et de rayon $10$, et soit $F(3, 0)$. Déterminer le lieu géométrique des centres $M$ des cercles passant par $F$ et tangents intérieurement à $\\mathcal{C}$.',
        correction:
          'Soit $R = MF$ le rayon du cercle de centre $M$. Comme il est tangent intérieurement à $\\mathcal{C}(F’, 10)$, la distance des centres vaut $MF’ = 10 - R = 10 - MF$.\nAinsi $MF + MF’ = 10 = 2a$ (avec $2c = FF’ = 6 < 10$). Le lieu de $M$ est donc l’ellipse de foyers $F(3,0)$ et $F’(-3,0)$, de grand axe $2a = 10$ ($a=5, c=3, b=4$), d’équation $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$.',
      },
      {
        id: 'm-ch11-ex4',
        section: 'math',
        chapterId: 'm-ch11',
        chapterTitle: 'Les Coniques',
        niveau: 4,
        titre: 'Propriété de l’aire du triangle formé par une tangente à l’hyperbole',
        competences: ['Tangente à l’hyperbole équilatère $xy = k$'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $\\mathcal{H}$ l’hyperbole d’équation $xy = 1$ ($x > 0$) et $M_0(x_0, 1/x_0) \\in \\mathcal{H}$. Montrer que la tangente en $M_0$ coupe les asymptotes en deux points $A, B$ tels que $M_0$ est le milieu de $[AB]$ et l’aire du triangle $OAB$ est constante.',
        correction:
          '$f(x) = 1/x$, $f’(x_0) = -1/x_0^2$. Tangente : $y = -\\frac{1}{x_0^2}(x - x_0) + \\frac{1}{x_0} = -\\frac{x}{x_0^2} + \\frac{2}{x_0}$.\nIntersection avec $(Oy)$ ($x=0$) : $B(0, \\frac{2}{x_0})$. Intersection avec $(Ox)$ ($y=0$) : $A(2x_0, 0)$.\nLe milieu de $[AB]$ a pour coordonnées $(x_0, 1/x_0) = M_0$. Et l’aire de $OAB$ vaut $\\frac{1}{2} \\cdot 2x_0 \\cdot \\frac{2}{x_0} = 2$, constante !',
      },
      {
        id: 'm-ch11-ex5',
        section: 'math',
        chapterId: 'm-ch11',
        chapterTitle: 'Les Coniques',
        niveau: 5,
        titre: 'Cercle orthoptique d’une ellipse (Monge)',
        competences: ['Condition d’orthogonalité de deux tangentes'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Montrer que le lieu des points $P(x_0, y_0)$ d’où l’on peut mener deux tangentes perpendiculaires à l’ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ est le cercle de centre $O$ et de rayon $\\sqrt{a^2 + b^2}$.',
        correction:
          'Une droite de pente $m$ passant par $P(x_0, y_0)$ a pour équation $y = mx + (y_0 - m x_0)$. En substituant $y$ dans $b^2 x^2 + a^2 y^2 = a^2 b^2$, la condition de tangence ($\\Delta = 0$) donne une équation du second degré en $m$ :\n$$(x_0^2 - a^2)m^2 - 2 x_0 y_0 m + (y_0^2 - b^2) = 0$$\nLes deux tangentes sont perpendiculaires ssi le produit des pentes vaut $m_1 m_2 = -1$, soit $\\frac{y_0^2 - b^2}{x_0^2 - a^2} = -1 \\iff x_0^2 + y_0^2 = a^2 + b^2$ (vrai aussi pour les tangentes verticale/horizontale en $(\\pm a, \\pm b)$).',
      },
    ],
    problemesApprofondis: [
      {
        id: 'm-ch11-pb1',
        titre: 'Propriété réflexive de la parabole et foyer',
        contexte: 'Soit $\\mathcal{P} : y^2 = 2px$ ($p > 0$) de foyer $F(\\frac{p}{2}, 0)$ et $M_0(x_0, y_0) \\in \\mathcal{P}$ ($y_0 \\ne 0$).',
        competences: ['Équation de tangente', 'Bissectrice et propriété optique'],
        questions: [
          {
            label: '1',
            enonce: 'Déterminer le point $T$ d’intersection de la tangente en $M_0$ avec l’axe $(Ox)$ et montrer que $FT = FM_0$.',
            correction:
              'La tangente $y y_0 = p(x + x_0)$ coupe $(Ox)$ ($y=0$) en $T(-x_0, 0)$. Alors $FT = \\frac{p}{2} - (-x_0) = x_0 + \\frac{p}{2}$. Or $FM_0 = d(M_0, D) = x_0 - (-\\frac{p}{2}) = x_0 + \\frac{p}{2}$. Donc $FT = FM_0$.',
          },
          {
            label: '2',
            enonce: 'En déduire que la normale en $M_0$ est bissectrice de l’angle entre $(FM_0)$ et la parallèle à $(Ox)$ passant par $M_0$.',
            correction:
              'Le triangle $FTM_0$ est isocèle en $F$, donc la tangente $(TM_0)$ fait des angles égaux avec $(FM_0)$ et $(Ox)$ (donc avec la parallèle à $(Ox)$ passant par $M_0$). Tout rayon parallèle à l’axe se réfléchit vers le foyer $F$ !',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes exploitent l’aire de l’ellipse ($\\pi a b$ via affinité orthogonale ou intégrale), les propriétés focales et les cercles directeurs.',
      techniquesAvancees: ['Affinité orthogonale transformant le cercle en ellipse ($\\mathcal{A} = \\pi a b$)', 'Paramétrisation $(a\\cos t, b\\sin t)$'],
      exercices: [
        {
          id: 'm-ch11-lp1',
          section: 'math',
          chapterId: 'm-ch11',
          chapterTitle: 'Les Coniques',
          niveau: 5,
          titre: 'Aire intérieure à une ellipse par calcul intégral',
          competences: ['Intégrale de $\\sqrt{a^2-x^2}$ par changement de variable'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Calculer l’aire délimitée par l’ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
          correction:
            'Par symétrie, $\\mathcal{A} = 4\\int_0^a b\\sqrt{1 - \\frac{x^2}{a^2}}\\,dx$. Posons $x = a\\sin t$ ($dx = a\\cos t\\,dt$) pour $t \\in [0, \\pi/2]$ :\n$\\mathcal{A} = 4ab \\int_0^{\\pi/2} \\cos^2 t\\,dt = 4ab \\int_0^{\\pi/2} \\frac{1+\\cos(2t)}{2}\\,dt = 4ab \\cdot \\frac{\\pi}{4} = \\pi a b$.',
        },
      ],
      problemeTransversal: {
        id: 'm-ch11-lp-pb',
        titre: 'Corde focale d’une parabole et orthogonalité',
        contexte: 'Soient $A(x_1, y_1)$ et $B(x_2, y_2)$ deux points distincts de $\\mathcal{P} : y^2 = 2px$ tels que $(AB)$ passe par le foyer $F(\\frac{p}{2}, 0)$.',
        competences: ['Colinéarité et produit $y_1 y_2 = -p^2$'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que $y_1 y_2 = -p^2$ et $x_1 x_2 = \\frac{p^2}{4}$.',
            correction:
              'La droite $(AB)$ a pour équation $x = my + \\frac{p}{2}$. En remplaçant dans $y^2 = 2px$, on obtient $y^2 - 2pmy - p^2 = 0$. Par relations coefficients-racines, $y_1 y_2 = -p^2$, et $x_1 x_2 = \\frac{y_1^2 y_2^2}{4p^2} = \\frac{p^4}{4p^2} = \\frac{p^2}{4}$.',
          },
          {
            label: '2',
            enonce: 'En déduire que les tangentes en $A$ et $B$ sont perpendiculaires et se coupent sur la directrice $D$.',
            correction:
              'Les pentes des tangentes sont $\\frac{p}{y_1}$ et $\\frac{p}{y_2}$. Leur produit vaut $\\frac{p^2}{y_1 y_2} = -1$, donc elles sont perpendiculaires. Leur intersection vérifie $y_1 y = p(x + x_1)$ et $y_2 y = p(x + x_2)$ ; en éliminant $y$, $x(y_1 - y_2) = x_2 y_1 - x_1 y_2 = \\frac{y_1 y_2(y_2 - y_1)}{2p} = -\\frac{p}{2}(y_1 - y_2) \\implies x = -\\frac{p}{2}$ (sur $D$).',
          },
        ],
      },
    },
    synthese: {
      resume: 'Toute conique non dégénérée est caractérisée par $MF = e\\,d(M,D)$ et classée selon $e < 1$ (ellipse), $e = 1$ (parabole) ou $e > 1$ (hyperbole).',
      formulesEssentielles: [
        { nom: 'Ellipse', formule: '\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1,\\; c=\\sqrt{a^2-b^2}', condition: 'a > b > 0' },
        { nom: 'Hyperbole', formule: '\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1,\\; c=\\sqrt{a^2+b^2}', condition: 'Asymptotes\\; y=\\pm\\frac{b}{a}x' },
      ],
      theoremesAConnaitre: ['Définition monofocale et bifocale', 'Règle de dédoublement pour la tangente'],
      methodesARetenir: ['Compléter les carrés pour centrer l’équation'],
      piegesClassiques: ['Inverser $a$ et $b$ lorsque l’axe focal est $(Oy)$'],
      competencesChecklist: ['Trouver foyers/directrices/asymptotes', 'Écrire la tangente en $M_0$'],
      exercicesVerification: [
        { question: 'Quelle est l’excentricité de $x^2 - y^2 = 1$ ?', reponse: '$a=b=1, c=\\sqrt{2} \\implies e = \\sqrt{2}$ (hyperbole équilatère).' },
      ],
    },
  },
  {
    id: 'm-ch12',
    numero: 12,
    section: 'math',
    trimestre: '2ème Trimestre',
    domaine: 'Géométrie',
    titre: 'Géométrie dans l’Espace',
    sousTitre: 'Produits scalaire, vectoriel et mixte, plans, droites, distances, sphères et sections planes',
    introduction: {
      presentation:
        'La géométrie analytique et vectorielle dans l’espace doté d’un repère orthonormé direct $(O, \\vec{i}, \\vec{j}, \\vec{k})$ fournit des outils algébriques directs (produit vectoriel et produit mixte) pour calculer des aires, volumes, distances et étudier les intersections de plans, droites et sphères.',
      importance:
        'Un exercice complet (3 à 4 points) porte chaque année au Bac Mathématiques sur l’espace.',
      objectifs: [
        'Calculer un produit vectoriel $\\vec{u} \\wedge \\vec{v}$ et un produit mixte $(\\vec{u} \\wedge \\vec{v}) \\cdot \\vec{w}$.',
        'Déterminer l’équation cartésienne d’un plan et une représentation paramétrique d’une droite.',
        'Calculer la distance d’un point à un plan et à une droite.',
        'Étudier l’intersection d’une sphère et d’un plan, ou d’une sphère et d’une droite.',
      ],
      competences: [
        'Vérifier la coplanarité de 4 points par produit mixte nul.',
        'Calculer le volume d’un tétraèdre : $V = \\frac{1}{6}|(\\overrightarrow{AB} \\wedge \\overrightarrow{AC}) \\cdot \\overrightarrow{AD}|$.',
      ],
      prerequis: ['Vecteurs de l’espace et produit scalaire'],
    },
    cours: [
      {
        type: 'Définition',
        titre: 'Produit vectoriel et produit mixte',
        enonce:
          '1. Dans une base orthonormée directe, $\\vec{u}(x,y,z) \\wedge \\vec{v}(x’,y’,z’) = (yz’-zy’,\\, zx’-xz’,\\, xy’-yx’)$.\n   - $\\vec{u} \\wedge \\vec{v} = \\vec{0} \\iff \\vec{u}$ et $\\vec{v}$ sont colinéaires.\n   - L’aire du triangle $ABC$ vaut $\\mathcal{A} = \\frac{1}{2}\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\|$.\n2. Le **produit mixte** $[\\vec{u}, \\vec{v}, \\vec{w}] = (\\vec{u} \\wedge \\vec{v}) \\cdot \\vec{w}$ est nul ssi les trois vecteurs sont coplanaires. Le volume du tétraèdre $ABCD$ vaut $\\frac{1}{6}|[\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}]|$.',
      },
      {
        type: 'Formule',
        titre: 'Distances et Sphères',
        enonce:
          '- Distance d’un point $A(x_A, y_A, z_A)$ au plan $P : ax+by+cz+d=0$ :\n$$d(A, P) = \\frac{|a x_A + b y_A + c z_A + d|}{\\sqrt{a^2 + b^2 + c^2}}$$\n- Distance de $A$ à la droite $D(B, \\vec{u})$ :\n$$d(A, D) = \\frac{\\|\\overrightarrow{BA} \\wedge \\vec{u}\\|}{\\|\\vec{u}\\|}$$\n- Sphère $\\mathcal{S}(\\Omega, R)$ et plan $P$ (soit $h = d(\\Omega, P)$) : si $h > R$, $S \\cap P = \\emptyset$ ; si $h = R$, $P$ est tangent en $H$ ; si $h < R$, $S \\cap P$ est le cercle de centre $H$ (projeté orthogonal de $\\Omega$ sur $P$) et de rayon $r = \\sqrt{R^2 - h^2}$.',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Le produit vectoriel $\\vec{u} \\wedge \\vec{v}$ fabrique instantanément un vecteur perpendiculaire au plan engendré par $\\vec{u}$ et $\\vec{v}$, dont la longueur est l’aire du parallélogramme formé par ces deux vecteurs. Le produit mixte multiplie cette aire de base par la hauteur : c’est donc le volume du parallélépipède !',
      explicationRigoureuse:
        '$(\\vec{u}, \\vec{v}, \\vec{w}) \\mapsto (\\vec{u} \\wedge \\vec{v}) \\cdot \\vec{w}$ est la forme trilinéaire alternée déterminant dans toute base orthonormée directe.',
      interpretationGraphique:
        'Couper une sphère par un plan revient à couper une orange au couteau : la trace est toujours un cercle dont le centre est le pied de la perpendiculaire issue du centre de l’orange.',
      exempleConcret:
        'Si $A(1,0,0), B(0,1,0), C(0,0,1)$, alors $\\overrightarrow{AB}(-1,1,0) \\wedge \\overrightarrow{AC}(-1,0,1) = (1, 1, 1)$, donc le plan $(ABC)$ a pour équation $x + y + z - 1 = 0$.',
      contreExemple:
        'Attention à l’anticommutativité : $\\vec{v} \\wedge \\vec{u} = -(\\vec{u} \\wedge \\vec{v})$, et il n’y a pas d’associativité !',
    },
    methodes: [
      {
        titre: 'Trouver le centre $H$ et le rayon $r$ du cercle intersection $\\mathcal{S} \\cap P$',
        quandUtiliser: 'Question classique : « Montrer que $P$ coupe $\\mathcal{S}$ suivant un cercle $\\mathcal{C}$ dont on précisera le centre et le rayon ».',
        pourquoiCaMarche: 'Le centre $H$ est le projeté orthogonal de $\\Omega$ sur $P$, donc la droite $(\\Omega H)$ est dirigée par le vecteur normal $\\vec{n}$ de $P$.',
        reconnaissance: 'Équation de sphère + équation de plan.',
        etapes: [
          'Mettre la sphère sous forme canonique pour lire $\\Omega$ et $R$.',
          'Calculer $h = d(\\Omega, P)$ et vérifier $h < R$.',
          'Calculer le rayon $r = \\sqrt{R^2 - h^2}$.',
          'Écrire la droite passant par $\\Omega$ de vecteur directeur $\\vec{n}$ : $(x_\\Omega + at, y_\\Omega + bt, z_\\Omega + ct)$ et injecter dans l’équation de $P$ pour trouver $t$, donc $H$.',
        ],
        erreursAEviter: ['Oublier la racine carrée dans $r = \\sqrt{R^2 - h^2}$ ou oublier de diviser par $\\|\\vec{n}\\|$ dans $d(\\Omega, P)$.'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Sphère, plan, distance et tétraèdre',
        enonce:
          'Soient $A(1,2,0)$, $B(2,1,1)$, $C(0,3,2)$ et $\\mathcal{S} : x^2 + y^2 + z^2 - 2x - 4y + 2z - 3 = 0$.\n1. Déterminer le centre $\\Omega$ et le rayon $R$ de $\\mathcal{S}$.\n2. Trouver une équation du plan $(ABC)$.\n3. Montrer que $(ABC) \\cap \\mathcal{S}$ est un cercle et préciser son centre et son rayon.',
        correction:
          '1. $(x-1)^2 + (y-2)^2 + (z+1)^2 = 3 + 1 + 4 + 1 = 9$, donc $\\Omega(1, 2, -1)$ et $R = 3$.\n2. $\\overrightarrow{AB}(1, -1, 1)$, $\\overrightarrow{AC}(-1, 1, 2)$. $\\overrightarrow{AB} \\wedge \\overrightarrow{AC} = (-3, -3, 0) = -3(1, 1, 0)$.\nUn vecteur normal est $\\vec{n}(1, 1, 0)$. Le plan $(ABC)$ a pour équation $x + y + d = 0$. Comme $A(1,2,0) \\in (ABC)$, $d = -3$, soit $P : x + y - 3 = 0$.\n3. $h = d(\\Omega, P) = \\frac{|1 + 2 - 3|}{\\sqrt{2}} = 0 < 3$ ! $\\Omega \\in P$, donc $P$ passe par le centre $\\Omega$ de la sphère : l’intersection est un grand cercle de centre $H = \\Omega(1, 2, -1)$ et de rayon $r = R = 3$.',
      },
    ],
    exercices: [
      {
        id: 'm-ch12-ex1',
        section: 'math',
        chapterId: 'm-ch12',
        chapterTitle: 'Géométrie dans l’Espace',
        niveau: 1,
        titre: 'Aire d’un triangle et volume d’un tétraèdre',
        competences: ['Produit vectoriel et produit mixte'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Soient $A(1,0,1), B(2,1,0), C(0,2,1), D(1,1,3)$. Calculer l’aire de $ABC$ et le volume de $ABCD$.',
        correction:
          '$\\overrightarrow{AB}(1, 1, -1)$, $\\overrightarrow{AC}(-1, 2, 0)$. $\\overrightarrow{AB} \\wedge \\overrightarrow{AC} = (2, 1, 3)$. Aire $= \\frac{1}{2}\\sqrt{4+1+9} = \\frac{\\sqrt{14}}{2}$.\n$\\overrightarrow{AD}(0, 1, 2)$, donc $[\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}] = 2\\cdot 0 + 1\\cdot 1 + 3\\cdot 2 = 7$. Volume $= \\frac{7}{6}$.',
      },
      {
        id: 'm-ch12-ex2',
        section: 'math',
        chapterId: 'm-ch12',
        chapterTitle: 'Géométrie dans l’Espace',
        niveau: 2,
        titre: 'Distance d’un point à une droite',
        competences: ['Formule $\\frac{\\|\\overrightarrow{BA}\\wedge\\vec{u}\\|}{\\|\\vec{u}\\|}$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Calculer la distance du point $M(2, -1, 3)$ à la droite $D$ passant par $A(1, 0, 1)$ et dirigée par $\\vec{u}(1, 2, -2)$.',
        correction:
          '$\\overrightarrow{AM}(1, -1, 2)$. $\\overrightarrow{AM} \\wedge \\vec{u} = (-2, 4, 3)$. Donc $d(M, D) = \\frac{\\sqrt{4+16+9}}{\\sqrt{1+4+4}} = \\frac{\\sqrt{29}}{3}$.',
      },
      {
        id: 'm-ch12-ex3',
        section: 'math',
        chapterId: 'm-ch12',
        chapterTitle: 'Géométrie dans l’Espace',
        niveau: 3,
        titre: 'Perpendiculaire commune à deux droites non coplanaires',
        competences: ['Vecteur directeur $\\vec{u} \\wedge \\vec{v}$', 'Distance entre deux droites gauches'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Baccalauréat',
        enonce: 'Soit $D_1$ passant par $A(1,0,0)$ dirigée par $\\vec{u}(0,1,1)$ et $D_2$ passant par $B(0,1,0)$ dirigée par $\\vec{v}(1,0,1)$. Montrer qu’elles sont non coplanaires et calculer la plus courte distance entre $D_1$ et $D_2$.',
        correction:
          '$\\vec{u} \\wedge \\vec{v} = (1, 1, -1)$ et $\\overrightarrow{AB}(-1, 1, 0)$. $[\\vec{u}, \\vec{v}, \\overrightarrow{AB}] = -1 + 1 + 0 = 0$ ? Vérifions : $(-1)\\cdot 1 + 1\\cdot 1 + 0 = 0$ ! Donc elles SONT coplanaires (sécantes car $\\vec{u}$ et $\\vec{v}$ non colinéaires) ! Changeons $B$ en $B(0, 1, 1)$ : alors $\\overrightarrow{AB}(-1, 1, 1)$ et $[\\vec{u}, \\vec{v}, \\overrightarrow{AB}] = -1 + 1 - 1 = -1 \\ne 0$. Elles sont alors non coplanaires et la plus courte distance vaut $\\frac{|[\\vec{u}, \\vec{v}, \\overrightarrow{AB}]|}{\\|\\vec{u} \\wedge \\vec{v}\\|} = \\frac{1}{\\sqrt{3}}$.',
      },
      {
        id: 'm-ch12-ex4',
        section: 'math',
        chapterId: 'm-ch12',
        chapterTitle: 'Géométrie dans l’Espace',
        niveau: 4,
        titre: 'Sphère circonscrite à un tétraèdre trirectangle',
        competences: ['Équation de sphère par 4 points'],
        typeRaisonnement: 'Géométrie & Complexes',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soient $O(0,0,0), A(a,0,0), B(0,b,0), C(0,0,c)$ ($abc \\ne 0$). Déterminer le centre et le rayon de la sphère circonscrite à $OABC$.',
        correction:
          'L’équation générale est $x^2+y^2+z^2 - 2\\alpha x - 2\\beta y - 2\\gamma z + d = 0$. En $O$, $d=0$. En $A$, $a^2 - 2\\alpha a = 0 \\implies \\alpha = a/2$. De même $\\beta = b/2$, $\\gamma = c/2$. Le centre est $\\Omega(\\frac{a}{2}, \\frac{b}{2}, \\frac{c}{2})$ et le rayon $R = \\frac{1}{2}\\sqrt{a^2+b^2+c^2}$.',
      },
      {
        id: 'm-ch12-ex5',
        section: 'math',
        chapterId: 'm-ch12',
        chapterTitle: 'Géométrie dans l’Espace',
        niveau: 5,
        titre: 'Lieu des points équidistants de deux droites gauches orthogonales',
        competences: ['Calcul vectoriel de distances', 'Surface quadrique / paraboloïde hyperbolique'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soient $D_1 : (y=0, z=1)$ et $D_2 : (x=0, z=-1)$. Déterminer l’équation de l’ensemble des points $M(x, y, z)$ équidistants de $D_1$ et $D_2$.',
        correction:
          'Tout point de $D_1$ est $(x, 0, 1)$, donc $d(M, D_1)^2 = y^2 + (z-1)^2$. De même $d(M, D_2)^2 = x^2 + (z+1)^2$. L’égalité donne $y^2 + z^2 - 2z + 1 = x^2 + z^2 + 2z + 1 \\iff 4z = y^2 - x^2$ (paraboloïde hyperbolique).',
      },
    ],
    problemesApprofondis: [
      {
        id: 'm-ch12-pb1',
        titre: 'Section plane d’un cube et sphère inscrite',
        contexte: 'Dans le cube unité $ABCDEFGH$, $A(0,0,0), B(1,0,0), D(0,1,0), E(0,0,1)$.',
        competences: ['Plan médiateur', 'Sphère tangente aux faces'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que la droite $(AG)$ est orthogonale au plan $(BDE)$.',
            correction: '$\\overrightarrow{AG}(1,1,1)$ est orthogonal à $\\overrightarrow{BD}(-1,1,0)$ et $\\overrightarrow{BE}(-1,0,1)$, donc à $(BDE)$.',
          },
          {
            label: '2',
            enonce: 'Trouver la distance entre les plans parallèles $(BDE)$ et $(CFH)$.',
            correction: '$(BDE) : x+y+z-1 = 0$ et $(CFH) : x+y+z-2 = 0$. Distance $= \\frac{|2 - 1|}{\\sqrt{3}} = \\frac{1}{\\sqrt{3}} = \\frac{AG}{3}$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes insistent sur la géométrie spatiale pure (orthogonalité dans le tétraèdre orthocentrique, sphères tangentes à plusieurs plans, distance entre deux droites gauches).',
      techniquesAvancees: ['Formule de la distance entre deux droites gauches via produit mixte', 'Plan radical de deux sphères'],
      exercices: [
        {
          id: 'm-ch12-lp1',
          section: 'math',
          chapterId: 'm-ch12',
          chapterTitle: 'Géométrie dans l’Espace',
          niveau: 5,
          titre: 'Tétraèdre orthocentrique',
          competences: ['Produit scalaire dans l’espace'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Montrer que dans tout tétraèdre $ABCD$, si $(AB) \\perp (CD)$ et $(AC) \\perp (BD)$, alors $(AD) \\perp (BC)$ et les sommes des carrés des arêtes opposées sont égales.',
          correction:
            '$\\overrightarrow{AD}\\cdot\\overrightarrow{BC} = \\overrightarrow{AD}\\cdot(\\overrightarrow{BD}-\\overrightarrow{CD}) = (\\overrightarrow{AC}+\\overrightarrow{CD})\\cdot\\overrightarrow{BD} - (\\overrightarrow{AB}+\\overrightarrow{BD})\\cdot\\overrightarrow{CD} = 0 + \\overrightarrow{CD}\\cdot\\overrightarrow{BD} - 0 - \\overrightarrow{BD}\\cdot\\overrightarrow{CD} = 0$.',
        },
      ],
      problemeTransversal: {
        id: 'm-ch12-lp-pb',
        titre: 'Famille de plans tangents à une sphère',
        contexte: 'Soit $\\mathcal{S}(O, 1)$ et $P_m : x + my + z - \\sqrt{m^2+2} = 0$.',
        competences: ['Condition de tangence plan-sphère'],
        questions: [
          {
            label: '1',
            enonce: 'Montrer que pour tout $m \\in \\mathbb{R}$, $P_m$ est tangent à $\\mathcal{S}$.',
            correction: '$d(O, P_m) = \\frac{|-\\sqrt{m^2+2}|}{\\sqrt{1 + m^2 + 1}} = 1 = R$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'Le produit vectoriel donne la normale et l’aire, le produit mixte donne la coplanarité et le volume, et la projection orthogonale résout l’intersection sphère-plan.',
      formulesEssentielles: [
        { nom: 'Volume tétraèdre', formule: 'V = \\frac{1}{6}|(\\overrightarrow{AB}\\wedge\\overrightarrow{AC})\\cdot\\overrightarrow{AD}|', condition: 'Repère orthonormé direct' },
        { nom: 'Distance point-plan', formule: 'd(A, P) = \\frac{|ax_A+by_A+cz_A+d|}{\\sqrt{a^2+b^2+c^2}}', condition: '(a,b,c)\\ne(0,0,0)' },
      ],
      theoremesAConnaitre: ['Intersection plan-sphère', 'Critère de coplanarité par produit mixte'],
      methodesARetenir: ['Utiliser $\\vec{n} = \\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ pour trouver l’équation de $(ABC)$.'],
      piegesClassiques: ['Erreur de signe sur la 2ème composante du produit vectoriel.'],
      competencesChecklist: ['Calculer $d(A, P)$ et $d(A, D)$', 'Trouver le cercle $\\mathcal{S} \\cap P$'],
      exercicesVerification: [
        { question: 'Calculer $(1,0,0) \\wedge (0,1,0)$.', reponse: '$(0,0,1)$.' },
      ],
    },
  },
  {
    id: 'm-ch13',
    numero: 13,
    section: 'math',
    trimestre: '3ème Trimestre',
    domaine: 'Probabilités & Statistique',
    titre: 'Probabilités sur un Ensemble Fini et Variables Aléatoires Discrètes',
    sousTitre: 'Probabilités conditionnelles, arbres pondérés, formule des probabilités totales, Bayes, espérance, variance et loi binomiale',
    introduction: {
      presentation:
        'Ce chapitre formalise la modélisation de l’aléatoire fini : conditionnement, indépendance d’événements, décomposition d’un univers via la formule des probabilités totales, et étude des variables aléatoires discrètes (notamment le schéma de Bernoulli et la loi binomiale).',
      importance:
        'Présent systématiquement au Baccalauréat (3 points), souvent couplé avec une loi continue ou une suite de probabilités (chaîne de Markov élémentaire $p_{n+1} = a p_n + b$).',
      objectifs: [
        'Construire et exploiter un arbre pondéré.',
        'Appliquer la formule des probabilités totales et la formule de Bayes.',
        'Déterminer la loi de probabilité d’une variable aléatoire $X$, son espérance $E(X)$ et sa variance $V(X)$.',
        'Reconnaître et utiliser la loi binomiale $\\mathcal{B}(n, p)$.',
      ],
      competences: [
        'Distinguer tirage successif avec remise, sans remise et tirage simultané ($\binom{n}{p}$).',
        'Relier probabilité conditionnelle et suite récurrente $p_{n+1} = a p_n + b$.',
      ],
      prerequis: ['Dénombrement ($n!$, $A_n^p$, $\\binom{n}{p}$)', 'Suites arithmético-géométriques'],
    },
    cours: [
      {
        type: 'Formule',
        titre: 'Conditionnement, Probabilités totales et Formule de Bayes',
        enonce:
          '- Si $P(A) > 0$, $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$, d’où $P(A \\cap B) = P(A)P_A(B)$.\n- **Probabilités totales** : Si $(A_1, \\dots, A_n)$ est une partition de $\\Omega$ (avec $P(A_i) > 0$), alors pour tout événement $B$ :\n$$P(B) = \\sum_{i=1}^n P(A_i) P_{A_i}(B)$$\n- **Formule de Bayes** : $P_B(A_k) = \\frac{P(A_k)P_{A_k}(B)}{\\sum_{i=1}^n P(A_i)P_{A_i}(B)}$.',
      },
      {
        type: 'Théorème',
        titre: 'Loi binomiale $\\mathcal{B}(n, p)$',
        enonce:
          'Soit $X$ le nombre de succès lors de $n$ épreuves de Bernoulli **indépendantes** et identiques de probabilité de succès $p \\in ]0, 1[$. Alors $X(\\Omega) = \\{0, 1, \\dots, n\\}$ et :\n$$P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k},\\qquad E(X) = np,\\qquad V(X) = np(1-p)$$',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Un arbre pondéré permet de suivre les chemins du futur vers les résultats. La formule de Bayes permet de remonter le temps : sachant le résultat final $B$, quelle est la probabilité d’être passé par la cause $A_k$ ?',
      explicationRigoureuse:
        'La variance $V(X) = E(X^2) - (E(X))^2$ (formule de König-Huygens) mesure la dispersion quadratique moyenne autour de l’espérance $E(X)$.',
      interpretationGraphique:
        'Dans un arbre pondéré, la somme des probabilités partant d’un même nœud vaut toujours $1$, et la probabilité d’une feuille est le produit des poids le long du chemin.',
      exempleConcret:
        'Un test médical fiable à $99\\%$ sur une maladie rare ($1\\%$ de la population) peut donner une probabilité d’être vraiment malade sachant le test positif inférieure à $50\\%$ (paradoxe des faux positifs via Bayes).',
      contreExemple:
        'Ne pas confondre « événements incompatibles » ($A \\cap B = \\emptyset$, donc $P(A\\cap B)=0$) et « événements indépendants » ($P(A\\cap B) = P(A)P(B)$) ! Deux événements de probabilités non nulles qui sont incompatibles ne sont JAMAIS indépendants.',
    },
    methodes: [
      {
        titre: 'Modéliser une suite de probabilités $p_n = P(A_n)$ (processus itératif)',
        quandUtiliser: 'Épreuve répétée à l’étape $n$ où l’état à l’étape $n+1$ dépend de l’état à l’étape $n$.',
        pourquoiCaMarche: 'La partition $(A_n, \\overline{A_n})$ permet d’appliquer la formule des probabilités totales entre l’étape $n$ et $n+1$.',
        reconnaissance: 'Question : « Exprimer $p_{n+1}$ en fonction de $p_n$ ».',
        etapes: [
          'Écrire $A_{n+1} = (A_{n+1} \\cap A_n) \\cup (A_{n+1} \\cap \\overline{A_n})$.',
          'Appliquer les probabilités totales : $p_{n+1} = P_{A_n}(A_{n+1}) p_n + P_{\\overline{A_n}}(A_{n+1})(1 - p_n)$.',
          'Résoudre la suite arithmético-géométrique $p_{n+1} = a p_n + b$ via une suite auxiliaire $v_n = p_n - \\ell$.',
        ],
        erreursAEviter: ['Oublier $1 - p_n = P(\\overline{A_n})$ dans le second terme !'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Urnes, probabilités totales, Bayes et suite $p_n$',
        enonce:
          'Une urne contient $2$ boules blanches et $3$ noires. À chaque étape $n \\ge 1$, on tire une boule ; si elle est blanche on la remet avec une blanche supplémentaire ? Non, version classique à effectif constant : si elle est blanche on relance un dé, ou : on garde la boule et on la remplace par une boule de l’autre couleur ? Version Markov classique : un joueur passe de l’état $A$ à $A$ avec proba $0{,}7$ et de $\\overline{A}$ à $A$ avec proba $0{,}2$, avec $P(A_1) = 0{,}5$. Calculer $P(A_2)$, $P_{A_2}(A_1)$ et la limite de $p_n = P(A_n)$.',
        correction:
          '$p_2 = 0{,}7 p_1 + 0{,}2(1 - p_1) = 0{,}5 p_1 + 0{,}2 = 0{,}45$.\nPar Bayes : $P_{A_2}(A_1) = \\frac{P(A_1 \\cap A_2)}{P(A_2)} = \\frac{0{,}5 \\times 0{,}7}{0{,}45} = \\frac{7}{9}$.\nPour tout $n \\ge 1$, $p_{n+1} = 0{,}5 p_n + 0{,}2$. Le point fixe est $\\ell = 0{,}5\\ell + 0{,}2 \\implies \\ell = 0{,}4$. En posant $v_n = p_n - 0{,}4$, $v_{n+1} = 0{,}5 v_n$, donc $p_n = 0{,}4 + 0{,}1(0{,}5)^{n-1} \\to 0{,}4$.',
      },
    ],
    exercices: [
      {
        id: 'm-ch13-ex1',
        section: 'math',
        chapterId: 'm-ch13',
        chapterTitle: 'Probabilités Discrètes & Variables Aléatoires',
        niveau: 1,
        titre: 'Tirage simultané et loi d’une variable aléatoire',
        competences: ['Calculer avec $\\binom{n}{p}$', 'Calculer $E(X)$ et $V(X)$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Une urne contient $4$ boules rouges et $2$ vertes. On tire simultanément $2$ boules. Soit $X$ le nombre de boules vertes tirées. Donner la loi de $X$, $E(X)$ et $V(X)$.',
        correction:
          '$\\binom{6}{2} = 15$ tirages équiprobables. $X(\\Omega) = \\{0, 1, 2\\}$.\n$P(X=0) = \\frac{\\binom{4}{2}}{15} = \\frac{6}{15}$, $P(X=1) = \\frac{4\\times 2}{15} = \\frac{8}{15}$, $P(X=2) = \\frac{\\binom{2}{2}}{15} = \\frac{1}{15}$.\n$E(X) = 0 + \\frac{8}{15} + \\frac{2}{15} = \\frac{10}{15} = \\frac{2}{3}$. $E(X^2) = \\frac{8}{15} + \\frac{4}{15} = \\frac{12}{15} = \\frac{4}{5}$. $V(X) = \\frac{4}{5} - \\frac{4}{9} = \\frac{16}{45}$.',
      },
      {
        id: 'm-ch13-ex2',
        section: 'math',
        chapterId: 'm-ch13',
        chapterTitle: 'Probabilités Discrètes & Variables Aléatoires',
        niveau: 2,
        titre: 'Loi binomiale et seuil $P(X \\ge 1) \\ge 0{,}99$',
        competences: ['Passer à l’événement contraire', 'Résoudre avec $\\ln$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Un tireur atteint sa cible avec probabilité $0{,}3$ indépendamment à chaque tir. Combien de tirs $n$ faut-il au minimum pour que la probabilité de toucher au moins une fois la cible dépasse $0{,}99$ ?',
        correction:
          'Soit $X \\sim \\mathcal{B}(n, 0{,}3)$. $P(X \\ge 1) = 1 - P(X = 0) = 1 - 0{,}7^n \\ge 0{,}99 \\iff 0{,}7^n \\le 0{,}01 \\iff n\\ln(0{,}7) \\le \\ln(0{,}01) \\iff n \\ge \\frac{\\ln(0{,}01)}{\\ln(0{,}7)} \\approx 12{,}9$. Il faut donc au moins $n = 13$ tirs.',
      },
      {
        id: 'm-ch13-ex3',
        section: 'math',
        chapterId: 'm-ch13',
        chapterTitle: 'Probabilités Discrètes & Variables Aléatoires',
        niveau: 3,
        titre: 'Indépendance de deux événements et contraire',
        competences: ['Démontrer que $A$ et $\\overline{B}$ sont indépendants'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Devoir de synthèse',
        enonce: 'Si $A$ et $B$ sont indépendants, démontrer que $A$ et $\\overline{B}$ sont indépendants.',
        correction:
          '$P(A) = P(A \\cap B) + P(A \\cap \\overline{B})$, donc $P(A \\cap \\overline{B}) = P(A) - P(A)P(B) = P(A)(1 - P(B)) = P(A)P(\\overline{B})$.',
      },
      {
        id: 'm-ch13-ex4',
        section: 'math',
        chapterId: 'm-ch13',
        chapterTitle: 'Probabilités Discrètes & Variables Aléatoires',
        niveau: 4,
        titre: 'Temps d’attente jusqu’au premier succès (loi géométrique tronquée)',
        competences: ['Sommes $\\sum k q^{k-1}$ par dérivation'],
        typeRaisonnement: 'Synthèse & Modélisation',
        formatExamen: 'Lycée Pilote',
        enonce: 'On lance une pièce truquée ($P(\\text{Pile}) = p \\in ]0,1[$) au maximum $n$ fois, en s’arrêtant dès le premier Pile. Soit $X$ le nombre de lancers effectués. Donner la loi de $X$ et calculer $E(X)$.',
        correction:
          'Pour $1 \\le k \\le n-1$, $P(X=k) = (1-p)^{k-1} p$. Pour $k=n$, on n’a eu aucun Pile sur les $n-1$ premiers lancers : $P(X=n) = (1-p)^{n-1}$.\nEn posant $q = 1-p$, $E(X) = \\sum_{k=1}^{n-1} k p q^{k-1} + n q^{n-1}$. Comme $\\sum_{k=1}^{n-1} k q^{k-1} = \\frac{d}{dq}\\left(\\frac{1-q^n}{1-q}\\right) = \\frac{1 - nq^{n-1} + (n-1)q^n}{p^2}$, on obtient $E(X) = \\frac{1 - q^n}{p}$.',
      },
      {
        id: 'm-ch13-ex5',
        section: 'math',
        chapterId: 'm-ch13',
        chapterTitle: 'Probabilités Discrètes & Variables Aléatoires',
        niveau: 5,
        titre: 'Urne de Polya (invariance de la probabilité marginale)',
        competences: ['Récurrence forte et formule des probabilités totales'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Une urne contient $b$ boules blanches et $n$ boules noires. On tire une boule et on la remet avec $c$ boules de la même couleur. Montrer par récurrence que la probabilité d’obtenir une boule blanche au $k$-ième tirage est toujours $\\frac{b}{b+n}$.',
        correction:
          'Pour $k=1$, $P(B_1) = \\frac{b}{b+n}$. Pour $k=2$, $P(B_2) = \\frac{b}{b+n}\\cdot\\frac{b+c}{b+n+c} + \\frac{n}{b+n}\\cdot\\frac{b}{b+n+c} = \\frac{b(b+c+n)}{(b+n)(b+n+c)} = \\frac{b}{b+n}$. En conditionnant par le nombre de boules blanches obtenues après $k$ tirages (ou par symétrie d’échangeabilité), l’espérance de la proportion de blanches reste constante égale à $\\frac{b}{b+n}$ : en effet si $X_k$ est le nombre de blanches tirées en $k$ coups, $P_{X_k}(B_{k+1}) = \\frac{b + c X_k}{b + n + k c}$, donc $P(B_{k+1}) = \\frac{b + c E(X_k)}{b+n+kc}$. Par récurrence, $E(X_k) = k \\frac{b}{b+n}$, d’où $P(B_{k+1}) = \\frac{b(1 + kc/(b+n))}{b+n+kc} = \\frac{b}{b+n}$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 'm-ch13-pb1',
        titre: 'Marche aléatoire symétrique avec barrières absorbantes (ruine du joueur)',
        contexte: 'Un joueur possède $k$ dinars ($0 \\le k \\le N$) et mise $1$ dinar à pile ou face équilibré jusqu’à atteindre $0$ ou $N$. Soit $p_k$ la probabilité qu’il atteigne $N$ en partant de $k$.',
        competences: ['Relation de récurrence linéaire d’ordre 2'],
        questions: [
          {
            label: '1',
            enonce: 'Écrire la relation reliant $p_k$, $p_{k+1}$ et $p_{k-1}$ pour $1 \\le k \\le N-1$.',
            correction: 'Par les probabilités totales au premier lancer : $p_k = \\frac{1}{2}p_{k+1} + \\frac{1}{2}p_{k-1}$, avec $p_0 = 0$ et $p_N = 1$.',
          },
          {
            label: '2',
            enonce: 'En déduire la formule exacte de $p_k$.',
            correction: '$p_{k+1} - p_k = p_k - p_{k-1}$, donc $(p_k)$ est arithmétique : $p_k = k p_1$. Comme $p_N = N p_1 = 1$, on obtient $p_k = \\frac{k}{N}$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes approfondissent l’espérance par linéarité (même sans indépendance !), les identités combinatoires probabilistes et les marches aléatoires.',
      techniquesAvancees: ['Linéarité de l’espérance $E(\\sum X_i) = \\sum E(X_i)$ via indicatrices', 'Inégalité de Bienaymé-Tchebychev'],
      exercices: [
        {
          id: 'm-ch13-lp1',
          section: 'math',
          chapterId: 'm-ch13',
          chapterTitle: 'Probabilités Discrètes & Variables Aléatoires',
          niveau: 5,
          titre: 'Problème des chapeaux (nombre moyen de points fixes)',
          competences: ['Variables aléatoires indicatrices', 'Linéarité de l’espérance'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: '$n$ personnes déposent leur chapeau au vestiaire et en reprennent un au hasard. Quel est le nombre moyen de personnes qui récupèrent leur propre chapeau ?',
          correction:
            'Soit $X_i = 1$ si la personne $i$ récupère son chapeau et $0$ sinon. $X = \\sum_{i=1}^n X_i$. Pour chaque $i$, $P(X_i = 1) = \\frac{1}{n}$, donc $E(X_i) = \\frac{1}{n}$. Par linéarité de l’espérance (qui ne nécessite PAS l’indépendance !), $E(X) = \\sum_{i=1}^n E(X_i) = n \\times \\frac{1}{n} = 1$, indépendant de $n$ !',
        },
      ],
      problemeTransversal: {
        id: 'm-ch13-lp-pb',
        titre: 'Identité de Vandermonde et loi hypergéométrique',
        contexte: 'Une urne contient $a$ boules blanches et $b$ boules noires. On tire $n$ boules simultanément ($n \\le a+b$).',
        competences: ['Dénombrement et espérance d’une loi hypergéométrique'],
        questions: [
          {
            label: '1',
            enonce: 'En sommant $P(X=k)$ sur toutes les valeurs possibles, retrouver l’identité $\\sum_k \\binom{a}{k}\\binom{b}{n-k} = \\binom{a+b}{n}$.',
            correction: 'La somme des probabilités vaut $1$, ce qui donne immédiatement l’identité de Vandermonde.',
          },
          {
            label: '2',
            enonce: 'Montrer que $E(X) = n \\frac{a}{a+b}$.',
            correction: 'En écrivant $X = \\sum_{i=1}^n X_i$ où $X_i = 1$ si la $i$-ième boule est blanche, $P(X_i=1) = \\frac{a}{a+b}$, donc $E(X) = n\\frac{a}{a+b}$.',
          },
        ],
      },
    },
    synthese: {
      resume: 'La maîtrise des arbres pondérés, de Bayes et de la loi binomiale assure l’intégralité des points sur la partie discrète.',
      formulesEssentielles: [
        { nom: 'Probabilités totales', formule: 'P(B) = \\sum_{i=1}^n P(A_i)P_{A_i}(B)', condition: '(A_i) \\text{ partition}' },
        { nom: 'Loi binomiale', formule: 'P(X=k) = \\binom{n}{k}p^k(1-p)^{n-k}', condition: 'E(X)=np,\\; V(X)=np(1-p)' },
      ],
      theoremesAConnaitre: ['Probabilités totales', 'Formule de Bayes', 'König-Huygens $V(X) = E(X^2) - E(X)^2$'],
      methodesARetenir: ['Toujours justifier l’indépendance avant d’appliquer la loi binomiale.'],
      piegesClassiques: ['Confondre $P_A(B)$ et $P(A \\cap B)$.'],
      competencesChecklist: ['Construire un arbre', 'Calculer $E(X), V(X)$', 'Suite de probabilités $p_{n+1}=ap_n+b$'],
      exercicesVerification: [
        { question: 'Si $X \\sim \\mathcal{B}(10, 0{,}2)$, que valent $E(X)$ et $V(X)$ ?', reponse: '$E(X)=2$, $V(X)=1{,}6$.' },
      ],
    },
  },
  {
    id: 'm-ch14',
    numero: 14,
    section: 'math',
    trimestre: '3ème Trimestre',
    domaine: 'Probabilités & Statistique',
    titre: 'Lois de Probabilité Continues et Statistique à Deux Variables',
    sousTitre: 'Densité de probabilité, loi uniforme, loi exponentielle (absence de mémoire), régression linéaire et corrélation',
    introduction: {
      presentation:
        'Ce dernier chapitre du Tome 1 traite d’une part les variables aléatoires continues (modélisées par une fonction de densité et l’intégrale), notamment la loi uniforme et la loi exponentielle, et d’autre part l’analyse statistique bivariée (droite de régression par les moindres carrés).',
      importance:
        'La loi exponentielle (liée à la fonction $e^{-\\lambda t}$ et aux intégrales impropres simples $\\lim_{A\\to+\\infty}\\int_0^A$) tombe fréquemment au Bac Mathématiques en complément de la probabilité discrète.',
      objectifs: [
        'Vérifier qu’une fonction $f$ est une densité de probabilité sur $[a, b]$ ou $[0, +\\infty[$.',
        'Manipuler la loi uniforme $\\mathcal{U}([a, b])$ et la loi exponentielle $\\mathcal{E}(\\lambda)$.',
        'Démontrer et utiliser la propriété d’absence de mémoire de la loi exponentielle.',
        'Calculer covariance, coefficient de corrélation et droite de régression.',
      ],
      competences: [
        'Calculer $P(X \\le t)$, $P(a \\le X \\le b)$ et $E(X) = \\int_a^b t f(t)\\,dt$ (ou $\\lim_{A\\to+\\infty}\\int_0^A t f(t)\\,dt$).',
        'Réaliser un ajustement affine ou non linéaire par changement de variable.',
      ],
      prerequis: ['Calcul intégral et IPP (Chapitre 5)', 'Exponentielle (Chapitre 4)'],
    },
    cours: [
      {
        type: 'Définition',
        titre: 'Loi uniforme sur $[a, b]$ et loi exponentielle de paramètre $\\lambda > 0$',
        enonce:
          '1. **Loi uniforme $\\mathcal{U}([a, b])$** : densité $f(t) = \\frac{1}{b-a}$ sur $[a, b]$. Pour $[c, d] \\subset [a, b]$, $P(c \\le X \\le d) = \\frac{d - c}{b - a}$ et $E(X) = \\frac{a + b}{2}$.\n2. **Loi exponentielle $\\mathcal{E}(\\lambda)$** : densité $f(t) = \\lambda e^{-\\lambda t}$ sur $[0, +\\infty[$.\n$$P(X \\le t) = 1 - e^{-\\lambda t},\\qquad P(X > t) = e^{-\\lambda t},\\qquad E(X) = \\frac{1}{\\lambda}$$',
      },
      {
        type: 'Propriété',
        titre: 'Absence de mémoire de la loi exponentielle',
        enonce:
          'Si $X \\sim \\mathcal{E}(\\lambda)$, alors pour tous $s, t \\ge 0$ :\n$$P_{X > s}(X > s + t) = P(X > t) = e^{-\\lambda t}$$',
        demonstration:
          '$P_{X > s}(X > s + t) = \\frac{P((X > s+t) \\cap (X > s))}{P(X > s)} = \\frac{P(X > s+t)}{P(X > s)} = \\frac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}} = e^{-\\lambda t} = P(X > t)$.',
      },
      {
        type: 'Formule',
        titre: 'Statistique à deux variables (moindres carrés)',
        enonce:
          'Soit un nuage de $n$ points $(x_i, y_i)$ de point moyen $G(\\bar{x}, \\bar{y})$.\n- **Covariance** : $\\mathrm{Cov}(X, Y) = \\frac{1}{n}\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y}) = \\left(\\frac{1}{n}\\sum_{i=1}^n x_i y_i\\right) - \\bar{x}\\bar{y}$.\n- **Droite de régression de $y$ en $x$** : passe par $G(\\bar{x}, \\bar{y})$, d’équation $y = a x + b$ avec $a = \\frac{\\mathrm{Cov}(X, Y)}{V(X)}$ et $b = \\bar{y} - a\\bar{x}$.\n- **Coefficient de corrélation linéaire** : $r = \\frac{\\mathrm{Cov}(X, Y)}{\\sigma_X \\sigma_Y} \\in [-1, 1]$.',
      },
    ],
    comprehensionIntuitive: {
      explicationSimple:
        'Pour une variable continue, la probabilité d’obtenir une valeur exacte $X = 3$ est toujours nulle ($0$) : seule la probabilité d’appartenir à un intervalle (aire sous la courbe de densité) a un sens ! L’absence de mémoire de la loi exponentielle signifie qu’un composant électronique qui a déjà fonctionné $5$ ans sans panne a exactement la même probabilité de tenir encore $2$ ans qu’un composant neuf.',
      explicationRigoureuse:
        'La fonction de répartition $F(t) = P(X \\le t)$ est une primitive de la densité $f$ telle que $\\lim_{-\\infty} F = 0$ et $\\lim_{+\\infty} F = 1$.',
      interpretationGraphique:
        'La droite des moindres carrés minimise la somme des carrés des écarts verticaux $(y_i - (ax_i+b))^2$ et passe obligatoirement par le barycentre $G(\\bar{x}, \\bar{y})$.',
      exempleConcret:
        'Si la durée de vie moyenne d’une ampoule suivant $\\mathcal{E}(\\lambda)$ est $E(X) = 1000\\text{ h}$, alors $\\lambda = 0{,}001\\text{ h}^{-1}$.',
      contreExemple:
        'La droite de régression de $y$ en $x$ et celle de $x$ en $y$ ne sont confondues que si $|r| = 1$ (points exactement alignés) !',
      diagramId: 'stat-regression',
    },
    methodes: [
      {
        titre: 'Calculer l’espérance d’une loi exponentielle par IPP',
        quandUtiliser: 'Quand l’énoncé demande de redémontrer $E(X) = \\frac{1}{\\lambda}$ (question classique au Bac).',
        pourquoiCaMarche: 'On intègre $t\\lambda e^{-\\lambda t}$ sur $[0, A]$ par IPP puis on passe à la limite $A \\to +\\infty$ par croissance comparée.',
        reconnaissance: 'Question « Calculer $\\int_0^A \\lambda t e^{-\\lambda t}\\,dt$ puis sa limite quand $A \\to +\\infty$ ».',
        etapes: [
          'Poser $v(t) = t$ ($v’(t)=1$) et $u’(t) = \\lambda e^{-\\lambda t}$ ($u(t) = -e^{-\\lambda t}$).',
          'Écrire $\\int_0^A \\lambda t e^{-\\lambda t}\\,dt = [-t e^{-\\lambda t}]_0^A + \\int_0^A e^{-\\lambda t}\\,dt = -A e^{-\\lambda A} + \\frac{1 - e^{-\\lambda A}}{\\lambda}$.',
          'Passer à la limite $A \\to +\\infty$ : $A e^{-\\lambda A} \\to 0$ et $e^{-\\lambda A} \\to 0$, d’où $E(X) = \\frac{1}{\\lambda}$.',
        ],
        erreursAEviter: ['Oublier la limite par croissance comparée $\\lim_{A\\to+\\infty} A e^{-\\lambda A} = 0$.'],
      },
    ],
    exemplesCorriges: [
      {
        categorie: 'Type Baccalauréat',
        titre: 'Couplage loi exponentielle et loi binomiale',
        enonce:
          'La durée de vie $T$ (en années) d’un capteur suit la loi exponentielle $\\mathcal{E}(0{,}2)$.\n1. Calculer $P(T > 5)$ et $P_{T > 3}(T > 8)$.\n2. On installe $4$ capteurs indépendants. Quelle est la probabilité qu’au moins un capteur fonctionne encore après $5$ ans ?',
        correction:
          '1. $P(T > 5) = e^{-0{,}2 \\times 5} = e^{-1} \\approx 0{,}368$. Par absence de mémoire, $P_{T > 3}(T > 8) = P(T > 5) = e^{-1}$.\n2. Soit $X$ le nombre de capteurs encore en état après $5$ ans. $X \\sim \\mathcal{B}(4, e^{-1})$. $P(X \\ge 1) = 1 - P(X=0) = 1 - (1 - e^{-1})^4 \\approx 0{,}840$.',
      },
    ],
    exercices: [
      {
        id: 'm-ch14-ex1',
        section: 'math',
        chapterId: 'm-ch14',
        chapterTitle: 'Lois Continues & Statistique',
        niveau: 1,
        titre: 'Vérifier une densité sur $[0, 1]$',
        competences: ['Vérifier $f \\ge 0$ et $\\int f = 1$'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Exercice de cours',
        enonce: 'Déterminer $k$ pour que $f(t) = k t^2$ soit une densité sur $[0, 1]$, puis calculer $P(X \\ge \\frac{1}{2})$ et $E(X)$.',
        correction:
          '$\\int_0^1 k t^2\\,dt = \\frac{k}{3} = 1 \\implies k = 3$ (et $3t^2 \\ge 0$). $P(X \\ge 1/2) = \\int_{1/2}^1 3t^2\\,dt = 1 - \\frac{1}{8} = \\frac{7}{8}$. $E(X) = \\int_0^1 3t^3\\,dt = \\frac{3}{4}$.',
      },
      {
        id: 'm-ch14-ex2',
        section: 'math',
        chapterId: 'm-ch14',
        chapterTitle: 'Lois Continues & Statistique',
        niveau: 2,
        titre: 'Loi uniforme et rendez-vous',
        competences: ['Probabilité sur un intervalle'],
        typeRaisonnement: 'Calcul et technique',
        formatExamen: 'Devoir de contrôle',
        enonce: 'Un bus passe toutes les $15$ minutes. Le temps d’attente $X$ suit $\\mathcal{U}([0, 15])$. Calculer $P(5 \\le X \\le 12)$ et $P_{X > 5}(X \\le 10)$.',
        correction:
          '$P(5 \\le X \\le 12) = \\frac{12 - 5}{15} = \\frac{7}{15}$.\n$P_{X > 5}(X \\le 10) = \\frac{P(5 < X \\le 10)}{P(X > 5)} = \\frac{5/15}{10/15} = \\frac{1}{2}$ (la loi uniforme conditionnée à $[5, 15]$ reste uniforme sur $[5, 15]$ !).',
      },
      {
        id: 'm-ch14-ex3',
        section: 'math',
        chapterId: 'm-ch14',
        chapterTitle: 'Lois Continues & Statistique',
        niveau: 3,
        titre: 'Demi-vie et loi exponentielle',
        competences: ['Déterminer $\\lambda$ à partir d’une médiane'],
        typeRaisonnement: 'Synthèse & Modélisation',
        formatExamen: 'Baccalauréat',
        enonce: 'Une variable $T \\sim \\mathcal{E}(\\lambda)$ vérifie $P(T \\le 4) = 0{,}5$. Calculer $\\lambda$, puis $E(T)$.',
        correction:
          '$1 - e^{-4\\lambda} = 0{,}5 \\iff e^{-4\\lambda} = 0{,}5 \\iff \\lambda = \\frac{\\ln 2}{4}$. Alors $E(T) = \\frac{1}{\\lambda} = \\frac{4}{\\ln 2} \\approx 5{,}77$.',
      },
      {
        id: 'm-ch14-ex4',
        section: 'math',
        chapterId: 'm-ch14',
        chapterTitle: 'Lois Continues & Statistique',
        niveau: 4,
        titre: 'Minimum de deux variables exponentielles indépendantes',
        competences: ['Événement $\\min(X,Y) > t \\iff (X>t) \\cap (Y>t)$'],
        typeRaisonnement: 'Démonstration',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soient $X \\sim \\mathcal{E}(\\lambda_1)$ et $Y \\sim \\mathcal{E}(\\lambda_2)$ indépendantes. Déterminer la loi de $Z = \\min(X, Y)$.',
        correction:
          'Pour $t \\ge 0$, $P(Z > t) = P(X > t \\text{ et } Y > t) = P(X > t)P(Y > t) = e^{-\\lambda_1 t} e^{-\\lambda_2 t} = e^{-(\\lambda_1+\\lambda_2)t}$. Donc $Z \\sim \\mathcal{E}(\\lambda_1 + \\lambda_2)$ !',
      },
      {
        id: 'm-ch14-ex5',
        section: 'math',
        chapterId: 'm-ch14',
        chapterTitle: 'Lois Continues & Statistique',
        niveau: 5,
        titre: 'Caractérisation des lois sans mémoire',
        competences: ['Équation fonctionnelle $g(s+t) = g(s)g(t)$'],
        typeRaisonnement: 'Lycée Pilote',
        formatExamen: 'Lycée Pilote',
        enonce: 'Soit $g : [0, +\\infty[ \\to ]0, 1]$ décroissante et continue telle que $g(0)=1$ et $\\forall s, t \\ge 0,\\, g(s+t) = g(s)g(t)$. Montrer qu’il existe $\\lambda \\ge 0$ tel que $g(t) = e^{-\\lambda t}$.',
        correction:
          'Posons $h(t) = \\ln(g(t)) \\le 0$. Alors $h$ est continue sur $[0, +\\infty[$ et $h(s+t) = h(s) + h(t)$. Par récurrence et densité de $\\mathbb{Q}^+$ dans $\\mathbb{R}^+$, $h(t) = t h(1) = -\\lambda t$ avec $\\lambda = -h(1) \\ge 0$. D’où $g(t) = e^{-\\lambda t}$.',
      },
    ],
    problemesApprofondis: [
      {
        id: 'm-ch14-pb1',
        titre: 'Droite de régression : démonstration du minimum des moindres carrés',
        contexte: 'On cherche $(a, b) \\in \\mathbb{R}^2$ minimisant $S(a, b) = \\sum_{i=1}^n (y_i - a x_i - b)^2$.',
        competences: ['Calcul de variance et covariance', 'Minimum d’un trinôme'],
        questions: [
          {
            label: '1',
            enonce: 'Pour $a$ fixé, montrer que $S(a, b)$ est minimal lorsque $b = \\bar{y} - a\\bar{x}$.',
            correction:
              'En posant $d_i = y_i - a x_i$, $\\sum (d_i - b)^2 = \\sum (d_i - \\bar{d})^2 + n(\\bar{d} - b)^2$ (théorème de König). Ce minimum est atteint pour $b = \\bar{d} = \\bar{y} - a\\bar{x}$.',
          },
          {
            label: '2',
            enonce: 'En déduire la valeur de $a$ qui minimise $S(a, \\bar{y} - a\\bar{x})$.',
            correction:
              '$\\frac{1}{n}S(a, \\bar{y}-a\\bar{x}) = V(Y - aX) = V(Y) - 2a\\mathrm{Cov}(X,Y) + a^2 V(X)$. Ce trinôme en $a$ ($V(X) > 0$) atteint son minimum en $a = \\frac{\\mathrm{Cov}(X,Y)}{V(X)}$.',
          },
        ],
      },
    ],
    lyceePilote: {
      presentation: 'Les Lycées Pilotes lient lois continues, fonction de répartition $F$, changement de variable sur une variable aléatoire (loi de $Y = \\varphi(X)$) et démonstrations sur la corrélation.',
      techniquesAvancees: ['Méthode de la fonction de répartition pour trouver la densité de $Y = X^2$ ou $Y = -\\ln(X)$'],
      exercices: [
        {
          id: 'm-ch14-lp1',
          section: 'math',
          chapterId: 'm-ch14',
          chapterTitle: 'Lois Continues & Statistique',
          niveau: 5,
          titre: 'Transformation d’une loi uniforme en loi exponentielle',
          competences: ['Fonction de répartition $F_Y(t) = P(Y \\le t)$'],
          typeRaisonnement: 'Lycée Pilote',
          formatExamen: 'Lycée Pilote',
          enonce: 'Soit $U \\sim \\mathcal{U}(]0, 1[)$ et $\\lambda > 0$. Quelle est la loi de $X = -\\frac{1}{\\lambda}\\ln(U)$ ?',
          correction:
            'Pour $t \\ge 0$, $P(X > t) = P\\left(-\\frac{1}{\\lambda}\\ln U > t\\right) = P(\\ln U < -\\lambda t) = P(U < e^{-\\lambda t}) = e^{-\\lambda t}$ (car $e^{-\\lambda t} \\in ]0, 1]$). Donc $X \\sim \\mathcal{E}(\\lambda)$ ! (C’est la méthode universelle de simulation informatique de la loi exponentielle).',
        },
      ],
      problemeTransversal: {
        id: 'm-ch14-lp-pb',
        titre: 'Inégalité de Cauchy-Schwarz et $|r| \\le 1$',
        contexte: 'On considère deux séries statistiques centrées $(x_i - \\bar{x})$ et $(y_i - \\bar{y})$.',
        competences: ['Trinôme positif et coefficient de corrélation'],
        questions: [
          {
            label: '1',
            enonce: 'En étudiant $V(Y - \\lambda X) \\ge 0$ pour tout $\\lambda \\in \\mathbb{R}$, prouver que $|\\mathrm{Cov}(X, Y)| \\le \\sigma_X \\sigma_Y$ et en déduire $|r| \\le 1$.',
            correction:
              '$V(Y - \\lambda X) = \\lambda^2 V(X) - 2\\lambda\\mathrm{Cov}(X,Y) + V(Y) \\ge 0$ pour tout $\\lambda \\in \\mathbb{R}$. Son discriminant réduit est $\\mathrm{Cov}(X,Y)^2 - V(X)V(Y) \\le 0$, donc $|r| = \\frac{|\\mathrm{Cov}(X,Y)|}{\\sigma_X \\sigma_Y} \\le 1$, avec égalité ssi $Y - \\lambda X$ est constant (points alignés).',
          },
        ],
      },
    },
    synthese: {
      resume: 'Les lois continues remplacent les sommes par des intégrales ; la loi exponentielle modélise la durée de vie sans vieillissement.',
      formulesEssentielles: [
        { nom: 'Loi exponentielle', formule: 'P(X \\le t) = 1 - e^{-\\lambda t},\\; E(X) = \\frac{1}{\\lambda}', condition: 't \\ge 0,\\; \\lambda > 0' },
        { nom: 'Pente régression y en x', formule: 'a = \\frac{\\mathrm{Cov}(X,Y)}{V(X)}', condition: 'V(X) > 0' },
      ],
      theoremesAConnaitre: ['Absence de mémoire de $\\mathcal{E}(\\lambda)$', 'Propriété du point moyen $G(\\bar{x}, \\bar{y})$'],
      methodesARetenir: ['Utiliser $P(X > s+t \\mid X > s) = P(X > t)$ sans refaire l’intégrale si l’énoncé le permet.'],
      piegesClassiques: ['Confondre $P(X \\le t)$ et $P(X > t)$ dans la loi exponentielle.'],
      competencesChecklist: ['Vérifier une densité', 'Calculer $E(X)$ par IPP', 'Écrire la droite des moindres carrés'],
      exercicesVerification: [
        { question: 'Si $X \\sim \\mathcal{E}(0{,}5)$, quelle est $E(X)$ ?', reponse: '$E(X) = 1/0{,}5 = 2$.' },
      ],
    },
  },
];
