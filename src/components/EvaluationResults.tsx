import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Download,
  HelpCircle,
  Lightbulb,
  Printer,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { useState } from 'react';
import type { ProjectEvaluation } from '../types/evaluation';
import { getScoreTheme, ScoreRing } from './ScoreRing';
import { SdgBadge } from './SdgBadge';

interface EvaluationResultsProps {
  evaluation: ProjectEvaluation;
  modelUsed: string;
}

function formatMarkdownReport(evaluation: ProjectEvaluation, modelUsed: string): string {
  const lines: string[] = [
    `# ${evaluation.projectTitle}`,
    ``,
    `- **Overall Score:** ${evaluation.overallScore}/100 (${evaluation.readinessTier})`,
    `- **UN SDG Foundation Status:** ${evaluation.sdgFoundationStatus}`,
    `- **Evaluated with:** ${modelUsed}`,
    ``,
    `## Executive Summary`,
    evaluation.executiveSummary,
    ``,
    `## UN Sustainable Development Goals Alignment`,
    evaluation.sdgFoundationNote,
    ``,
    ...evaluation.sdgAlignments.map(
      (s) =>
        `- **SDG ${s.sdgNumber}: ${s.sdgTitle} (${s.role})** — *${s.targetConnection}*: ${s.alignmentExplanation}`
    ),
    ``,
    `## Rubric Dimensions`,
    ...evaluation.dimensions.map((d) => `- **${d.name}: ${d.score}/100** — ${d.rationale}`),
    ``,
    `## Challenge-Based Learning (CBL) Scaffold`,
    `- **Big Idea:** ${evaluation.cblScaffold.bigIdea}`,
    `- **Essential Question:** ${evaluation.cblScaffold.essentialQuestion}`,
    `- **Challenge Statement:** ${evaluation.cblScaffold.challengeStatement}`,
    `- **Proposed Action:** ${evaluation.cblScaffold.proposedAction}`,
    `- **Guiding Questions:**`,
    ...evaluation.cblScaffold.guidingQuestions.map((q) => `  - ${q}`),
    ``,
    `## Key Strengths`,
    ...evaluation.strengths.map((s) => `- ${s}`),
    ``,
    `## Gaps & Risks`,
    ...evaluation.gapsAndRisks.map((g) => `- ${g}`),
    ``,
    `## Actionable Recommendations`,
    ...evaluation.recommendations.map(
      (r, idx) =>
        `${idx + 1}. **[${r.priority} Priority] ${r.title}**\n   - Next step: ${r.actionableStep}\n   - Expected impact: ${r.expectedImpact}`
    ),
  ];

  return lines.join('\n');
}

