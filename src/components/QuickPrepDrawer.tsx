import React, { useEffect, useState } from 'react';
import {
  GROWTH_DISPOSITIONS,
  LEARNER_ARCHETYPES,
  MASTERY_LABELS,
  SPECTRUM_AXES,
  STRENGTH_DISPOSITIONS,
} from '../data/presets';
import { generateStudentNarrative } from '../engine/narrativeEngine';
import {
  ArchetypeId,
  ChemistryUnit,
  MasteryLevel,
  Pronouns,
  StudentProfile,
} from '../types/chemistry';
import { CloseIcon, TrashIcon } from './Icons';

interface QuickPrepDrawerProps {
  isOpen: boolean;
  initialStudent: StudentProfile | null;
  units: ChemistryUnit[];
  onClose: () => void;
  onSave: (student: StudentProfile) => void;
  onDelete?: (id: string) => void;
}

function createBlankStudent(units: ChemistryUnit[]): StudentProfile {
  const unitMastery: Record<string, MasteryLevel> = {};
  for (const unit of units) {
    unitMastery[unit.id] = 3;
  }
  return {
    id: `stu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    firstName: '',
    lastName: '',
    period: '10A',
    pronouns: 'they/them',
    unitMastery,
    archetypeId: 'hands-on-investigator',
    spectrum: {
      handsOnVsTheoretical: 3,
      conceptualVsQuantitative: 3,
      independentVsCollaborative: 3,
      methodicalVsExploratory: 3,
    },
    strengthIds: ['lab-curiosity', 'collaborative-leadership'],
    growthId: 'show-work-steps',
    variantSeed: Math.floor(Math.random() * 100),
    teacherNotes: '',
    followUps: [],
    conferenceCompleted: false,
    isSample: false,
    updatedAt: Date.now(),
  };
}

export const QuickPrepDrawer: React.FC<QuickPrepDrawerProps> = ({
  isOpen,
  initialStudent,
  units,
  onClose,
  onSave,
  onDelete,
}) => {
  const [draft, setDraft] = useState<StudentProfile>(() =>
    initialStudent ? { ...initialStudent } : createBlankStudent(units)
  );
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(
        initialStudent
          ? JSON.parse(JSON.stringify(initialStudent))
          : createBlankStudent(units)
      );
      setError(null);
      setConfirmDelete(false);
    }
  }, [isOpen, initialStudent, units]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isEditing = Boolean(initialStudent);
  const autoPreview = generateStudentNarrative(
    { ...draft, customOverrides: undefined },
    units
  );

  const toggleStrength = (id: string) => {
    setDraft((prev) => {
      const exists = prev.strengthIds.includes(id);
      if (exists) {
        return {
          ...prev,
          strengthIds: prev.strengthIds.filter((s) => s !== id),
        };
      }
      if (prev.strengthIds.length >= 3) {
        return {
          ...prev,
          strengthIds: [...prev.strengthIds.slice(1), id],
        };
      }
      return {
        ...prev,
        strengthIds: [...prev.strengthIds, id],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.firstName.trim()) {
      setError('Please enter the student’s first name.');
      return;
    }
    const cleanedOverrides = draft.customOverrides
      ? {
          academicSummary: draft.customOverrides.academicSummary?.trim() || undefined,
          learningSummary: draft.customOverrides.learningSummary?.trim() || undefined,
          characterNarrative: draft.customOverrides.characterNarrative?.trim() || undefined,
          parentTip: draft.customOverrides.parentTip?.trim() || undefined,
          studentActions: draft.customOverrides.studentActions?.filter((a) =>
            a.trim()
          ),
        }
      : undefined;

    onSave({
      ...draft,
      firstName: draft.firstName.trim(),
      lastName: draft.lastName.trim(),
      period: draft.period.trim() || '10A',
      isSample: false,
      customOverrides: cleanedOverrides,
      updatedAt: Date.now(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-prep-title"
    >
      <div
        className="fixed inset-0 bg-slate-900/40"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="quick-prep-title" className="text-lg font-semibold text-slate-900">
              {isEditing
                ? `Quick Prep: ${initialStudent?.firstName} ${initialStudent?.lastName}`
                : 'Add New Student Profile'}
            </h2>
            <p className="text-xs text-slate-600">
              Select mastery levels, archetype, and traits. Prose updates automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Quick Prep drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Form body */}
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
              >
                {error}
              </div>
            )}

            {/* Identity */}
            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-slate-900">
                Student Information
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="qp-first-name"
                    className="block text-xs font-medium text-slate-700"
                  >
                    First Name
                  </label>
                  <input
                    id="qp-first-name"
                    type="text"
                    required
                    value={draft.firstName}
                    onChange={(e) =>
                      setDraft({ ...draft, firstName: e.target.value })
                    }
                    placeholder="First name"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="qp-last-name"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Last Name
                  </label>
                  <input
                    id="qp-last-name"
                    type="text"
                    value={draft.lastName}
                    onChange={(e) =>
                      setDraft({ ...draft, lastName: e.target.value })
                    }
                    placeholder="Last name"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="qp-period"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Class
                  </label>
                  <input
                    id="qp-period"
                    type="text"
                    value={draft.period}
                    onChange={(e) => setDraft({ ...draft, period: e.target.value })}
                    placeholder="10A"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="qp-pronouns"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Pronouns (for narrative phrasing)
                  </label>
                  <select
                    id="qp-pronouns"
                    value={draft.pronouns}
                    onChange={(e) =>
                      setDraft({ ...draft, pronouns: e.target.value as Pronouns })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                  >
                    <option value="she/her">she / her</option>
                    <option value="he/him">he / him</option>
                    <option value="they/them">they / them</option>
                  </select>
                </div>
              </div>
            </fieldset>

            {/* Unit Mastery */}
            <fieldset className="space-y-3 border-t border-slate-200 pt-5">
              <legend className="text-sm font-semibold text-slate-900">
                Unit Mastery Levels (No numeric grades shown)
              </legend>
              <div className="space-y-2.5">
                {units.map((unit) => {
                  const current = (draft.unitMastery[unit.id] ?? 2) as MasteryLevel;
                  return (
                    <div
                      key={unit.id}
                      className="flex flex-col justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/60 p-3 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-300 bg-white text-xs font-bold text-teal-800">
                          {unit.symbol}
                        </span>
                        <span className="text-sm font-medium text-slate-900">
                          {unit.name}
                        </span>
                      </div>
                      <div className="grid grid-cols-4 gap-1" role="group" aria-label={unit.name}>
                        {([1, 2, 3, 4] as MasteryLevel[]).map((lvl) => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() =>
                              setDraft({
                                ...draft,
                                unitMastery: { ...draft.unitMastery, [unit.id]: lvl },
                              })
                            }
                            className={`min-h-[34px] rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                              current === lvl
                                ? 'bg-teal-700 text-white'
                                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {MASTERY_LABELS[lvl]}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </fieldset>

            {/* Learner Archetype & Spectrum */}
            <fieldset className="space-y-3 border-t border-slate-200 pt-5">
              <legend className="text-sm font-semibold text-slate-900">
                Learning Profile
              </legend>
              <div>
                <label
                  htmlFor="qp-archetype"
                  className="block text-xs font-medium text-slate-700"
                >
                  Chemistry Learner Archetype
                </label>
                <select
                  id="qp-archetype"
                  value={draft.archetypeId}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      archetypeId: e.target.value as ArchetypeId,
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                >
                  {LEARNER_ARCHETYPES.map((arch) => (
                    <option key={arch.id} value={arch.id}>
                      {arch.label}: {arch.shortTagline}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SPECTRUM_AXES.map((axis) => {
                  const val = draft.spectrum[axis.key];
                  return (
                    <div
                      key={axis.key}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5"
                    >
                      <div className="flex justify-between text-xs font-medium text-slate-700">
                        <span>{axis.leftLabel}</span>
                        <span>{axis.rightLabel}</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={5}
                        step={1}
                        aria-label={`${axis.leftLabel} to ${axis.rightLabel}`}
                        value={val}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            spectrum: {
                              ...draft.spectrum,
                              [axis.key]: Number(e.target.value),
                            },
                          })
                        }
                        className="mt-2 w-full accent-teal-700"
                      />
                    </div>
                  );
                })}
              </div>
            </fieldset>

            {/* Dispositions */}
            <fieldset className="space-y-3 border-t border-slate-200 pt-5">
              <legend className="text-sm font-semibold text-slate-900">
                Character &amp; Dispositions
              </legend>
              <div>
                <div className="text-xs font-medium text-slate-700">
                  Core Strengths (pick 2 to 3)
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {STRENGTH_DISPOSITIONS.map((item) => {
                    const selected = draft.strengthIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleStrength(item.id)}
                        aria-pressed={selected}
                        className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                          selected
                            ? 'border-teal-700 bg-teal-700 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="qp-growth"
                  className="block text-xs font-medium text-slate-700"
                >
                  Primary Growth Disposition (drives Key Takeaway suggestions)
                </label>
                <select
                  id="qp-growth"
                  value={draft.growthId}
                  onChange={(e) => setDraft({ ...draft, growthId: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                >
                  {GROWTH_DISPOSITIONS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label}
                    </option>
                  ))}
                </select>
              </div>
            </fieldset>

            {/* Optional Custom Narrative Overrides */}
            <fieldset className="space-y-3 border-t border-slate-200 pt-5">
              <div className="flex items-center justify-between">
                <legend className="text-sm font-semibold text-slate-900">
                  Optional Custom Text Overrides
                </legend>
                {draft.customOverrides && (
                  <button
                    type="button"
                    onClick={() => setDraft({ ...draft, customOverrides: undefined })}
                    className="text-xs font-medium text-teal-800 underline hover:text-teal-700"
                  >
                    Reset all to auto-generated
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-600">
                Leave any field blank to use the automatic offline phrase bank shown as placeholder.
              </p>

              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="qp-override-academic"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Academic Mastery Summary
                  </label>
                  <textarea
                    id="qp-override-academic"
                    rows={2}
                    value={draft.customOverrides?.academicSummary ?? ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        customOverrides: {
                          ...draft.customOverrides,
                          academicSummary: e.target.value,
                        },
                      })
                    }
                    placeholder={autoPreview.academicSummary}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="qp-override-learning"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Learning Profile Insight
                  </label>
                  <textarea
                    id="qp-override-learning"
                    rows={2}
                    value={draft.customOverrides?.learningSummary ?? ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        customOverrides: {
                          ...draft.customOverrides,
                          learningSummary: e.target.value,
                        },
                      })
                    }
                    placeholder={autoPreview.learningSummary}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="qp-override-character"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Character &amp; Dispositions Narrative
                  </label>
                  <textarea
                    id="qp-override-character"
                    rows={3}
                    value={draft.customOverrides?.characterNarrative ?? ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        customOverrides: {
                          ...draft.customOverrides,
                          characterNarrative: e.target.value,
                        },
                      })
                    }
                    placeholder={autoPreview.characterNarrative}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="qp-override-actions"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Student Next Steps (one per line)
                  </label>
                  <textarea
                    id="qp-override-actions"
                    rows={2}
                    value={(draft.customOverrides?.studentActions ?? []).join('\n')}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        customOverrides: {
                          ...draft.customOverrides,
                          studentActions: e.target.value.split('\n'),
                        },
                      })
                    }
                    placeholder={autoPreview.studentActions.join('\n')}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="qp-override-parent-tip"
                    className="block text-xs font-medium text-slate-700"
                  >
                    How Parents Can Help Tip
                  </label>
                  <textarea
                    id="qp-override-parent-tip"
                    rows={2}
                    value={draft.customOverrides?.parentTip ?? ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        customOverrides: {
                          ...draft.customOverrides,
                          parentTip: e.target.value,
                        },
                      })
                    }
                    placeholder={autoPreview.parentTip}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
                  />
                </div>
              </div>
            </fieldset>
          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-3.5">
            <div>
              {isEditing && onDelete && initialStudent && (
                confirmDelete ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onDelete(initialStudent.id);
                        onClose();
                      }}
                      className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700"
                    >
                      Confirm Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
                  >
                    <TrashIcon className="h-4 w-4" />
                    Delete Student
                  </button>
                )
              )}
            </div>

            <div className="flex items-center gap-2.5">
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
                {isEditing ? 'Save Changes' : 'Add Student'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
