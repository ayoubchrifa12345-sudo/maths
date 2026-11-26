import { ChapterData, ExerciseItem, SectionId } from '../types/mathBook';
import { TOME1_CHAPTERS_A } from './tome1ChaptersA';
import { TOME1_CHAPTERS_B } from './tome1ChaptersB';
import { TOME1_CHAPTERS_C } from './tome1ChaptersC';
import { TOME2_CHAPTERS_A } from './tome2ChaptersA';
import { TOME2_CHAPTERS_B } from './tome2ChaptersB';

export const TOME_1_CHAPTERS: ChapterData[] = [
  ...TOME1_CHAPTERS_A,
  ...TOME1_CHAPTERS_B,
  ...TOME1_CHAPTERS_C,
];

export const TOME_2_CHAPTERS: ChapterData[] = [
  ...TOME2_CHAPTERS_A,
  ...TOME2_CHAPTERS_B,
];

export function getChaptersBySection(section: SectionId): ChapterData[] {
  return section === 'math' ? TOME_1_CHAPTERS : TOME_2_CHAPTERS;
}

export const GLOBAL_EXERCISE_BANK: ExerciseItem[] = [
  ...TOME_1_CHAPTERS.flatMap((ch) => [...ch.exercices, ...ch.lyceePilote.exercices]),
  ...TOME_2_CHAPTERS.flatMap((ch) => [...ch.exercices, ...ch.lyceePilote.exercices]),
];
