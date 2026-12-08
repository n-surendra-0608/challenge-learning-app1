import {
  AlertCircle,
  BookOpen,
  Compass,
  GraduationCap,
  Lightbulb,
  Loader2,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { EvaluationResults } from './components/EvaluationResults';
import { GeminiConfigBar } from './components/GeminiConfigBar';
import { HistoryPanel } from './components/HistoryPanel';
import { PromptEditor } from './components/PromptEditor';
import { SdgExplorerStrip } from './components/SdgExplorerStrip';
import { DEFAULT_EVALUATION_PROMPT } from './data/defaultPrompt';
import { DEFAULT_MODEL_ID } from './data/models';
import { SAMPLE_IDEAS } from './data/sdgs';
import { evaluateProjectIdea } from './services/geminiEvaluator';
import type { EvaluationHistoryItem } from './types/evaluation';

const STORAGE_KEYS = {
  apiKey: 'cbl_sdg_gemini_api_key',
  rememberKey: 'cbl_sdg_remember_key',
  model: 'cbl_sdg_gemini_model',
  prompt: 'cbl_sdg_custom_prompt',
  history: 'cbl_sdg_eval_history',
};

const EDUCATION_LEVELS = [
  'Middle School (Grades 6–8)',
  'High School (Grades 9–12)',
  'Undergraduate / University',
  'Graduate / Capstone',
];

function getFriendlyErrorMessage(err: unknown): string {
  const message = err instanceof Error ? err.message : String(err);
  if (message.includes('API_KEY_INVALID') || message.includes('401') || message.includes('403')) {
    return 'Your Google Gemini API key appears invalid or lacks permission for this model. Please double-check your key in Google AI Studio.';
  }
  if (message.includes('429') || message.toLowerCase().includes('quota') || message.toLowerCase().includes('rate')) {
    return 'Rate limit or quota reached for this API key/model. Try waiting a moment or selecting a lighter model like Gemini 3.5 Flash-Lite.';
  }
  if (message.includes('404') || message.toLowerCase().includes('not found')) {
    return 'The selected model was not found or is not available for your API key. Try switching to Gemini 4 Hydrogen.';
  }
  return message || 'Something went wrong while contacting Google Gemini.';
}

export function App() {
  const [rememberKey, setRememberKey] = useState<boolean>(() => {
    return localStorage.getItem(STORAGE_KEYS.rememberKey) === 'true';
  });

  const [apiKey, setApiKey] = useState<string>(() => {
    if (localStorage.getItem(STORAGE_KEYS.rememberKey) === 'true') {
      return localStorage.getItem(STORAGE_KEYS.apiKey) ?? '';
    }
    return sessionStorage.getItem(STORAGE_KEYS.apiKey) ?? '';
  });

  const [model, setModel] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.model) ?? DEFAULT_MODEL_ID;
  });

  const [prompt, setPrompt] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.prompt) ?? DEFAULT_EVALUATION_PROMPT;
  });

  const [isConfigOpen, setIsConfigOpen] = useState<boolean>(() => !apiKey);
  const [isPromptOpen, setIsPromptOpen] = useState<boolean>(false);

  const [selectedSdg, setSelectedSdg] = useState<number | null>(null);
  const [educationLevel, setEducationLevel] = useState<string>(EDUCATION_LEVELS[1]);
  const [projectIdea, setProjectIdea] = useState<string>('');

  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [history, setHistory] = useState<EvaluationHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.history);
      return saved ? (JSON.parse(saved) as EvaluationHistoryItem[]) : [];
    } catch {
      return [];
    }
  });

  const [activeId, setActiveId] = useState<string | null>(() => history[0]?.id ?? null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.rememberKey, String(rememberKey));
    if (rememberKey) {
      if (apiKey) {
        localStorage.setItem(STORAGE_KEYS.apiKey, apiKey);
      } else {
        localStorage.removeItem(STORAGE_KEYS.apiKey);
      }
      sessionStorage.removeItem(STORAGE_KEYS.apiKey);
    } else {
      localStorage.removeItem(STORAGE_KEYS.apiKey);
      if (apiKey) {
        sessionStorage.setItem(STORAGE_KEYS.apiKey, apiKey);
      } else {
        sessionStorage.removeItem(STORAGE_KEYS.apiKey);
      }
    }
  }, [apiKey, rememberKey]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.model, model);
  }, [model]);

  useEffect(() => {
    if (prompt.trim() === DEFAULT_EVALUATION_PROMPT.trim()) {
      localStorage.removeItem(STORAGE_KEYS.prompt);
    } else {
      localStorage.setItem(STORAGE_KEYS.prompt, prompt);
    }
  }, [prompt]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history.slice(0, 9)));
    } catch {
      // Ignore quota errors
    }
  }, [history]);

  const activeItem = history.find((item) => item.id === activeId) ?? null;

  const handleEvaluate = async () => {
    setError(null);

    if (!apiKey.trim()) {
      setIsConfigOpen(true);
      setError('Please enter your Google Gemini API key in the connection panel above.');
      return;
    }

    if (projectIdea.trim().length < 15) {
      setError('Please describe your project idea in a bit more detail (at least a sentence or two) so Gemini can give meaningful feedback.');
      return;
    }

    setIsEvaluating(true);
    try {
      const evaluation = await evaluateProjectIdea({
        apiKey,
        model,
        systemPrompt: prompt,
        projectIdea,
        selectedFocusSdg: selectedSdg,
        educationLevel,
      });

      const newEntry: EvaluationHistoryItem = {
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        createdAt: new Date().toISOString(),
        model,
        projectIdea: projectIdea.trim(),
        selectedFocusSdg: selectedSdg,
        educationLevel,
        usedCustomPrompt: prompt.trim() !== DEFAULT_EVALUATION_PROMPT.trim(),
        evaluation,
      };

      setHistory((prev) => [newEntry, ...prev].slice(0, 9));
      setActiveId(newEntry.id);
    } catch (err) {
      setError(getFriendlyErrorMessage(err));
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleApplySample = (sampleIdx: number) => {
    const sample = SAMPLE_IDEAS[sampleIdx];
    if (!sample) return;
    setProjectIdea(sample.idea);
    setSelectedSdg(sample.sdgHint);
    setError(null);
  };

  const handleSelectHistory = (item: EvaluationHistoryItem) => {
    setActiveId(item.id);
    setProjectIdea(item.projectIdea);
    setSelectedSdg(item.selectedFocusSdg);
    setEducationLevel(item.educationLevel);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-slate-50 to-sky-50/40 text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-600 via-teal-500 to-emerald-500 text-white shadow-sm">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                SDG Challenge Studio
              </h1>
              <p className="text-xs text-slate-500">
                Challenge-Based Learning Evaluator • Founded on UN Sustainable Development Goals
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/70 px-3 py-1 text-xs font-semibold text-emerald-800 sm:inline-flex">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Engage → Investigate → Act</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Gemini API Key & Model Config */}
        <section className="print:hidden">
          <GeminiConfigBar
            apiKey={apiKey}
            onChangeApiKey={setApiKey}
            rememberKey={rememberKey}
            onToggleRememberKey={setRememberKey}
            model={model}
            onChangeModel={setModel}
            isExpanded={isConfigOpen}
            onToggleExpanded={() => setIsConfigOpen((prev) => !prev)}
          />
        </section>

        {/* UN SDG Foundation Explorer */}
        <section className="print:hidden">
          <SdgExplorerStrip selectedSdg={selectedSdg} onSelectSdg={setSelectedSdg} />
        </section>

        {/* Project Idea Input + Prompt Editor */}
        <section className="space-y-4 print:hidden">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Describe Your Student Project Idea
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Share the problem you want to solve, who it helps, your proposed solution, and how it connects to the UN SDGs.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-slate-400" />
                <select
                  aria-label="Student Level"
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 outline-none transition focus:border-sky-400 focus:bg-white"
                >
                  {EDUCATION_LEVELS.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Sample ideas */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <Wand2 className="h-3 w-3" />
                Try an example:
              </span>
              {SAMPLE_IDEAS.map((sample, idx) => (
                <button
                  key={sample.title}
                  type="button"
                  onClick={() => handleApplySample(idx)}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800"
                >
                  {sample.title} (SDG {sample.sdgHint})
                </button>
              ))}
            </div>

            <div className="mt-4">
              <textarea
                value={projectIdea}
                onChange={(e) => setProjectIdea(e.target.value)}
                rows={6}
                placeholder="Example: Our team wants to tackle food insecurity and cafeteria waste at our school (SDG 2 & SDG 12) by..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
              />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span>
                  {projectIdea.trim() ? `${projectIdea.trim().split(/\s+/).length} words` : '0 words'} • {projectIdea.length} characters
                </span>
                <span>Tip: Include your target community, action plan, and expected impact.</span>
              </div>
            </div>

            {error && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <span>{error}</span>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Lightbulb className="h-4 w-4 text-amber-500" />
                <span>
                  Evaluates CBL structure, UN SDG target alignment, feasibility, and concrete next steps.
                </span>
              </div>

              <button
                type="button"
                onClick={handleEvaluate}
                disabled={isEvaluating}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:from-sky-700 hover:to-teal-700 focus:ring-4 focus:ring-sky-200 disabled:cursor-not-allowed disabled:opacity-65"
              >
                {isEvaluating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Analyzing with Gemini...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Evaluate Project Idea
                  </>
                )}
              </button>
            </div>
          </div>

          {/* View & Edit Prompt Panel */}
          <PromptEditor
            prompt={prompt}
            onChangePrompt={setPrompt}
            isOpen={isPromptOpen}
            onToggleOpen={() => setIsPromptOpen((prev) => !prev)}
          />
        </section>

        {/* Results */}
        {isEvaluating && !activeItem && (
          <section className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-white px-6 py-14 text-center shadow-xs">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
            <h3 className="mt-4 font-display text-base font-bold text-slate-900">
              Evaluating Your Project Against UN SDGs &amp; CBL Rubric...
            </h3>
            <p className="mt-1 max-w-md text-xs text-slate-500">
              Gemini is mapping SDG targets, building your Engage → Investigate → Act canvas, and preparing prioritized recommendations.
            </p>
          </section>
        )}

        {activeItem && (
          <EvaluationResults
            evaluation={activeItem.evaluation}
            modelUsed={activeItem.model}
          />
        )}

        {/* Recent History */}
        <HistoryPanel
          items={history}
          activeId={activeId}
          onSelect={handleSelectHistory}
          onClear={() => {
            setHistory([]);
            setActiveId(null);
            localStorage.removeItem(STORAGE_KEYS.history);
          }}
        />
      </main>
    </div>
  );
}

export default App;
