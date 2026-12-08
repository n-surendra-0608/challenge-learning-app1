import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import { getSdgByNumber } from '../data/sdgs';
import type { ProjectEvaluation } from '../types/evaluation';

const SdgAlignmentSchema = z.object({
  sdgNumber: z.number().int().min(1).max(17),
  sdgTitle: z.string(),
  role: z.enum(['Primary', 'Secondary']),
  targetConnection: z.string(),
  alignmentExplanation: z.string(),
});

const DimensionScoreSchema = z.object({
  name: z.string(),
  score: z.number().min(0).max(100),
  rationale: z.string(),
});

const RecommendationSchema = z.object({
  priority: z.enum(['High', 'Medium', 'Low']),
  title: z.string(),
  actionableStep: z.string(),
  expectedImpact: z.string(),
});

const CblScaffoldSchema = z.object({
  bigIdea: z.string(),
  essentialQuestion: z.string(),
  challengeStatement: z.string(),
  guidingQuestions: z.array(z.string()).min(1),
  proposedAction: z.string(),
});

export const ProjectEvaluationSchema = z.object({
  projectTitle: z.string(),
  overallScore: z.number().min(0).max(100),
  readinessTier: z.enum(['Needs Reframing', 'Emerging', 'Developing', 'Strong', 'Exemplary']),
  executiveSummary: z.string(),
  sdgFoundationStatus: z.enum(['Strongly Grounded', 'Partially Grounded', 'Needs SDG Grounding']),
  sdgFoundationNote: z.string(),
  sdgAlignments: z.array(SdgAlignmentSchema).min(1),
  dimensions: z.array(DimensionScoreSchema).min(1),
  cblScaffold: CblScaffoldSchema,
  strengths: z.array(z.string()).min(1),
  gapsAndRisks: z.array(z.string()).min(1),
  recommendations: z.array(RecommendationSchema).min(1),
});

export const EVALUATION_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    projectTitle: {
      type: 'string',
      description: 'A clear, inspiring title for the student project.',
    },
    overallScore: {
      type: 'integer',
      minimum: 0,
      maximum: 100,
      description: 'Weighted overall score from 0 to 100.',
    },
    readinessTier: {
      type: 'string',
      enum: ['Needs Reframing', 'Emerging', 'Developing', 'Strong', 'Exemplary'],
      description: 'Overall readiness tier based on the score and CBL+SDG rubric.',
    },
    executiveSummary: {
      type: 'string',
      description: '2-3 sentence constructive overview of the project idea and its UN SDG potential.',
    },
    sdgFoundationStatus: {
      type: 'string',
      enum: ['Strongly Grounded', 'Partially Grounded', 'Needs SDG Grounding'],
      description: 'How firmly the project is anchored in one or more UN SDGs.',
    },
    sdgFoundationNote: {
      type: 'string',
      description: 'Explanation of how the project is founded on the UN Sustainable Development Goals.',
    },
    sdgAlignments: {
      type: 'array',
      description: '1 to 4 relevant UN SDGs (numbers 1-17) connected to this project.',
      items: {
        type: 'object',
        properties: {
          sdgNumber: { type: 'integer', minimum: 1, maximum: 17 },
          sdgTitle: { type: 'string' },
          role: { type: 'string', enum: ['Primary', 'Secondary'] },
          targetConnection: {
            type: 'string',
            description: 'Specific UN SDG target or indicator area addressed (e.g., Target 12.3 Food Waste).',
          },
          alignmentExplanation: {
            type: 'string',
            description: 'How the project directly contributes to this goal.',
          },
        },
        required: ['sdgNumber', 'sdgTitle', 'role', 'targetConnection', 'alignmentExplanation'],
      },
    },
    dimensions: {
      type: 'array',
      description: 'Scores and rationales for each of the 5 evaluation dimensions.',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          score: { type: 'integer', minimum: 0, maximum: 100 },
          rationale: { type: 'string' },
        },
        required: ['name', 'score', 'rationale'],
      },
    },
    cblScaffold: {
      type: 'object',
      properties: {
        bigIdea: { type: 'string' },
        essentialQuestion: { type: 'string' },
        challengeStatement: { type: 'string' },
        guidingQuestions: {
          type: 'array',
          items: { type: 'string' },
          description: '3 to 5 concrete guiding questions for the Investigate phase.',
        },
        proposedAction: {
          type: 'string',
          description: 'Concrete actionable solution or pilot for the Act phase.',
        },
      },
      required: ['bigIdea', 'essentialQuestion', 'challengeStatement', 'guidingQuestions', 'proposedAction'],
    },
    strengths: {
      type: 'array',
      items: { type: 'string' },
      description: '2 to 4 specific strengths of the project idea.',
    },
    gapsAndRisks: {
      type: 'array',
      items: { type: 'string' },
      description: '2 to 4 concrete gaps, blind spots, or feasibility risks.',
    },
    recommendations: {
      type: 'array',
      description: '3 to 5 prioritized, actionable recommendations to improve the project.',
      items: {
        type: 'object',
        properties: {
          priority: { type: 'string', enum: ['High', 'Medium', 'Low'] },
          title: { type: 'string' },
          actionableStep: { type: 'string' },
          expectedImpact: { type: 'string' },
        },
        required: ['priority', 'title', 'actionableStep', 'expectedImpact'],
      },
    },
  },
  required: [
    'projectTitle',
    'overallScore',
    'readinessTier',
    'executiveSummary',
    'sdgFoundationStatus',
    'sdgFoundationNote',
    'sdgAlignments',
    'dimensions',
    'cblScaffold',
    'strengths',
    'gapsAndRisks',
    'recommendations',
  ],
};

