import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { EmotionType, EmotionRecord, UserPreference } from '@/types/emotion';
import { emotionService } from '@/services/emotionService';
import { copyGenerator } from '@/services/copyGenerator';

interface AppState {
  // User state
  isFirstTime: boolean;
  preferences: UserPreference;
  
  // Emotion data
  emotions: EmotionRecord[];
  todayEmotions: EmotionRecord[];
  streakDays: number;
  
  // UI state
  isRecording: boolean;
  currentEmotion: {
    type: EmotionType | null;
    intensity: number;
    description: string;
  };
  
  // Actions
  setFirstTime: (value: boolean) => void;
  updatePreferences: (prefs: Partial<UserPreference>) => void;
  loadTodayEmotions: () => Promise<void>;
  loadStreakDays: () => Promise<void>;
  startRecording: () => void;
  setCurrentEmotion: (emotion: Partial<AppState['currentEmotion']>) => void;
  saveEmotion: (input: { type: EmotionType; intensity: number; description?: string }) => Promise<void>;
  deleteEmotion: (id: string) => Promise<void>;
  
  // Copy generation
  getWelcomeMessage: () => string;
  getSuccessMessage: (action: string, emotion?: EmotionType) => string;
  getEmptyStateMessage: (context: string) => { title: string; subtitle: string; emoji: string };
}

const defaultPreferences: UserPreference = {
  theme: 'light',
  language: 'zh-CN',
  notifications: {
    dailyReminder: true,
    reminderTime: '20:00',
  },
  privacy: {
    shareAnalytics: false,
    backupEnabled: true,
  },
  ui: {
    showIntensity: true,
    showContext: true,
    quickTags: ['工作', '家庭', '朋友', '独处', '户外'],
  },
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      isFirstTime: true,
      preferences: defaultPreferences,
      emotions: [],
      todayEmotions: [],
      streakDays: 0,
      isRecording: false,
      currentEmotion: {
        type: null,
        intensity: 3,
        description: '',
      },

      // Actions
      setFirstTime: (value: boolean) => set({ isFirstTime: value }),

      updatePreferences: (prefs) => set((state) => ({
        preferences: { ...state.preferences, ...prefs },
      })),

      loadTodayEmotions: async () => {
        const emotions = await emotionService.getTodayEmotions();
        set({ todayEmotions: emotions });
      },

      loadStreakDays: async () => {
        const streak = await emotionService.getStreakDays();
        set({ streakDays: streak });
      },

      startRecording: () => set({ isRecording: true }),

      setCurrentEmotion: (emotion) => set((state) => ({
        currentEmotion: { ...state.currentEmotion, ...emotion },
      })),

      saveEmotion: async (input) => {
        
        await emotionService.createEmotion({
          emotion: {
            primary: input.type,
            intensity: input.intensity,
            description: input.description,
          },
        });

        await get().loadTodayEmotions();
        await get().loadStreakDays();

        set({
          isRecording: false,
          currentEmotion: {
            type: null,
            intensity: 3,
            description: '',
          },
        });
      },

      deleteEmotion: async (id) => {
        await emotionService.deleteEmotion(id);
        await get().loadTodayEmotions();
        await get().loadStreakDays();
      },

      // Copy generation helpers
      getWelcomeMessage: () => {
        const { todayEmotions, streakDays } = get();
        
        if (todayEmotions.length === 0) {
          return "今天感觉怎么样？小鱼在这里倾听～";
        }
        
        const latestEmotion = todayEmotions[0];
        const emotionMap: Record<EmotionType, string> = {
          happy: "开心",
          anxious: "焦虑",
          sad: "难过",
          angry: "愤怒",
          peaceful: "平静",
          tired: "疲惫",
        };
        
        return `今天记录了${todayEmotions.length}次情绪，最近是${emotionMap[latestEmotion.emotion.primary]}。${streakDays > 0 ? `连续记录${streakDays}天啦！` : ''}`;
      },

      getSuccessMessage: (action, emotion) => 
        copyGenerator.generateSuccessMessage(action, emotion),

      getEmptyStateMessage: (context) => 
        copyGenerator.generateEmptyState(context),
    }),
    {
      name: 'emotion-tracker-store',
      partialize: (state) => ({
        isFirstTime: state.isFirstTime,
        preferences: state.preferences,
      }),
    }
  )
);