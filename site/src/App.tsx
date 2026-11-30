import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Sidebar } from './components/Sidebar';
import { LessonView } from './components/LessonView';
import { CurriculumOverview } from './components/CurriculumOverview';
import { useProgress } from './hooks/useProgress';
import { allLessons, coreLessons, modulesData, searchIndex } from './content/lessons/allLessons';
import confetti from 'canvas-confetti';
import { RoadmapView, type RoadmapData } from './components/RoadmapView';
import { roadmap } from './content/roadmap.generated';
import { stageExtras } from './content/roadmapExtras';
import { ProjectsView } from './components/ProjectsView';
import { DotnetTerminal } from './components/DotnetTerminal';
import { BrandIcon } from './components/BrandIcon';
import { siDotnet, siNuget, siDocker, siPostgresql, siGithubactions } from 'simple-icons';

const STACK = [
  { icon: siDotnet, label: '.NET', color: '#b39dfc' },
  { icon: null, label: 'C#', color: '' },
  { icon: siNuget, label: 'NuGet', color: '#5aa9e6' },
  { icon: siPostgresql, label: 'PostgreSQL', color: '#6f8fef' },
  { icon: siDocker, label: 'Docker', color: undefined },
  { icon: siGithubactions, label: 'GitHub Actions', color: undefined },
];
const Stack = () => (
  <ul className="flex flex-wrap gap-2" aria-label="What you will use">
    {STACK.map((t) => (
      <li key={t.label} className="inline-flex h-9 items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 pl-2.5 pr-3.5 text-sm text-slate-300">
        {t.icon ? <BrandIcon icon={t.icon} className="h-4 w-4" color={t.color} /> : <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#512bd4] text-[9px] font-bold text-white" aria-hidden="true">C#</span>}
        {t.label}
      </li>
    ))}
  </ul>
);

const RoadmapLink = ({ to, className, children }: { to: string; className?: string; children: React.ReactNode }) => (
  <a href={`#/${to}`} className={className}>{children}</a>
);
// Old course entry points now open the roadmap
const ROADMAP_ALIASES = ['', 'home', 'dashboard', 'roadmap', 'learning-paths'];

// Lazy loaded views for instant initial paint & top Lighthouse scores
const StudyPlanner = lazy(() => import('./components/StudyPlanner').then(m => ({ default: m.StudyPlanner })));
const CareerHub = lazy(() => import('./components/CareerHub').then(m => ({ default: m.CareerHub })));
const CertificationsGuide = lazy(() => import('./components/CertificationsGuide').then(m => ({ default: m.CertificationsGuide })));
const ResourceLibrary = lazy(() => import('./components/ResourceLibrary').then(m => ({ default: m.ResourceLibrary })));
const CheatSheets = lazy(() => import('./components/CheatSheets').then(m => ({ default: m.CheatSheets })));
const GlossaryView = lazy(() => import('./components/GlossaryView').then(m => ({ default: m.GlossaryView })));
const LegalPages = lazy(() => import('./components/LegalPages').then(m => ({ default: m.LegalPages })));
const SearchModal = lazy(() => import('./components/SearchModal').then(m => ({ default: m.SearchModal })));
const CertificateModal = lazy(() => import('./components/CertificateModal').then(m => ({ default: m.CertificateModal })));
const JargonBusterModal = lazy(() => import('./components/JargonBusterModal').then(m => ({ default: m.JargonBusterModal })));

// Learning Support Addendum Views
const HowToLearnView = lazy(() => import('./components/HowToLearnView').then(m => ({ default: m.HowToLearnView })));
const StuckHelpView = lazy(() => import('./components/StuckHelpView').then(m => ({ default: m.StuckHelpView })));
const RegionalResourcesView = lazy(() => import('./components/RegionalResourcesView').then(m => ({ default: m.RegionalResourcesView })));
const FreeTiersView = lazy(() => import('./components/FreeTiersView').then(m => ({ default: m.FreeTiersView })));
const DailyPracticeView = lazy(() => import('./components/DailyPracticeView').then(m => ({ default: m.DailyPracticeView })));

export function App() {
  const {
    state,
    isCompleted,
    toggleComplete,
    recordQuizScore,
    toggleBookmark,
    isBookmarked,
    saveNote,
    setLastVisited,
    setLearnerName,
    saveMockTestScore,
    updatePlanner,
    recordProblemSolved,
  } = useProgress();

  // Navigation State: default to home (Dashboard) unless hash specifies otherwise
  const getInitialView = () => {
    if (typeof window === 'undefined') return 'home';
    const hash = window.location.hash.replace(/^#\/?/, '').split('#')[0];
    if (hash.startsWith('lesson/')) return 'lesson';
    if (ROADMAP_ALIASES.includes(hash)) return 'home';
    if (hash === 'course' || hash === 'curriculum') return 'course';
    if (hash === 'roadmap' || hash === 'learning-paths') return 'roadmap';
    if (hash === 'practice' || hash === 'daily-practice') return 'practice';
    if (hash === 'exam-prep' || hash === 'career') return 'exam-prep';
    if (hash === 'cheat-sheets' || hash === 'cheatsheets') return 'cheatsheets';
    return hash;
  };

  const [activeView, setActiveView] = useState<string>(getInitialView);
  const [currentLessonSlug, setCurrentLessonSlug] = useState<string>(allLessons[0]?.slug || '');
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => (typeof window !== 'undefined' ? window.innerWidth >= 1024 : true));
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [isJargonOpen, setIsJargonOpen] = useState(false);
  const [jargonInitialTerm, setJargonInitialTerm] = useState<string | undefined>(undefined);

  // Sync hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const [hash, anchor] = window.location.hash.replace(/^#\/?/, '').split('#');
      if (anchor) setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
      if (hash.startsWith('lesson/')) {
        const slug = hash.replace('lesson/', '');
        const exists = allLessons.find((l) => l.slug === slug);
        if (exists) {
          setCurrentLessonSlug(slug);
          setActiveView('lesson');
          setLastVisited(slug);
        }
      } else if (ROADMAP_ALIASES.includes(hash)) {
        setActiveView('home');
      } else if (hash === 'course' || hash === 'curriculum') {
        setActiveView('course');
      } else if (hash === 'practice' || hash === 'daily-practice') {
        setActiveView('practice');
      } else if (hash === 'exam-prep' || hash === 'career') {
        setActiveView('exam-prep');
      } else if (hash === 'cheat-sheets' || hash === 'cheatsheets') {
        setActiveView('cheatsheets');
      } else if (hash) {
        setActiveView(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [setLastVisited]);

  // Global Keyboard Shortcuts (Ctrl+K / Cmd+K for Search, Ctrl+B / Cmd+B for Sidebar, Ctrl+J / Cmd+J for Jargon)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setIsSidebarOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        setJargonInitialTerm(undefined);
        setIsJargonOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Listen for custom jargon modal trigger event
  useEffect(() => {
    const handleCustomJargon = (e: any) => {
      setJargonInitialTerm(e.detail || undefined);
      setIsJargonOpen(true);
    };
    window.addEventListener('open-jargon-modal', handleCustomJargon as EventListener);
    return () => window.removeEventListener('open-jargon-modal', handleCustomJargon as EventListener);
  }, []);

  const navigateTo = (view: string) => {
    setActiveView(view);
    if (view === 'portal') {
      window.location.hash = '#/portal';
    } else {
      window.location.hash = `#/${view}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLesson = (slug: string) => {
    setCurrentLessonSlug(slug);
    setActiveView('lesson');
    setLastVisited(slug);
    window.location.hash = `#/lesson/${slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSelect = (url: string) => {
    if (url.startsWith('lesson:')) {
      handleSelectLesson(url.replace('lesson:', ''));
    } else {
      navigateTo(url);
    }
  };

  const handleQuizCompletion = (score: number) => {
    recordQuizScore(currentLessonSlug, score);
    if (score >= 70) {
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.8 },
        });
      } catch (e) {
        console.error(e);
      }
    }
  };

  const currentLesson = allLessons.find((l) => l.slug === currentLessonSlug) || allLessons[0];
  const currentIndex = allLessons.findIndex((l) => l.slug === currentLesson.slug);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : undefined;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : undefined;

  // Progress and the certificate are based on the main platform course; the exam track is optional.
  const totalLessons = coreLessons.length;
  const completedCoreCount = coreLessons.filter((l) => state.completedLessons.includes(l.slug)).length;
  const progressPercent = totalLessons > 0 ? Math.round((completedCoreCount / totalLessons) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-slate-950 text-slate-100">
      {/* Top Header */}
      <Header
        onOpenSearch={() => setIsSearchOpen(true)}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
        activeTab={activeView}
        onNavigate={navigateTo}
        progressPercent={progressPercent}
        onOpenJargon={() => {
          setJargonInitialTerm(undefined);
          setIsJargonOpen(true);
        }}
      />

      {/* Main Container */}
      <div className="flex-1 flex w-full">
        {/* Collapsible Left Sidebar (shown only when in lesson view) */}
        {activeView === 'lesson' && (
          <Sidebar
            modules={modulesData}
            currentSlug={currentLesson.slug}
            onSelectLesson={handleSelectLesson}
            onNavigate={navigateTo}
            completedLessons={state.completedLessons}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}

        {/* View Router Body & Responsive Footer Container */}
        <div
          className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out ${
            activeView === 'lesson' && isSidebarOpen ? 'lg:pl-80' : 'pl-0'
          }`}
        >
          <main className="flex-1 min-w-0">
            <Suspense fallback={<div className="p-16 text-center text-sm text-slate-400">Loading learning module...</div>}>
              {/* PAGE 1: / or /home or /dashboard (Home / Dashboard) */}
              {activeView === 'home' ? (
                <RoadmapView
                  roadmap={roadmap as unknown as RoadmapData}
                  extras={stageExtras}
                  storageKey="karmatix-dotnet:v1:roadmap"
                  heroCta={{ to: 'projects', label: 'See the tested projects' }}
                  InternalLink={RoadmapLink}
                  heroVisual={<DotnetTerminal />}
                  stack={<Stack />}
                />
              ) : /* PAGE 2: /course or /curriculum (Curriculum Hub) */
              activeView === 'course' || activeView === 'curriculum' ? (
                <CurriculumOverview
                  modules={modulesData}
                  completedLessons={state.completedLessons}
                  onSelectLesson={handleSelectLesson}
                  onNavigate={navigateTo}
                />
              ) : /* PAGE 3: /roadmap or /learning-paths (Visual Career Roadmap) */
              activeView === 'projects' ? (
                <ProjectsView />
              ) : /* PAGE 4: /lesson/:lessonId (The Core 8-Part Lesson View) */
              activeView === 'lesson' ? (
                <LessonView
                  lesson={currentLesson}
                  isCompleted={isCompleted(currentLesson.slug)}
                  isBookmarked={isBookmarked(currentLesson.slug)}
                  savedNote={state.notes[currentLesson.slug] || ''}
                  quizScore={state.quizScores[currentLesson.slug]}
                  onToggleComplete={() => toggleComplete(currentLesson.slug)}
                  onToggleBookmark={() => toggleBookmark(currentLesson.slug)}
                  onSaveNote={(note) => saveNote(currentLesson.slug, note)}
                  onQuizComplete={handleQuizCompletion}
                  prevLesson={prevLesson ? { slug: prevLesson.slug, title: prevLesson.title } : undefined}
                  nextLesson={nextLesson ? { slug: nextLesson.slug, title: nextLesson.title } : undefined}
                  onNavigate={(dest) => {
                    if (dest === 'curriculum' || dest === 'course') navigateTo('course');
                    else handleSelectLesson(dest);
                  }}
                  onOpenJargon={() => {
                    setJargonInitialTerm(undefined);
                    setIsJargonOpen(true);
                  }}
                />
              ) : /* PAGE 5: /exam-prep or /career (Exam & Technical Interview Hub) */
              activeView === 'exam-prep' || activeView === 'career' ? (
                <CareerHub
                  onSaveMockScore={saveMockTestScore}
                  mockScores={state.mockTestScores}
                />
              ) : /* PAGE 6: /practice or /daily-practice (Interactive Practice Lab) */
              activeView === 'practice' || activeView === 'daily-practice' ? (
                <DailyPracticeView
                  streakData={state.dailyPractice}
                  onRecordProblemSolved={recordProblemSolved}
                />
              ) : /* PAGE 7: /resources (Curated Verified Tools & Docs Library) */
              activeView === 'resources' ? (
                <ResourceLibrary />
              ) : /* PAGE 8: /certifications (Certifications & Career Guide) */
              activeView === 'certifications' ? (
                <CertificationsGuide />
              ) : /* PAGE 9: /cheat-sheets or /cheatsheets (Quick Reference Cards) */
              activeView === 'cheatsheets' ? (
                <CheatSheets />
              ) : /* PAGE 10: /glossary (1-Line Plain English Dictionary) */
              activeView === 'glossary' ? (
                <GlossaryView />
              ) : activeView === 'planner' ? (
                <StudyPlanner
                  completedCount={completedCoreCount}
                  totalLessons={totalLessons}
                  plannerState={state.planner}
                  onUpdatePlanner={updatePlanner}
                  onNavigateToLesson={handleSelectLesson}
                />
              ) : activeView === 'how-to-learn' ? (
                <HowToLearnView onNavigateToCurriculum={() => navigateTo('course')} />
              ) : activeView === 'get-help' ? (
                <StuckHelpView />
              ) : activeView === 'regional-resources' ? (
                <RegionalResourcesView />
              ) : activeView === 'free-tiers' ? (
                <FreeTiersView />
              ) : activeView === 'privacy' || activeView === 'terms' || activeView === 'contact' ? (
                <LegalPages page={activeView as any} />
              ) : (
                /* 404 Not Found fallback */
                <div className="py-20 text-center space-y-4">
                  <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Page Not Found</h2>
                  <p className="text-slate-500">The requested page or lesson could not be located.</p>
                  <div className="flex items-center justify-center gap-3">
                    <button
                      onClick={() => navigateTo('home')}
                      className="px-4 py-2 bg-violet-600 text-white rounded-lg text-sm font-semibold hover:bg-violet-700 transition-colors shadow-sm"
                    >
                      Open the roadmap
                    </button>
                    <button
                      onClick={() => navigateTo('course')}
                      className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-lg text-sm font-semibold hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
                    >
                      Browse notes
                    </button>
                  </div>
                </div>
              )}
            </Suspense>
          </main>

          {/* Footer with Ko-fi chai donation links */}
          <Footer onNavigate={navigateTo} />
        </div>
      </div>

      {/* Global Search Modal */}
      {isSearchOpen && (
        <Suspense fallback={null}>
          <SearchModal
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
            items={searchIndex}
            onSelect={handleSearchSelect}
          />
        </Suspense>
      )}

      {/* Jargon Buster Modal */}
      {isJargonOpen && (
        <Suspense fallback={null}>
          <JargonBusterModal
            isOpen={isJargonOpen}
            onClose={() => setIsJargonOpen(false)}
            initialTermId={jargonInitialTerm}
          />
        </Suspense>
      )}

      {/* Course Completion Certificate Modal */}
      {isCertModalOpen && (
        <Suspense fallback={null}>
          <CertificateModal
            isOpen={isCertModalOpen}
            onClose={() => setIsCertModalOpen(false)}
            defaultLearnerName={state.learnerName}
            onSaveName={setLearnerName}
          />
        </Suspense>
      )}
    </div>
  );
}
