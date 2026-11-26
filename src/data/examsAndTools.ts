import {
  CommonErrorItem,
  DeepProblem,
  FormulaGroup,
  MockExam,
  RevisionSheet,
} from '../types/mathBook';

export const MOCK_EXAMS: MockExam[] = [
  {
    id: 'exam-math-1',
    section: 'math',
    titre: 'Sujet Blanc N° 1 — Section Mathématiques',
    sousTitre: 'Épreuve complète type Session Principale (Arithmétique, Espace, Complexes & Similitudes, Analyse & Intégrales)',
    duree: '4 heures',
    coefficient: 4,
    baremeTotal: 20,
    consignes: [
      'La qualité de la rédaction, la clarté des justifications et la vérification explicite des hypothèses des théorèmes entrent pour une part importante dans l’appréciation de la copie.',
      'Les 4 exercices sont indépendants.',
    ],
    exercices: [
      {
        numero: 1,
        titre: 'Arithmétique dans ℤ — Congruences, Bézout et Fermat',
        bareme: 4,
        theme: 'Arithmétique',
        enonce:
          '1. Résoudre dans $\\mathbb{Z} \\times \\mathbb{Z}$ l’équation $(E) : 17x - 12y = 3$.\n2. Soit $n \\in \\mathbb{N}$. Déterminer le reste de $5^n$ modulo $11$ suivant les valeurs de $n$.\n3. Déterminer les entiers naturels $n$ tels que $5^n + 17n \\equiv 0\\,[11]$.\n4. En utilisant le Petit Théorème de Fermat, montrer que pour tout entier $a$ non divisible par $11$, $a^{10} - 1$ est divisible par $11$.',
        indications: 'Pour la question 1, remarquer que $(x_0, y_0) = (3, 4)$ est solution particulière ($51 - 48 = 3$). Pour la question 3, utiliser le cycle modulo $5$ de $5^n$ et le cycle modulo $11$ de $n$.',
        baremeDetaille: [
          'Q1 : 1,25 pt (PGCD + solution particulière : 0,5 pt ; Gauss + réciproque : 0,75 pt)',
          'Q2 : 1 pt (5⁵ ≡ 1 [11] et disjonction mod 5)',
          'Q3 : 1 pt (résolution du système mod 5 et mod 11)',
          'Q4 : 0,75 pt (application directe de Fermat avec vérification de p=11 premier)',
        ],
        correction:
          '1. $17 \\wedge 12 = 1$. Le couple $(3, 4)$ vérifie $17(3) - 12(4) = 51 - 48 = 3$.\nAinsi $(E) \\iff 17(x - 3) = 12(y - 4)$. Comme $17 \\wedge 12 = 1$, par le théorème de Gauss, $12 \\mid (x - 3)$, donc $x = 12k + 3$ ($k \\in \\mathbb{Z}$), puis $y = 17k + 4$. Réciproquement $17(12k+3) - 12(17k+4) = 3$.\n$S = \\{(12k + 3,\\, 17k + 4) \\mid k \\in \\mathbb{Z}\\}$.\n2. $5^0 \\equiv 1$, $5^1 \\equiv 5$, $5^2 = 25 \\equiv 3$, $5^3 \\equiv 15 \\equiv 4$, $5^4 \\equiv 20 \\equiv 9$, $5^5 \\equiv 45 \\equiv 1\\,[11]$.\nLe cycle est de période $5$ : pour $n = 5q + r$ ($r \\in \\{0,1,2,3,4\\}$), les restes sont respectivement $1, 5, 3, 4, 9$.\n3. $17 \\equiv 6\\,[11]$. On cherche $5^n + 6n \\equiv 0\\,[11] \\iff 6n \\equiv -5^n\\,[11]$. En multipliant par $2$ ($2\\times 6 = 12 \\equiv 1\\,[11]$), $n \\equiv -2 \\cdot 5^n\\,[11]$.\n- Si $n \\equiv 0\\,[5]$ : $n \\equiv -2\\cdot 1 \\equiv 9\\,[11]$. Par chinois ($n=5q$ et $5q \\equiv 9 \\equiv 20\\,[11] \\implies q \\equiv 4\\,[11]$), $n = 55k + 20$.\n- Si $n \\equiv 1\\,[5]$ : $n \\equiv -10 \\equiv 1\\,[11] \\implies n = 55k + 1$.\n- Si $n \\equiv 2\\,[5]$ : $n \\equiv -6 \\equiv 5\\,[11] \\implies n = 55k + 27$.\n- Si $n \\equiv 3\\,[5]$ : $n \\equiv -8 \\equiv 3\\,[11] \\implies n = 55k + 3$.\n- Si $n \\equiv 4\\,[5]$ : $n \\equiv -18 \\equiv 4\\,[11] \\implies n = 55k + 4$.\n4. $11$ est premier et $11 \\nmid a$, donc par le Petit Théorème de Fermat, $a^{10} \\equiv 1\\,[11]$, soit $11 \\mid (a^{10} - 1)$.',
        analysePedagogique:
          'Exercice typique de début d’épreuve Bac Math : la Q3 teste la capacité à inverser $6$ modulo $11$ et à croiser deux congruences de modules premiers entre eux ($5$ et $11$).',
      },
      {
        numero: 2,
        titre: 'Nombres Complexes et Similitude Plane',
        bareme: 5,
        theme: 'Complexes & Similitudes',
        enonce:
          'Dans le plan complexe rapporté à un repère orthonormé direct $(O, \\vec{u}, \\vec{v})$, on considère les points $A(1+i)$, $B(3-i)$ et $C(2+2i)$.\n1. Résoudre dans $\\mathbb{C}$ : $z^2 - 4z + 4 + 2i = 0$.\n2. Placer $A(1+i)$, $B(3-i)$ et $C(2+2i)$, puis calculer $\\frac{z_C - z_A}{z_B - z_A}$ et en déduire la nature du triangle $ABC$.\n3. Soit $S$ la similitude directe envoyant $A$ sur $B$ et $C$ sur $A$. Déterminer son écriture complexe et ses éléments caractéristiques.',
        indications: 'Pour Q1, $\\Delta = 16 - 4(4+2i) = -8i$. Trouver $\\delta$ tel que $\\delta^2 = -8i = 8e^{-i\\pi/2}$.',
        baremeDetaille: [
          'Q1 : 1,5 pt (discriminant et racines carrées)',
          'Q2 : 1,5 pt (quotient complexe et interprétation)',
          'Q3 : 2 pts (calcul de a, b, rapport, angle, centre)',
        ],
        correction:
          '1. $\\Delta = (-4)^2 - 4(4+2i) = -8i$. Comme $-8i = 8e^{-i\\pi/2}$, une racine carrée est $\\delta = 2\\sqrt{2}e^{-i\\pi/4} = 2 - 2i$. (Vérification : $(2-2i)^2 = 4 - 8i - 4 = -8i$). Les racines sont $z_1 = \\frac{4 + 2 - 2i}{2} = 3 - i$ et $z_2 = \\frac{4 - 2 + 2i}{2} = 1 + i$.\n2. $\\frac{z_C - z_A}{z_B - z_A} = \\frac{1 + i}{2 - 2i} = \\frac{1+i}{2(1-i)} = \\frac{(1+i)^2}{4} = \\frac{2i}{4} = \\frac{i}{2}$.\nComme ce quotient appartient à $i\\mathbb{R}^*$, le triangle $ABC$ est **rectangle en $A$** avec $AC = \\frac{1}{2}AB$.\n3. $z’ = az + b$ avec $a = \\frac{z_A - z_B}{z_C - z_A} = \\frac{-(2-2i)}{1+i} = -\\frac{2}{i} = 2i$.\n$b = z_B - 2i z_A = (3 - i) - 2i(1+i) = 3 - i - 2i + 2 = 5 - 3i$.\nAinsi $z’ = 2i z + 5 - 3i$. Rapport $k = |2i| = 2$, angle $\\theta = \\frac{\\pi}{2}$, centre $\\omega = \\frac{5 - 3i}{1 - 2i} = \\frac{(5-3i)(1+2i)}{5} = \\frac{11 + 7i}{5}$.',
        analysePedagogique:
          'Enchaînement classique : racines d’équation $\\to$ triangle rectangle $\\to$ similitude directe. L’élève doit manipuler avec assurance le passage forme algébrique / exponentielle pour $\\Delta = -8i$.',
      },
      {
        numero: 3,
        titre: 'Géométrie dans l’Espace et Probabilités',
        bareme: 4,
        theme: 'Espace & Probabilités',
        enonce:
          'L’espace est rapporté à un repère orthonormé direct $(O, \\vec{i}, \\vec{j}, \\vec{k})$.\n1. On donne $A(1, 0, 1)$, $B(2, 1, 2)$, $C(0, 2, 1)$. Déterminer une équation du plan $P = (ABC)$.\n2. Soit $\\mathcal{S}$ la sphère de centre $\\Omega(2, 2, 0)$ et de rayon $R = 3$. Montrer que $P \\cap \\mathcal{S}$ est un cercle dont on déterminera le centre $H$ et le rayon $r$.\n3. Une urne contient $3$ boules blanches et $2$ noires. On tire $3$ boules simultanément. Soit $X$ le nombre de boules blanches obtenues. Déterminer la loi de $X$ et $E(X)$.',
        indications: 'Pour Q1, calculer $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$. Pour Q3, il y a $\\binom{5}{3} = 10$ tirages.',
        baremeDetaille: ['Q1 : 1,25 pt', 'Q2 : 1,5 pt', 'Q3 : 1,25 pt'],
        correction:
          '1. $\\overrightarrow{AB}(1, 1, 1)$ et $\\overrightarrow{AC}(-1, 2, 0)$. $\\overrightarrow{AB} \\wedge \\overrightarrow{AC} = (-2, -1, 3)$. Donc $P : 2x + y - 3z + d = 0$. Avec $A(1,0,1) \\in P$, $2 - 3 + d = 0 \\implies d = 1$. Soit $P : 2x + y - 3z + 1 = 0$.\n2. $h = d(\\Omega, P) = \\frac{|4 + 2 - 0 + 1|}{\\sqrt{4+1+9}} = \\frac{7}{\\sqrt{14}} = \\frac{\\sqrt{14}}{2} < 3$ (car $14/4 = 3{,}5 < 9$). Donc $P \\cap \\mathcal{S}$ est un cercle de rayon $r = \\sqrt{9 - 3{,}5} = \\sqrt{\\frac{11}{2}}$.\n$H = (2+2t, 2+t, -3t) \\in P \\implies 2(2+2t) + (2+t) - 3(-3t) + 1 = 0 \\implies 14t + 7 = 0 \\implies t = -\\frac{1}{2}$, donc $H(1, \\frac{3}{2}, \\frac{3}{2})$.\n3. $X(\\Omega) = \\{1, 2, 3\\}$. $P(X=1) = \\frac{3 \\times \\binom{2}{2}}{10} = \\frac{3}{10}$, $P(X=2) = \\frac{\\binom{3}{2} \\times 2}{10} = \\frac{6}{10}$, $P(X=3) = \\frac{1}{10}$. $E(X) = \\frac{3 + 12 + 3}{10} = 1{,}8$.',
        analysePedagogique:
          'Exercice de consolidation évaluant la fiabilité des calculs vectoriels et du dénombrement simultané.',
      },
      {
        numero: 4,
        titre: 'Problème d’Analyse — Fonction mixte $\\ln$, Bijection, Suites et Intégrales',
        bareme: 7,
        theme: 'Analyse complète',
        enonce:
          'Soit $f$ définie sur $]0, +\\infty[$ par $f(x) = x - 1 - \\frac{\\ln x}{x}$.\n**Partie A** :\n1. Étudier les variations de $g(x) = x^2 - 1 + \\ln x$ sur $]0, +\\infty[$, calculer $g(1)$ et en déduire le signe de $g(x)$.\n2. Calculer les limites de $f$ en $0^+$ et $+\\infty$, et montrer que $\\Delta : y = x - 1$ est asymptote à $\\mathcal{C}_f$ en $+\\infty$.\n3. Montrer que $f’(x) = \\frac{g(x)}{x^2}$ et dresser le tableau de variation de $f$.\n**Partie B** :\n4. Montrer que $f$ réalise une bijection de $[1, +\\infty[$ sur $[0, +\\infty[$.\n5. On définit la suite $(u_n)$ par $u_0 = 2$ et $\\forall n \\in \\mathbb{N},\\, u_{n+1} = u_n - \\frac{\\ln u_n}{u_n}$. Montrer que $\\forall n \\in \\mathbb{N},\\, 1 \\le u_{n+1} \\le u_n \\le 2$, puis déterminer $\\lim_{n\\to+\\infty} u_n$.\n**Partie C** :\n6. Calculer l’aire $\\mathcal{A}$ comprise entre $\\mathcal{C}_f$, $\\Delta$, $x=1$ et $x=e$.',
        indications: 'Pour Q5, étudier $\\varphi(x) = x - \\frac{\\ln x}{x}$ sur $[1, 2]$. Pour Q6, reconnaître $\\frac{\\ln x}{x} = u’(x) u(x)$ !',
        baremeDetaille: [
          'Partie A : 3 pts (signe de g : 1 pt ; limites/asymptote : 1 pt ; variations : 1 pt)',
          'Partie B : 2,5 pts (bijection : 0,75 pt ; récurrence/monotonie/limite : 1,75 pt)',
          'Partie C : 1,5 pt (calcul de l’intégrale exacte)',
        ],
        correction:
          '1. $g’(x) = 2x + \\frac{1}{x} > 0$ sur $]0, +\\infty[$, donc $g$ est strictement croissante. Comme $g(1) = 0$, $g(x) < 0$ sur $]0, 1[$ et $g(x) > 0$ sur $]1, +\\infty[$.\n2. En $0^+$, $-\\frac{\\ln x}{x} \\to +\\infty \\implies \\lim_{0^+} f = +\\infty$. En $+\\infty$, $\\frac{\\ln x}{x} \\to 0 \\implies \\lim_{+\\infty} f = +\\infty$ et $f(x) - (x - 1) = -\\frac{\\ln x}{x} \\to 0$ : $\\Delta : y = x - 1$ est asymptote oblique.\n3. $f’(x) = 1 - \\frac{1 - \\ln x}{x^2} = \\frac{x^2 - 1 + \\ln x}{x^2} = \\frac{g(x)}{x^2}$. Donc $f$ décroît sur $]0, 1]$ et croît sur $[1, +\\infty[$, avec minimum $f(1) = 0$.\n4. Sur $[1, +\\infty[$, $f$ est continue et strictement croissante, avec $f(1)=0$ et $\\lim_{+\\infty} f = +\\infty$, donc $f$ est bijective de $[1, +\\infty[$ sur $[0, +\\infty[$.\n5. $\\varphi(x) = x - \\frac{\\ln x}{x}$ a pour dérivée $\\varphi’(x) = \\frac{x^2 - 1 + \\ln x}{x^2} = \\frac{g(x)}{x^2} > 0$ sur $]1, +\\infty[$ (et $\\varphi’(1)=0$). Donc $\\varphi$ est croissante sur $[1, 2]$, avec $\\varphi(1)=1$ et $\\varphi(2) = 2 - \\frac{\\ln 2}{2} < 2$. Par récurrence, $1 \\le u_n \\le 2$. Comme $u_n \\ge 1$, $\\ln u_n \\ge 0$, donc $u_{n+1} - u_n = -\\frac{\\ln u_n}{u_n} \\le 0$ : $(u_n)$ est décroissante et minorée par $1$. Elle converge vers $\\ell \\in [1, 2]$ vérifiant $\\ell = \\ell - \\frac{\\ln \\ell}{\\ell} \\implies \\ln \\ell = 0 \\implies \\ell = 1$.\n6. Sur $[1, e]$, $\\frac{\\ln x}{x} \\ge 0$, donc $\\mathcal{C}_f$ est sous $\\Delta$. $\\mathcal{A} = \\int_1^e ((x-1) - f(x))\\,dx = \\int_1^e \\frac{\\ln x}{x}\\,dx = \\left[\\frac{(\\ln x)^2}{2}\\right]_1^e = \\frac{1}{2}\\text{ u.a.}$',
        analysePedagogique:
          'Problème complet très représentatif du Bac Mathématiques : la continuité entre la fonction $f$, la suite $\\varphi(u_n)$ et l’intégrale finale $\\int \\frac{\\ln x}{x}\\,dx$ demande une lecture stratégique.',
      },
    ],
  },
  {
    id: 'exam-math-2',
    section: 'math',
    titre: 'Sujet Blanc N° 2 — Section Mathématiques (Niveau Approfondi)',
    sousTitre: 'Isométries du plan, Coniques, Équation différentielle & Probabilités continues',
    duree: '4 heures',
    coefficient: 4,
    baremeTotal: 20,
    consignes: [
      'Ce second sujet blanc couvre les chapitres complémentaires (Isométries, Coniques, Équations différentielles, Loi exponentielle et Suites d’intégrales).',
    ],
    exercices: [
      {
        numero: 1,
        titre: 'Isométries du plan et symétrie glissante',
        bareme: 4.5,
        theme: 'Isométries',
        enonce:
          'Soit $ABCD$ un rectangle direct tel que $AB = 2 AD$ et $I, J$ les milieux respectifs de $[AB]$ et $[CD]$.\n1. Montrer qu’il existe un unique antidéplacement $f$ tel que $f(A) = J$ et $f(D) = C$.\n2. Montrer que $f$ est une symétrie glissante et préciser son axe et son vecteur.\n3. Caractériser $g = f \\circ S_{(AD)}$.',
        indications: 'Pour Q1, comparer les longueurs $AD$ et $JC$. Pour Q2, déterminer les milieux de $[A, J]$ et $[D, C]$.',
        baremeDetaille: ['Q1 : 1 pt', 'Q2 : 2 pts', 'Q3 : 1,5 pt'],
        correction:
          '1. Dans le rectangle $ABCD$, $AIJD$ et $IBCJ$ sont des carrés de côté $a = AD$, donc $JC = a = AD$ et $A \\ne D$. Il existe donc un unique antidéplacement $f$ tel que $f(A) = J$ et $f(D) = C$.\n2. Introduisons un repère orthonormé direct d’origine $A$ avec $\\overrightarrow{AI} = a\\vec{i}$ et $\\overrightarrow{AD} = a\\vec{j}$ : $A(0,0)$, $I(a,0)$, $B(2a,0)$, $C(2a,a)$, $J(a,a)$, $D(0,a)$.\nLe milieu de $[A, J]$ est $M(\\frac{a}{2}, \\frac{a}{2})$ et le milieu de $[D, C]$ est $J(a, a)$. L’axe $\\Delta$ d’une éventuelle symétrie glissante passe par ces deux milieux : c’est la droite $(MJ)$ d’équation $y = x$.\nComme $A \\notin \\Delta$? Rectifions : $M(\\frac{a}{2}, \\frac{a}{2})$ et $J(a,a)$ sont bien sur la droite $y = x$, ainsi que $A(0,0)$ ! Puisque $f(A) = J \\ne A$ et $A \\in (MJ)$, $f$ n’admet aucun point invariant (sinon ce serait une réflexion et $f(A)=A$ ou $(MJ)$ serait médiatrice de $[AJ]$, ce qui est faux car $(AJ)$ est portée par $(MJ)$). Donc $f$ est une symétrie glissante d’axe $(MJ)$ et de vecteur $\\vec{u} = \\overrightarrow{AJ}$. Vérifions : $t_{\\overrightarrow{AJ}} \\circ S_{(MJ)}(0,0) = J$ et $t_{\\overrightarrow{AJ}} \\circ S_{(MJ)}(0,a) = t_{(a,a)}(a,0) = (2a,a) = C$.\n3. $g = f \\circ S_{(AD)} = t_{\\overrightarrow{AJ}} \\circ S_{(MJ)} \\circ S_{(AD)}$. Les droites $(MJ)$ ($y=x$) et $(AD)$ ($x=0$) se coupent en $A$ avec un angle orienté de $-\\frac{\\pi}{4}$, donc $S_{(MJ)} \\circ S_{(AD)} = R(A, -\\frac{\\pi}{2})$. Ainsi $g$ est une rotation d’angle $-\\frac{\\pi}{2}$. En cherchant son point fixe, ou en remarquant que $g(I) = f(S_{(AD)}(I)) = ?$ Plus directement, en complexes ou coordonnées : $R(I, -\\pi/2)$ envoie $A$ sur $J$ et $D$ sur $C$, et $g(A) = f(A) = J$, $g(D) = f(D) = C$. Donc $g = R\\left(I, -\\frac{\\pi}{2}\\right)$.',
        analysePedagogique:
          'Prendre soin de vérifier géométriquement les longueurs et orientations avant de décomposer.',
      },
      {
        numero: 2,
        titre: 'Conique — Ellipse et Tangente',
        bareme: 4,
        theme: 'Coniques',
        enonce:
          'On considère la courbe $(\\Gamma)$ d’équation $9x^2 + 25y^2 - 18x + 100y - 116 = 0$.\n1. Montrer que $(\\Gamma)$ est une ellipse dont on précisera le centre $\\Omega$, les paramètres $a, b, c$, l’excentricité $e$, les foyers et les directrices.\n2. Écrire l’équation de la tangente à $(\\Gamma)$ au point $M_0(1, 1)$ après avoir vérifié que $M_0 \\in (\\Gamma)$.',
        indications: 'Compléter les carrés en $(x-1)^2$ et $(y+2)^2$.',
        baremeDetaille: ['Q1 : 3 pts', 'Q2 : 1 pt'],
        correction:
          '1. $9(x^2 - 2x) + 25(y^2 + 4y) = 116 \\iff 9(x-1)^2 + 25(y+2)^2 = 116 + 9 + 100 = 225$.\nEn divisant par $225$ : $\\frac{(x-1)^2}{25} + \\frac{(y+2)^2}{9} = 1$.\nEllipse de centre $\\Omega(1, -2)$, $a=5, b=3, c=\\sqrt{25-9}=4$, $e = \\frac{4}{5}$. Foyers $F(5, -2)$ et $F’(-3, -2)$. Directrices $x = 1 \\pm \\frac{25}{4}$ ($x = \\frac{29}{4}$ et $x = -\\frac{21}{4}$).\n2. Pour $M_0(1, 1)$ : $\\frac{0}{25} + \\frac{9}{9} = 1$, donc $M_0 \\in (\\Gamma)$. C’est un sommet du petit axe ($X_0 = 0, Y_0 = 3$), donc la tangente est horizontale d’équation $y = 1$.',
        analysePedagogique:
          'Exercice classique de maîtrise technique des coniques décentrées.',
      },
      {
        numero: 3,
        titre: 'Équation différentielle et Loi exponentielle',
        bareme: 4,
        theme: 'Éq. Diff. & Probabilités',
        enonce:
          '1. Résoudre l’équation différentielle $(E) : y’ + 0{,}25 y = 0$ avec $y(0) = 1$.\n2. Soit $T$ la durée de vie (en heures) d’un composant suivant la loi exponentielle de paramètre $\\lambda = 0{,}25$. Calculer $P(T \\le 4)$, $P_{T > 2}(T > 6)$ et $E(T)$.',
        indications: 'Remarquer que $y(t) = P(T > t)$.',
        baremeDetaille: ['Q1 : 1,5 pt', 'Q2 : 2,5 pts'],
        correction:
          '1. $y(t) = e^{-0{,}25 t}$.\n2. $P(T \\le 4) = 1 - e^{-1} \\approx 0{,}632$. Par absence de mémoire, $P_{T>2}(T>6) = P(T>4) = e^{-1} \\approx 0{,}368$. $E(T) = \\frac{1}{0{,}25} = 4\\text{ h}$.',
        analysePedagogique:
          'Met en évidence le lien naturel entre l’équation de décroissance $y’ = -\\lambda y$ et la fonction de survie $P(T > t) = e^{-\\lambda t}$.',
      },
      {
        numero: 4,
        titre: 'Analyse : Exponentielle, Suite d’intégrales et Théorème des accroissements finis',
        bareme: 7.5,
        theme: 'Analyse & Suites d’intégrales',
        enonce:
          'Soit $f(x) = \\frac{e^x}{e^x + 1}$ sur $\\mathbb{R}$, et $I_n = \\int_0^1 (f(x))^n\\,dx$ pour $n \\ge 1$.\n1. Étudier les variations de $f$, ses limites en $\\pm\\infty$, et montrer que $\\Omega(0, \\frac{1}{2})$ est centre de symétrie de $\\mathcal{C}_f$.\n2. Calculer $I_1$.\n3. Montrer que $(I_n)$ est décroissante et converge vers $0$ (en encadrant $f(x)$ sur $[0, 1]$).\n4. Montrer que l’équation $f(x) = x$ admet une unique solution $\\alpha \\in ]0, 1[$, et en utilisant le TAF montrer que $|f(x) - f(y)| \\le \\frac{1}{4}|x - y|$ sur $\\mathbb{R}$.',
        indications: 'Pour Q1, calculer $f(x) + f(-x)$. Pour Q4, majorer $f’(x) = \\frac{e^x}{(e^x+1)^2}$ via $(e^x - 1)^2 \\ge 0$.',
        baremeDetaille: ['Q1 : 2 pts', 'Q2 : 1,25 pt', 'Q3 : 2 pts', 'Q4 : 2,25 pts'],
        correction:
          '1. $f’(x) = \\frac{e^x}{(e^x+1)^2} > 0$ : strictement croissante de $0$ (en $-\\infty$) à $1$ (en $+\\infty$). $f(x) + f(-x) = \\frac{e^x}{e^x+1} + \\frac{e^{-x}}{e^{-x}+1} = \\frac{e^x}{e^x+1} + \\frac{1}{1+e^x} = 1 = 2(\\frac{1}{2})$, donc $\\Omega(0, 1/2)$ est centre de symétrie.\n2. $I_1 = \\int_0^1 \\frac{e^x}{e^x+1}\\,dx = [\\ln(e^x+1)]_0^1 = \\ln\\left(\\frac{e+1}{2}\\right)$.\n3. Pour $x \\in [0, 1]$, $0 < f(x) \\le f(1) = \\frac{e}{e+1} < 1$. Donc $f(x)^{n+1} \\le f(x)^n \\implies I_{n+1} \\le I_n$ (décroissante), et $0 \\le I_n \\le \\left(\\frac{e}{e+1}\\right)^n \\to 0$ car $0 < \\frac{e}{e+1} < 1$.\n4. $h(x) = f(x) - x$. Comme $(e^x - 1)^2 \\ge 0 \\iff e^{2x} + 2e^x + 1 \\ge 4e^x \\iff \\frac{e^x}{(e^x+1)^2} \\le \\frac{1}{4}$, on a $0 < f’(x) \\le \\frac{1}{4}$ sur $\\mathbb{R}$. Ainsi $h’(x) = f’(x) - 1 \\le -\\frac{3}{4} < 0$ : $h$ est strictement décroissante sur $[0, 1]$, $h(0)=1/2 > 0$, $h(1) = \\frac{e}{e+1} - 1 < 0$, d’où l’unicité de $\\alpha$. Par l’IAF, $|f(x) - f(y)| \\le \\frac{1}{4}|x - y|$.',
        analysePedagogique:
          'Synthèse exemplaire du programme Bac Mathématiques reliant symétrie centrale, intégrale, suite majorée par suite géométrique et IAF.',
      },
    ],
  },
  {
    id: 'exam-sc-1',
    section: 'sciences',
    titre: 'Sujet Blanc N° 1 — Section Sciences Expérimentales',
    sousTitre: 'Épreuve complète 3h (Statistique, Complexes, Espace, Analyse $\\ln$/Intégrale & Suite)',
    duree: '3 heures',
    coefficient: 3,
    baremeTotal: 20,
    consignes: [
      'L’épreuve comporte 4 exercices couvrant l’intégralité des domaines de la Section Sciences Expérimentales.',
      'Soigner la justification des théorèmes d’analyse et les unités dans les calculs d’aires.',
    ],
    exercices: [
      {
        numero: 1,
        titre: 'Statistique à deux variables — Ajustement exponentiel',
        bareme: 3.5,
        theme: 'Statistique',
        enonce:
          'On mesure le nombre $y_i$ (en milliers) de bactéries après $x_i$ heures : $(0, 2{,}0)$, $(1, 3{,}0)$, $(2, 4{,}5)$, $(3, 6{,}7)$, $(4, 10{,}0)$.\n1. On pose $z_i = \\ln(y_i)$. Calculer $\\bar{x}$ et $\\bar{z}$ (arrondir $z_i$ à $10^{-2}$ près : $0{,}69 ; 1{,}10 ; 1{,}50 ; 1{,}90 ; 2{,}30$).\n2. Donner l’équation de la droite de régression de $z$ en $x$ et le coefficient de corrélation $r(X, Z)$.\n3. En déduire une expression de $y$ en fonction de $x$ et estimer la population à $x = 6\\text{ h}$.',
        indications: 'Remarquer que les $z_i$ augmentent de façon quasi-constante de $+0{,}40$ par heure !',
        baremeDetaille: ['Q1 : 1 pt', 'Q2 : 1,5 pt', 'Q3 : 1 pt'],
        correction:
          '1. $\\bar{x} = 2$. $\\bar{z} = \\frac{0{,}69+1{,}10+1{,}50+1{,}90+2{,}30}{5} = \\frac{7{,}49}{5} = 1{,}498 \\approx 1{,}50$.\n2. $V(X) = 2$, $V(Z) \\approx 0{,}3232$, $\\mathrm{Cov}(X, Z) = \\frac{0 + 1{,}10 + 3{,}00 + 5{,}70 + 9{,}20}{5} - 2(1{,}498) = 3{,}80 - 2{,}996 = 0{,}804$.\n$a = \\frac{0{,}804}{2} = 0{,}402$, $b = 1{,}498 - 0{,}402(2) = 0{,}694$. Droite : $z = 0{,}402 x + 0{,}694$. $r \\approx 0{,}9999$ (alignement quasi parfait !).\n3. $y = e^{0{,}402 x + 0{,}694} \\approx 2{,}00\\, e^{0{,}402 x}$. Pour $x = 6$, $y \\approx 2 e^{2{,}412} \\approx 22{,}31$ milliers.',
        analysePedagogique:
          'Exercice très fréquent en Bac Sc. Exp. : ne jamais oublier l’étape finale $y = e^z$ et l’unité (milliers).',
      },
      {
        numero: 2,
        titre: 'Nombres Complexes — Équation et Géométrie',
        bareme: 4,
        theme: 'Nombres Complexes',
        enonce:
          '1. Résoudre dans $\\mathbb{C}$ : $z^2 - 2\\sqrt{3}z + 4 = 0$.\n2. On note $z_A = \\sqrt{3} + i$, $z_B = \\sqrt{3} - i$ et $z_C = 2i$. Mettre $z_A, z_B, z_C$ sous forme exponentielle.\n3. Montrer que $A, B, C$ appartiennent à un même cercle de centre $O$ et déterminer la nature du triangle $OAC$.',
        indications: '$|z_A| = |z_B| = |z_C| = 2$.',
        baremeDetaille: ['Q1 : 1,25 pt', 'Q2 : 1,25 pt', 'Q3 : 1,5 pt'],
        correction:
          '1. $\\Delta = 12 - 16 = -4 = (2i)^2$. Solutions : $z_A = \\sqrt{3} + i$ et $z_B = \\sqrt{3} - i$.\n2. $z_A = 2e^{i\\pi/6}$, $z_B = 2e^{-i\\pi/6}$, $z_C = 2e^{i\\pi/2}$.\n3. $OA = OB = OC = 2$, donc $A, B, C$ appartiennent au cercle de centre $O$ et de rayon $2$. Pour $OAC$ : $\\frac{z_C}{z_A} = \\frac{2e^{i\\pi/2}}{2e^{i\\pi/6}} = e^{i\\pi/3}$, donc $OAC$ est **équilatéral direct**.',
        analysePedagogique:
          'Classique et efficace : bien distinguer centre $O$ et points sur le cercle.',
      },
      {
        numero: 3,
        titre: 'Géométrie dans l’Espace et Probabilités',
        bareme: 4.5,
        theme: 'Espace & Probabilités',
        enonce:
          '1. Soient $A(1,1,0)$, $B(2,0,1)$, $C(0,1,2)$. Calculer $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ et l’équation de $(ABC)$.\n2. Soit $\\mathcal{S} : x^2 + y^2 + z^2 - 4x - 2z + 1 = 0$. Déterminer son centre $\\Omega$ et son rayon $R$, puis l’intersection $\\mathcal{S} \\cap (ABC)$.\n3. Un laboratoire effectue un test fiable à $90\\%$ sur une population ayant $10\\%$ de malades ($M$) : $P_M(T) = 0{,}9$ et $P_{\\overline{M}}(T) = 0{,}05$. Calculer $P(T)$ et $P_T(M)$.',
        indications: 'Compléter les carrés de $\\mathcal{S}$ puis calculer $d(\\Omega, (ABC))$.',
        baremeDetaille: ['Q1 : 1,25 pt', 'Q2 : 1,75 pt', 'Q3 : 1,5 pt'],
        correction:
          '1. $\\overrightarrow{AB}(1,-1,1)$, $\\overrightarrow{AC}(-1,0,2)$. $\\overrightarrow{AB} \\wedge \\overrightarrow{AC} = (-2, -3, -1)$. Plan : $2x + 3y + z - 5 = 0$.\n2. $(x-2)^2 + y^2 + (z-1)^2 = 4$, donc $\\Omega(2,0,1)$ et $R=2$. $d(\\Omega, (ABC)) = \\frac{|4 + 0 + 1 - 5|}{\\sqrt{14}} = 0$ ! Donc $\\Omega \\in (ABC)$ et la section est un grand cercle de centre $\\Omega(2,0,1)$ et rayon $2$.\n3. $P(T) = 0{,}1\\times 0{,}9 + 0{,}9\\times 0{,}05 = 0{,}09 + 0{,}045 = 0{,}135$. $P_T(M) = \\frac{0{,}09}{0{,}135} = \\frac{2}{3}$.',
        analysePedagogique:
          'Vérifier que $\\Omega \\in P$ simplifie énormément la Q2.',
      },
      {
        numero: 4,
        titre: 'Problème d’Analyse — Exponentielle, Suite et Aire',
        bareme: 8,
        theme: 'Analyse complète',
        enonce:
          'Soit $f(x) = (x + 2)e^{-x}$ sur $\\mathbb{R}$.\n1. Calculer les limites de $f$ en $-\\infty$ et $+\\infty$.\n2. Dresser le tableau de variation de $f$ et montrer que l’équation $f(x) = 1$ admet exactement deux solutions : $\\alpha \\in ]-2, -1[$ et $\\beta \\in ]1, 2[$.\n3. À l’aide d’une intégration par parties, calculer $\\mathcal{A} = \\int_0^2 f(x)\\,dx$.\n4. Soit $u_0 = 0$ et $u_{n+1} = \\ln(u_n + 2)$. Montrer que $0 \\le u_n \\le \\beta$ et que $(u_n)$ converge vers $\\beta$.',
        indications: 'Remarquer que $f(\\beta) = 1 \\iff (\\beta + 2)e^{-\\beta} = 1 \\iff \\beta = \\ln(\\beta + 2)$ !',
        baremeDetaille: ['Q1 : 1,5 pt', 'Q2 : 2,5 pts', 'Q3 : 2 pts', 'Q4 : 2 pts'],
        correction:
          '1. $\\lim_{-\\infty} f = -\\infty$, $\\lim_{+\\infty} f = 0$ (croissance comparée : asymptote $y = 0$).\n2. $f’(x) = (1 - x - 2)e^{-x} = -(x + 1)e^{-x}$. $f$ croît sur $]-\\infty, -1]$ jusqu’à $f(-1) = e$, puis décroît sur $[-1, +\\infty[$ vers $0$. Sur $[-2, -1]$, $f$ est continue et strictement croissante de $0$ à $e > 1$, d’où l’unicité de $\\alpha \\in ]-2, -1[$. Sur $[-1, +\\infty[$, $f$ est continue et strictement décroissante de $e$ à $0$, d’où une unique solution $\\beta > -1$ (en fait $\\beta \\in ]1, 2[$ car $f(1) = 3/e > 1$ et $f(2) = 4/e^2 < 1$).\n3. IPP avec $v(x) = x+2$, $u’(x) = e^{-x}$ : $\\mathcal{A} = [-(x+2)e^{-x}]_0^2 + \\int_0^2 e^{-x}\\,dx = (-4e^{-2} + 2) + (1 - e^{-2}) = 3 - 5e^{-2}$.\n4. $g(x) = \\ln(x+2)$ est croissante sur $[0, +\\infty[$, $g(\\beta)=\\beta$, $g(0) = \\ln 2 > 0$. Par récurrence $0 \\le u_n \\le u_{n+1} \\le \\beta$, donc $(u_n)$ converge vers $\\ell \\in [0, \\beta]$ vérifiant $\\ell = \\ln(\\ell + 2) \\iff f(\\ell)=1 \\implies \\ell = \\beta$.',
        analysePedagogique:
          'Le passage de $(x+2)e^{-x} = 1$ à $x = \\ln(x+2)$ est un classique absolu du Baccalauréat Sciences Expérimentales.',
      },
    ],
  },
  {
    id: 'exam-sc-2',
    section: 'sciences',
    titre: 'Sujet Blanc N° 2 — Section Sciences Expérimentales',
    sousTitre: 'Équations différentielles, Loi binomiale & Exponentielle, Complexes et Fonction $\\ln$',
    duree: '3 heures',
    coefficient: 3,
    baremeTotal: 20,
    consignes: [
      'Sujet complémentaire ciblant les équations différentielles, la loi exponentielle et la fonction réciproque.',
    ],
    exercices: [
      {
        numero: 1,
        titre: 'Équation différentielle et modélisation',
        bareme: 3.5,
        theme: 'Équations différentielles',
        enonce:
          '1. Résoudre $(E_0) : y’ + 0{,}5 y = 0$.\n2. Déterminer $a$ pour que $u(x) = a e^{-x}$ soit solution de $(E) : y’ + 0{,}5 y = 2 e^{-x}$, puis trouver la solution $f$ de $(E)$ telle que $f(0) = 1$.',
        indications: 'Remplacer $u(x) = a e^{-x}$ dans $(E)$.',
        baremeDetaille: ['Q1 : 1 pt', 'Q2 : 2,5 pts'],
        correction:
          '1. $y(x) = C e^{-0{,}5 x}$.\n2. $u’(x) + 0{,}5 u(x) = (-a + 0{,}5 a)e^{-x} = -0{,}5 a e^{-x} = 2 e^{-x} \\implies a = -4$.\nAinsi $f(x) = C e^{-0{,}5 x} - 4 e^{-x}$. Avec $f(0) = C - 4 = 1 \\implies C = 5$, donc $f(x) = 5 e^{-0{,}5 x} - 4 e^{-x}$.',
        analysePedagogique:
          'Vérifie la maîtrise de la méthode de superposition sans erreur de signe.',
      },
      {
        numero: 2,
        titre: 'Probabilités : Loi exponentielle et Loi binomiale',
        bareme: 4,
        theme: 'Probabilités',
        enonce:
          'La durée de vie $T$ (en années) d’une batterie suit $\\mathcal{E}(\\lambda)$. On sait que $P(T \\le 2) = 1 - e^{-0{,}4}$.\n1. Déterminer $\\lambda$ et l’espérance $E(T)$.\n2. Calculer $P(T > 5)$ et $P_{T > 3}(T > 8)$.\n3. Sur $5$ batteries indépendantes, calculer la probabilité qu’exactement $3$ durent plus de $5$ ans.',
        indications: 'Identifier $\\lambda$ en comparant $1 - e^{-2\\lambda}$ et $1 - e^{-0{,}4}$.',
        baremeDetaille: ['Q1 : 1 pt', 'Q2 : 1,5 pt', 'Q3 : 1,5 pt'],
        correction:
          '1. $2\\lambda = 0{,}4 \\implies \\lambda = 0{,}2$, et $E(T) = \\frac{1}{0{,}2} = 5$ ans.\n2. $P(T > 5) = e^{-1} \\approx 0{,}368$. $P_{T>3}(T>8) = P(T > 5) = e^{-1}$.\n3. $X \\sim \\mathcal{B}(5, e^{-1})$, donc $P(X=3) = \\binom{5}{3}(e^{-1})^3(1 - e^{-1})^2 = 10 e^{-3}(1 - e^{-1})^2 \\approx 0{,}199$.',
        analysePedagogique:
          'Enchaînement continu $\\to$ discret très apprécié dans les sujets récents.',
      },
      {
        numero: 3,
        titre: 'Nombres complexes — Transformations et lieux',
        bareme: 4.5,
        theme: 'Nombres Complexes',
        enonce:
          'Dans le plan complexe, soient $A(1)$, $B(i)$ et $f(z) = \\frac{z - i}{z - 1}$ ($z \\ne 1$).\n1. Calculer $f(1 + i)$ et le mettre sous forme exponentielle.\n2. Déterminer l’ensemble $(E)$ des points $M(z)$ tels que $|f(z)| = 1$ et l’ensemble $(F)$ tel que $f(z)$ soit réel.',
        indications: '$|f(z)| = 1 \\iff MB = MA$.',
        baremeDetaille: ['Q1 : 1,5 pt', 'Q2 : 3 pts'],
        correction:
          '1. $f(1+i) = \\frac{1}{i} = -i = e^{-i\\pi/2}$.\n2. $|f(z)| = 1 \\iff |z - i| = |z - 1| \\iff MB = MA$, donc $(E)$ est la médiatrice de $[AB]$ (droite $y = x$).\n$f(z) \\in \\mathbb{R} \\iff M \\in (AB) \\setminus \\{A\\}$ (droite $x + y = 1$ privée de $A(1,0)$).',
        analysePedagogique:
          'Teste la traduction géométrique directe sans se perdre dans de longs calculs en $(x, y)$.',
      },
      {
        numero: 4,
        titre: 'Problème d’Analyse : Logarithme, Bijection réciproque et Aire',
        bareme: 8,
        theme: 'Analyse complète',
        enonce:
          'Soit $f(x) = x - 1 + 2\\ln x$ sur $]0, +\\infty[$.\n1. Étudier les limites en $0^+$ et $+\\infty$ et les variations de $f$.\n2. Montrer que $f$ réalise une bijection de $]0, +\\infty[$ sur $\\mathbb{R}$ et que l’équation $f(x)=0$ a une unique solution $x_0 = 1$.\n3. Calculer $(f^{-1})’(0)$ et tracer $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$.\n4. Calculer par IPP $\\int_1^e f(x)\\,dx$.',
        indications: 'Remarquer que $f(1) = 0$. Utiliser $\\int_1^e \\ln x\\,dx = 1$.',
        baremeDetaille: ['Q1 : 2,5 pts', 'Q2 : 1,5 pt', 'Q3 : 2 pts', 'Q4 : 2 pts'],
        correction:
          '1. $\\lim_{0^+} f = -\\infty$ (asymptote $x=0$), $\\lim_{+\\infty} f = +\\infty$ (branche parabolique direction $(Oy)$ ? Non, $\\frac{f(x)}{x} = 1 + \\frac{2\\ln x}{x} \\to 1$ et $f(x)-x \\to +\\infty$, branche parabolique de direction $y=x$). $f’(x) = 1 + \\frac{2}{x} > 0$, strictement croissante.\n2. Continue et strictement croissante de $]0, +\\infty[$ sur $\\mathbb{R}$. $f(1) = 1 - 1 + 0 = 0$.\n3. $(f^{-1})’(0) = \\frac{1}{f’(1)} = \\frac{1}{3}$.\n4. $\\int_1^e (x - 1 + 2\\ln x)\\,dx = \\left[\\frac{x^2}{2} - x\\right]_1^e + 2\\int_1^e \\ln x\\,dx = \\left(\\frac{e^2}{2} - e + \\frac{1}{2}\\right) + 2(1) = \\frac{e^2}{2} - e + \\frac{5}{2}$.',
        analysePedagogique:
          'Bien identifier la branche parabolique de direction $y=x$ (et non asymptote) puisque $2\\ln x \\to +\\infty$.',
      },
    ],
  },
];

