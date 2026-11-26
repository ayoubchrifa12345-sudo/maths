import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Pause, Play, RotateCcw } from 'lucide-react';
import { MOCK_EXAMS } from '../data/examsAndTools';
import { SectionId } from '../types/mathBook';
import { InlineMath, MathRenderer } from './MathRenderer';

export const MockExamsView: React.FC = () => {
  const [sectionFilter, setSectionFilter] = useState<'all' | SectionId>('all');
  const [selectedExamId, setSelectedExamId] = useState<string>(MOCK_EXAMS[0].id);

  // Study Stopwatch
  const [secondsElapsed, setSecondsElapsed] = useState<number>(0);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  // Collapsible states per exercise
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openCorrections, setOpenCorrections] = useState<Record<string, boolean>>({});
  const [openAnalyses, setOpenAnalyses] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const formatTimer = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
  };

  const visibleExams = MOCK_EXAMS.filter(
    (e) => sectionFilter === 'all' || e.section === sectionFilter
  );

  const activeExam =
    visibleExams.find((e) => e.id === selectedExamId) || visibleExams[0] || MOCK_EXAMS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header & Timer */}
      <section className="border-b border-stone-200 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">
            Simulation d’épreuve nationale · Barème officiel sur 20 points
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
            Examens blancs complets et corrigés intégraux
          </h1>
          <p className="text-sm text-stone-600 max-w-2xl">
            Quatre sujets inédits calibrés sur les épreuves officielles du Baccalauréat tunisien, avec barème détaillé question par question, indications et analyse pédagogique.
          </p>
        </div>

        {/* Chronometer */}
        <div className="bg-white border border-stone-200 rounded-xl px-4 py-3 flex items-center gap-4 shrink-0 no-print">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">
              Chronomètre d’épreuve
            </p>
            <p className="font-mono text-2xl font-semibold text-stone-900 tabular-nums">
              {formatTimer(secondsElapsed)}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setTimerRunning((r) => !r)}
              className="px-3 py-1.5 text-xs font-medium bg-stone-900 text-white rounded-lg hover:bg-stone-800 inline-flex items-center gap-1.5"
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {timerRunning ? 'Pause' : 'Démarrer'}
            </button>
            <button
              onClick={() => {
                setTimerRunning(false);
                setSecondsElapsed(0);
              }}
              aria-label="Réinitialiser le chronomètre"
              className="p-1.5 text-stone-600 hover:text-stone-950 border border-stone-200 rounded-lg hover:bg-stone-50"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Section Filter + Exam Selector */}
      <section className="space-y-4 no-print">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3EFE6] rounded-lg border border-stone-200 w-fit">
          {[
            { id: 'all', label: 'Tous les sujets (4)' },
            { id: 'math', label: 'Section Mathématiques (4h)' },
            { id: 'sciences', label: 'Sciences Expérimentales (3h)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                const next = tab.id as 'all' | SectionId;
                setSectionFilter(next);
                const firstMatch = MOCK_EXAMS.find((e) => next === 'all' || e.section === next);
                if (firstMatch) setSelectedExamId(firstMatch.id);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                sectionFilter === tab.id ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {visibleExams.map((exam) => {
            const isSelected = exam.id === activeExam.id;
            const accentBorder =
              exam.section === 'math' ? 'border-[#1E3A8A] bg-white' : 'border-[#14532D] bg-white';
            return (
              <button
                key={exam.id}
                onClick={() => setSelectedExamId(exam.id)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  isSelected
                    ? `${accentBorder} ring-1 ring-inset ring-stone-900/10`
                    : 'bg-white/70 border-stone-200 hover:bg-white'
                }`}
              >
                <p
                  className={`text-[11px] font-semibold uppercase tracking-wider ${
                    exam.section === 'math' ? 'text-[#1E3A8A]' : 'text-[#14532D]'
                  }`}
                >
                  {exam.section === 'math' ? 'Bac Mathématiques' : 'Bac Sciences Exp.'} · {exam.duree}
                </p>
                <p className="font-serif text-lg font-semibold text-stone-900 mt-1 leading-snug">
                  <InlineMath content={exam.titre} />
                </p>
                <p className="font-mono text-xs text-stone-500 mt-2 tabular-nums">
                  Coeff. {exam.coefficient} · {exam.exercices.length} exercices · /{exam.baremeTotal}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Exam Sheet */}
      <section className="space-y-6">
        <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4">
            <div>
              <div className="text-xs text-stone-500 font-medium">
                Épreuve de Mathématiques <span aria-hidden="true">·</span>{' '}
                {activeExam.section === 'math' ? 'Section Mathématiques' : 'Section Sciences Expérimentales'}{' '}
                <span aria-hidden="true">·</span> Durée : {activeExam.duree} <span aria-hidden="true">·</span>{' '}
                Coefficient {activeExam.coefficient}
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 mt-1">
                <InlineMath content={activeExam.titre} />
              </h2>
              <p className="text-sm text-stone-600 mt-1">
                <InlineMath content={activeExam.sousTitre} />
              </p>
            </div>
            <div className="font-mono text-sm font-semibold text-stone-900 bg-[#F3EFE6] px-4 py-2 rounded-lg border border-stone-200 tabular-nums">
              Barème : {activeExam.baremeTotal} pts
            </div>
          </div>

          <ul className="list-disc pl-5 space-y-1 text-xs text-stone-600">
            {activeExam.consignes.map((c, idx) => (
              <li key={idx}>{c}</li>
            ))}
          </ul>
        </div>

        {/* Exercises List */}
        <div className="space-y-5">
          {activeExam.exercices.map((ex) => {
            const key = `${activeExam.id}-ex-${ex.numero}`;
            const showHint = !!openHints[key];
            const showCorr = !!openCorrections[key];
            const showAnal = !!openAnalyses[key];

            return (
              <article key={key} className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-stone-100 pb-3">
                  <div>
                    <p className="text-xs text-stone-500 font-medium">
                      Exercice {ex.numero} <span aria-hidden="true">·</span> {ex.theme}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-stone-900 mt-0.5">
                      <InlineMath content={ex.titre} />
                    </h3>
                  </div>
                  <span className="font-mono text-sm font-semibold text-stone-800 tabular-nums">
                    {ex.bareme} points
                  </span>
                </div>

                <MathRenderer content={ex.enonce} className="text-[15px]" />

                <div className="flex flex-wrap items-center gap-2.5 pt-2 no-print">
                  <button
                    onClick={() => setOpenHints((p) => ({ ...p, [key]: !p[key] }))}
                    className="px-3 py-1.5 text-xs font-medium border border-stone-200 rounded-md text-stone-700 hover:bg-stone-50"
                  >
                    {showHint ? 'Masquer l’indication' : 'Indication'}
                  </button>
                  <button
                    onClick={() => setOpenCorrections((p) => ({ ...p, [key]: !p[key] }))}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md inline-flex items-center gap-1.5 ${
                      showCorr
                        ? 'bg-stone-800 text-white'
                        : 'bg-[#F3EFE6] text-stone-800 hover:bg-[#E7E0D3]'
                    }`}
                  >
                    {showCorr ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {showCorr ? 'Masquer le corrigé' : 'Corrigé intégral & barème'}
                  </button>
                  <button
                    onClick={() => setOpenAnalyses((p) => ({ ...p, [key]: !p[key] }))}
                    className="px-3 py-1.5 text-xs font-medium border border-stone-200 rounded-md text-stone-700 hover:bg-stone-50"
                  >
                    {showAnal ? 'Masquer l’analyse' : 'Analyse pédagogique'}
                  </button>
                </div>

                {showHint && (
                  <div className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-4">
                    <p className="text-xs uppercase tracking-wider font-semibold text-stone-500 mb-1">
                      Piste de résolution
                    </p>
                    <MathRenderer content={ex.indications} className="text-sm" />
                  </div>
                )}

                {showCorr && (
                  <div className="bg-[#FBF9F5] border border-stone-200 rounded-lg p-5 space-y-4">
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-stone-500 mb-2">
                        Répartition détaillée du barème ({ex.bareme} pts)
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-xs text-stone-700 font-mono">
                        {ex.baremeDetaille.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-3 border-t border-stone-200">
                      <p className="text-xs uppercase tracking-wider font-semibold text-[#14532D] mb-2">
                        Corrigé intégral rédigé
                      </p>
                      <MathRenderer content={ex.correction} className="text-sm" />
                    </div>
                  </div>
                )}

                {showAnal && (
                  <div className="bg-[#FAF6F0] border border-[#D6CEBE] rounded-lg p-4">
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#9A3412] mb-1">
                      Analyse du jury &amp; points de vigilance
                    </p>
                    <MathRenderer content={ex.analysePedagogique} className="text-sm" />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
