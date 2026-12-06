import React, { useState } from 'react';
import { FollowUpItem, StudentProfile } from '../types/chemistry';
import { PlusIcon, TrashIcon } from './Icons';

interface TeacherNotesPanelProps {
  student: StudentProfile;
  onUpdateNotes: (notes: string) => void;
  onUpdateFollowUps: (items: FollowUpItem[]) => void;
}

export const TeacherNotesPanel: React.FC<TeacherNotesPanelProps> = ({
  student,
  onUpdateNotes,
  onUpdateFollowUps,
}) => {
  const [newFollowUp, setNewFollowUp] = useState('');

  const handleAddFollowUp = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newFollowUp.trim();
    if (!trimmed) return;
    onUpdateFollowUps([
      ...student.followUps,
      { id: `fu-${Date.now()}`, text: trimmed, done: false },
    ]);
    setNewFollowUp('');
  };

  const handleToggleFollowUp = (id: string) => {
    onUpdateFollowUps(
      student.followUps.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const handleRemoveFollowUp = (id: string) => {
    onUpdateFollowUps(student.followUps.filter((item) => item.id !== id));
  };

  return (
    <section
      aria-labelledby="heading-teacher-notes"
      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2
            id="heading-teacher-notes"
            className="text-base font-semibold tracking-tight text-slate-900"
          >
            Private Teacher Notes &amp; Follow-Ups
          </h2>
          <p className="mt-0.5 text-xs text-slate-600">
            Hidden automatically when you switch on Presentation Mode. Saved locally in browser.
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div>
          <label
            htmlFor={`teacher-notes-${student.id}`}
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
          >
            Conference Notes
          </label>
          <textarea
            id={`teacher-notes-${student.id}`}
            rows={4}
            value={student.teacherNotes}
            onChange={(e) => onUpdateNotes(e.target.value)}
            placeholder="Jot down parent questions, seating notes, or topics discussed..."
            className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-teal-700 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-700">
            Follow-Up Checklist
          </div>

          <form onSubmit={handleAddFollowUp} className="mt-2 flex gap-2">
            <label htmlFor={`followup-input-${student.id}`} className="sr-only">
              Add follow-up item
            </label>
            <input
              id={`followup-input-${student.id}`}
              type="text"
              value={newFollowUp}
              onChange={(e) => setNewFollowUp(e.target.value)}
              placeholder="Add follow-up action (e.g. Email study guide)"
              className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:border-teal-700 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Add follow-up action"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg bg-slate-800 px-3 py-2 text-xs font-medium text-white hover:bg-slate-900"
            >
              <PlusIcon className="h-4 w-4" />
              Add
            </button>
          </form>

          {student.followUps.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500">
              No follow-up tasks added yet for {student.firstName}.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {student.followUps.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
                >
                  <label className="flex min-w-0 flex-1 items-center gap-2.5 text-sm text-slate-800">
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => handleToggleFollowUp(item.id)}
                      className="h-4 w-4 rounded border-slate-300 accent-teal-700"
                    />
                    <span className={item.done ? 'text-slate-500 line-through' : ''}>
                      {item.text}
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => handleRemoveFollowUp(item.id)}
                    aria-label={`Remove follow-up: ${item.text}`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-slate-500 hover:bg-slate-200 hover:text-slate-800"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};