export const REVISION_SHEETS: RevisionSheet[] = [
  {
    chapterId: 'm-ch1',
    section: 'math',
    titre: 'Fiche 1 — Limites, Continuité & Bijection',
    essentiel: [
      'TVI strict : Continue sur $I$ + Strictement monotone sur $I \\implies$ Bijection de $I$ sur $J = f(I)$.',
      'Courbes de $f$ et $f^{-1}$ symétriques par rapport à $y = x$.',
      '$\\sqrt{x^2} = |x| = -x$ lorsque $x \\to -\\infty$.',
    ],
    reflexes: [
      'Tester la continuité aux points de raccordement par $\\lim_{x_0^-} = \\lim_{x_0^+} = f(x_0)$.',
      'Pour les branches infinies : calculer $\\lim f(x)/x$, puis $\\lim (f(x) - ax)$.',
    ],
    formulesCles: ['\\lim_{x\\to 0}\\frac{\\sin x}{x}=1', '\\lim_{x\\to 0}\\frac{1-\\cos x}{x^2}=\\frac{1}{2}', 'y=\\sqrt[n]{x} \\iff y^n=x'],
  },
  {
    chapterId: 'm-ch3',
    section: 'math',
    titre: 'Fiche 2 — Dérivabilité, Rolle, TAF et IAF',
    essentiel: [
      '$(f^{-1})’(y_0) = \\frac{1}{f’(x_0)}$ dès que $f’(x_0) \\ne 0$.',
      'Rolle : continue sur $[a,b]$, dérivable sur $]a,b[$, $f(a)=f(b) \\implies \\exists c,\\, f’(c)=0$.',
      'IAF : $|f’| \\le k$ sur $I \\implies |f(x)-f(y)| \\le k|x-y|$.',
    ],
    reflexes: [
      'Dès qu’un énoncé demande $|u_{n+1} - \\alpha| \\le k |u_n - \\alpha|$, utiliser l’IAF sur l’intervalle stable $I$.',
    ],
    formulesCles: ['(g\\circ f)’ = (g’\\circ f)\\cdot f’', 'f’’ \\ge 0 \\implies \\text{convexe}'],
  },
  {
    chapterId: 'm-ch9',
    section: 'math',
    titre: 'Fiche 3 — Isométries et Similitudes (Bac Math)',
    essentiel: [
      'Déplacements ($0$ ou $2$ réflexions) : Id, translation, rotation. Antidéplacements ($1$ ou $3$ réflexions) : réflexion, symétrie glissante.',
      'Similitude directe : $z’ = az + b$ ($|a|=k$, $\\theta=\\arg a$, $\\omega = \\frac{b}{1-a}$).',
      'Similitude indirecte : $z’ = a\\overline{z} + b$ ($f\\circ f = h(\\Omega, |a|^2)$, $\\omega = \\frac{a\\overline{b}+b}{1-|a|^2}$).',
    ],
    reflexes: [
      'Pour caractériser une symétrie glissante : $f\\circ f = t_{2\\vec{u}}$ et le milieu de $[M, f(M)]$ est sur l’axe $\\Delta$.',
    ],
    formulesCles: ['z’ = az+b', 'z’ = a\\overline{z}+b', '\\omega = \\frac{a\\overline{b}+b}{1-|a|^2}'],
  },
  {
    chapterId: 'm-ch10',
    section: 'math',
    titre: 'Fiche 4 — Arithmétique dans ℤ (Bac Math)',
    essentiel: [
      'Bézout : $a \\wedge b = 1 \\iff \\exists u, v \\in \\mathbb{Z},\\, au + bv = 1$.',
      'Gauss : $a \\mid bc$ et $a \\wedge b = 1 \\implies a \\mid c$.',
      'Petit Théorème de Fermat : si $p$ premier et $p \\nmid a$, alors $a^{p-1} \\equiv 1\\,[p]$.',
    ],
    reflexes: [
      'Toujours diviser $ax+by=c$ par $d = a \\wedge b$ avant d’appliquer Gauss.',
    ],
    formulesCles: ['\\text{PGCD}(a,b)\\times\\text{PPCM}(a,b) = |ab|', 'a^{p-1}\\equiv 1\\,[p]'],
  },
  {
    chapterId: 's-ch4',
    section: 'sciences',
    titre: 'Fiche 5 — Logarithme, Exponentielle & Intégrales (Sc. Exp.)',
    essentiel: [
      'Croissances comparées : $e^x \\gg x^n \\gg \\ln x$ en $+\\infty$ ; $x^n e^x \\to 0$ en $-\\infty$ ; $x\\ln x \\to 0$ en $0^+$.',
      'Aire géométrique entre $\\mathcal{C}_f$ et $\\mathcal{C}_g$ : $\\int_a^b |f(x) - g(x)|\\,dx$ u.a.',
    ],
    reflexes: [
      'Règle ALPES pour choisir $v$ à dériver dans l’IPP.',
      'Multiplier l’aire en u.a. par $\\|\\vec{i}\\|\\|\\vec{j}\\|$ pour convertir en $\\text{cm}^2$.',
    ],
    formulesCles: ['\\int_a^b u’v = [uv]_a^b - \\int_a^b uv’', '\\lim_{x\\to 0}\\frac{e^x-1}{x}=1'],
  },
  {
    chapterId: 's-ch10',
    section: 'sciences',
    titre: 'Fiche 6 — Probabilités & Statistique (Sc. Exp.)',
    essentiel: [
      'Loi binomiale $\\mathcal{B}(n, p)$ : $E(X)=np$, $V(X)=np(1-p)$.',
      'Loi exponentielle $\\mathcal{E}(\\lambda)$ : $P(X > t) = e^{-\\lambda t}$, $E(X) = 1/\\lambda$.',
      'Régression de $y$ en $x$ : passe par $G(\\bar{x}, \\bar{y})$, pente $a = \\frac{\\mathrm{Cov}(X,Y)}{V(X)}$.',
    ],
    reflexes: [
      'Si changement $z = \\ln y$, ne pas oublier $y = e^z$ pour la prévision finale.',
    ],
    formulesCles: ['r = \\frac{\\mathrm{Cov}(X,Y)}{\\sigma_X \\sigma_Y}', 'r^2 = a\\cdot a’'],
  },
];

