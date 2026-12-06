import React from 'react';
import { CheckIcon } from './Icons';

interface TakeawaySectionProps {
  studentFirstName: string;
  studentActions: string[];
  parentTip: string;
}

export const TakeawaySection: React.FC<TakeawaySectionProps> = ({
  studentFirstName,
  studentActions,
  parentTip,
}) => {
  return (
    <section
      aria-labelledby="heading-takeaway"
      className="rounded-xl border border-teal-200 bg-teal-50/40 p-5 sm:p-6"
    >
      <h2
        id="heading-takeaway"
        className="text-lg font-semibold tracking-tight text-slate-900"
      >
        Key Takeaway Action
      </h2>
      <p className="mt-0.5 text-sm text-slate-600">
        Practical next steps for {studentFirstName} in class &amp; dorm, plus parent support
      </p>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-teal-800">
            Student Next Steps (Class &amp; Dorm)
          </div>
          <ul className="mt-2.5 space-y-2.5">
            {studentActions.map((action, index) => (
              <li key={index} className="flex items-start gap-2.5 text-sm text-slate-800">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-800">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span className="leading-snug">{action}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-700">
            Parent &amp; Family Support
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-800">{parentTip}</p>
        </div>
      </div>
    </section>
  );
};
