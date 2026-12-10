export type SubjectId = 'physics' | 'mathematics';
export type SubjectFilter = 'all' | SubjectId;
export type DifficultyLevel = 'Foundation' | 'CUET Standard' | 'High-Yield';
export type ThemeMode = 'dark' | 'light';

export interface VariableLegendItem {
  symbol: string;
  meaning: string;
  unit?: string;
}

export interface MicroExample {
  prompt: string;
  given: string[];
  solutionSteps: string[];
  finalAnswer: string;
}

export interface MCQOption {
  id: string;
  label: string;
  text: string;
  distractorReason: string;
}

export interface QuickCheckQuestion {
  id: string;
  unitSlug: string;
  subjectId: SubjectId;
  chapterId: string;
  difficulty: DifficultyLevel;
  stem: string;
  hint: string;
  options: [MCQOption, MCQOption, MCQOption, MCQOption];
  correctIndex: 0 | 1 | 2 | 3;
  solutionSteps: string[];
}

export interface DerivationStep {
  title: string;
  explanation: string;
  latex: string;
}

export interface WorkedExampleFull {
  title: string;
  difficulty: DifficultyLevel;
  problemStatement: string;
  strategy: string;
  steps: {
    label: string;
    detail: string;
    latex?: string;
  }[];
  answer: string;
}

export interface FormulaSheetItem {
  name: string;
  latex: string;
  condition?: string;
}

export interface DeepDiveLesson {
  readingTimeMinutes: number;
  objectives: string[];
  definition: {
    term: string;
    statement: string;
    physicalInsight: string;
  };
  keyEquations: {
    title: string;
    latex: string;
    caption: string;
    variables: VariableLegendItem[];
  }[];
  derivation: {
    title: string;
    setup: string;
    steps: DerivationStep[];
  };
  workedExample: WorkedExampleFull;
  pitfall: {
    title: string;
    trapDescription: string;
    correctApproach: string;
    cuetTip: string;
  };
  takeaways: string[];
  formulaSheet: FormulaSheetItem[];
}

export interface LearningUnit {
  id: string;
  slug: string;
  subjectId: SubjectId;
  subjectName: string;
  unitLabel: string;
  chapterId: string;
  chapterTitle: string;
  sequenceInChapter: number;
  totalInChapter: number;
  globalOrder: number;
  title: string;
  subtitle: string;
  summary: string;
  primaryEquation: {
    latex: string;
    caption: string;
    variables: VariableLegendItem[];
  };
  microExample: MicroExample;
  quickCheck: QuickCheckQuestion;
  deepDive: DeepDiveLesson;
}

export interface ChapterMeta {
  id: string;
  subjectId: SubjectId;
  unitNumber: string;
  unitTitle: string;
  title: string;
  description: string;
}

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  examCode: string;
  unitSummary: string;
}

export interface QuizAttempt {
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
  marksDelta: number;
  timestamp: number;
}

export interface StudyState {
  completedUnitIds: string[];
  bookmarkedUnitIds: string[];
  bookmarkedQuestionIds: string[];
  quickCheckAttempts: Record<string, QuizAttempt>;
  practiceAttempts: Record<string, QuizAttempt>;
  wrongQuestionIds: string[];
  resolvedRevisionIds: string[];
  lessonNotes: Record<string, string>;
  lastViewedUnitSlug: string;
  theme: ThemeMode;
  activeSubjectFilter: SubjectFilter;
  sidebarCollapsed: boolean;
}

export interface StudyRepository {
  load(): StudyState;
  save(state: StudyState): void;
  clear(): void;
}
