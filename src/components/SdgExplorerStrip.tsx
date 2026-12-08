import { Globe, Info, X } from 'lucide-react';
import { UN_SDGS, type SdgGoal } from '../data/sdgs';
import { useState } from 'react';

interface SdgExplorerStripProps {
  selectedSdg: number | null;
  onSelectSdg: (sdgNumber: number | null) => void;
}

export function SdgExplorerStrip({ selectedSdg, onSelectSdg }: SdgExplorerStripProps) {
  const [inspectedGoal, setInspectedGoal] = useState<SdgGoal | null>(null);

  const activeGoal = selectedSdg ? UN_SDGS.find((g) => g.number === selectedSdg) ?? null : inspectedGoal;

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
            <Globe className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="font-display text-sm font-bold text-slate-900">
              UN Sustainable Development Goals Foundation
            </h2>
            <p className="text-xs text-slate-500">
              Every project must be rooted in UN SDGs. Optionally pick a primary goal or let Gemini map it automatically.
            </p>
          </div>
        </div>

        {selectedSdg !== null && (
          <button
            type="button"
            onClick={() => onSelectSdg(null)}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-3.5 w-3.5" />
            Auto-detect SDG
          </button>
        )}
      </div>

      <div className="mt-3.5 grid grid-cols-6 gap-1.5 sm:grid-cols-9 md:grid-cols-17">
        {UN_SDGS.map((goal) => {
          const isSelected = selectedSdg === goal.number;
          return (
            <button
              key={goal.number}
              type="button"
              onClick={() => onSelectSdg(isSelected ? null : goal.number)}
              onMouseEnter={() => setInspectedGoal(goal)}
              onMouseLeave={() => setInspectedGoal(null)}
              title={`SDG ${goal.number}: ${goal.shortTitle}`}
              className={`group relative flex flex-col items-center justify-center rounded-xl py-2 px-1 transition-all duration-150 ${
                isSelected
                  ? 'ring-2 ring-slate-900 ring-offset-2 scale-105 shadow-sm'
                  : 'opacity-90 hover:opacity-100 hover:-translate-y-0.5 hover:shadow-xs'
              }`}
              style={{
                backgroundColor: goal.color,
                color: goal.textColor,
              }}
            >
              <span className="font-display text-xs font-extrabold leading-none">
                {goal.number}
              </span>
              <span className="mt-1 hidden max-w-full truncate px-0.5 text-[9px] font-medium leading-none opacity-95 lg:block">
                {goal.shortTitle.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {activeGoal ? (
        <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs text-slate-700">
          <span
            className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[11px] font-bold"
            style={{ backgroundColor: activeGoal.color, color: activeGoal.textColor }}
          >
            {activeGoal.number}
          </span>
          <div className="min-w-0 flex-1">
            <span className="font-semibold text-slate-900">
              Goal {activeGoal.number}: {activeGoal.shortTitle}
            </span>
            <span className="mx-1.5 text-slate-300">•</span>
            <span className="text-slate-600">{activeGoal.title}.</span>{' '}
            <span className="text-slate-500">{activeGoal.description}</span>
          </div>
        </div>
      ) : (
        <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
          <Info className="h-3.5 w-3.5 shrink-0" />
          <span>Hover or click any goal (1–17) to inspect its focus or pin it as your project&apos;s anchor goal.</span>
        </div>
      )}
    </section>
  );
}
