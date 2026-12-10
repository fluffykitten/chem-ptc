import React, { useEffect, useState } from 'react';
import {
  HABIT_CRITERIA,
  HABIT_LABELS,
  MASTERY_LABELS,
  SCHOOL_NAME,
} from '../data/presets';
import {
  ChemistryUnit,
  GeneratedProfileCopy,
  HabitLevel,
  MasteryLevel,
  StudentProfile,
} from '../types/chemistry';
import { HabitWatermark } from './HabitWatermarks';
import { CheckIcon, CloseIcon } from './Icons';
import { PresentationWatermarks } from './PresentationWatermarks';
import { SessionTimer } from './SessionTimer';
import { TopicWatermark } from './TopicWatermarks';

interface PresentationDeckProps {
  student: StudentProfile;
  units: ChemistryUnit[];
  copy: GeneratedProfileCopy;
  secondsLeft: number;
  timerRunning: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onExit: () => void;
}

const SLIDE_TABS = [
  { id: 0, label: 'Welcome' },
  { id: 1, label: 'Mastery' },
  { id: 2, label: 'Learning & Character' },
  { id: 3, label: 'Takeaway' },
] as const;

function getTileStyle(level: MasteryLevel | HabitLevel): {
  card: string;
  symbol: string;
  badge: string;
  barActive: string;
} {
  switch (level) {
    case 4:
      return {
        card: 'border-teal-600 bg-teal-50/70',
        symbol: 'text-teal-900',
        badge: 'bg-teal-700 text-white',
        barActive: 'bg-teal-700',
      };
    case 3:
      return {
        card: 'border-teal-300 bg-white',
        symbol: 'text-teal-800',
        badge: 'bg-teal-100 text-teal-900',
        barActive: 'bg-teal-600',
      };
    case 2:
      return {
        card: 'border-slate-300 bg-white',
        symbol: 'text-slate-800',
        badge: 'bg-slate-100 text-slate-800',
        barActive: 'bg-slate-600',
      };
    case 1:
    default:
      return {
        card: 'border-amber-300 bg-amber-50/40',
        symbol: 'text-amber-900',
        badge: 'bg-amber-100 text-amber-900',
        barActive: 'bg-amber-600',
      };
  }
}

