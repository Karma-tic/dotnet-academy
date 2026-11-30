import { LessonContent } from '../../components/LessonView';
import { ModuleMeta } from '../../components/Sidebar';
import { SearchItem } from '../../components/SearchModal';
import { module00Lessons } from './module00';
import { module01Lessons } from './module01';
import { module02Lessons } from './module02';
import { module03Lessons } from './module03';
import { module04Lessons } from './module04';
import { module05Lessons } from './module05';
import { module06Lessons } from './module06';
import { module07Lessons } from './module07';
import { module08Lessons } from './module08';
import { module09Lessons } from './module09';
import { module10Lessons } from './module10';
import { module11Lessons } from './module11';
import { glossaryData } from '../glossary/glossaryData';
import { interviewQuestions } from '../career/interviewQuestions';
import { cheatSheetsData } from '../cheatsheets/cheatsheetsData';

import { platformLessons } from './platformLessons';
import { courseStructure } from './structure';
import { lensMap } from './lensMap';

/** Every lesson in authoring order (not display order). */
const rawLessons: LessonContent[] = [
  ...module00Lessons,
  ...module01Lessons,
  ...module02Lessons,
  ...module03Lessons,
  ...module04Lessons,
  ...module05Lessons,
  ...module06Lessons,
  ...module07Lessons,
  ...module08Lessons,
  ...module09Lessons,
  ...module10Lessons,
  ...module11Lessons,
  ...platformLessons,
];

const lessonsBySlug = new Map(rawLessons.map((l) => [l.slug, l]));

/**
 * All lessons in display order, re-homed into the platform-first parts
 * defined in structure.ts. Core parts come first, the optional exam track last.
 */
export const allLessons: LessonContent[] = courseStructure.flatMap((part) =>
  part.slugs.map((slug, index) => {
    const lesson = lessonsBySlug.get(slug);
    if (!lesson) {
      throw new Error(`Course structure references unknown lesson slug "${slug}"`);
    }
    const lens = lensMap[slug] ?? lesson.lens;
    return {
      ...lesson,
      originalModule: lesson.module,
      module: part.id,
      moduleTitle: part.title,
      partLabel: part.shortLabel,
      order: index + 1,
      lens,
      quiz: lens?.scenario ? [lens.scenario, ...lesson.quiz] : lesson.quiz,
    };
  })
);

/** Lessons on the main platform path (excludes the optional exam track). */
export const coreLessons: LessonContent[] = allLessons.filter(
  (l) => courseStructure.find((p) => p.id === l.module)?.track === 'core'
);

export const modulesData: ModuleMeta[] = courseStructure.map((part) => ({
  id: part.id,
  title: part.title,
  shortLabel: part.shortLabel,
  track: part.track,
  description: part.description,
  lessons: allLessons
    .filter((l) => l.module === part.id)
    .map((l) => ({
      slug: l.slug,
      title: l.title,
      module: l.module,
      duration: l.duration,
      reviewStatus: l.reviewStatus,
    })),
}));

// Unified global search items across lessons, glossary, interview Q&A, and cheat sheets
export const searchIndex: SearchItem[] = [
  ...allLessons.map((l) => ({
    id: `lesson-${l.slug}`,
    title: l.title,
    category: 'lesson' as const,
    snippet: `${l.summary} (${l.partLabel || `Module ${l.module}`})`,
    url: `lesson:${l.slug}`,
  })),
  ...glossaryData.map((g) => ({
    id: `glossary-${g.term}`,
    title: g.term,
    category: 'glossary' as const,
    snippet: g.definition,
    url: 'glossary',
  })),
  ...interviewQuestions.map((q) => ({
    id: `qa-${q.id}`,
    title: q.question,
    category: 'interview' as const,
    snippet: `${q.category} (${q.level}) - ${q.keyTakeaway}`,
    url: 'career',
  })),
  ...cheatSheetsData.map((c) => ({
    id: `cs-${c.id}`,
    title: c.title,
    category: 'cheatsheet' as const,
    snippet: `${c.category} Quick Reference Cheat Sheet`,
    url: 'cheatsheets',
  })),
  // Learning Support & Addendum Features
  {
    id: 'page-how-to-learn',
    title: 'How to Learn .NET: 10-Minute Guide for Beginners',
    category: 'lesson' as const,
    snippet: "Type it don't paste it, reading compiler error messages, debugging techniques, and escaping tutorial hell.",
    url: 'how-to-learn',
  },
  {
    id: 'page-learning-paths',
    title: 'Learning Paths by Goal: Web API, Full-Stack, Cloud & Interview',
    category: 'lesson' as const,
    snippet: 'Visual roadmaps for Web API, Full-Stack Blazor, Cloud & DevOps, and Interview Fast Track with progress tracking.',
    url: 'learning-paths',
  },
  {
    id: 'page-stuck-help',
    title: 'Stuck? Get Help: Communities, Common Errors & Question Builder',
    category: 'interview' as const,
    snippet: 'Where to ask, interactive MCVE question template builder, and fixes for CS0103, CS0246, CS8602, NullRef.',
    url: 'get-help',
  },
  {
    id: 'page-regional-resources',
    title: 'Regional Indian-Language Resources: Hindi .NET & C# Tutorials',
    category: 'glossary' as const,
    snippet: 'Verified Hindi and Indian-language channels: CodeWithHarry, Kudvenkat, Thapa Technical, and user groups.',
    url: 'regional-resources',
  },
  {
    id: 'page-free-tiers',
    title: 'Free Cloud Tiers Guide: Azure, Codespaces, Neon, Supabase, Render, Docker Hub',
    category: 'cheatsheet' as const,
    snippet: 'Verified deployment practice tiers, exact quotas, credit card safety rules, and retired services warnings.',
    url: 'free-tiers',
  },
  {
    id: 'page-daily-practice',
    title: 'Daily Practice: Problem of the Day & Streak Counter (52 Challenges)',
    category: 'interview' as const,
    snippet: 'Daily rotating .NET coding problem, streak counter, and 52 algorithm and architecture challenges.',
    url: 'daily-practice',
  },
];

