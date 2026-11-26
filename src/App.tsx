/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Menu, Printer, X } from 'lucide-react';
import { SectionId } from './types/mathBook';
import { TOME_1_CHAPTERS, TOME_2_CHAPTERS } from './data/booksIndex';
import { LibraryHome } from './components/LibraryHome';
import { BookReader } from './components/BookReader';
import { CurriculumAndAnalysisView } from './components/CurriculumAndAnalysisView';
import { ExerciseBankView } from './components/ExerciseBankView';
import { MockExamsView } from './components/MockExamsView';
import { ToolsAndSourcesView } from './components/ToolsAndSourcesView';

type AppView = 'ouvrages' | 'reader' | 'programme' | 'banque' | 'examens' | 'outils';

const STORAGE_CHAPTERS_KEY = 'bac_tn_mastered_chapters_v1';
const STORAGE_EXERCISES_KEY = 'bac_tn_solved_exercises_v1';

function readStoredIds(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [view, setView] = useState<AppView>('ouvrages');
  const [readerSection, setReaderSection] = useState<SectionId>('math');
  const [readerTarget, setReaderTarget] = useState<string | 'toc' | 'foundations'>('toc');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const [masteredChapters, setMasteredChapters] = useState<string[]>(() =>
    readStoredIds(STORAGE_CHAPTERS_KEY)
  );
  const [solvedExercises, setSolvedExercises] = useState<string[]>(() =>
    readStoredIds(STORAGE_EXERCISES_KEY)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CHAPTERS_KEY, JSON.stringify(masteredChapters));
    } catch {
      // Ignore storage quota errors
    }
  }, [masteredChapters]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_EXERCISES_KEY, JSON.stringify(solvedExercises));
    } catch {
      // Ignore storage quota errors
    }
  }, [solvedExercises]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBook = (section: SectionId, target: string | 'toc' | 'foundations' = 'toc') => {
    setReaderSection(section);
    setReaderTarget(target);
    setView('reader');
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const handleSwitchSection = (nextSection: SectionId) => {
    setReaderSection(nextSection);
    // Keep TOC or Foundations if active, otherwise reset to TOC of the chosen volume
    if (readerTarget !== 'toc' && readerTarget !== 'foundations') {
      const targetChapters = nextSection === 'math' ? TOME_1_CHAPTERS : TOME_2_CHAPTERS;
      setReaderTarget(targetChapters[0]?.id || 'toc');
    }
    scrollToTop();
  };

  const handleNavigate = (nextView: AppView) => {
    if (nextView === 'reader') {
      setView('reader');
    } else {
      setView(nextView);
    }
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const toggleChapterMastered = (chapterId: string) => {
    setMasteredChapters((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const toggleExerciseSolved = (exId: string) => {
    setSolvedExercises((prev) =>
      prev.includes(exId) ? prev.filter((id) => id !== exId) : [...prev, exId]
    );
  };

  const navItems: { id: AppView; label: string }[] = [
    { id: 'ouvrages', label: 'Ouvrages' },
    { id: 'programme', label: 'Programme' },
    { id: 'banque', label: 'Banque' },
    { id: 'examens', label: 'Examens' },
    { id: 'outils', label: 'Outils' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            onClick={() => handleNavigate('ouvrages')}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 text-left"
          >
            Collection Baccalauréat · Maths
          </button>

          {/* Zone 2: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navigation principale">
            {navItems.map((item) => {
              const active =
                view === item.id || (item.id === 'ouvrages' && view === 'reader');
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`py-1 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    active
                      ? 'border-stone-900 text-stone-950'
                      : 'border-transparent text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-stone-900 text-white rounded-lg hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Imprimer
            </button>
            <button
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Menu de navigation"
              className="md:hidden p-2 text-stone-700 hover:text-stone-950 border border-stone-200 rounded-lg bg-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200 bg-[#FBF9F5] px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const active =
                view === item.id || (item.id === 'ouvrages' && view === 'reader');
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
                    active ? 'bg-stone-900 text-white' : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                window.print();
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-100 flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              Imprimer la page
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'ouvrages' && (
          <LibraryHome
            masteredChapters={masteredChapters}
            onOpenBook={handleOpenBook}
            onNavigateView={(v) => handleNavigate(v)}
          />
        )}

        {view === 'reader' && (
          <BookReader
            section={readerSection}
            activeChapterId={readerTarget}
            masteredChapters={masteredChapters}
            solvedExercises={solvedExercises}
            onSwitchSection={handleSwitchSection}
            onSelectTarget={(t) => {
              setReaderTarget(t);
              scrollToTop();
            }}
            onToggleChapterMastered={toggleChapterMastered}
            onToggleExerciseSolved={toggleExerciseSolved}
          />
        )}

        {view === 'programme' && (
          <CurriculumAndAnalysisView
            onOpenChapter={(sec, chId) => handleOpenBook(sec, chId)}
          />
        )}

        {view === 'banque' && (
          <ExerciseBankView
            solvedExercises={solvedExercises}
            onToggleExerciseSolved={toggleExerciseSolved}
            onOpenChapter={(sec, chId) => handleOpenBook(sec, chId)}
          />
        )}

        {view === 'examens' && <MockExamsView />}

        {view === 'outils' && (
          <ToolsAndSourcesView
            onOpenChapter={(sec, chId) => handleOpenBook(sec, chId)}
          />
        )}
      </main>

      {/* Academic Footer */}
      <footer className="border-t border-stone-200 bg-white mt-16 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            Collection Baccalauréat Tunisien — Mathématiques (Tome 1 : Section Mathématiques · Tome 2 : Sciences Expérimentales)
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleNavigate('programme')}
              className="hover:text-stone-900 underline underline-offset-4"
            >
              Couverture CNP
            </button>
            <button
              onClick={() => handleNavigate('outils')}
              className="hover:text-stone-900 underline underline-offset-4"
            >
              Sources vérifiées
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
