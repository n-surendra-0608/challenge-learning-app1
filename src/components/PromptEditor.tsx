import { ChevronDown, ChevronUp, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { DEFAULT_EVALUATION_PROMPT } from '../data/defaultPrompt';

interface PromptEditorProps {
  prompt: string;
  onChangePrompt: (nextPrompt: string) => void;
  isOpen: boolean;
  onToggleOpen: () => void;
}

export function PromptEditor({
  prompt,
  onChangePrompt,
  isOpen,
  onToggleOpen,
}: PromptEditorProps) {
  const isCustomized = prompt.trim() !== DEFAULT_EVALUATION_PROMPT.trim();

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all">
      <button
        type="button"
        onClick={onToggleOpen}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-slate-50/70 rounded-2xl sm:px-5"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold text-slate-900">
                Evaluation Prompt
              </span>
              {isCustomized ? (
                <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-semibold text-violet-700">
                  Customized
                </span>
              ) : (
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  Default CBL + UN SDG Rubric
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">
              View or customize the instructions sent to Google Gemini for evaluating student projects
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span className="hidden text-xs font-medium text-slate-500 sm:inline">
            {isOpen ? 'Hide' : 'View / Edit'}
          </span>
          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </div>
      </button>

      {isOpen && (
        <div className="border-t border-slate-100 px-4 pb-4 pt-3.5 sm:px-5 sm:pb-5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-500">
              Structured scoring &amp; UN SDG mapping will still be preserved when you edit this system prompt.
            </span>
            <button
              type="button"
              onClick={() => onChangePrompt(DEFAULT_EVALUATION_PROMPT)}
              disabled={!isCustomized}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset to Default
            </button>
          </div>

          <textarea
            value={prompt}
            onChange={(e) => onChangePrompt(e.target.value)}
            rows={11}
            spellCheck={false}
            placeholder="Enter custom evaluation instructions for Gemini..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 font-mono text-xs leading-relaxed text-slate-800 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-3 focus:ring-violet-100"
          />

          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
            <span>{prompt.length.toLocaleString()} characters</span>
            <span>Sent as system instruction to the selected Gemini model</span>
          </div>
        </div>
      )}
    </div>
  );
}
