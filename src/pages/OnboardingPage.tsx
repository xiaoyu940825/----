import React from 'react';
import { Heart, BookOpen, Sparkles } from 'lucide-react';
import { useAppStore } from '@/stores/appStore';

export const OnboardingPage: React.FC = () => {
  const { setFirstTime } = useAppStore();

  const features = [
    {
      icon: Heart,
      title: '温柔陪伴',
      description: '像朋友一样理解你，不评判，只倾听',
      color: 'text-red-500',
    },
    {
      icon: BookOpen,
      title: '简单记录',
      description: '3秒完成记录，零学习成本',
      color: 'text-blue-500',
    },
    {
      icon: Sparkles,
      title: '深度洞察',
      description: '从数据中看懂自己，发现成长方向',
      color: 'text-yellow-500',
    },
  ];

  const handleStart = () => {
    setFirstTime(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-400 via-primary-500 to-secondary-500 flex items-center justify-center p-4">
      <div className="max-w-sm w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🐠</div>
          <h1 className="text-3xl font-bold text-white mb-2">小鱼情绪记录器</h1>
          <p className="text-primary-100">温暖陪伴，温柔理解</p>
        </div>

        {/* Features */}
        <div className="glass-card p-6 mb-8">
          <h2 className="text-xl font-semibold text-center mb-6 text-neutral-800">
            小鱼能为你做什么
          </h2>
          
          <div className="space-y-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <feature.icon className={`${feature.color} mt-1 flex-shrink-0`} size={24} />
                <div>
                  <h3 className="font-medium text-neutral-800">{feature.title}</h3>
                  <p className="text-sm text-neutral-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="glass-card p-4 mb-8">
          <h3 className="font-medium text-neutral-800 mb-2">关于隐私</h3>
          <p className="text-sm text-neutral-600 leading-relaxed">
            小鱼承诺：
            <br />
            • 所有数据仅存储在你的设备上
            <br />
            • 不会上传到任何服务器
            <br />
            • 你可以随时导出或删除所有数据
          </p>
        </div>

        {/* Start Button */}
        <button
          onClick={handleStart}
          className="w-full bg-white text-primary-500 font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
        >
          开始使用小鱼
        </button>

        {/* Footer */}
        <p className="text-center text-primary-100 text-sm mt-6">
          从今天开始，更温柔地对待自己
        </p>
      </div>
    </div>
  );
};