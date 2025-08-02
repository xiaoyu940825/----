import React, { useEffect, useState } from 'react';
import { ArrowLeft, TrendingUp, Calendar, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { emotionService } from '@/services/emotionService';
import { copyGenerator } from '@/services/copyGenerator';
import { EmotionType } from '@/types/emotion';
import { subDays } from 'date-fns';

export const AnalyticsPage: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [insights, setInsights] = useState<string[]>([]);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    const endDate = new Date();
    const startDate = subDays(endDate, 7);
    
    const statsData = await emotionService.getEmotionStats(startDate, endDate);
    setStats(statsData);

    // Generate insights
    const newInsights = [];
    
    if (statsData.totalRecords > 0) {
      const dominantEmotion = Object.entries(statsData.emotionCounts)
        .sort(([,a], [,b]) => b - a)[0];
      
      if (dominantEmotion) {
        newInsights.push(
          copyGenerator.generateInsightCopy(
            `过去7天，${dominantEmotion[0]}情绪出现${dominantEmotion[1]}次，占主导地位`,
            'neutral'
          )
        );
      }

      if (statsData.averageIntensity > 3.5) {
        newInsights.push(
          copyGenerator.generateInsightCopy(
            "最近的情绪体验比较强烈，可能需要更多关注", 
            'encouraging'
          )
        );
      }

      if (statsData.totalRecords > 10) {
        newInsights.push(
          copyGenerator.generateInsightCopy(
            "记录很频繁，对自己的了解越来越深入了", 
            'positive'
          )
        );
      }
    }
    
    setInsights(newInsights);
  };

  const emotionColors: Record<EmotionType, string> = {
    [EmotionType.HAPPY]: 'bg-emotion-happy',
    [EmotionType.ANXIOUS]: 'bg-emotion-anxious',
    [EmotionType.SAD]: 'bg-emotion-sad',
    [EmotionType.ANGRY]: 'bg-emotion-angry',
    [EmotionType.PEACEFUL]: 'bg-emotion-peaceful',
    [EmotionType.TIRED]: 'bg-emotion-tired',
  };

  const emotionLabels: Record<EmotionType, string> = {
    [EmotionType.HAPPY]: '开心',
    [EmotionType.ANXIOUS]: '焦虑',
    [EmotionType.SAD]: '难过',
    [EmotionType.ANGRY]: '愤怒',
    [EmotionType.PEACEFUL]: '平静',
    [EmotionType.TIRED]: '疲惫',
  };

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200 px-4 py-4">
        <div className="flex items-center">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="ml-4 text-lg font-semibold">情绪分析</h1>
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="max-w-md mx-auto space-y-6">
          {/* Summary Card */}
          {stats && (
            <div className="glass-card p-6">
              <div className="flex items-center mb-4">
                <TrendingUp className="text-primary-500 mr-2" size={20} />
                <h3 className="font-semibold">本周概览</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-primary-500">{stats.totalRecords}</p>
                  <p className="text-sm text-neutral-600">总记录数</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-secondary-500">
                    {stats.averageIntensity.toFixed(1)}
                  </p>
                  <p className="text-sm text-neutral-600">平均强度</p>
                </div>
              </div>
            </div>
          )}

          {/* Emotion Distribution */}
          {stats && Object.keys(stats.emotionCounts).length > 0 && (
            <div className="glass-card p-6">
              <h3 className="font-semibold mb-4">情绪分布</h3>
              
              <div className="space-y-3">
                {Object.entries(stats.emotionCounts).map(([emotion, count]) => {
                  const countNum = count as number;
                  const percentage = (countNum / stats.totalRecords) * 100;
                  return (
                    <div key={emotion} className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{emotionLabels[emotion as EmotionType]}</span>
                        <span className="text-sm text-neutral-600">{countNum}次</span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${emotionColors[emotion as EmotionType]}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Insights */}
          {insights.length > 0 && (
            <div className="glass-card p-6">
              <div className="flex items-center mb-4">
                <Zap className="text-secondary-500 mr-2" size={20} />
                <h3 className="font-semibold">小鱼洞察</h3>
              </div>
              
              <div className="space-y-3">
                {insights.map((insight: string, index: number) => (
                  <div key={index} className="p-3 bg-primary-50 rounded-lg">
                    <p className="text-sm text-primary-700">{insight}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Empty State */}
          {stats && stats.totalRecords === 0 && (
            <div className="text-center py-8">
              <Calendar className="mx-auto text-neutral-300 mb-4" size={48} />
              <p className="text-neutral-500">
                还没有足够的记录来生成分析
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};