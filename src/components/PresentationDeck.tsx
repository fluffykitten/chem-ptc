import React, { useEffect, useState } from 'react';
import {
  GROWTH_DISPOSITIONS,
  LEARNER_ARCHETYPES,
  MASTERY_LABELS,
  SCHOOL_NAME,
  SPECTRUM_AXES,
  STRENGTH_DISPOSITIONS,
} from '../data/presets';
import {
  ChemistryUnit,
  GeneratedProfileCopy,
  MasteryLevel,
  StudentProfile,
} from '../types/chemistry';
import { CheckIcon, CloseIcon, FlaskHexIcon } from './Icons';
import { PresentationWatermarks } from './PresentationWatermarks';

interface PresentationDeckProps {
  student: StudentProfile;
  units: ChemistryUnit[];
  copy: GeneratedProfileCopy;
  onExit: () => void;
}

const SLIDE_TABS = [
  { id: 0, label: 'Welcome' },
  { id: 1, label: 'Mastery' },
  { id: 2, label: 'Learning' },
  { id: 3, label: 'Character' },
  { id: 4, label: 'Takeaway' },
] as const;

function getTileStyle(level: MasteryLevel): {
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

  const archetype =
    LEARNER_ARCHETYPES.find((a) => a.id === student.archetypeId) ??
    LEARNER_ARCHETYPES[0];

  const strengths = student.strengthIds
    .map((id) => STRENGTH_DISPOSITIONS.find((s) => s.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const growth =
    GROWTH_DISPOSITIONS.find((g) => g.id === student.growthId) ??
    GROWTH_DISPOSITIONS[0];

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#F6F8F9] text-slate-900">
      {/* Top Bar */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-3 sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white">
            <FlaskHexIcon className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-xs font-semibold uppercase tracking-wide text-teal-800">
              {SCHOOL_NAME}
            </div>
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

        <div className="flex items-center gap-3">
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
                    Chemistry Learner Archetype
                  </div>
                  <div className="mt-1 text-lg font-bold text-slate-900">
                    {archetype.label}
                  </div>
                  <div className="mt-1 text-sm text-slate-700">
                    {archetype.shortTagline}
                  </div>
                </div>

                <div
                  className="animate-item-reveal rounded-xl border border-slate-200 bg-slate-50 p-4"
                  style={{ animationDelay: '140ms' }}
                >
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Today’s Focus Areas
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {strengths.map((s) => (
                      <span
                        key={s.id}
                        className="rounded-md border border-teal-200 bg-white px-2.5 py-1 text-xs font-semibold text-teal-900"
                      >
                        {s.label}
                      </span>
                    ))}
                    <span className="rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900">
                      Next: {growth.label}
                    </span>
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

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {units.map((unit, idx) => {
                  const level = (student.unitMastery[unit.id] ?? 2) as MasteryLevel;
                  const style = getTileStyle(level);
                  return (
                    <div
                      key={unit.id}
                      style={{ animationDelay: `${idx * 55}ms` }}
                      className={`animate-item-reveal flex flex-col justify-between rounded-xl border p-3.5 ${style.card}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-semibold tabular-nums text-slate-500">
                            {String(unit.atomicNumber).padStart(2, '0')}
                          </span>
                          <span className={`text-2xl font-bold ${style.symbol}`}>
                            {unit.symbol}
                          </span>
                        </div>
                        <span
                          className={`rounded-md px-2 py-0.5 text-xs font-semibold ${style.badge}`}
                        >
                          {MASTERY_LABELS[level]}
                        </span>
                      </div>
                      <div className="mt-2 text-sm font-semibold text-slate-900">
                        {unit.name}
                      </div>
                      <div className="mt-2.5 grid grid-cols-4 gap-1.5">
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

          {/* SLIDE 3: Learning Profile */}
          {slide === 2 && (
            <section
              aria-label="Learning Profile"
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Learning Profile
                  </h1>
                  <p className="mt-0.5 text-sm text-slate-600">
                    How {student.firstName} approaches new chemical ideas and lab work
                  </p>
                </div>
                <div className="rounded-xl border border-teal-200 bg-teal-50/70 px-4 py-2.5 sm:text-right">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-teal-800">
                    Archetype
                  </div>
                  <div className="text-base font-bold text-slate-900">
                    {archetype.label}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SPECTRUM_AXES.map((axis, idx) => {
                  const val = student.spectrum[axis.key];
                  const percent = ((val - 1) / 4) * 80 + 10;
                  return (
                    <div
                      key={axis.key}
                      style={{ animationDelay: `${idx * 65}ms` }}
                      className="animate-item-reveal rounded-xl border border-slate-200 bg-slate-50 px-4 py-4"
                    >
                      <div className="flex items-center justify-between text-sm font-semibold">
                        <span className={val <= 2 ? 'text-teal-800' : 'text-slate-700'}>
                          {axis.leftLabel}
                        </span>
                        <span className={val >= 4 ? 'text-teal-800' : 'text-slate-700'}>
                          {axis.rightLabel}
                        </span>
                      </div>
                      <div
                        className="relative mt-3 flex h-3.5 items-center"
                        role="img"
                        aria-label={`${axis.leftLabel} to ${axis.rightLabel}: ${val} out of 5`}
                      >
                        <div className="h-2 w-full rounded-full bg-slate-200" />
                        {[10, 30, 50, 70, 90].map((pos) => (
                          <span
                            key={pos}
                            className="absolute h-2.5 w-0.5 -translate-x-1/2 bg-slate-300"
                            style={{ left: `${pos}%` }}
                          />
                        ))}
                        <span
                          className="absolute h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white bg-teal-700 shadow-xs"
                          style={{ left: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
                <p className="text-base font-medium leading-snug text-slate-900">
                  {copy.learningHeadline}
                </p>
              </div>
            </section>
          )}

          {/* SLIDE 4: Character & Dispositions */}
          {slide === 3 && (
            <section
              aria-label="Character and Dispositions"
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Character &amp; Dispositions
              </h1>
              <p className="mt-0.5 text-sm text-slate-600">
                Daily adab, lab amanah, and classroom habits at {SCHOOL_NAME}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div
                  className="animate-item-reveal rounded-xl border border-teal-200 bg-teal-50/50 p-5"
                  style={{ animationDelay: '60ms' }}
                >
                  <div className="text-xs font-semibold uppercase tracking-wide text-teal-800">
                    Observed Strengths
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {strengths.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center gap-2.5 text-base font-semibold text-slate-900"
                      >
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-white">
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        {item.label}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="animate-item-reveal rounded-xl border border-amber-300 bg-amber-50/50 p-5"
                  style={{ animationDelay: '130ms' }}
                >
                  <div className="text-xs font-semibold uppercase tracking-wide text-amber-900">
                    Next Growth Disposition
                  </div>
                  <div className="mt-3 text-lg font-bold text-slate-900">
                    {growth.label}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    Building this habit this semester will carry {student.firstName}’s daily strengths into even stronger independence.
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
                <p className="text-base font-medium leading-relaxed text-slate-900">
                  {copy.characterHeadline}
                </p>
              </div>
            </section>
          )}

          {/* SLIDE 5: Key Takeaway & Partnership */}
          {slide === 4 && (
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
