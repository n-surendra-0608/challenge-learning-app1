export interface GeminiModelOption {
  id: string;
  label: string;
  badge: string;
  description: string;
}

export const GEMINI_MODELS: GeminiModelOption[] = [
  {
    id: 'gemini-4-hydrogen',
    label: 'Gemini 4 Hydrogen',
    badge: 'Recommended',
    description: 'Fast, balanced reasoning for thorough rubric evaluation.',
  },
  {
    id: 'gemini-4-argon',
    label: 'Gemini 4 Argon',
    badge: 'Fast Reasoning',
    description: 'Efficient frontier reasoning for interactive feedback loops.',
  },
  {
    id: 'gemini-4-neon',
    label: 'Gemini 4 Neon',
    badge: 'High Intelligence',
    description: 'Frontier intelligence with fast end-to-end analysis.',
  },
  {
    id: 'gemini-4-carbon',
    label: 'Gemini 4 Carbon',
    badge: 'Deepest Analysis',
    description: 'Strongest frontier reasoning for complex multi-stakeholder projects.',
  },
  {
    id: 'gemini-3.5-flash-lite',
    label: 'Gemini 3.5 Flash-Lite',
    badge: 'Ultra Fast',
    description: 'Lowest-latency, lightweight evaluation for quick iterations.',
  },
  {
    id: 'gemini-3.1-flash-lite',
    label: 'Gemini 3.1 Flash-Lite',
    badge: 'Lightweight',
    description: 'Cost-efficient model for rapid student brainstorming.',
  },
];

export const DEFAULT_MODEL_ID = 'gemini-4-hydrogen';
