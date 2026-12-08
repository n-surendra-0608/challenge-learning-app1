export interface DimensionScore {
  name: string;
  score: number; // 0-100
  rationale: string;
}

export interface SdgAlignmentItem {
  sdgNumber: number; // 1-17
  sdgTitle: string;
  role: 'Primary' | 'Secondary';
  targetConnection: string;
  alignmentExplanation: string;
}

export interface ImprovementRecommendation {
  priority: 'High' | 'Medium' | 'Low';
  title: string;
  actionableStep: string;
  expectedImpact: string;
}

export interface CblScaffold {
  bigIdea: string;
  essentialQuestion: string;
  challengeStatement: string;
  guidingQuestions: string[];
  proposedAction: string;
}

export interface ProjectEvaluation {
  projectTitle: string;
  overallScore: number; // 0-100
  readinessTier: 'Needs Reframing' | 'Emerging' | 'Developing' | 'Strong' | 'Exemplary';
  executiveSummary: string;
  sdgFoundationStatus: 'Strongly Grounded' | 'Partially Grounded' | 'Needs SDG Grounding';
  sdgFoundationNote: string;
  sdgAlignments: SdgAlignmentItem[];
  dimensions: DimensionScore[];
  cblScaffold: CblScaffold;
  strengths: string[];
  gapsAndRisks: string[];
  recommendations: ImprovementRecommendation[];
}

export interface EvaluationHistoryItem {
  id: string;
  createdAt: string;
  model: string;
  projectIdea: string;
  selectedFocusSdg: number | null;
  educationLevel: string;
  usedCustomPrompt: boolean;
  evaluation: ProjectEvaluation;
}
