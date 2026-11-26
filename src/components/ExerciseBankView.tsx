import React, { useMemo, useState } from 'react';
import { CheckCircle2, Circle, Eye, EyeOff, Search } from 'lucide-react';
import { GLOBAL_EXERCISE_BANK, TOME_1_CHAPTERS, TOME_2_CHAPTERS } from '../data/booksIndex';
import { DifficultyLevel, SectionId } from '../types/mathBook';
import { InlineMath, MathRenderer } from './MathRenderer';

interface ExerciseBankViewProps {
  solvedExercises: string[];
  onToggleExerciseSolved: (exId: string) => void;
  onOpenChapter: (section: SectionId, chapterId: string) => void;
}

export const ExerciseBankView: React.FC<ExerciseBankViewProps> = ({
  solvedExercises,
  onToggleExerciseSolved,
  onOpenChapter,
}) => {
  const [sectionFilter, setSectionFilter] = useState<'all' | SectionId>('all');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | DifficultyLevel>('all');
  const [reasoningFilter, setReasoningFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'done'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openCorrections, setOpenCorrections] = useState<Record<string, boolean>>({});

  const availableChapters = useMemo(() => {
    if (sectionFilter === 'math') return TOME_1_CHAPTERS;
    if (sectionFilter === 'sciences') return TOME_2_CHAPTERS;
    return [...TOME_1_CHAPTERS, ...TOME_2_CHAPTERS];
  }, [sectionFilter]);

  const reasoningTypes = useMemo(() => {
    const set = new Set(GLOBAL_EXERCISE_BANK.map((ex) => ex.typeRaisonnement));
    return Array.from(set);
  }, []);

  const filteredExercises = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GLOBAL_EXERCISE_BANK.filter((ex) => {
      if (sectionFilter !== 'all' && ex.section !== sectionFilter) return false;
      if (chapterFilter !== 'all' && ex.chapterId !== chapterFilter) return false;
      if (levelFilter !== 'all' && ex.niveau !== levelFilter) return false;
      if (reasoningFilter !== 'all' && ex.typeRaisonnement !== reasoningFilter) return false;

      const isDone = solvedExercises.includes(ex.id);
      if (statusFilter === 'done' && !isDone) return false;
      if (statusFilter === 'todo' && isDone) return false;

      if (q) {
        const hay = `${ex.titre} ${ex.chapterTitle} ${ex.enonce} ${ex.competences.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [sectionFilter, chapterFilter, levelFilter, reasoningFilter, statusFilter, searchQuery, solvedExercises]);

  const solvedCount = GLOBAL_EXERCISE_BANK.filter((ex) => solvedExercises.includes(ex.id)).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <section className="border-b border-stone-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">
            Banque exhaustive · Niveaux 1 à 5 et parcours Lycée Pilote
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
            Banque générale d’exercices corrigés
          </h1>
          <p className="text-sm text-stone-600 max-w-2xl">
            Filtrez l’ensemble des exercices des Tomes I et II par section, chapitre, niveau de difficulté ou type de raisonnement.
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-lg px-4 py-3 shrink-0">
          <p className="text-xs text-stone-500">Progression globale</p>
          <p className="font-mono text-lg font-semibold text-stone-900 tabular-nums">
            {solvedCount} / {GLOBAL_EXERCISE_BANK.length} maîtrisés
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border border-stone-200 rounded-xl p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4 relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher une notion, un théorème (ex. Rolle, Gauss, IPP)..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-400"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
              aria-label="Filtrer par chapitre"
              className="w-full px-3 py-2 text-xs font-medium bg-[#FBF9F5] border border-stone-200 rounded-lg text-stone-800"
            >
              <option value="all">Tous les chapitres ({availableChapters.length})</option>
              {availableChapters.map((ch) => {
                const plainTitle = ch.titre
                  .replace(/\$\\mathbb\{C\}\$/g, 'ℂ')
                  .replace(/\$\\mathbb\{Z\}\$/g, 'ℤ')
                  .replace(/\$/g, '')
                  .replace(/\\/g, '');
                return (
                  <option key={ch.id} value={ch.id}>
                    [{ch.section === 'math' ? 'Tome 1' : 'Tome 2'}] Ch.{ch.numero} — {plainTitle}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={reasoningFilter}
              onChange={(e) => setReasoningFilter(e.target.value)}
              aria-label="Filtrer par type de raisonnement"
              className="w-full px-3 py-2 text-xs font-medium bg-[#FBF9F5] border border-stone-200 rounded-lg text-stone-800"
            >
              <option value="all">Tous types de raisonnement</option>
              {reasoningTypes.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'todo' | 'done')}
              aria-label="Filtrer par statut"
              className="w-full px-3 py-2 text-xs font-medium bg-[#FBF9F5] border border-stone-200 rounded-lg text-stone-800"
            >
              <option value="all">Tous statuts</option>
              <option value="todo">À travailler</option>
              <option value="done">Maîtrisés</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3EFE6] rounded-lg border border-stone-200">
            {[
              { id: 'all', label: 'Toutes sections' },
              { id: 'math', label: 'Tome 1 : Mathématiques' },
              { id: 'sciences', label: 'Tome 2 : Sciences Exp.' },
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setSectionFilter(s.id as 'all' | SectionId);
                  setChapterFilter('all');
                }}
                className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                  sectionFilter === s.id ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3EFE6] rounded-lg border border-stone-200">
            {(['all', 1, 2, 3, 4, 5] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setLevelFilter(lvl)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                  levelFilter === lvl ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {lvl === 'all' ? 'Tous niveaux' : `Niv. ${lvl}`}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Result Count */}
      <div className="flex items-center justify-between text-xs text-stone-500">
        <span className="font-mono tabular-nums">
          {filteredExercises.length} exercice{filteredExercises.length > 1 ? 's' : ''} affiché
          {filteredExercises.length > 1 ? 's' : ''}
        </span>
        {(sectionFilter !== 'all' ||
          chapterFilter !== 'all' ||
          levelFilter !== 'all' ||
          reasoningFilter !== 'all' ||
          statusFilter !== 'all' ||
          searchQuery) && (
          <button
            onClick={() => {
              setSectionFilter('all');
              setChapterFilter('all');
              setLevelFilter('all');
              setReasoningFilter('all');
              setStatusFilter('all');
              setSearchQuery('');
            }}
            className="text-stone-700 hover:text-stone-950 underline underline-offset-4 font-medium"
          >
            Réinitialiser les filtres
          </button>
        )}
      </div>

      {/* Exercise Cards */}
      {filteredExercises.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-xl p-10 text-center space-y-2">
          <p className="font-serif text-xl font-semibold text-stone-900">Aucun exercice correspondant</p>
          <p className="text-sm text-stone-600">
            Élargissez un critère de recherche ou réinitialisez les filtres ci-dessus.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredExercises.map((ex) => {
            const isSolved = solvedExercises.includes(ex.id);
            const showHint = !!openHints[ex.id];
            const showCorr = !!openCorrections[ex.id];
            const isPilote = ex.formatExamen === 'Lycée Pilote' || ex.typeRaisonnement === 'Lycée Pilote';

            return (
              <article key={ex.id} className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6 space-y-3.5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-xs text-stone-500 font-medium">
                      <span className={ex.section === 'math' ? 'text-[#1E3A8A] font-semibold' : 'text-[#14532D] font-semibold'}>
                        {ex.section === 'math' ? 'Tome 1 : Mathématiques' : 'Tome 2 : Sciences Exp.'}
                      </span>{' '}
                      <span aria-hidden="true">·</span>{' '}
                      <button
                        onClick={() => onOpenChapter(ex.section, ex.chapterId)}
                        className="hover:underline underline-offset-2 text-stone-700"
                      >
                        <InlineMath content={ex.chapterTitle} />
                      </button>{' '}
                      <span aria-hidden="true">·</span> Niveau {ex.niveau} / 5 <span aria-hidden="true">·</span>{' '}
                      {ex.typeRaisonnement}
                      {isPilote && (
                        <>
                          {' '}
                          <span aria-hidden="true">·</span>{' '}
                          <span className="text-[#9A3412] font-semibold">Lycée Pilote</span>
                        </>
                      )}
                    </div>
                    <h2 className="font-serif text-xl font-semibold text-stone-900">
                      <InlineMath content={ex.titre} />
                    </h2>
                  </div>

                  <button
                    onClick={() => onToggleExerciseSolved(ex.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                      isSolved
                        ? 'bg-[#14532D]/10 border-[#14532D]/30 text-[#14532D]'
                        : 'bg-white border-stone-200 text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {isSolved ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                    {isSolved ? 'Maîtrisé' : 'Marquer fait'}
                  </button>
                </div>

                <div className="text-xs text-stone-500">
                  Compétences : <InlineMath content={ex.competences.join(' · ')} />
                </div>

                <div className="pt-2 border-t border-stone-100">
                  <MathRenderer content={ex.enonce} className="text-[15px]" />
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  {ex.indications && (
                    <button
                      onClick={() => setOpenHints((p) => ({ ...p, [ex.id]: !p[ex.id] }))}
                      className="px-3 py-1.5 text-xs font-medium border border-stone-200 rounded-md text-stone-700 hover:bg-stone-50 transition-colors"
                    >
                      {showHint ? 'Masquer l’indication' : 'Voir une indication'}
                    </button>
                  )}
                  <button
                    onClick={() => setOpenCorrections((p) => ({ ...p, [ex.id]: !p[ex.id] }))}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 ${
                      showCorr
                        ? 'bg-stone-800 text-white'
                        : 'bg-[#F3EFE6] text-stone-800 hover:bg-[#E7E0D3]'
                    }`}
                  >
                    {showCorr ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {showCorr ? 'Masquer la correction' : 'Correction intégrale'}
                  </button>
                </div>

                {showHint && ex.indications && (
                  <div className="bg-[#FBF9F5] border border-stone-200 rounded-md p-3.5 text-sm">
                    <p className="text-xs uppercase tracking-wider text-stone-500 font-semibold mb-1">Indication</p>
                    <MathRenderer content={ex.indications} className="text-sm" />
                  </div>
                )}

                {showCorr && (
                  <div className="bg-[#FBF9F5] border border-stone-200 rounded-md p-4 space-y-3">
                    <p className="text-xs uppercase tracking-wider text-[#14532D] font-semibold">
                      Correction détaillée et justifiée
                    </p>
                    <MathRenderer content={ex.correction} className="text-sm" />
                    {ex.methodeAlternative && (
                      <div className="pt-2 border-t border-stone-200">
                        <p className="text-xs font-semibold text-stone-700 mb-1">Méthode alternative</p>
                        <MathRenderer content={ex.methodeAlternative} className="text-sm" />
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
