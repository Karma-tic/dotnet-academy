import { interviewQuestions } from '../content/career/interviewQuestions';
import { mockTests } from '../content/career/mockTests';
import React from 'react';
import { ArrowRight, Award, Sparkles } from 'lucide-react';
import { Button } from './ui/Button';
import { ModuleMeta } from './Sidebar';
import { siteConfig } from '../config/site';
import { PartPicker } from './PartPicker';

export interface CurriculumOverviewProps {
  modules: ModuleMeta[];
  completedLessons: string[];
  onSelectLesson: (slug: string) => void;
  onNavigate: (view: string) => void;
  lastVisited?: string | null;
}

export const CurriculumOverview: React.FC<CurriculumOverviewProps> = ({
  modules,
  completedLessons,
  onSelectLesson,
  onNavigate: _onNavigate,
  lastVisited,
}) => {
  const resumePart = completedLessons.length || lastVisited
    ? modules.find((m) => m.lessons.some((l) => l.slug === lastVisited))?.id
    : undefined;
  const coreModules = modules.filter((m) => m.track !== 'exam');
  const totalLessons = coreModules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedCount = coreModules.reduce(
    (acc, m) => acc + m.lessons.filter((l) => completedLessons.includes(l.slug)).length,
    0
  );

  return (
    <div className="space-y-12 py-6 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Hero Section */}
      <section className="text-center space-y-5 pt-4 pb-4">
        <div className="inline-flex max-w-full items-center justify-center gap-2 px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800/60 text-violet-700 dark:text-violet-300 text-xs font-semibold shadow-xs">
          <Sparkles className="w-3.5 h-3.5 shrink-0 text-violet-500" />
          <span className="hidden sm:inline">{siteConfig.versions.headerBadgeText}</span>
          <span className="sm:hidden text-[11px]">Verified on .NET 10 LTS • C# 14</span>
        </div>

        <div className="space-y-3 max-w-3xl mx-auto px-2">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
            Learn .NET <span className="block sm:inline text-violet-600 dark:text-violet-400">the clear way.</span>
          </h1>
          <p className="text-sm sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            A free course by <strong className="text-slate-900 dark:text-white">Karmatix</strong> on .NET as a platform: how the runtime works, the SDK and tooling, data and web backends, architecture, and how real teams ship and run .NET services.
          </p>
        </div>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button
            variant="primary"
            size="lg"
            onClick={() => onSelectLesson(modules[0]?.lessons[0]?.slug || '')}
            className="w-full sm:w-auto shadow-md hover:shadow-violet-500/20"
          >
            Start Part 1: Meet .NET
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>

          <a
            href="https://learn.karmatix.in/roadmaps/dotnet/"
            className="inline-flex w-full items-center justify-center rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white sm:w-auto"
          >
            <Award className="w-4 h-4 mr-2 text-violet-500" />
            See the full .NET roadmap
          </a>
        </div>

        {/* Trust Badges */}
        <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-3xl mx-auto text-left">
          {[
            { label: 'Compilable Projects', val: '100% Tested', desc: 'Every code sample builds with -warnaserror' },
            { label: 'Hands-on Tasks', val: 'Every Lesson', desc: 'Real tools: dotnet CLI, Docker, EF Core, CI' },
            { label: 'Zero-Trackers', val: 'DPDP Act', desc: '100% private, local browser storage only' },
            { label: 'Optional Interview Prep', val: `${interviewQuestions.length} Q&As`, desc: `${mockTests.length} timed mock tests in the Career Hub` },
          ].map((item, idx) => (
            <div key={idx} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 block">{item.label}</span>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{item.val}</p>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modules Catalog */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Course Parts
            </h2>
            <p className="text-xs text-slate-500">
              {modules.length} parts, in order. Pick one to see its lessons. The last one, exams and interviews, is optional.
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {completedCount} of {totalLessons} Lessons Finished
          </span>
        </div>

        <PartPicker
          parts={modules}
          done={(slug) => completedLessons.includes(slug)}
          onSelectLesson={onSelectLesson}
          resumePartId={resumePart}
        />
      </section>

      {/* Ko-fi Chai Support Callout */}
      <section className="p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5 dark:bg-amber-950/20 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true">
            ☕
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Enjoying this course? Buy us a chai
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              The Karmatix .NET Academy is 100% free with no paywalls or user tracking. Donations help cover cloud servers, test runners, and ongoing maintenance.
            </p>
          </div>
        </div>
        <a
          href="https://ko-fi.com/karmatix"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-white shadow-xs transition-colors"
          aria-label="Enjoyed this course? Buy me a chai on Ko-fi (opens in new tab)"
        >
          <span>Enjoyed this course? Buy me a chai ☕</span>
        </a>
      </section>
    </div>
  );
};