export interface EvaluateProjectParams {
  apiKey: string;
  model: string;
  systemPrompt: string;
  projectIdea: string;
  selectedFocusSdg: number | null;
  educationLevel: string;
}

function buildUserInput({
  projectIdea,
  selectedFocusSdg,
  educationLevel,
}: Pick<EvaluateProjectParams, 'projectIdea' | 'selectedFocusSdg' | 'educationLevel'>): string {
  const focusGoal = selectedFocusSdg ? getSdgByNumber(selectedFocusSdg) : null;

  const lines = [
    `Student Context / Level: ${educationLevel}`,
    focusGoal
      ? `Student's Chosen Anchor UN SDG: SDG ${focusGoal.number} — ${focusGoal.shortTitle} (${focusGoal.title}). Evaluate alignment with this anchor goal and identify any supporting secondary SDGs.`
      : `Student's Chosen Anchor UN SDG: Auto-detect from project idea (identify the strongest Primary UN SDG and relevant Secondary SDGs, and ensure the project is founded on UN SDGs).`,
    ``,
    `Student Project Idea:`,
    `"""`,
    projectIdea.trim(),
    `"""`,
  ];

  return lines.join('\n');
}

function extractJsonText(rawText: string): string {
  const trimmed = rawText.trim();
  const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fencedMatch?.[1]) {
    return fencedMatch[1].trim();
  }
  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }
  return trimmed;
}

export async function evaluateProjectIdea(params: EvaluateProjectParams): Promise<ProjectEvaluation> {
  const trimmedKey = params.apiKey.trim();
  if (!trimmedKey) {
    throw new Error('Please enter your Google Gemini API key before evaluating a project.');
  }
  if (!params.projectIdea.trim()) {
    throw new Error('Please enter a project idea to evaluate.');
  }

  const ai = new GoogleGenAI({ apiKey: trimmedKey });
  const userInput = buildUserInput({
    projectIdea: params.projectIdea,
    selectedFocusSdg: params.selectedFocusSdg,
    educationLevel: params.educationLevel,
  });

  const interaction = await ai.interactions.create({
    model: params.model.trim() || 'gemini-4-hydrogen',
    system_instruction: params.systemPrompt.trim(),
    input: userInput,
    store: false,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: EVALUATION_RESPONSE_SCHEMA,
    },
  });

  const rawOutput = interaction.output_text;
  if (!rawOutput) {
    throw new Error('Gemini returned an empty response. Please try again or switch models.');
  }

  const jsonCandidate = extractJsonText(rawOutput);
  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(jsonCandidate);
  } catch {
    throw new Error(
      'The model response could not be parsed as structured JSON. If you customized the prompt, ensure it still allows structured JSON output.'
    );
  }

  return ProjectEvaluationSchema.parse(parsedJson);
}