export const FORMULAIRE_COMPLET: FormulaGroup[] = [
  {
    domaine: 'Analyse — Limites, Dérivées & Intégrales',
    section: 'Commun',
    formules: [
      { nom: 'Limites trigonométriques & $\\ln$/$\\exp$', latex: '\\lim_{0}\\frac{\\sin x}{x}=1,\\; \\lim_{0}\\frac{\\ln(1+x)}{x}=1,\\; \\lim_{0}\\frac{e^x-1}{x}=1', conditions: 'x \\to 0' },
      { nom: 'Croissances comparées', latex: '\\lim_{+\\infty}\\frac{e^x}{x^\\alpha}=+\\infty,\\; \\lim_{+\\infty}\\frac{\\ln x}{x^\\alpha}=0,\\; \\lim_{0^+}x^\\alpha\\ln x=0', conditions: '\\alpha > 0' },
      { nom: 'Dérivée réciproque', latex: '(f^{-1})’(y_0) = \\frac{1}{f’(x_0)}', conditions: 'y_0 = f(x_0),\\; f’(x_0)\\ne 0' },
      { nom: 'Intégration par parties', latex: '\\int_a^b u’(t)v(t)\\,dt = [u(t)v(t)]_a^b - \\int_a^b u(t)v’(t)\\,dt', conditions: 'u, v \\text{ de classe } \\mathcal{C}^1' },
      { nom: 'Équations différentielles', latex: 'y’=ay+b \\implies y=Ce^{ax}-\\frac{b}{a};\\quad y’’+\\omega^2 y=0 \\implies A\\cos(\\omega x)+B\\sin(\\omega x)', conditions: 'a\\ne 0,\\; \\omega\\ne 0' },
    ],
  },
  {
    domaine: 'Nombres Complexes, Isométries & Similitudes',
    section: 'Section Mathématiques',
    formules: [
      { nom: 'Euler & Moivre', latex: '\\cos\\theta=\\frac{e^{i\\theta}+e^{-i\\theta}}{2},\\; \\sin\\theta=\\frac{e^{i\\theta}-e^{-i\\theta}}{2i},\\; (e^{i\\theta})^n=e^{in\\theta}', conditions: '\\theta\\in\\mathbb{R},\\; n\\in\\mathbb{Z}' },
      { nom: 'Angle moitié', latex: '1+e^{i\\theta}=2\\cos\\frac{\\theta}{2}e^{i\\theta/2},\\; 1-e^{i\\theta}=-2i\\sin\\frac{\\theta}{2}e^{i\\theta/2}', conditions: '\\theta \\in \\mathbb{R}' },
      { nom: 'Similitude directe', latex: 'z’ = az+b,\\quad k=|a|,\\quad \\theta=\\arg(a),\\quad \\omega=\\frac{b}{1-a}', conditions: 'a \\in \\mathbb{C}^*\\setminus\\{1\\}' },
      { nom: 'Similitude indirecte', latex: 'z’ = a\\overline{z}+b,\\quad k=|a|,\\quad \\omega=\\frac{a\\overline{b}+b}{1-|a|^2}', conditions: '|a| \\ne 1' },
    ],
  },
  {
    domaine: 'Arithmétique & Coniques',
    section: 'Section Mathématiques',
    formules: [
      { nom: 'Bézout & Fermat', latex: 'a\\wedge b = 1 \\iff \\exists(u,v)\\in\\mathbb{Z}^2,\\, au+bv=1;\\qquad a^{p-1}\\equiv 1\\,[p]', conditions: 'p \\text{ premier},\\; p\\nmid a' },
      { nom: 'Ellipse ($0<e<1$)', latex: '\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1,\\; c=\\sqrt{a^2-b^2},\\; e=\\frac{c}{a},\\; \\text{Dir: } x=\\pm\\frac{a^2}{c}', conditions: 'a>b>0' },
      { nom: 'Hyperbole ($e>1$)', latex: '\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1,\\; c=\\sqrt{a^2+b^2},\\; e=\\frac{c}{a},\\; \\text{Asympt: } y=\\pm\\frac{b}{a}x', conditions: 'a,b>0' },
      { nom: 'Parabole ($e=1$)', latex: 'y^2 = 2px,\\; F\\left(\\frac{p}{2},0\\right),\\; D: x=-\\frac{p}{2}', conditions: 'p \\ne 0' },
    ],
  },
  {
    domaine: 'Espace, Probabilités & Statistique',
    section: 'Commun',
    formules: [
      { nom: 'Distance point-plan & Volume', latex: 'd(A,P)=\\frac{|ax_A+by_A+cz_A+d|}{\\sqrt{a^2+b^2+c^2}},\\quad V_{ABCD}=\\frac{1}{6}|(\\overrightarrow{AB}\\wedge\\overrightarrow{AC})\\cdot\\overrightarrow{AD}|', conditions: 'Repère O.N.D.' },
      { nom: 'Bayes & Loi binomiale', latex: 'P_B(A)=\\frac{P(A)P_A(B)}{P(B)},\\quad P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}', conditions: 'E(X)=np,\\; V(X)=np(1-p)' },
      { nom: 'Loi exponentielle', latex: 'P(X\\le t)=1-e^{-\\lambda t},\\quad P(X>t)=e^{-\\lambda t},\\quad E(X)=\\frac{1}{\\lambda}', conditions: '\\lambda>0,\\; t\\ge 0' },
      { nom: 'Régression linéaire', latex: 'y = ax+b,\\; a=\\frac{\\mathrm{Cov}(X,Y)}{V(X)},\\; b=\\bar{y}-a\\bar{x},\\; r=\\frac{\\mathrm{Cov}(X,Y)}{\\sigma_X\\sigma_Y}', conditions: 'V(X)>0' },
    ],
  },
];

