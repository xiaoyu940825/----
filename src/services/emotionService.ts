import { db } from './database';
import { EmotionRecord, EmotionInput, FilterOptions } from '@/types/emotion';
import { format, startOfDay, endOfDay } from 'date-fns';

export class EmotionService {
  async createEmotion(data: EmotionInput): Promise<EmotionRecord> {
    const now = new Date();
    const record: EmotionRecord = {
      id: crypto.randomUUID(),
      timestamp: now,
      emotion: {
        primary: data.emotion.primary,
        intensity: data.emotion.intensity,
        description: data.emotion.description,
      },
      context: data.context || {},
      tags: data.tags || [],
      metadata: {
        ...data.metadata,
        createdAt: now,
        updatedAt: now,
      },
    };

    await db.emotions.add(record);
    return record;
  }

  async getEmotionHistory(
    startDate: Date,
    endDate: Date,
    filters?: FilterOptions
  ): Promise<EmotionRecord[]> {
    let query = db.emotions
      .where('timestamp')
      .between(startDate, endDate);

    if (filters?.emotionType?.length) {
      query = query.filter(record => 
        filters.emotionType!.includes(record.emotion.primary)
      );
    }

    if (filters?.tags?.length) {
      query = query.filter(record => 
        filters.tags!.some(tag => record.tags.includes(tag))
      );
    }

    if (filters?.intensityRange) {
      query = query.filter(record => 
        record.emotion.intensity >= filters.intensityRange!.min &&
        record.emotion.intensity <= filters.intensityRange!.max
      );
    }

    return await query.reverse().sortBy('timestamp');
  }

  async getTodayEmotions(): Promise<EmotionRecord[]> {
    const today = new Date();
    const start = startOfDay(today);
    const end = endOfDay(today);
    
    return await this.getEmotionHistory(start, end);
  }

  async getEmotionById(id: string): Promise<EmotionRecord | undefined> {
    return await db.emotions.get(id);
  }

  async updateEmotion(
    id: string, 
    updates: Partial<EmotionRecord>
  ): Promise<EmotionRecord | undefined> {
    const record = await db.emotions.get(id);
    if (!record) return undefined;

    const updatedRecord = {
      ...record,
      ...updates,
      metadata: {
        ...record.metadata,
        ...updates.metadata,
        updatedAt: new Date(),
      },
    };

    await db.emotions.put(updatedRecord);
    return updatedRecord;
  }

  async deleteEmotion(id: string): Promise<void> {
    await db.emotions.delete(id);
  }

  async getStreakDays(): Promise<number> {
    const records = await db.emotions
      .orderBy('timestamp')
      .reverse()
      .toArray();

    if (records.length === 0) return 0;

    const uniqueDays = new Set<string>();
    let streak = 0;
    let currentDate = new Date();

    for (const record of records) {
      const recordDate = format(record.timestamp, 'yyyy-MM-dd');
      const today = format(currentDate, 'yyyy-MM-dd');
      
      if (recordDate === today) {
        uniqueDays.add(recordDate);
        streak = uniqueDays.size;
        currentDate = new Date(currentDate.getTime() - 24 * 60 * 60 * 1000);
      } else {
        break;
      }
    }

    return streak;
  }

  async getEmotionStats(startDate: Date, endDate: Date) {
    const records = await this.getEmotionHistory(startDate, endDate);
    
    const emotionCounts = records.reduce((acc, record) => {
      acc[record.emotion.primary] = (acc[record.emotion.primary] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const totalIntensity = records.reduce((sum, record) => 
      sum + record.emotion.intensity, 0
    );

    const averageIntensity = records.length > 0 ? totalIntensity / records.length : 0;

    return {
      totalRecords: records.length,
      emotionCounts,
      averageIntensity,
      dateRange: { start: startDate, end: endDate },
    };
  }

  async searchEmotions(query: string): Promise<EmotionRecord[]> {
    const searchTerm = query.toLowerCase();
    
    return await db.emotions
      .filter(record => 
        record.emotion.description?.toLowerCase().includes(searchTerm) ||
        record.context.trigger?.toLowerCase().includes(searchTerm) ||
        record.context.activity?.toLowerCase().includes(searchTerm) ||
        record.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      )
      .reverse()
      .sortBy('timestamp');
  }
}

export const emotionService = new EmotionService();