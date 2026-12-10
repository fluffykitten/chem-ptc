import React, { useEffect, useState } from 'react';
import { DEFAULT_UNITS_BY_GRADE, GRADE_LEVELS } from '../data/presets';
import { ChemistryUnit, GradeLevel } from '../types/chemistry';
import { CloseIcon, PlusIcon, TrashIcon } from './Icons';

interface UnitsModalProps {
  isOpen: boolean;
  units: ChemistryUnit[];
  onClose: () => void;
  onSaveUnits: (units: ChemistryUnit[]) => Promise<void>;
}

export const UnitsModal: React.FC<UnitsModalProps> = ({
  isOpen,
  units,
  onClose,
  onSaveUnits,
}) => {
  const [activeGrade, setActiveGrade] = useState<GradeLevel>('10');
  const [draftUnits, setDraftUnits] = useState<ChemistryUnit[]>(units);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setDraftUnits(units.map((u) => ({ ...u })));
      setError(null);
    }
  }, [isOpen, units]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const gradeUnits = draftUnits.filter((u) => u.gradeLevel === activeGrade);

  const handleAddUnit = () => {
    const nextNum = gradeUnits.length + 1;
    setDraftUnits([
      ...draftUnits,
      {
        id: `g${activeGrade}-unit-${Date.now()}`,
        gradeLevel: activeGrade,
        atomicNumber: nextNum,
        symbol: `U${nextNum}`,
        name: 'New Chemistry Unit',
        focusArea: 'Key concepts and lab skills',
      },
    ]);
    setError(null);
  };

  const handleUpdate = (id: string, patch: Partial<ChemistryUnit>) => {
    setDraftUnits((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...patch } : u))
    );
  };

  const handleRemove = (id: string) => {
    if (gradeUnits.length <= 1) {
      setError(`Keep at least one chemistry unit for Grade ${activeGrade}.`);
      return;
    }
    setError(null);
    setDraftUnits((prev) => prev.filter((u) => u.id !== id));
  };

  const handleRestoreGradeDefaults = () => {
    setError(null);
    const otherGrades = draftUnits.filter((u) => u.gradeLevel !== activeGrade);
    const restored = DEFAULT_UNITS_BY_GRADE[activeGrade].map((u) => ({ ...u }));
    setDraftUnits([...otherGrades, ...restored]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: ChemistryUnit[] = [];
    for (const grade of GRADE_LEVELS) {
      const list = draftUnits.filter((u) => u.gradeLevel === grade.id);
      list.forEach((u, idx) => {
        cleaned.push({
          ...u,
          gradeLevel: grade.id,
          atomicNumber: idx + 1,
          symbol: u.symbol.trim().slice(0, 3) || `U${idx + 1}`,
          name: u.name.trim() || `Unit ${idx + 1}`,
          focusArea: u.focusArea.trim() || 'Core unit concepts',
        });
      });
    }
    await onSaveUnits(cleaned);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="units-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-900/40"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="units-modal-title" className="text-lg font-semibold text-slate-900">
              Customize Chemistry Units by Grade
            </h2>
            <p className="text-xs text-slate-600">
              Edit Cambridge IGCSE, AS Level, and A2 Level unit names, symbols, and focus areas.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close units settings"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Grade tabs */}
        <div
          className="flex gap-2 border-b border-slate-200 bg-slate-50 px-6 py-2.5"
          role="tablist"
          aria-label="Select grade level"
        >
          {GRADE_LEVELS.map((grade) => {
            const active = activeGrade === grade.id;
            return (
              <button
                key={grade.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveGrade(grade.id);
                  setError(null);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-teal-700 text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {grade.label} ({grade.track})
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-3 overflow-y-auto p-6">
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800"
              >
                {error}
              </div>
            )}

            {gradeUnits.map((unit) => (
              <div
                key={unit.id}
                className="grid grid-cols-1 gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-2">
                  <label
                    htmlFor={`unit-sym-${unit.id}`}
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    Symbol
                  </label>
                  <input
                    id={`unit-sym-${unit.id}`}
                    type="text"
                    maxLength={3}
                    value={unit.symbol}
                    onChange={(e) => handleUpdate(unit.id, { symbol: e.target.value })}
                    className="mt-0.5 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-bold text-teal-800 focus:border-teal-700 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor={`unit-name-${unit.id}`}
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    Unit Name
                  </label>
                  <input
                    id={`unit-name-${unit.id}`}
                    type="text"
                    value={unit.name}
                    onChange={(e) => handleUpdate(unit.id, { name: e.target.value })}
                    className="mt-0.5 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-5">
                  <label
                    htmlFor={`unit-focus-${unit.id}`}
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    Focus Area
                  </label>
                  <input
                    id={`unit-focus-${unit.id}`}
                    type="text"
                    value={unit.focusArea}
                    onChange={(e) => handleUpdate(unit.id, { focusArea: e.target.value })}
                    className="mt-0.5 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-700 focus:border-teal-700 focus:outline-none"
                  />
                </div>

                <div className="flex justify-end sm:col-span-1 sm:pt-4">
                  <button
                    type="button"
                    onClick={() => handleRemove(unit.id)}
                    aria-label={`Remove ${unit.name}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-200 hover:text-red-700"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <button
                type="button"
                onClick={handleAddUnit}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <PlusIcon className="h-4 w-4" />
                Add Grade {activeGrade} Unit
              </button>
              <button
                type="button"
                onClick={handleRestoreGradeDefaults}
                className="text-xs font-medium text-slate-600 underline hover:text-slate-900"
              >
                Restore default Grade {activeGrade} Cambridge units
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-slate-200 bg-slate-50 px-6 py-3.5">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[40px] rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800"
            >
              Save All Grades
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