export const GUIDE_METHODES = [
  {
    titre: '1. Prouver l’existence et l’unicité d’une racine $\\alpha$',
    etapes: [
      'Vérifier la continuité sur l’intervalle $[a, b]$.',
      'Vérifier la stricte monotonie (signe de $f’$).',
      'Calculer $f(a) \\times f(b) < 0$ (ou image $J = f(I)$ contenant $0$).',
      'Conclure par le théorème de la bijection.',
    ],
  },
  {
    titre: '2. Étudier une suite récurrente $u_{n+1} = f(u_n)$',
    etapes: [
      'Prouver par récurrence que $u_n \\in I$ (intervalle stable).',
      'Si $f$ est croissante : étudier le signe de $u_1 - u_0$ pour la monotonie.',
      'Conclure à la convergence par monotonie + bornitude, puis résoudre $\\ell = f(\\ell)$.',
      'Si une inégalité $|f’(x)| \\le k < 1$ est fournie : appliquer l’IAF entre $u_n$ et $\\alpha$.',
    ],
  },
  {
    titre: '3. Caractériser une similitude indirecte $z’ = a\\overline{z} + b$ (Bac Math)',
    etapes: [
      'Donner le rapport $k = |a|$.',
      'Si $k = 1$ : tester $a\\overline{b} + b = 0$ (réflexion) ou $\\ne 0$ (symétrie glissante).',
      'Si $k \\ne 1$ : calculer $f \\circ f(z) = k^2 z + a\\overline{b} + b$, en déduire $\\omega = \\frac{a\\overline{b}+b}{1 - k^2}$, puis l’axe $\\Delta$ dirigé par $\\vec{u}$ vérifiant $a\\overline{u} = k u$.',
    ],
  },
  {
    titre: '4. Résoudre une équation diophantienne $ax + by = c$ (Bac Math)',
    etapes: [
      'Calculer $d = a \\wedge b$ ; vérifier $d \\mid c$ et diviser par $d$.',
      'Trouver une solution particulière $(x_0, y_0)$ par Euclide étendu.',
      'Soustraire, appliquer le théorème de Gauss ($a’ \\wedge b’ = 1$), puis faire la réciproque.',
    ],
  },
];

