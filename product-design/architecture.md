# 小鱼情绪记录器 - 系统架构设计

## 🏗️ 整体架构概览

```
┌─────────────────────────────────────────────────────────────┐
│                      用户界面层 (UI Layer)                   │
├─────────────────────────────────────────────────────────────┤
│  • 情绪记录界面 (EmotionCapture)                           │
│  • 数据可视化 (EmotionAnalytics)                          │
│  • 个人洞察 (PersonalInsights)                            │
│  • 设置与偏好 (Settings)                                  │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                    业务逻辑层 (Business Layer)              │
├─────────────────────────────────────────────────────────────┤
│  • 情绪管理服务 (EmotionService)                          │
│  • 数据分析引擎 (AnalyticsEngine)                         │
│  • 文案生成器 (CopyGenerator)                             │
│  • 用户偏好管理 (PreferenceService)                       │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                      数据层 (Data Layer)                     │
├─────────────────────────────────────────────────────────────┤
│  • 本地存储 (LocalStorage)                                │
│  • 情绪数据模型 (EmotionSchema)                           │
│  • 分析数据缓存 (AnalyticsCache)                          │
│  • 配置存储 (ConfigStorage)                               │
└─────────────────────────────────────────────────────────────┘
```

## 📊 核心数据模型

### 1. 情绪记录模型 (EmotionRecord)

```typescript
interface EmotionRecord {
  id: string;                    // 唯一标识
  timestamp: Date;              // 记录时间
  emotion: {
    primary: EmotionType;       // 主要情绪 (开心、焦虑、难过、愤怒、平静、疲惫)
    intensity: number;          // 强度 1-5
    description?: string;       // 文字描述
  };
  context: {
    trigger?: string;           // 触发事件
    location?: string;          // 地点
    activity?: string;          // 当前活动
    people?: string[];          // 相关人物
  };
  tags: string[];               // 自定义标签
  metadata: {
    weather?: string;           // 天气
    sleep?: number;             // 睡眠时长
    createdAt: Date;
    updatedAt: Date;
  };
}

enum EmotionType {
  HAPPY = 'happy',
  ANXIOUS = 'anxious',
  SAD = 'sad',
  ANGRY = 'angry',
  PEACEFUL = 'peaceful',
  TIRED = 'tired'
}
```

### 2. 用户偏好模型 (UserPreference)

```typescript
interface UserPreference {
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
```

## 🔄 核心服务架构

### 1. 情绪管理服务 (EmotionService)

```typescript
class EmotionService {
  // 记录情绪
  async createEmotion(data: EmotionInput): Promise<EmotionRecord>;
  
  // 获取情绪历史
  async getEmotionHistory(
    startDate: Date,
    endDate: Date,
    filters?: FilterOptions
  ): Promise<EmotionRecord[]>;
  
  // 更新记录
  async updateEmotion(id: string, updates: Partial<EmotionRecord>): Promise<EmotionRecord>;
  
  // 删除记录
  async deleteEmotion(id: string): Promise<void>;
  
  // 获取今日情绪
  async getTodayEmotions(): Promise<EmotionRecord[]>;
  
  // 获取连续记录天数
  async getStreakDays(): Promise<number>;
}
```

### 2. 数据分析引擎 (AnalyticsEngine)

```typescript
class AnalyticsEngine {
  // 情绪趋势分析
  async getEmotionTrends(
    period: 'week' | 'month' | 'quarter'
  ): Promise<TrendData>;
  
  // 情绪模式识别
  async detectPatterns(): Promise<Pattern[]>;
  
  // 触发因素分析
  async analyzeTriggers(): Promise<TriggerAnalysis>;
  
  // 周期性检测
  async detectCycles(): Promise<CycleData>;
  
  // 生成洞察报告
  async generateInsights(): Promise<InsightReport>;
}

interface TrendData {
  emotion: EmotionType;
  frequency: number;
  averageIntensity: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  changeRate: number;
}

interface Pattern {
  type: 'temporal' | 'contextual' | 'behavioral';
  description: string;
  confidence: number;
  frequency: number;
}

interface InsightReport {
  summary: string;
  keyInsights: Insight[];
  recommendations: string[];
  emotionalHealthScore: number;
}
```

### 3. 文案生成器 (CopyGenerator)

```typescript
class CopyGenerator {
  // 根据情绪生成温暖文案
  generateEmotionResponse(emotion: EmotionType, intensity: number): string;
  
  // 生成数据分析文案
  generateAnalyticsCopy(data: AnalyticsData): string;
  
  // 生成空状态文案
  generateEmptyState(context: EmptyStateContext): string;
  
  // 生成成功反馈文案
  generateSuccessMessage(action: string, emotion?: EmotionType): string;
  
  // 生成错误提示文案
  generateErrorMessage(errorType: string): string;
}
```

## 🗄️ 数据存储架构

### 1. 本地存储策略

```typescript
// 使用 IndexedDB 作为主要存储
class LocalStorageManager {
  private db: IDBDatabase;
  
  // 存储结构
  private stores = {
    emotions: 'emotion_records',
    preferences: 'user_preferences',
    analytics: 'analytics_cache',
    metadata: 'app_metadata'
  };
  
  // 数据版本控制
  private version = 1;
  
  // 自动备份
  async backup(): Promise<void>;
  
  // 数据迁移
  async migrate(oldVersion: number): Promise<void>;
}
```

