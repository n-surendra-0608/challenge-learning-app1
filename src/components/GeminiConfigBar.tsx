import { CheckCircle2, ChevronDown, ChevronUp, ExternalLink, Eye, EyeOff, KeyRound, Sparkles, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { GEMINI_MODELS } from '../data/models';

interface GeminiConfigBarProps {
  apiKey: string;
  onChangeApiKey: (key: string) => void;
  rememberKey: boolean;
  onToggleRememberKey: (remember: boolean) => void;
  model: string;
  onChangeModel: (model: string) => void;
  isExpanded: boolean;
  onToggleExpanded: () => void;
}

export function GeminiConfigBar({
  apiKey,
  onChangeApiKey,
  rememberKey,
  onToggleRememberKey,
  model,
  onChangeModel,
  isExpanded,
  onToggleExpanded,
}: GeminiConfigBarProps) {
  const [showKey, setShowKey] = useState(false);
  const isPresetModel = GEMINI_MODELS.some((m) => m.id === model);
  const [useCustomModel, setUseCustomModel] = useState(!isPresetModel);

  const hasKey = apiKey.trim().length > 0;
  const currentModelInfo = GEMINI_MODELS.find((m) => m.id === model);

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-lg ${
              hasKey ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
            }`}
          >
            <KeyRound className="h-4 w-4" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-sm font-bold text-slate-900">
                Google Gemini Connection
              </span>
              {hasKey ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" />
                  Key Ready
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                  API Key Required
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700">
                <Sparkles className="h-3 w-3" />
                {currentModelInfo ? currentModelInfo.label : model}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {hasKey
                ? 'Connected directly from your browser using your personal Gemini API key.'
                : 'Enter your Google Gemini API key and choose a model to evaluate projects.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleExpanded}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          <span>{isExpanded ? 'Hide Settings' : 'Configure Key & Model'}</span>
          {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      {isExpanded && (
        <div className="border-t border-slate-100 px-4 py-4 sm:px-5">
          <div className="grid gap-4 md:grid-cols-2">
            {/* API Key Input */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="gemini-api-key" className="text-xs font-semibold text-slate-700">
                  Google Gemini API Key
                </label>
                <a
                  href="https://aistudio.google.com/apikey"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-600 hover:text-sky-700 hover:underline"
                >
                  Get a key in Google AI Studio
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="relative flex items-center">
                <input
                  id="gemini-api-key"
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => onChangeApiKey(e.target.value)}
                  placeholder="AIza..."
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-3.5 pr-20 font-mono text-xs text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-3 focus:ring-sky-100"
                />
                <div className="absolute right-2 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setShowKey((prev) => !prev)}
                    title={showKey ? 'Hide API key' : 'Show API key'}
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-200/60 hover:text-slate-700"
                  >
                    {showKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                  {hasKey && (
                    <button
                      type="button"
                      onClick={() => onChangeApiKey('')}
                      title="Clear API key"
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <label className="mt-2 inline-flex cursor-pointer items-center gap-2 text-[11px] text-slate-500">
                <input
                  type="checkbox"
                  checked={rememberKey}
                  onChange={(e) => onToggleRememberKey(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                />
                <span>Remember API key in this browser&apos;s local storage</span>
              </label>
            </div>

            {/* Model Selection */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="gemini-model-select" className="text-xs font-semibold text-slate-700">
                  Gemini Model
                </label>
                <button
                  type="button"
                  onClick={() => {
                    if (useCustomModel) {
                      setUseCustomModel(false);
                      if (!GEMINI_MODELS.some((m) => m.id === model)) {
                        onChangeModel(GEMINI_MODELS[0].id);
                      }
                    } else {
                      setUseCustomModel(true);
                    }
                  }}
                  className="text-[11px] font-medium text-sky-600 hover:text-sky-700 hover:underline"
                >
                  {useCustomModel ? 'Choose from preset models' : 'Enter custom model ID'}
                </button>
              </div>

              {useCustomModel ? (
                <input
                  id="gemini-model-select"
                  type="text"
                  value={model}
                  onChange={(e) => onChangeModel(e.target.value)}
                  placeholder="e.g. gemini-4-hydrogen"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 font-mono text-xs text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-3 focus:ring-sky-100"
                />
              ) : (
                <select
                  id="gemini-model-select"
                  value={model}
                  onChange={(e) => onChangeModel(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs font-medium text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-3 focus:ring-sky-100"
                >
                  {GEMINI_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label} ({m.id}) — {m.badge}
                    </option>
                  ))}
                </select>
              )}

              <p className="mt-2 text-[11px] text-slate-500">
                {currentModelInfo
                  ? currentModelInfo.description
                  : 'Using custom Gemini model identifier.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
