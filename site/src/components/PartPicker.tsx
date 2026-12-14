import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react';
import type { ModuleMeta } from './Sidebar';

interface Props {
  parts: ModuleMeta[];
  onSelectLesson: (slug: string) => void;
  /** The part the learner is in; opened on arrival. New learners see nothing open. */
  resumePartId?: number;
  done: (lessonId: string) => boolean;
}

const R = 15;
const C = 2 * Math.PI * R;
const plainTitle = (t: string) => t;

/**
 * The course as a list of parts. Only the chosen part shows its lessons,
 * so the home page never lists every lesson at once.
 */
export const PartPicker: React.FC<Props> = ({ parts, resumePartId, done, onSelectLesson }) => {
  const calm = useReducedMotion();
  const [open, setOpen] = useState<number | null>(resumePartId ?? null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (resumePartId) setOpen(resumePartId); }, [resumePartId]);

  const choose = (id: number, focusPanel = false) => {
    setOpen(id);
    if (focusPanel && window.matchMedia('(max-width: 1023px)').matches) {
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }));
    }
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: parts.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    const k = (n + parts.length) % parts.length;
    choose(parts[k].id);
    tabs.current[k]?.focus();
  };

  const part = parts.find((p) => p.id === open);
  const lessons = part ? part.lessons : [];
  const first = parts[0];
  const firstLessons = first.lessons;

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start lg:gap-10">
      <div role="tablist" aria-label="Course parts" aria-orientation="vertical" className="fc-rail lg:sticky lg:top-24">
        {parts.map((p, i) => {
          const ls = p.lessons;
          const d = ls.filter((l) => done(l.slug)).length;
          const selected = p.id === open;
          const complete = ls.length > 0 && d === ls.length;
          return (
            <button
              key={p.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`part-tab-${p.id}`}
              aria-selected={selected}
              aria-controls="part-panel"
              tabIndex={selected || (!open && i === 0) ? 0 : -1}
              onClick={() => choose(p.id, true)}
              onKeyDown={(e) => onKey(e, i)}
              className={`fc-tab ${selected ? 'is-on' : ''}`}
            >
              {selected && (
                <motion.span layoutId="fc-part-pill" className="fc-tab-pill" transition={calm ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }} />
              )}
              <span className={`fc-ring ${complete ? 'is-done' : ''}`} aria-hidden="true">
                <svg viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r={R} className="fc-ring-bg" />
                  <motion.circle
                    cx="18" cy="18" r={R} className="fc-ring-fg" strokeDasharray={C}
                    initial={false}
                    animate={{ strokeDashoffset: C * (1 - (ls.length ? d / ls.length : 0)) }}
                    transition={{ type: 'spring', stiffness: 200, damping: 30 }}
                  />
                </svg>
                <span>{i + 1}</span>
              </span>
              <span className="relative min-w-0 text-left">
                <span className="block text-sm font-semibold text-neutral-100">{plainTitle(p.title)}</span>
                <span className="block text-xs text-neutral-500">{d ? `${d} of ${ls.length} done` : `${ls.length} ${ls.length === 1 ? 'lesson' : 'lessons'}`}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div ref={panelRef} className="min-w-0 scroll-mt-24">
        <AnimatePresence mode="wait" initial={false}>
          {part ? (
            <motion.div
              key={part.id}
              role="tabpanel"
              id="part-panel"
              aria-labelledby={`part-tab-${part.id}`}
              className="rounded-3xl border border-neutral-800 bg-neutral-900/50 p-6 sm:p-8"
              initial={calm ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={calm ? undefined : { opacity: 0, y: -8, transition: { duration: 0.12, ease: 'easeIn' } }}
              transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <p className="text-xs font-semibold text-violet-400">{part.shortLabel}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-100">{plainTitle(part.title)}</h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-neutral-400">{part.description}</p>
              <ol className="mt-6 space-y-1.5">
                {lessons.map((l, j) => (
                  <motion.li
                    key={l.slug}
                    initial={calm ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: calm ? 0 : 0.05 + j * 0.03, duration: 0.25 }}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectLesson(l.slug)}
                      className="group flex w-full min-h-12 items-center text-left gap-3 rounded-xl border border-transparent px-3 text-sm text-neutral-300 transition-colors hover:border-neutral-700 hover:bg-neutral-800/60 hover:text-neutral-100"
                    >
                      {done(l.slug) ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-label="Done" />
                      ) : (
                        <Circle className="h-4 w-4 shrink-0 text-neutral-600" aria-hidden="true" />
                      )}
                      <span className="min-w-0 flex-1">{l.title}</span>
                      <span className="flex shrink-0 items-center gap-1 text-xs text-neutral-500"><Clock className="h-3 w-3" />{l.duration}m</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-neutral-600 transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--brand-accent)]" />
                    </button>
                  </motion.li>
                ))}
              </ol>
            </motion.div>
          ) : (
            <motion.div
              key="intro"
              className="fc-intro rounded-3xl border border-neutral-800 p-6 sm:p-8"
              initial={false}
              exit={calm ? undefined : { opacity: 0, y: -8, transition: { duration: 0.12 } }}
            >
              <p className="text-2xl font-semibold tracking-tight text-neutral-100 sm:text-3xl">Start with part 1: {plainTitle(first.title)}</p>
              <p className="mt-3 max-w-xl leading-relaxed text-neutral-400">{first.description}</p>
              <p className="mt-3 text-sm text-neutral-500">{firstLessons.length} short lessons. Each one explains the idea, shows how it works, and ends with a task on the real tools.</p>
              <button
                type="button"
                onClick={() => choose(first.id)}
                className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--brand-accent)] px-5 text-sm font-semibold text-neutral-950 transition-opacity hover:opacity-90"
              >
                Open part 1 <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
