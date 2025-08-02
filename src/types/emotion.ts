export enum EmotionType {
  HAPPY = 'happy',
  ANXIOUS = 'anxious',
  SAD = 'sad',
  ANGRY = 'angry',
  PEACEFUL = 'peaceful',
  TIRED = 'tired'
}

export interface EmotionRecord {
  id: string;
  timestamp: Date;
  emotion: {
    primary: EmotionType;
    intensity: number; // 1-5
    description?: string;
  };
  context: {
    trigger?: string;
    location?: string;
    activity?: string;
    people?: string[];
  };
  tags: string[];
  metadata: {
    weather?: string;
    sleep?: number;
    createdAt: Date;
    updatedAt: Date;
  };
}

export interface UserPreference {
  theme: 'light' | 'dark' | 'auto';
  language: 'zh-CN' | 'en-US';
  notifications: {
    dailyReminder: boolean;
    reminderTime: string; // "20:00"
  };
  privacy: {
    shareAnalytics: boolean;
    backupEnabled: boolean;
  };
  ui: {
    showIntensity: boolean;
    showContext: boolean;
    quickTags: string[];
  };
}

export interface EmotionInput {
  emotion: {
    primary: EmotionType;
    intensity: number;
    description?: string;
  };
  context?: Partial<EmotionRecord['context']>;
  tags?: string[];
  metadata?: Partial<EmotionRecord['metadata']>;
}

export interface FilterOptions {
  emotionType?: EmotionType[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  tags?: string[];
  intensityRange?: {
    min: number;
    max: number;
  };
}

export interface TrendData {
  emotion: EmotionType;
  frequency: number;
  averageIntensity: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  changeRate: number;
}

export interface Pattern {
  type: 'temporal' | 'contextual' | 'behavioral';
  description: string;
  confidence: number;
  frequency: number;
}

export interface InsightReport {
  summary: string;
  keyInsights: Insight[];
  recommendations: string[];
  emotionalHealthScore: number;
}

export interface Insight {
  type: 'pattern' | 'trend' | 'anomaly';
  title: string;
  description: string;
  impact: 'positive' | 'negative' | 'neutral';
  confidence: number;
}

export interface CycleData {
  period: number;
  pattern: 'daily' | 'weekly' | 'monthly';
  strength: number;
  phase: string;
}

export interface TriggerAnalysis {
  triggers: Array<{
    name: string;
    frequency: number;
    averageIntensity: number;
    correlation: number;
  }>;
  topTriggers: string[];
  triggerPatterns: Pattern[];
}