### 2. 数据同步机制

```typescript
interface SyncManager {
  // 检测数据变化
  onDataChange(callback: (changes: DataChange[]) => void);
  
  // 冲突解决
  resolveConflict(local: any, remote: any): any;
  
  // 增量同步
  syncIncrementally(lastSync: Date): Promise<SyncResult>;
}
```

## 🎨 用户体验架构

### 1. 记录流程设计

```
快速记录流程 (3秒内完成):
1. 点击记录按钮 → 2. 选择表情 → 3. 选择强度 → 4. 完成

完整记录流程:
1. 快速记录 → 2. 添加描述 → 3. 选择标签 → 4. 添加情境 → 5. 保存
```

### 2. 反馈机制

```typescript
interface FeedbackSystem {
  // 触觉反馈
  hapticFeedback: {
    success: 'light',
    error: 'medium',
    warning: 'heavy'
  };
  
  // 视觉反馈
  visualFeedback: {
    success: 'gentle-pulse',
    error: 'soft-shake',
    loading: 'subtle-breathing'
  };
  
  // 文案反馈
  copyFeedback: {
    duration: 2000,
    style: 'warm-toast'
  };
}
```

## 🔒 隐私与安全

### 1. 数据保护
- **本地优先**: 所有数据优先存储在本地
- **加密存储**: 敏感数据使用 AES-256 加密
- **隐私模式**: 支持无痕模式记录
- **数据导出**: 提供完整数据导出功能

### 2. 用户控制
- **数据删除**: 一键清除所有数据
- **备份管理**: 用户完全控制备份文件
- **分享控制**: 无默认分享，完全用户控制

## 🚀 性能优化

### 1. 数据查询优化
```typescript
// 使用索引加速查询
const indexes = {
  emotions: ['timestamp', 'emotion.primary', 'tags'],
  analytics: ['date', 'type'],
  search: ['description', 'context.trigger']
};

// 分页加载
const pagination = {
  pageSize: 20,
  prefetch: true,
  virtualScroll: true
};
```

### 2. 缓存策略
```typescript
interface CacheStrategy {
  // 内存缓存最近7天数据
  recentData: LRUCache<string, EmotionRecord[]>;
  
  // 计算结果缓存
  analyticsCache: {
    trends: TTLCache<string, TrendData>;
    patterns: TTLCache<string, Pattern[]>;
  };
  
  // 预加载策略
  preload: {
    todayData: true,
    weeklySummary: true,
    monthlyInsights: false // 按需加载
  };
}
```

## 📱 响应式设计

### 1. 断点策略
```css
/* 移动优先设计 */
@media (max-width: 480px) { /* 手机 */ }
@media (min-width: 481px) and (max-width: 768px) { /* 平板 */ }
@media (min-width: 769px) { /* 桌面 */ }
```

### 2. 交互适配
```typescript
const interactionModes = {
  mobile: {
    gestures: true,
    swipeActions: true,
    hapticFeedback: true
  },
  desktop: {
    keyboardShortcuts: true,
    hoverStates: true,
    dragAndDrop: true
  }
};
```

## 🔄 扩展性设计

### 1. 插件系统
```typescript
interface PluginSystem {
  // 情绪类型扩展
  registerEmotionType(emotion: EmotionType, config: EmotionConfig);
  
  // 分析算法扩展
  registerAnalyzer(name: string, analyzer: AnalyticsFunction);
  
  // 文案风格扩展
  registerCopyStyle(style: string, generator: CopyGenerator);
}
```

### 2. 集成接口
```typescript
interface IntegrationAPI {
  // 健康数据集成
  healthKit: {
    syncSleepData: () => Promise<void>;
    syncActivityData: () => Promise<void>;
  };
  
  // 日历集成
  calendar: {
    exportToCalendar: (records: EmotionRecord[]) => Promise<void>;
    importCalendarEvents: () => Promise<void>;
  };
}
```

## 📈 监控与维护

### 1. 性能监控
```typescript
interface PerformanceMonitor {
  // 关键指标
  metrics: {
    recordCreationTime: number;
    dataQueryTime: number;
    appStartupTime: number;
    memoryUsage: number;
  };
  
  // 错误追踪
  errorTracking: {
    jsErrors: Error[];
    storageErrors: StorageError[];
    syncErrors: SyncError[];
  };
}
```

### 2. 用户行为分析
```typescript
interface UsageAnalytics {
  // 隐私友好的使用统计
  stats: {
    dailyActiveUsers: number;
    averageRecordsPerDay: number;
    featureUsage: Record<string, number>;
    completionRates: {
      quickRecord: number;
      fullRecord: number;
    };
  };
}
```

---

## 🎯 技术栈选择

### 前端框架
- **框架**: React 18 + TypeScript
- **状态管理**: Zustand (轻量级)
- **样式**: Tailwind CSS + 自定义组件库
- **存储**: IndexedDB (Dexie.js)
- **PWA**: Service Worker + 离线支持

### 开发工具
- **构建**: Vite
- **测试**: Vitest + React Testing Library
- **代码质量**: ESLint + Prettier + TypeScript
- **部署**: GitHub Pages / Vercel

### 浏览器支持
- 现代浏览器 (Chrome 88+, Firefox 85+, Safari 14+)
- 支持 PWA 的移动端浏览器
- 桌面端 Chrome/Edge/Firefox/Safari