export const ERREURS_FREQUENTES: CommonErrorItem[] = [
  {
    domaine: 'Analyse — Limites',
    erreurFautive: 'Écrire $\\sqrt{x^2 + 1} = x\\sqrt{1 + 1/x^2}$ lorsque $x \\to -\\infty$.',
    pourquoiFaux: 'Pour $x < 0$, $\\sqrt{x^2} = |x| = -x$, pas $+x$.',
    correctionRigoureuse: 'Écrire $\\sqrt{x^2 + 1} = |x|\\sqrt{1 + 1/x^2} = -x\\sqrt{1 + 1/x^2}$ pour $x < 0$.',
  },
  {
    domaine: 'Analyse — Suites',
    erreurFautive: '« La limite $\\ell$ vérifie $\\ell = f(\\ell)$, donc $(u_n)$ converge vers $\\ell$. »',
    pourquoiFaux: 'Raisonnement circulaire ! On ne peut passer à la limite que si l’on a DÉJÀ prouvé que $(u_n)$ converge.',
    correctionRigoureuse: 'D’abord montrer que $(u_n)$ est monotone et bornée, donc converge vers $\\ell$, PUIS écrire $\\ell = f(\\ell)$ par continuité de $f$.',
  },
  {
    domaine: 'Complexes',
    erreurFautive: 'Dire que $z = -3 e^{i\\pi/4}$ a pour module $-3$ et pour argument $\\pi/4$.',
    pourquoiFaux: 'Un module est toujours positif ou nul !',
    correctionRigoureuse: 'Écrire $-3 = 3 e^{i\\pi}$, donc $z = 3 e^{i(\\pi + \\pi/4)} = 3 e^{i 5\\pi/4}$.',
  },
  {
    domaine: 'Arithmétique (Bac Math)',
    erreurFautive: '« $a \\mid bc \\implies a \\mid c$ » sans condition.',
    pourquoiFaux: 'Faux si $a$ et $b$ ont un diviseur commun $> 1$ (ex: $6 \\mid 4\\times 3$).',
    correctionRigoureuse: 'Toujours vérifier explicitement $a \\wedge b = 1$ avant d’invoquer le théorème de Gauss.',
  },
  {
    domaine: 'Calcul Intégral',
    erreurFautive: 'Calculer une aire par $\\int_a^b f(x)\\,dx$ quand $f$ change de signe ou est négative.',
    pourquoiFaux: 'L’intégrale simple donne une aire algébrique (qui peut être négative ou nulle).',
    correctionRigoureuse: 'Toujours utiliser $\\int_a^b |f(x) - g(x)|\\,dx$ et multiplier par $\\|\\vec{i}\\|\\|\\vec{j}\\|$ pour convertir en $\\text{cm}^2$.',
  },
];

