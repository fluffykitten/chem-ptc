import React from 'react';
import { GROWTH_DISPOSITIONS, STRENGTH_DISPOSITIONS } from '../data/presets';
import { StudentProfile } from '../types/chemistry';
import { ShuffleIcon } from './Icons';

interface CharacterSectionProps {
  student: StudentProfile;
  narrativeText: string;
  isPresentation: boolean;
  hasCustomOverride: boolean;
  onShufflePhrasing: () => void;
}

export const CharacterSection: React.FC<CharacterSectionProps> = ({
  student,
  narrativeText,
  isPresentation,
  hasCustomOverride,
  onShufflePhrasing,
}) => {
  const strengths = student.strengthIds
    .map((id) => STRENGTH_DISPOSITIONS.find((s) => s.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const growth =
    GROWTH_DISPOSITIONS.find((g) => g.id === student.growthId) ??
    GROWTH_DISPOSITIONS[0];

  return (
    <section
      aria-labelledby="heading-character"
      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            id="heading-character"
            className="text-lg font-semibold tracking-tight text-slate-900"
          >
            Character &amp; Dispositions
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Classroom habits, lab collaboration, and next growth disposition
          </p>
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

      {/* Disposition chips */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {strengths.map((item) => (
          <span
            key={item.id}
            className="inline-flex items-center rounded-md border border-teal-200 bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-900"
          >
            Strength: {item.label}
          </span>
        ))}
        <span className="inline-flex items-center rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900">
          Growth Focus: {growth.label}
        </span>
      </div>

      {/* Narrative */}
      <p className="mt-4 text-sm leading-relaxed text-slate-800">{narrativeText}</p>
    </section>
  );
};