export function EvaluationResults({ evaluation, modelUsed }: EvaluationResultsProps) {
  const [copied, setCopied] = useState(false);

  const tierTheme = getScoreTheme(evaluation.overallScore);

  const sdgStatusBadge = {
    'Strongly Grounded': {
      classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      icon: ShieldCheck,
    },
    'Partially Grounded': {
      classes: 'bg-amber-50 text-amber-700 border-amber-200',
      icon: ShieldAlert,
    },
    'Needs SDG Grounding': {
      classes: 'bg-rose-50 text-rose-700 border-rose-200',
      icon: AlertTriangle,
    },
  }[evaluation.sdgFoundationStatus];

  const StatusIcon = sdgStatusBadge.icon;

  const handleCopyMarkdown = async () => {
    const md = formatMarkdownReport(evaluation, modelUsed);
    await navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(evaluation, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${evaluation.projectTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-evaluation.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const priorityOrder = { High: 0, Medium: 1, Low: 2 };
  const sortedRecs = [...evaluation.recommendations].sort(
    (a, b) => (priorityOrder[a.priority] ?? 3) - (priorityOrder[b.priority] ?? 3)
  );

  return (
    <div className="space-y-6">
      {/* Hero Summary Card */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50 via-white to-sky-50/40 px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${tierTheme.bg} ${tierTheme.text} ${tierTheme.border}`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {evaluation.readinessTier}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${sdgStatusBadge.classes}`}
              >
                <StatusIcon className="h-3.5 w-3.5" />
                {evaluation.sdgFoundationStatus}
              </span>
            </div>

            <div className="flex items-center gap-2 print:hidden">
              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Report
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" />
                JSON
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <Printer className="h-3.5 w-3.5" />
                Print
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-5 sm:grid-cols-[auto_1fr] sm:items-center sm:p-6">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
            <ScoreRing score={evaluation.overallScore} />
            <span className="mt-2 text-xs font-semibold text-slate-600">
              CBL + SDG Readiness
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <h2 className="font-display text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                {evaluation.projectTitle}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {evaluation.executiveSummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {evaluation.sdgAlignments.map((sdg) => (
                <SdgBadge key={`${sdg.sdgNumber}-${sdg.role}`} sdgNumber={sdg.sdgNumber} size="md" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* UN SDG Foundation & Mapping */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              UN Sustainable Development Goals Mapping
            </h3>
            <p className="mt-1 text-sm text-slate-600">{evaluation.sdgFoundationNote}</p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {evaluation.sdgAlignments.map((item) => (
            <div
              key={`${item.sdgNumber}-${item.role}`}
              className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <SdgBadge sdgNumber={item.sdgNumber} size="md" />
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    item.role === 'Primary'
                      ? 'bg-sky-100 text-sky-800'
                      : 'bg-slate-200/70 text-slate-700'
                  }`}
                >
                  {item.role} Goal
                </span>
              </div>
              <p className="mt-2.5 text-xs font-semibold text-slate-800">
                Target Focus: {item.targetConnection}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {item.alignmentExplanation}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5 Rubric Dimensions */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
        <h3 className="font-display text-base font-bold text-slate-900">
          Rubric Dimension Scores
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Detailed scoring across UN SDG grounding, Challenge-Based Learning rigor, feasibility, innovation, and stakeholder engagement.
        </p>

        <div className="mt-4 space-y-4">
          {evaluation.dimensions.map((dim) => {
            const theme = getScoreTheme(dim.score);
            const clamped = Math.max(0, Math.min(100, Math.round(dim.score)));
            return (
              <div
                key={dim.name}
                className="rounded-xl border border-slate-100 bg-slate-50/50 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-sm font-bold text-slate-900">
                    {dim.name}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${theme.bg} ${theme.text} ${theme.border}`}
                  >
                    {clamped} / 100
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${theme.bar}`}
                    style={{ width: `${clamped}%` }}
                  />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {dim.rationale}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Challenge-Based Learning Scaffold */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-sky-600" />
          <h3 className="font-display text-base font-bold text-slate-900">
            Challenge-Based Learning (CBL) Framework Canvas
          </h3>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          How your idea maps onto the Engage → Investigate → Act cycle.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
              1. Engage • Big Idea
            </span>
            <p className="mt-1.5 text-sm font-semibold text-slate-900">
              {evaluation.cblScaffold.bigIdea}
            </p>
          </div>
          <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
              2. Engage • Essential Question
            </span>
            <p className="mt-1.5 text-sm font-semibold text-slate-900">
              {evaluation.cblScaffold.essentialQuestion}
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              3. Engage • Challenge
            </span>
            <p className="mt-1.5 text-sm font-semibold text-slate-900">
              {evaluation.cblScaffold.challengeStatement}
            </p>
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
              <HelpCircle className="h-3.5 w-3.5 text-amber-600" />
              Investigate • Key Guiding Questions
            </div>
            <ul className="mt-2.5 space-y-2">
              {evaluation.cblScaffold.guidingQuestions.map((q, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-100 text-[10px] font-bold text-amber-800">
                    {idx + 1}
                  </span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
              <Target className="h-3.5 w-3.5 text-emerald-600" />
              Act • Proposed Actionable Solution
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
              {evaluation.cblScaffold.proposedAction}
            </p>
          </div>
        </div>
      </section>

      {/* Strengths & Gaps */}
      <div className="grid gap-6 sm:grid-cols-2">
        <section className="rounded-2xl border border-emerald-200/70 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 text-emerald-700">
            <CheckCircle2 className="h-5 w-5" />
            <h3 className="font-display text-base font-bold text-slate-900">
              Key Strengths
            </h3>
          </div>
          <ul className="mt-3 space-y-2.5">
            {evaluation.strengths.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-amber-200/70 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 text-amber-700">
            <AlertTriangle className="h-5 w-5" />
            <h3 className="font-display text-base font-bold text-slate-900">
              Gaps &amp; Risks to Address
            </h3>
          </div>
          <ul className="mt-3 space-y-2.5">
            {evaluation.gapsAndRisks.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Recommendations to Improve */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-amber-500" />
          <h3 className="font-display text-base font-bold text-slate-900">
            Recommendations to Improve
          </h3>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Prioritized next steps to strengthen your UN SDG impact and CBL execution.
        </p>

        <div className="mt-4 space-y-3">
          {sortedRecs.map((rec, idx) => {
            const priorityStyles = {
              High: 'bg-rose-50 text-rose-700 border-rose-200',
              Medium: 'bg-amber-50 text-amber-700 border-amber-200',
              Low: 'bg-sky-50 text-sky-700 border-sky-200',
            }[rec.priority];

            return (
              <div
                key={idx}
                className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 transition hover:bg-white hover:shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <h4 className="font-display text-sm font-bold text-slate-900">
                      {rec.title}
                    </h4>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${priorityStyles}`}
                  >
                    {rec.priority} Priority
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  <span className="font-semibold text-slate-900">Action step: </span>
                  {rec.actionableStep}
                </p>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50/80 px-2.5 py-1 text-[11px] font-medium text-emerald-800">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  <span>Expected impact: {rec.expectedImpact}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
