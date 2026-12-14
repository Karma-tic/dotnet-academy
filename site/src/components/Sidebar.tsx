import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, ChevronDown, BookOpen, Layers, PanelLeftClose, Search } from 'lucide-react';

export interface LessonMeta {
  slug: string;
  title: string;
  module: number;
  duration: number; // in mins
  reviewStatus: 'draft' | 'reviewed';
}

export interface ModuleMeta {
  id: number;
  title: string;
  description: string;
  lessons: LessonMeta[];
  /** Display label such as "Part 3" or "Optional". */
  shortLabel?: string;
  /** Core platform path or the optional exam and interview track. */
  track?: 'core' | 'exam';
}

export interface SidebarProps {
  modules: ModuleMeta[];
  currentSlug: string;
  onSelectLesson: (slug: string) => void;
  onNavigate?: (view: string) => void;
  completedLessons: string[];
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  modules,
  currentSlug,
  onSelectLesson,
  onNavigate,
  completedLessons,
  isOpen,
  onClose,
}) => {
  // Find which module contains the current lesson and keep it open
  const currentModule = modules.find((m) => m.lessons.some((l) => l.slug === currentSlug))?.id ?? 0;
  const [openModules, setOpenModules] = useState<number[]>([currentModule]);
  const [filterQuery, setFilterQuery] = useState('');

  const toggleModule = (modId: number) => {
    setOpenModules((prev) =>
      prev.includes(modId) ? prev.filter((id) => id !== modId) : [...prev, modId]
    );
  };

  const allSidebarLessons = modules.flatMap((m) =>
    m.lessons.map((l) => ({ ...l, moduleTitle: m.title }))
  );

  const filteredLessons = filterQuery.trim()
    ? allSidebarLessons.filter(
        (l) =>
          l.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
          l.slug.toLowerCase().includes(filterQuery.toLowerCase()) ||
          l.moduleTitle.toLowerCase().includes(filterQuery.toLowerCase())
      )
    : null;

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-16 bottom-0 left-0 z-40 w-72 sm:w-80 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } overflow-y-auto flex flex-col shadow-lg lg:shadow-none`}
        aria-label="Course curriculum navigation"
      >
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Layers className="w-4 h-4 text-violet-500" />
            <span>Course Parts</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
              {completedLessons.length} Done
            </span>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Hide sidebar (shortcut: Ctrl+B or [)"
              aria-label="Hide sidebar"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sidebar Top Filter */}
        <div className="border-b border-slate-200 p-3.5 dark:border-slate-800">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Filter lessons..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-2">
          {filteredLessons ? (
            /* Filtered Flat List */
            <div className="space-y-1">
              <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Matches ({filteredLessons.length})
              </div>
              {filteredLessons.map((lesson) => {
                const isLessonDone = completedLessons.includes(lesson.slug);
                const isActive = currentSlug === lesson.slug;

                return (
                  <button
                    key={lesson.slug}
                    onClick={() => {
                      onSelectLesson(lesson.slug);
                      if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                        onClose();
                      }
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition text-left ${
                      isActive
                        ? 'bg-violet-50 font-bold text-violet-700 dark:bg-violet-950/50 dark:text-violet-300 ring-1 ring-violet-500/20'
                        : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0 pr-2">
                      {isLessonDone ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-slate-300 dark:border-slate-600 shrink-0" />
                      )}
                      <span className="truncate">{lesson.title}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono shrink-0">
                      {lesson.module === 11 ? 'OPT' : `P${lesson.module}`}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            /* Full Modules Accordion */
            modules.map((mod) => {
            const isModuleOpen = openModules.includes(mod.id);
            const modCompletedCount = mod.lessons.filter((l) =>
              completedLessons.includes(l.slug)
            ).length;
            const isFullyCompleted = modCompletedCount === mod.lessons.length && mod.lessons.length > 0;

            return (
              <div
                key={mod.id}
                className="rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/40 dark:bg-slate-950/20 overflow-hidden"
              >
                {/* Module Header Button */}
                <button
                  onClick={() => toggleModule(mod.id)}
                  className="w-full flex items-center justify-between p-3 text-left hover:bg-slate-100/70 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    <span className="text-xs font-bold text-violet-600 dark:text-violet-400 shrink-0">
                      {mod.shortLabel || `M${mod.id}`}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                      {mod.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {isFullyCompleted && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    )}
                    {isModuleOpen ? (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {/* Lessons list */}
                {isModuleOpen && (
                  <div className="p-1.5 space-y-1 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/60">
                    {mod.lessons.map((lesson) => {
                      const isActive = currentSlug === lesson.slug;
                      const isLessonDone = completedLessons.includes(lesson.slug);

                      return (
                        <button
                          key={lesson.slug}
                          onClick={() => {
                            onSelectLesson(lesson.slug);
                            if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                              onClose();
                            }
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors text-left ${
                            isActive
                              ? 'bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300 font-semibold shadow-xs'
                              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0 pr-2">
                            <BookOpen className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-violet-600' : 'text-slate-400'}`} />
                            <span className="truncate">{lesson.title}</span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {lesson.reviewStatus === 'reviewed' && (
                              <span className="text-[9px] px-1 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 rounded-sm">
                                Rev
                              </span>
                            )}
                            {isLessonDone && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }))}
        </nav>

        {/* Learning Support Hub */}
        {onNavigate && (
          <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-1 bg-slate-50/50 dark:bg-slate-950/20">
            <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Learning Support
            </div>
            {[
              { id: 'how-to-learn', label: 'How to Learn (10m Guide)', icon: '💡' },
              { id: 'learning-paths', label: 'Learning Paths by Goal', icon: '🧭' },
              { id: 'daily-practice', label: 'Daily practice', icon: '🔥' },
              { id: 'get-help', label: 'Stuck? Get Help', icon: '🆘' },
              { id: 'regional-resources', label: 'Hindi & Indian Resources', icon: '🇮🇳' },
              { id: 'free-tiers', label: 'Free Cloud Tiers Guide', icon: '☁️' },
              { id: 'cheatsheets', label: 'Offline Kit (Cheat Sheets)', icon: '📄' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  if (typeof window !== 'undefined' && window.innerWidth < 1024) onClose();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-violet-600 dark:hover:text-violet-400 transition-colors text-left"
              >
                <span>{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        )}
      </aside>
    </>
  );
};

