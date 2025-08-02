import { EmotionType } from '@/types/emotion';

export class CopyGenerator {
  private emotionResponses: Record<EmotionType, string[]> = {
    happy: [
      "今天的心情真不错！你的快乐很有感染力～",
      "看到你开心，小鱼也跟着开心起来了！",
      "快乐的时候，整个世界都在为你发光",
      "这份喜悦很珍贵，小鱼帮你收藏好了"
    ],
    anxious: [
      "有些小焦虑，但你在勇敢面对，这很了不起",
      "焦虑说明你对自己有期待，这份力量很珍贵",
      "慢慢来，小鱼会一直陪着你",
      "你的感受很真实，也很正常"
    ],
    sad: [
      "难过的时候，更要对自己温柔一点",
      "允许自己难过，也是一种勇气",
      "小鱼在这里，陪你一起度过这段时光",
      "悲伤是成长的一部分，你正在变得更强大"
    ],
    angry: [
      "生气说明你在乎，这份力量很珍贵",
      "愤怒背后往往藏着重要的需求",
      "你有权利感受愤怒，小鱼理解你",
      "让情绪流动，而不是堵住它"
    ],
    peaceful: [
      "平静的时刻，是与自己最好的相处",
      "这样的宁静很美好，值得被记住",
      "内心平静的时候，世界也跟着安静了",
      "这份平和是你给自己的礼物"
    ],
    tired: [
      "累了就休息一下吧，你已经很努力了",
      "疲惫是身体在提醒你照顾自己",
      "休息不是懒惰，是为了走更远的路",
      "小鱼理解你的疲惫，抱抱你"
    ]
  };

  private successMessages = {
    save: [
      "已悄悄保存，小鱼记住了这一刻",
      "记录成功，你的情绪很珍贵",
      "又更了解自己一点点，真好",
      "小鱼已经把这个瞬间收藏好了"
    ],
    update: [
      "修改完成，小鱼更新了记忆",
      "记录已更新，成长在悄悄发生",
      "小鱼记住了你的新变化"
    ],
    delete: [
      "记录已删除，但成长不会消失",
      "小鱼尊重你的选择，记忆已清空"
    ]
  };

  private emptyStates = {
    firstUse: {
      title: "欢迎来到小鱼的情绪小窝",
      subtitle: "从今天开始，更温柔地对待自己",
      emoji: "🏠"
    },
    noRecords: {
      title: "今天还没有记录哦～",
      subtitle: "小鱼在等你分享今天的心情",
      emoji: "🐠"
    },
    insufficientData: {
      title: "记录还不多，再坚持几天",
      subtitle: "每一滴记录都会汇成了解自己的海洋",
      emoji: "🌊"
    },
    noSearchResults: {
      title: "没有找到相关记录",
      subtitle: "也许换个关键词，小鱼能帮你找到",
      emoji: "🔍"
    }
  };

  generateEmotionResponse(emotion: EmotionType, intensity: number): string {
    const responses = this.emotionResponses[emotion];
    const selected = responses[Math.floor(Math.random() * responses.length)];
    
    if (intensity >= 4) {
      return `${selected} 这份感受很强烈，小鱼感受到了～`;
    }
    
    return selected;
  }

  generateSuccessMessage(action: string, emotion?: EmotionType): string {
    const messages = this.successMessages[action as keyof typeof this.successMessages];
    if (!messages) return "操作完成";
    
    const baseMessage = messages[Math.floor(Math.random() * messages.length)];
    
    if (emotion) {
      const emojiMap: Record<EmotionType, string> = {
        happy: "😊",
        anxious: "💙",
        sad: "🤍",
        angry: "🧡",
        peaceful: "💚",
        tired: "💜"
      };
      return `${baseMessage} ${emojiMap[emotion]}`;
    }
    
    return baseMessage;
  }

  generateEmptyState(context: string): { title: string; subtitle: string; emoji: string } {
    return this.emptyStates[context as keyof typeof this.emptyStates] || 
           this.emptyStates.noRecords;
  }

