import React from 'react';
import {
  HABIT_CRITERIA,
  HABIT_DESCRIPTIONS,
  HABIT_LABELS,
} from '../data/presets';
import {
  HabitCriterionId,
  HabitLevel,
  StudentProfile,
} from '../types/chemistry';
import { HabitWatermark } from './HabitWatermarks';
import { ShuffleIcon } from './Icons';

interface LearningCharacterSectionProps {
  student: StudentProfile;
  summaryText: string;
  isPresentation: boolean;
  hasCustomOverride: boolean;
  onShufflePhrasing: () => void;
  onEditHabitQuick?: (criterionId: HabitCriterionId, level: HabitLevel) => void;
}

function getHabitTileStyle(level: HabitLevel): {
  card: string;
  watermark: string;
  badge: string;
  barActive: string;
} {
  switch (level) {
    case 4:
      return {
        card: 'border-teal-600 bg-teal-50/70',
        watermark: 'text-teal-800',
        badge: 'bg-teal-700 text-white',
        barActive: 'bg-teal-700',
      };
    case 3:
      return {
        card: 'border-teal-300 bg-white',
        watermark: 'text-teal-700',
        badge: 'bg-teal-100 text-teal-900',
        barActive: 'bg-teal-600',
      };
    case 2:
      return {
        card: 'border-slate-300 bg-white',
        watermark: 'text-slate-600',
        badge: 'bg-slate-100 text-slate-800',
        barActive: 'bg-slate-600',
      };
    case 1:
    default:
      return {
        card: 'border-amber-300 bg-amber-50/40',
        watermark: 'text-amber-700',
        badge: 'bg-amber-100 text-amber-900',
        barActive: 'bg-amber-600',
      };
  }
}

export const LearningCharacterSection: React.FC<LearningCharacterSectionProps> = ({
  student,
  summaryText,
  isPresentation,
  hasCustomOverride,
  onShufflePhrasing,
  onEditHabitQuick,
}) => {
  return (
    <section
      aria-labelledby="heading-learning-character"
      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            id="heading-learning-character"
            className="text-lg font-semibold tracking-tight text-slate-900"
          >
            Learning &amp; Character
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Daily inquiry, assignment discipline, classroom adab, and lab collaboration
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
            {([1, 2, 3, 4] as HabitLevel[]).map((lvl) => (
              <span key={lvl} className="inline-flex items-center gap-1.5">
                <span
                  className={`inline-block h-2 w-2 rounded-xs ${getHabitTileStyle(lvl).barActive}`}
                />
                {HABIT_LABELS[lvl]}
              </span>
            ))}
          </div>

          {!isPresentation && !hasCustomOverride && (
            <button
              type="button"
              onClick={onShufflePhrasing}
              title="Generate an alternate phrasing combination from the offline phrase bank"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              <ShuffleIcon className="h-3.5 w-3.5 text-slate-600" />
              Shuffle Phrasing
            </button>
          )}
        </div>
      </div>

      {/* 4 Learning & Character watermark cards */}
      <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {HABIT_CRITERIA.map((criterion, index) => {
          const level = (student.learningCharacter?.[criterion.id] ?? 3) as HabitLevel;
          const style = getHabitTileStyle(level);

          return (
            <div
              key={criterion.id}
              title={criterion.description}
              className={`relative flex flex-col justify-between overflow-hidden rounded-lg border p-4 transition-colors ${style.card}`}
            >
              {/* Habit SVG watermark */}
              <div
                className={`pointer-events-none absolute -bottom-3 -right-3 opacity-[0.11] ${style.watermark}`}
              >
                <HabitWatermark criterionId={criterion.id} className="h-28 w-28" />
              </div>

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-semibold tabular-nums text-slate-500">
                      0{index + 1}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {criterion.label}
                    </h3>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold ${style.badge}`}
                  >
                    {HABIT_LABELS[level]}
                  </span>
                </div>
                <p className="mt-2 pr-8 text-xs leading-relaxed text-slate-700">
                  {criterion.levelDescriptors[level]}
                </p>
                <p className="mt-1 pr-8 text-[11px] text-slate-500">
                  Focus: {criterion.description}
                </p>
              </div>

              {/* 4-segment habit bar (clickable in teacher mode for quick adjustment) */}
              <div className="relative z-10 mt-3.5">
                <div
                  className="grid grid-cols-4 gap-1.5"
                  aria-label={`${criterion.label}: ${HABIT_LABELS[level]} (${HABIT_DESCRIPTIONS[level]})`}
                >
                  {([1, 2, 3, 4] as HabitLevel[]).map((seg) => {
                    const active = seg <= level;
                    if (!isPresentation && onEditHabitQuick) {
                      return (
                        <button
                          key={seg}
                          type="button"
                          onClick={() => onEditHabitQuick(criterion.id, seg)}
                          aria-label={`Set ${criterion.label} to ${HABIT_LABELS[seg]}`}
                          title={`Set to ${HABIT_LABELS[seg]}`}
                          className={`h-2.5 rounded-xs transition-opacity hover:opacity-80 ${
                            active ? style.barActive : 'bg-slate-200'
                          }`}
                        />
                      );
                    }
                    return (
                      <div
                        key={seg}
                        className={`h-2 rounded-xs ${
                          active ? style.barActive : 'bg-slate-200'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Narrative summary */}
      <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5">
        <p className="text-sm leading-relaxed text-slate-800">{summaryText}</p>
      </div>
    </section>
  );
};
