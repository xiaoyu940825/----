import Dexie, { Table } from 'dexie';
import { EmotionRecord, UserPreference } from '@/types/emotion';

export class EmotionDatabase extends Dexie {
  emotions!: Table<EmotionRecord>;
  preferences!: Table<UserPreference>;

  constructor() {
    super('EmotionTrackerDB');
    
    this.version(1).stores({
      emotions: '++id, timestamp, [emotion.primary+timestamp], tags, [metadata.createdAt]',
      preferences: '++id'
    });
  }
}

export const db = new EmotionDatabase();