  generateAnalyticsCopy(data: {
    totalRecords: number;
    streakDays: number;
    emotionCounts: Record<string, number>;
    averageIntensity: number;
  }): string {
    if (data.totalRecords === 0) {
      return "开始记录你的第一笔情绪吧，小鱼很期待了解你～";
    }

    const totalDays = Math.ceil(data.totalRecords / 2); // 假设每天平均2条记录
    
    let message = `在过去的${totalDays}天里，你记录了${data.totalRecords}次情绪`;
    
    if (data.streakDays > 0) {
      message += `，连续记录了${data.streakDays}天，真棒！`;
    }
    
    const dominantEmotion = Object.entries(data.emotionCounts)
      .sort(([,a], [,b]) => b - a)[0];
    
    if (dominantEmotion) {
      const emotionMap: Record<string, string> = {
        happy: "开心",
        anxious: "焦虑",
        sad: "难过",
        angry: "愤怒",
        peaceful: "平静",
        tired: "疲惫"
      };
      message += ` 最常出现的是${emotionMap[dominantEmotion[0]] || dominantEmotion[0]}情绪。`;
    }
    
    message += ` 平均情绪强度${data.averageIntensity.toFixed(1)}/5，整体状态${data.averageIntensity < 3 ? '较为平稳' : '较为强烈'}。`;
    
    return message;
  }

  generateInsightCopy(insight: string, type: 'positive' | 'neutral' | 'encouraging'): string {
    const encouragingMessages = [
      "小鱼发现了一些有趣的模式～",
      "从这些记录中，小鱼看到了你的成长",
      "数据会说话，它在讲述你的故事",
      "每一个记录都是了解自己的线索"
    ];
    
    const positiveMessages = [
      "这是一个很好的发现！",
      "小鱼为你的觉察感到高兴",
      "这样的认识很有价值",
      "你发现了自己的一个闪光点"
    ];
    
    const neutralMessages = [
      "这是一个观察",
      "小鱼注意到了这个模式",
      "这可能对你有帮助",
      "值得关注的发现"
    ];
    
    const messageMap = {
      positive: positiveMessages,
      neutral: neutralMessages,
      encouraging: encouragingMessages
    };
    
    const messages = messageMap[type];
    const prefix = messages[Math.floor(Math.random() * messages.length)];
    
    return `${prefix} ${insight}`;
  }

  generateErrorMessage(errorType: string): { title: string; subtitle: string; action: string } {
    const errors = {
      saveFailed: {
        title: "保存失败了，但这不是你的错",
        subtitle: "再试一次吧，小鱼在等你",
        action: "重试"
      },
      loadFailed: {
        title: "数据加载出了点小问题",
        subtitle: "可能是网络问题，小鱼帮你刷新一下",
        action: "刷新"
      },
      networkError: {
        title: "网络好像开小差了",
        subtitle: "小鱼会等你，网络好了再试",
        action: "重试"
      },
      validationError: {
        title: "输入好像有点小问题",
        subtitle: "检查一下再试，小鱼相信你可以的",
        action: "修改"
      }
    };
    
    return errors[errorType as keyof typeof errors] || 
           errors.saveFailed;
  }

  generateDailyReflection(records: any[]): string {
    if (records.length === 0) {
      return "今天还没有记录情绪呢，睡前花几秒钟记录一下吧～";
    }
    
    const latestRecord = records[0];
    const timeOfDay = this.getTimeOfDay(latestRecord.timestamp);
    
    return `${timeOfDay}！今天${records.length}次记录，你对自己的了解又多了一些。晚安～`;
  }

  private getTimeOfDay(date: Date): string {
    const hour = date.getHours();
    if (hour < 6) return "夜深了";
    if (hour < 12) return "上午好";
    if (hour < 18) return "下午好";
    return "晚上好";
  }
}

export const copyGenerator = new CopyGenerator();