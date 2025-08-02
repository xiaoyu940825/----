import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Calendar, TrendingUp, Heart } from 'lucide-react';
import { useAppStore } from '@/stores/appStore';

export const HomePage: React.FC = () => {
  const {
    todayEmotions,
    streakDays,
    loadTodayEmotions,
    loadStreakDays,
    getWelcomeMessage,
  } = useAppStore();

  useEffect(() => {
    loadTodayEmotions();
    loadStreakDays();
  }, [loadTodayEmotions, loadStreakDays]);

  const welcomeMessage = getWelcomeMessage();

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-400 to-primary-600 text-white p-6 rounded-b-3xl">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl font-bold mb-2">小鱼情绪记录器</h1>
          <p className="text-primary-100 text-sm">{welcomeMessage}</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-4 -mt-6">
        <div className="max-w-md mx-auto grid grid-cols-2 gap-4">
          <div className="glass-card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">今日记录</p>
                <p className="text-2xl font-bold text-neutral-900">
                  {todayEmotions.length}
                </p>
              </div>
              <Calendar className="text-primary-500" size={24} />
            </div>
          </div>

          <div className="glass-card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">连续天数</p>
                <p className="text-2xl font-bold text-neutral-900">
                  {streakDays}
                </p>
              </div>
              <TrendingUp className="text-secondary-500" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Today's Emotions */}
      <div className="px-4 mt-6">
        <div className="max-w-md mx-auto">
          <h2 className="text-lg font-semibold mb-4">今日情绪</h2>
          
          {todayEmotions.length === 0 ? (
            <div className="text-center py-8">
              <Heart className="mx-auto text-neutral-300 mb-4" size={48} />
              <p className="text-neutral-500 mb-4">
                今天还没有记录情绪
              </p>
              <Link
                to="/record"
                className="inline-flex items-center px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
              >
                <Plus size={16} className="mr-2" />
                开始记录
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {todayEmotions.map((emotion) => (
                <div key={emotion.id} className="emotion-card">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full bg-emotion-${emotion.emotion.primary}`} />
                      <div>
                        <p className="font-medium capitalize">
                          {emotion.emotion.primary === 'happy' && '开心'}
                          {emotion.emotion.primary === 'anxious' && '焦虑'}
                          {emotion.emotion.primary === 'sad' && '难过'}
                          {emotion.emotion.primary === 'angry' && '愤怒'}
                          {emotion.emotion.primary === 'peaceful' && '平静'}
                          {emotion.emotion.primary === 'tired' && '疲惫'}
                        </p>
                        <p className="text-sm text-neutral-500">
                          {new Date(emotion.timestamp).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-4 rounded-full ${
                            i < emotion.emotion.intensity
                              ? 'bg-primary-500'
                              : 'bg-neutral-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  {emotion.emotion.description && (
                    <p className="text-sm text-neutral-600 mt-2 ml-6">
                      {emotion.emotion.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mt-8">
        <div className="max-w-md mx-auto">
          <h2 className="text-lg font-semibold mb-4">快速操作</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/record"
              className="glass-card p-4 text-center hover:shadow-lg transition-shadow"
            >
              <Plus className="mx-auto mb-2 text-primary-500" size={24} />
              <p className="text-sm font-medium">记录情绪</p>
            </Link>
            
            <Link
              to="/analytics"
              className="glass-card p-4 text-center hover:shadow-lg transition-shadow"
            >
              <TrendingUp className="mx-auto mb-2 text-secondary-500" size={24} />
              <p className="text-sm font-medium">查看分析</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};