export const GUIDE_REDACTION = [
  {
    titre: 'Structure en 3 temps d’un théorème',
    conseil:
      'Les jurys du Baccalauréat tunisien exigent la structure « Hypothèses vérifiées $\\to$ Nom du théorème $\\to$ Conclusion précise ». Ne jamais citer seulement le nom du théorème sans en vérifier chaque hypothèse sur les données de l’exercice.',
  },
  {
    titre: 'Rédaction d’une récurrence',
    conseil:
      'Annoncer explicitement la propriété $P(n)$ à démontrer, vérifier l’initialisation au rang $n_0$, supposer $P(n)$ vraie pour un entier fixé $n \\ge n_0$, démontrer $P(n+1)$ sans supposer ce qu’on veut prouver, puis conclure « Ainsi $\\forall n \\ge n_0,\\, P(n)$ est vraie ».',
  },
  {
    titre: 'Présentation des résultats et valeurs approchées',
    conseil:
      'Toujours donner d’abord la **valeur exacte** (avec $e$, $\\ln 2$, $\\pi$, $\\sqrt{\\cdot}$), encadrée proprement, puis l’approximation décimale si l’énoncé précise un arrondi (ex: à $10^{-2}$ près).',
  },
];

export const PROBLEMES_TRANSVERSAUX: DeepProblem[] = [
  {
    id: 'tr-1',
    titre: 'Problème Transversal 1 (Bac Math) — Arithmétique, Complexes et Similitude',
    contexte:
      'On considère les points $M_n$ d’affixe $z_n = (1 + i)^n$ pour $n \\in \\mathbb{N}$.',
    competences: ['Module et argument de $(1+i)^n$', 'Congruences modulo $4$ et $8$', 'Alignement géométrique'],
    questions: [
      {
        label: '1',
        enonce: 'Déterminer pour quels entiers $n$ le point $M_n$ appartient à l’axe des abscisses ou à la première bissectrice $y = x$.',
        correction:
          '$z_n = (\\sqrt{2})^n e^{in\\pi/4}$. $M_n \\in (Ox) \\iff \\frac{n\\pi}{4} \\equiv 0\\,[\\pi] \\iff n \\equiv 0\\,[4]$. $M_n$ sur $y=x$ (hors origine) $\\iff \\frac{n\\pi}{4} \\equiv \\frac{\\pi}{4}\\,[\\pi] \\iff n \\equiv 1\\,[4]$.',
      },
      {
        label: '2',
        enonce: 'Pour $n \\equiv 0\\,[8]$, montrer que $z_n$ est un entier naturel pair et déterminer le reste de $z_{8k}$ modulo $5$ selon $k$.',
        correction:
          'Si $n = 8k$ ($k \\ge 1$), $z_{8k} = (\\sqrt{2})^{8k} e^{2ik\\pi} = 2^{4k} = 16^k \\in \\mathbb{N}^*$. Or $16 \\equiv 1\\,[5]$, donc $16^k \\equiv 1\\,[5]$ pour tout $k \\in \\mathbb{N}$ !',
      },
    ],
  },
  {
    id: 'tr-2',
    titre: 'Problème Transversal 2 (Commun Math & Sc. Exp.) — Équation différentielle, Intégrale et Suite',
    contexte:
      'Soit $f$ solution de $y’ + y = e^{-x}$ avec $f(0) = 0$, et $I_n = \\int_0^n f(x)\\,dx$.',
    competences: ['Résolution d’équation différentielle', 'IPP', 'Convergence d’une suite d’intégrales'],
    questions: [
      {
        label: '1',
        enonce: 'Déterminer $f(x)$ pour tout $x \\in \\mathbb{R}$.',
        correction: '$u(x) = x e^{-x}$ est solution particulière et $u(0)=0$, donc $f(x) = x e^{-x}$.',
      },
      {
        label: '2',
        enonce: 'Calculer $I_n$ en fonction de $n$ par IPP et déterminer $\\lim_{n\\to+\\infty} I_n$.',
        correction:
          '$I_n = \\int_0^n x e^{-x}\\,dx = [-x e^{-x}]_0^n + \\int_0^n e^{-x}\\,dx = -n e^{-n} + 1 - e^{-n}$. Par croissance comparée, $\\lim_{n\\to+\\infty} I_n = 1$.',
      },
    ],
  },
];
