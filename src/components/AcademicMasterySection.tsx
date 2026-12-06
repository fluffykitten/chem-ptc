import React from 'react';
import { MASTERY_DESCRIPTIONS, MASTERY_LABELS } from '../data/presets';
import { ChemistryUnit, MasteryLevel, StudentProfile } from '../types/chemistry';

interface AcademicMasterySectionProps {
  student: StudentProfile;
  units: ChemistryUnit[];
  summaryText: string;
  isPresentation: boolean;
  onEditMasteryQuick?: (unitId: string, level: MasteryLevel) => void;
}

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

export const AcademicMasterySection: React.FC<AcademicMasterySectionProps> = ({
  student,
  units,
  summaryText,
  isPresentation,
  onEditMasteryQuick,
}) => {
  return (
    <section
      aria-labelledby="heading-academic-mastery"
      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2
            id="heading-academic-mastery"
            className="text-lg font-semibold tracking-tight text-slate-900"
          >
            Academic Mastery
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Concept &amp; lab progression across chemistry units (qualitative mastery scale)
          </p>
        </div>

        {/* Scale legend */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
          {([1, 2, 3, 4] as MasteryLevel[]).map((lvl) => (
            <span key={lvl} className="inline-flex items-center gap-1.5">
              <span
                className={`inline-block h-2 w-2 rounded-xs ${getTileStyle(lvl).barActive}`}
              />
              {MASTERY_LABELS[lvl]}
            </span>
          ))}
        </div>
      </div>

      {/* Periodic-table-style unit tiles */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {units.map((unit) => {
          const level = (student.unitMastery[unit.id] ?? 2) as MasteryLevel;
          const style = getTileStyle(level);

          return (
            <div
              key={unit.id}
              title={unit.focusArea}
              className={`flex flex-col justify-between rounded-lg border p-3.5 transition-colors ${style.card}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xs font-semibold tabular-nums text-slate-500">
                    {String(unit.atomicNumber).padStart(2, '0')}
                  </span>
                  <span className={`text-2xl font-bold tracking-tight ${style.symbol}`}>
                    {unit.symbol}
                  </span>
                </div>
                <span
                  className={`rounded-md px-2 py-0.5 text-xs font-semibold ${style.badge}`}
                >
                  {MASTERY_LABELS[level]}
                </span>
              </div>

              <div className="mt-2.5">
                <div className="text-sm font-semibold text-slate-900">{unit.name}</div>
                <div className="mt-0.5 text-xs text-slate-600">{unit.focusArea}</div>
              </div>

              {/* 4-segment mastery bar (clickable in teacher mode for quick adjustment) */}
              <div className="mt-3">
                <div
                  className="grid grid-cols-4 gap-1.5"
                  aria-label={`${unit.name}: ${MASTERY_LABELS[level]} (${MASTERY_DESCRIPTIONS[level]})`}
                >
                  {([1, 2, 3, 4] as MasteryLevel[]).map((seg) => {
                    const active = seg <= level;
                    if (!isPresentation && onEditMasteryQuick) {
                      return (
                        <button
                          key={seg}
                          type="button"
                          onClick={() => onEditMasteryQuick(unit.id, seg)}
                          aria-label={`Set ${unit.name} to ${MASTERY_LABELS[seg]}`}
                          title={`Set to ${MASTERY_LABELS[seg]}`}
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
