import { Clock, Trash2 } from 'lucide-react';
import type { EvaluationHistoryItem } from '../types/evaluation';
import { getScoreTheme } from './ScoreRing';

interface HistoryPanelProps {
  items: EvaluationHistoryItem[];
  activeId: string | null;
  onSelect: (item: EvaluationHistoryItem) => void;
  onClear: () => void;
}

export function HistoryPanel({ items, activeId, onSelect, onClear }: HistoryPanelProps) {
  if (items.length === 0) return null;

  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-5 print:hidden">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-slate-500" />
          <h3 className="font-display text-sm font-bold text-slate-900">
            Recent Evaluations ({items.length})
          </h3>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Clear
        </button>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const isActive = item.id === activeId;
          const theme = getScoreTheme(item.evaluation.overallScore);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              className={`flex flex-col justify-between rounded-xl border p-3 text-left transition ${
                isActive
                  ? 'border-sky-400 bg-sky-50/40 ring-2 ring-sky-100'
                  : 'border-slate-200/80 bg-slate-50/40 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="line-clamp-1 font-display text-xs font-bold text-slate-900">
                  {item.evaluation.projectTitle}
                </span>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-bold ${theme.bg} ${theme.text} ${theme.border}`}
                >
                  {item.evaluation.overallScore}
                </span>
              </div>
              <p className="mt-1.5 line-clamp-2 text-[11px] text-slate-500">
                {item.projectIdea}
              </p>
              <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                <span>{item.model}</span>
                <span>{new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
