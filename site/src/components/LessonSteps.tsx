import React, { createContext, useContext, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Rows3, ListOrdered } from 'lucide-react';

export interface LessonStep { id: string; label: string; icon: React.ElementType }

interface Ctx { steps: LessonStep[]; current: number; showAll: boolean; go: (i: number) => void }
const StepCtx = createContext<Ctx>({ steps: [], current: 0, showAll: true, go: () => {} });

export const StepProvider: React.FC<Ctx & { children: React.ReactNode }> = ({ children, ...ctx }) => (
  <StepCtx.Provider value={ctx}>{children}</StepCtx.Provider>
);

/**
 * The lesson as a few short steps. Only the current step shows; the learner
 * moves on when ready. "Whole lesson" brings back the single long page.
 */
export const StepBar: React.FC<{ onToggleAll: () => void }> = ({ onToggleAll }) => {
  const { steps, current, showAll, go } = useContext(StepCtx);
  const calm = useReducedMotion();
  useEffect(() => {
    if (showAll) return;
    document.getElementById(`lesson-step-${steps[current]?.id}`)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm ? 'auto' : 'smooth' });
  }, [current, showAll]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: steps.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    const k = (n + steps.length) % steps.length;
    go(k);
    document.getElementById(`lesson-step-${steps[k].id}`)?.focus();
  };
  return (
    <div className="fc-stepbar">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-neutral-500">
          {showAll ? 'Whole lesson on one page' : <>Step <span className="text-neutral-200">{current + 1}</span> of {steps.length}</>}
        </p>
        <button type="button" onClick={onToggleAll} className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-neutral-100" aria-pressed={showAll}>
          {showAll ? <><ListOrdered className="h-3.5 w-3.5" />Step by step</> : <><Rows3 className="h-3.5 w-3.5" />Whole lesson</>}
        </button>
      </div>
      {!showAll && (
        <div role="tablist" aria-label="Lesson steps" className="fc-steps mt-2">
          {steps.map((s, i) => {
            const on = i === current;
            const past = i < current;
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                id={`lesson-step-${s.id}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="lesson-step-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => go(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`fc-step ${on ? 'is-on' : ''} ${past ? 'is-past' : ''}`}
              >
                {on && <motion.span layoutId="fc-step-pill" className="fc-step-pill" transition={calm ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 38 }} />}
                <span className="fc-step-dot" aria-hidden="true">{past ? <Check className="h-3 w-3" /> : <Icon className="h-3.5 w-3.5" />}</span>
                <span className="relative">{s.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

/** One step's content. In step mode only the current step renders. */
export const Step: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => {
  const { steps, current, showAll } = useContext(StepCtx);
  const calm = useReducedMotion();
  const idx = steps.findIndex((s) => s.id === id);
  if (idx < 0) return null;
  if (showAll) return <div className="space-y-10">{children}</div>;
  if (idx !== current) return null;
  return (
    <motion.div
      key={id}
      id="lesson-step-panel"
      role="tabpanel"
      aria-labelledby={`lesson-step-${id}`}
      className="space-y-10"
      initial={calm ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
};

/** Back and next buttons under the current step. */
export const StepNav: React.FC = () => {
  const { steps, current, showAll, go } = useContext(StepCtx);
  if (showAll) return null;
  const prev = steps[current - 1];
  const next = steps[current + 1];
  if (!next && !prev) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/40 p-3">
      {prev ? (
        <button type="button" onClick={() => go(current - 1)} className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-neutral-100">
          <ArrowLeft className="h-4 w-4" />{prev.label}
        </button>
      ) : <span />}
      {next && (
        <button type="button" onClick={() => go(current + 1)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--brand-accent)] px-5 text-sm font-semibold text-neutral-950 transition-opacity hover:opacity-90">
          Next: {next.label}<ArrowRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export const useSteps = () => useContext(StepCtx);
