import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { useAppStore } from '@/stores/appStore';
import { EmotionType } from '@/types/emotion';

const emotions: Array<{ type: EmotionType; label: string; emoji: string; color: string }> = [
  { type: EmotionType.HAPPY, label: '开心', emoji: '😊', color: 'bg-emotion-happy' },
  { type: EmotionType.ANXIOUS, label: '焦虑', emoji: '😰', color: 'bg-emotion-anxious' },
  { type: EmotionType.SAD, label: '难过', emoji: '😢', color: 'bg-emotion-sad' },
  { type: EmotionType.ANGRY, label: '愤怒', emoji: '😠', color: 'bg-emotion-angry' },
  { type: EmotionType.PEACEFUL, label: '平静', emoji: '😌', color: 'bg-emotion-peaceful' },
  { type: EmotionType.TIRED, label: '疲惫', emoji: '😴', color: 'bg-emotion-tired' },
];

export const RecordPage: React.FC = () => {
  const navigate = useNavigate();
  const { saveEmotion, setCurrentEmotion, currentEmotion, getSuccessMessage } = useAppStore();
  const [step, setStep] = useState<'emotion' | 'intensity' | 'details'>('emotion');
  const [description, setDescription] = useState('');

  const handleEmotionSelect = (type: EmotionType) => {
    setCurrentEmotion({ type });
    setStep('intensity');
  };

  const handleIntensitySelect = (intensity: number) => {
    setCurrentEmotion({ intensity });
    setStep('details');
  };

  const handleSave = async () => {
    if (currentEmotion.type) {
      await saveEmotion({
        type: currentEmotion.type,
        intensity: currentEmotion.intensity,
        description,
      });
      
      // Show success message
      alert(getSuccessMessage('save', currentEmotion.type));
      navigate('/');
    }
  };

  const renderEmotionStep = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center">你现在感觉如何？</h2>
      <div className="grid grid-cols-2 gap-4">
        {emotions.map((emotion) => (
          <button
            key={emotion.type}
            onClick={() => handleEmotionSelect(emotion.type)}
            className="glass-card p-6 text-center hover:shadow-lg transition-all hover:scale-105"
          >
            <div className="text-4xl mb-2">{emotion.emoji}</div>
            <p className="font-medium">{emotion.label}</p>
          </button>
        ))}
      </div>
    </div>
  );

  const renderIntensityStep = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center">
        这个{emotions.find(e => e.type === currentEmotion.type)?.label}有多强烈？
      </h2>
      
      <div className="flex justify-center space-x-2">
        {[1, 2, 3, 4, 5].map((intensity) => (
          <button
            key={intensity}
            onClick={() => handleIntensitySelect(intensity)}
            className="flex flex-col items-center p-3 rounded-lg hover:bg-primary-50 transition-colors"
          >
            <div className="flex space-x-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`w-3 h-8 rounded-full transition-colors ${
                    i < intensity ? 'bg-primary-500' : 'bg-neutral-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-neutral-600">{intensity}/5</span>
          </button>
        ))}
      </div>
      
      <div className="text-center">
        <p className="text-sm text-neutral-500">
          1 = 轻微，5 = 非常强烈
        </p>
      </div>
    </div>
  );

  const renderDetailsStep = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center">
        想补充点什么吗？
      </h2>
      
      <div className="glass-card p-6">
        <div className="text-center mb-4">
          <div className="text-4xl mb-2">
            {emotions.find(e => e.type === currentEmotion.type)?.emoji}
          </div>
          <p className="font-medium">
            {emotions.find(e => e.type === currentEmotion.type)?.label} - {currentEmotion.intensity}/5
          </p>
        </div>
        
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="可以描述一下发生了什么，或者此刻的感受..."
          className="w-full p-3 border border-neutral-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500"
          rows={4}
        />
        
        <p className="text-sm text-neutral-500 mt-2">
          可选填写，小鱼会好好保存的
        </p>
      </div>
      
      <button
        onClick={handleSave}
        className="w-full btn-primary flex items-center justify-center space-x-2"
      >
        <Check size={20} />
        <span>完成记录</span>
      </button>
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case 'emotion':
        return renderEmotionStep();
      case 'intensity':
        return renderIntensityStep();
      case 'details':
        return renderDetailsStep();
      default:
        return null;
    }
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
          <h1 className="ml-4 text-lg font-semibold">记录情绪</h1>
        </div>
      </div>

      {/* Progress indicator */}
      <div className="px-4 py-4">
        <div className="flex space-x-2">
          {['emotion', 'intensity', 'details'].map((s, index) => (
            <div
              key={s}
              className={`flex-1 h-1 rounded-full ${
                index < ['emotion', 'intensity', 'details'].indexOf(step)
                  ? 'bg-primary-500'
                  : index === ['emotion', 'intensity', 'details'].indexOf(step)
                  ? 'bg-primary-300'
                  : 'bg-neutral-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-4">
        <div className="max-w-md mx-auto">
          {renderStep()}
        </div>
      </div>
    </div>
  );
};