export const PresentationDeck: React.FC<PresentationDeckProps> = ({
  student,
  units,
  copy,
  secondsLeft,
  timerRunning,
  onToggleTimer,
  onResetTimer,
  onExit,
}) => {
  const [slide, setSlide] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const totalSlides = SLIDE_TABS.length;

  const goToSlide = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
    if (clamped === slide) return;
    setDirection(clamped > slide ? 'next' : 'prev');
    setSlide(clamped);
  };

  useEffect(() => {
    setSlide(0);
    setDirection('next');
  }, [student.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onExit();
        return;
      }
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setDirection('next');
        setSlide((prev) => Math.min(totalSlides - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setDirection('prev');
        setSlide((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onExit, totalSlides]);

  const topUnits = units
    .filter((u) => (student.unitMastery[u.id] ?? 2) >= 3)
    .sort(
      (a, b) =>
        (student.unitMastery[b.id] ?? 2) - (student.unitMastery[a.id] ?? 2)
    )
    .slice(0, 3);
  const focusUnits = units
    .filter((u) => (student.unitMastery[u.id] ?? 2) <= 2)
    .sort(
      (a, b) =>
        (student.unitMastery[a.id] ?? 2) - (student.unitMastery[b.id] ?? 2)
    )
    .slice(0, 2);

  const ratedCriteria = HABIT_CRITERIA.map((criterion, idx) => ({
    criterion,
    level: (student.learningCharacter?.[criterion.id] ?? 3) as HabitLevel,
    idx,
  }));
  const strongCriteria = ratedCriteria
    .filter((item) => item.level >= 3)
    .sort((a, b) => b.level - a.level || a.idx - b.idx);
  const growthCriteria = ratedCriteria
    .filter((item) => item.level <= 2)
    .sort((a, b) => a.level - b.level || a.idx - b.idx);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#F6F8F9] text-slate-900">
      {/* Top Bar */}
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src="/icm-logo.png"
            alt={SCHOOL_NAME}
            className="h-8 w-auto shrink-0 object-contain sm:h-9"
          />
          <div className="hidden h-7 w-px shrink-0 bg-slate-200 sm:block" aria-hidden="true" />
          <div className="min-w-0">
            <div className="flex items-center gap-2 truncate text-sm font-semibold text-slate-900">
              <span>
                {student.firstName} {student.lastName}
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                Class {student.period}
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <SessionTimer
            secondsLeft={secondsLeft}
            isRunning={timerRunning}
            onToggle={onToggleTimer}
            onReset={onResetTimer}
          />
        </div>

        <div className="flex items-center justify-end gap-3">
          <span className="hidden text-xs font-semibold tabular-nums text-slate-500 sm:inline">
            Slide {slide + 1} of {totalSlides}
          </span>
          <button
            type="button"
            onClick={onExit}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
          >
            <CloseIcon className="h-4 w-4" />
            Exit (Esc)
          </button>
        </div>
      </header>

      {/* Main Zero-Scroll Slide Stage */}
      <main className="relative flex flex-1 items-center justify-center overflow-y-auto px-4 py-4 sm:px-8 sm:py-6">
        <PresentationWatermarks />
        <div
          key={slide}
          className={`relative z-10 w-full max-w-4xl ${
            direction === 'next' ? 'animate-slide-right' : 'animate-slide-left'
          }`}
        >
          {/* SLIDE 1: Welcome & Snapshot */}
          {slide === 0 && (
            <section
              aria-label="Welcome and student snapshot"
              className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-10"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-teal-800">
                {SCHOOL_NAME} · Chemistry Parent-Student-Teacher Conference
              </div>

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  {student.firstName} {student.lastName}
                </h1>
                <span className="rounded-lg bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-900">
                  Class {student.period}
                </span>
              </div>

              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-700">
                {copy.welcomeLine}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div
                  className="animate-item-reveal rounded-xl border border-teal-200 bg-teal-50/60 p-4"
                  style={{ animationDelay: '70ms' }}
                >
                  <div className="text-xs font-semibold uppercase tracking-wide text-teal-800">
                    Academic Snapshot
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {topUnits.map((unit) => (
                      <span
                        key={unit.id}
                        className="rounded-md border border-teal-200 bg-white px-2.5 py-1 text-xs font-semibold text-teal-900"
                      >
                        {unit.symbol} · {unit.name}
                      </span>
                    ))}
                    {focusUnits.map((unit) => (
                      <span
                        key={unit.id}
                        className="rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900"
                      >
                        Focus: {unit.name}
                      </span>
                    ))}
                    {topUnits.length === 0 && focusUnits.length === 0 && (
                      <span className="text-sm text-slate-700">
                        Building foundations across chemistry units
                      </span>
                    )}
                  </div>
                </div>

                <div
                  className="animate-item-reveal rounded-xl border border-slate-200 bg-slate-50 p-4"
                  style={{ animationDelay: '140ms' }}
                >
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Learning &amp; Character Snapshot
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {strongCriteria.map((item) => (
                      <span
                        key={item.criterion.id}
                        className="rounded-md border border-teal-200 bg-white px-2.5 py-1 text-xs font-semibold text-teal-900"
                      >
                        {item.criterion.shortLabel}
                      </span>
                    ))}
                    {growthCriteria.map((item) => (
                      <span
                        key={item.criterion.id}
                        className="rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900"
                      >
                        Next: {item.criterion.shortLabel}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* SLIDE 2: Academic Mastery */}
          {slide === 1 && (
            <section
              aria-label="Academic Mastery"
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Academic Mastery
                  </h1>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Unit-by-unit progression on our 4-level qualitative mastery scale
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600">
                  {([1, 2, 3, 4] as MasteryLevel[]).map((lvl) => (
                    <span key={lvl} className="inline-flex items-center gap-1.5">
                      <span
                        className={`inline-block h-2.5 w-2.5 rounded-xs ${getTileStyle(lvl).barActive}`}
                      />
                      {MASTERY_LABELS[lvl]}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className={`mt-5 grid gap-3.5 ${
                  units.length === 4
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-1 sm:grid-cols-3'
                }`}
              >
                {units.map((unit, idx) => {
                  const level = (student.unitMastery[unit.id] ?? 2) as MasteryLevel;
                  const style = getTileStyle(level);
                  const descriptor = unit.levelDescriptors?.[level] ?? unit.focusArea;
                  return (
                    <div
                      key={unit.id}
                      style={{ animationDelay: `${idx * 55}ms` }}
                      className={`animate-item-reveal relative flex flex-col justify-between overflow-hidden rounded-xl border p-4 ${style.card}`}
                    >
                      <div
                        className={`pointer-events-none absolute -bottom-3 -right-3 opacity-[0.11] ${style.symbol}`}
                      >
                        <TopicWatermark unit={unit} className="h-24 w-24" />
                      </div>
                      <div className="relative z-10">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-baseline gap-2">
                            <span className="text-xs font-semibold tabular-nums text-slate-500">
                              {String(unit.atomicNumber).padStart(2, '0')}
                            </span>
                            <h2 className="text-base font-semibold text-slate-900">
                              {unit.name}
                            </h2>
                          </div>
                          <span
                            className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold ${style.badge}`}
                          >
                            {MASTERY_LABELS[level]}
                          </span>
                        </div>
                        <p className="mt-2 pr-6 text-xs leading-relaxed text-slate-700">
                          {descriptor}
                        </p>
                      </div>
                      <div className="relative z-10 mt-3.5 grid grid-cols-4 gap-1.5">
                        {([1, 2, 3, 4] as MasteryLevel[]).map((seg) => (
                          <div
                            key={seg}
                            className={`h-2 rounded-xs ${
                              seg <= level ? style.barActive : 'bg-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-teal-200 bg-teal-50/60 px-4 py-3.5">
                <p className="text-base font-medium leading-snug text-slate-900">
                  {copy.academicHeadline}
                </p>
              </div>
            </section>
          )}

          {/* SLIDE 3: Learning & Character */}
          {slide === 2 && (
            <section
              aria-label="Learning and Character"
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Learning &amp; Character
                  </h1>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Daily inquiry, assignment discipline, classroom adab, and lab collaboration at {SCHOOL_NAME}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600">
                  {([1, 2, 3, 4] as HabitLevel[]).map((lvl) => (
                    <span key={lvl} className="inline-flex items-center gap-1.5">
                      <span
                        className={`inline-block h-2.5 w-2.5 rounded-xs ${getTileStyle(lvl).barActive}`}
                      />
                      {HABIT_LABELS[lvl]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {HABIT_CRITERIA.map((criterion, idx) => {
                  const level = (student.learningCharacter?.[criterion.id] ?? 3) as HabitLevel;
                  const style = getTileStyle(level);
                  return (
                    <div
                      key={criterion.id}
                      style={{ animationDelay: `${idx * 65}ms` }}
                      className={`animate-item-reveal relative flex flex-col justify-between overflow-hidden rounded-xl border p-4 ${style.card}`}
                    >
                      <div
                        className={`pointer-events-none absolute -bottom-3 -right-3 opacity-[0.11] ${style.symbol}`}
                      >
                        <HabitWatermark criterionId={criterion.id} className="h-24 w-24" />
                      </div>
                      <div className="relative z-10">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-baseline gap-2">
                            <span className="text-xs font-semibold tabular-nums text-slate-500">
                              0{idx + 1}
                            </span>
                            <h2 className="text-base font-semibold text-slate-900">
                              {criterion.label}
                            </h2>
                          </div>
                          <span
                            className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold ${style.badge}`}
                          >
                            {HABIT_LABELS[level]}
                          </span>
                        </div>
                        <p className="mt-2 pr-6 text-xs leading-relaxed text-slate-700">
                          {criterion.levelDescriptors[level]}
                        </p>
                      </div>

                      <div className="relative z-10 mt-3.5 grid grid-cols-4 gap-1.5">
                        {([1, 2, 3, 4] as HabitLevel[]).map((seg) => (
                          <div
                            key={seg}
                            className={`h-2 rounded-xs ${
                              seg <= level ? style.barActive : 'bg-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
                <p className="text-base font-medium leading-relaxed text-slate-900">
                  {copy.learningCharacterHeadline}
                </p>
              </div>
            </section>
          )}

          {/* SLIDE 4: Key Takeaway & Partnership */}
          {slide === 3 && (
            <section
              aria-label="Key Takeaway and Boarding Partnership"
              className="rounded-2xl border border-teal-200 bg-white p-6 sm:p-8"
            >
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Key Takeaway &amp; Partnership
              </h1>
              <p className="mt-0.5 text-sm text-slate-600">
                Actionable steps for class &amp; dorm life, paired with parent support
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div
                  className="animate-item-reveal rounded-xl border border-slate-200 bg-slate-50 p-5"
                  style={{ animationDelay: '60ms' }}
                >
                  <div className="text-xs font-semibold uppercase tracking-wide text-teal-800">
                    Student Next Steps (Class &amp; Dorm)
                  </div>
                  <ul className="mt-3 space-y-3">
                    {copy.studentActions.map((action, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-base font-medium text-slate-900"
                      >
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-800">
                          <CheckIcon className="h-4 w-4" />
                        </span>
                        <span className="leading-snug">{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="animate-item-reveal rounded-xl border border-teal-200 bg-teal-50/50 p-5"
                  style={{ animationDelay: '130ms' }}
                >
                  <div className="text-xs font-semibold uppercase tracking-wide text-teal-900">
                    Parent &amp; Family Support
                  </div>
                  <p className="mt-3 text-base font-medium leading-relaxed text-slate-900">
                    {copy.parentTip}
                  </p>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Bottom Slide Controls */}
      <footer className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3 sm:px-8">
        <button
          type="button"
          onClick={() => goToSlide(slide - 1)}
          disabled={slide === 0}
          className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40"
        >
          Previous
        </button>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Presentation slides">
          {SLIDE_TABS.map((tab) => {
            const active = slide === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => goToSlide(tab.id)}
                className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-teal-700 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.id + 1}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            if (slide === totalSlides - 1) {
              onExit();
            } else {
              goToSlide(slide + 1);
            }
          }}
          className="min-h-[40px] rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
        >
          {slide === totalSlides - 1 ? 'Finish' : 'Next'}
        </button>
      </footer>
    </div>
  );
};
