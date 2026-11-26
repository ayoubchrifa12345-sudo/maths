export type SectionId = 'math' | 'sciences';

export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

export type DiagramId =
  | 'tvi-bijection'
  | 'suite-recurrente'
  | 'complexes-plane'
  | 'integrale-riemann'
  | 'coniques-excentricite'
  | 'stat-regression';

export interface CourseItem {
  type: 'Définition' | 'Propriété' | 'Théorème' | 'Corollaire' | 'Formule' | 'Démonstration exigible' | 'Remarque';
  titre: string;
  hypotheses?: string;
  enonce: string;
  signification?: string;
  demonstration?: string;
}

export interface MethodItem {
  titre: string;
  quandUtiliser: string;
  pourquoiCaMarche: string;
  reconnaissance: string;
  etapes: string[];
  erreursAEviter: string[];
  alternatives?: string;
}

export interface WorkedExample {
  categorie:
    | 'Fondamental'
    | 'Application directe'
    | 'Intermédiaire'
    | 'Avancé'
    | 'Type Baccalauréat'
    | 'Lycée Pilote';
  titre: string;
  enonce: string;
  correction: string;
}

export interface ExerciseItem {
  id: string;
  section: SectionId;
  chapterId: string;
  chapterTitle: string;
  niveau: DifficultyLevel;
  titre: string;
  competences: string[];
  typeRaisonnement:
    | 'Calcul et technique'
    | 'Démonstration'
    | 'Étude de fonction'
    | 'Géométrie & Complexes'
    | 'Synthèse & Modélisation'
    | 'Lycée Pilote';
  formatExamen: 'Exercice de cours' | 'Devoir de contrôle' | 'Devoir de synthèse' | 'Baccalauréat' | 'Lycée Pilote';
  enonce: string;
  indications?: string;
  correction: string;
  methodeAlternative?: string;
}

export interface DeepProblemQuestion {
  label: string;
  enonce: string;
  correction: string;
}

export interface DeepProblem {
  id: string;
  titre: string;
  contexte: string;
  competences: string[];
  questions: DeepProblemQuestion[];
}

export interface ChapterSynthesis {
  resume: string;
  formulesEssentielles: {
    nom: string;
    formule: string;
    condition: string;
  }[];
  theoremesAConnaitre: string[];
  methodesARetenir: string[];
  piegesClassiques: string[];
  competencesChecklist: string[];
  exercicesVerification: {
    question: string;
    reponse: string;
  }[];
}

export interface ChapterData {
  id: string;
  numero: number;
  section: SectionId;
  trimestre: '1er Trimestre' | '2ème Trimestre' | '3ème Trimestre';
  domaine: 'Analyse' | 'Algèbre & Arithmétique' | 'Géométrie' | 'Probabilités & Statistique';
  titre: string;
  sousTitre: string;
  estSpecifiqueSectionMath?: boolean;
  differenceProgramme?: string;
  introduction: {
    presentation: string;
    importance: string;
    objectifs: string[];
    competences: string[];
    prerequis: string[];
  };
  cours: CourseItem[];
  comprehensionIntuitive: {
    explicationSimple: string;
    explicationRigoureuse: string;
    interpretationGraphique: string;
    exempleConcret: string;
    contreExemple: string;
    diagramId?: DiagramId;
  };
  methodes: MethodItem[];
  exemplesCorriges: WorkedExample[];
  exercices: ExerciseItem[];
  problemesApprofondis: DeepProblem[];
  lyceePilote: {
    presentation: string;
    techniquesAvancees: string[];
    exercices: ExerciseItem[];
    problemeTransversal: DeepProblem;
  };
  synthese: ChapterSynthesis;
}

export interface FoundationModule {
  id: string;
  titre: string;
  categorie: 'Logique & Raisonnement' | 'Notations & Ensembles' | 'Techniques Algébriques' | 'Rédaction & Rigueur';
  contenu: string;
  exemples: {
    titre: string;
    enonce: string;
    solution: string;
  }[];
}

export interface CurriculumMatrixRow {
  notion: string;
  domaine: 'Analyse' | 'Algèbre & Arithmétique' | 'Géométrie' | 'Probabilités & Statistique';
  statut: 'Commun' | 'Spécifique Bac Math' | 'Adapté Sc. Exp';
  programmeMath: string;
  programmeSciences: string;
  competencesExamen: string;
  erreursFrequentes: string;
}

export interface BacAnalysisData {
  presentation: string;
  chapitresDominants: {
    domaine: string;
    poidsMath: string;
    poidsSciences: string;
    typesQuestions: string;
  }[];
  enchainementsClassiques: string[];
  erreursCouteuses: {
    erreur: string;
    impact: string;
    remede: string;
  }[];
}

export interface MockExamExercise {
  numero: number;
  titre: string;
  bareme: number;
  theme: string;
  enonce: string;
  indications: string;
  baremeDetaille: string[];
  correction: string;
  analysePedagogique: string;
}

export interface MockExam {
  id: string;
  section: SectionId;
  titre: string;
  sousTitre: string;
  duree: string;
  coefficient: number;
  baremeTotal: number;
  consignes: string[];
  exercices: MockExamExercise[];
}

export interface SourceEntry {
  id: string;
  titre: string;
  auteurOuInstitution: string;
  lien: string;
  typeRessource: 'Officiel (Ministère / CNP)' | 'Lycées Pilotes' | 'Archives Baccalauréat' | 'Référence Francophone';
  rangAutorite: number;
  conformiteTunisie: string;
  interetPedagogique: string;
}

export interface RevisionSheet {
  chapterId: string;
  section: SectionId;
  titre: string;
  essentiel: string[];
  reflexes: string[];
  formulesCles: string[];
}

export interface FormulaGroup {
  domaine: string;
  section: 'Commun' | 'Section Mathématiques' | 'Section Sciences Expérimentales';
  formules: {
    nom: string;
    latex: string;
    conditions: string;
  }[];
}

export interface CommonErrorItem {
  domaine: string;
  erreurFautive: string;
  pourquoiFaux: string;
  correctionRigoureuse: string;
}
