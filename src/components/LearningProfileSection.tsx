import React from 'react';
import { LEARNER_ARCHETYPES, SPECTRUM_AXES } from '../data/presets';
import { StudentProfile } from '../types/chemistry';

interface LearningProfileSectionProps {
  student: StudentProfile;
  summaryText: string;
}

export const LearningProfileSection: React.FC<LearningProfileSectionProps> = ({
  student,
  summaryText,
}) => {
  const archetype =
    LEARNER_ARCHETYPES.find((a) => a.id === student.archetypeId) ??
    LEARNER_ARCHETYPES[0];

  return (
    <section
      aria-labelledby="heading-learning-profile"
      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xl">
          <h2
            id="heading-learning-profile"
            className="text-lg font-semibold tracking-tight text-slate-900"
          >
            Learning Profile
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            How {student.firstName} processes new chemical concepts and lab investigations
          </p>
        </div>

        {/* Archetype card */}
        <div className="rounded-lg border border-teal-200 bg-teal-50/70 px-4 py-3 lg:max-w-sm">
          <div className="text-xs font-semibold uppercase tracking-wide text-teal-800">
            Chemistry Learner Archetype
          </div>
          <div className="mt-0.5 text-base font-semibold text-slate-900">
            {archetype.label}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">
            {archetype.description}
          </p>
        </div>
      </div>

      {/* 4 visual learning spectrums */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {SPECTRUM_AXES.map((axis) => {
          const val = student.spectrum[axis.key];
          // Map 1..5 to percentage 10%..90% so dot stays cleanly inside track
          const percent = ((val - 1) / 4) * 80 + 10;

          return (
            <div
              key={axis.key}
              className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                <span className={val <= 2 ? 'text-teal-800' : 'text-slate-700'}>
                  {axis.leftLabel}
                </span>
                <span className={val >= 4 ? 'text-teal-800' : 'text-slate-700'}>
                  {axis.rightLabel}
                </span>
              </div>

              <div
                className="relative mt-2.5 flex h-3 items-center"
                role="img"
                aria-label={`${axis.leftLabel} to ${axis.rightLabel}: level ${val} out of 5`}
              >
                <div className="h-1.5 w-full rounded-full bg-slate-200" />
                {/* Tick marks for 1..5 */}
                {[10, 30, 50, 70, 90].map((pos) => (
                  <span
                    key={pos}
                    className="absolute h-2 w-0.5 -translate-x-1/2 bg-slate-300"
                    style={{ left: `${pos}%` }}
                  />
                ))}
                {/* Active marker */}
                <span
                  className="absolute h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white bg-teal-700 shadow-xs"
                  style={{ left: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Insight copy */}
      <p className="mt-4 text-sm leading-relaxed text-slate-800">{summaryText}</p>
    </section>
  );
};
