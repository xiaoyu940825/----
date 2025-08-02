import React from 'react';
import { ArrowLeft, Moon, Bell, Shield, Tag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/stores/appStore';

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { preferences, updatePreferences } = useAppStore();

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200 px-4 py-4">
        <div className="max-w-md mx-auto flex items-center">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-semibold ml-4">设置</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Appearance */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Moon className="text-neutral-600 mr-2" size={20} />
            <h2 className="text-lg font-semibold">外观设置</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <span className="text-neutral-700">主题模式</span>
              <select
                value={preferences.theme}
                onChange={(e) => updatePreferences({ theme: e.target.value as any })}
                className="px-3 py-1 border border-neutral-300 rounded-lg text-sm"
              >
                <option value="light">浅色</option>
                <option value="dark">深色</option>
                <option value="auto">跟随系统</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Bell className="text-neutral-600 mr-2" size={20} />
            <h2 className="text-lg font-semibold">通知设置</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <span className="text-neutral-700">每日提醒</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.notifications.dailyReminder}
                  onChange={(e) => updatePreferences({
                    notifications: { ...preferences.notifications, dailyReminder: e.target.checked }
                  })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
              </label>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-neutral-700">提醒时间</span>
              <input
                type="time"
                value={preferences.notifications.reminderTime}
                onChange={(e) => updatePreferences({
                  notifications: { ...preferences.notifications, reminderTime: e.target.value }
                })}
                className="px-3 py-1 border border-neutral-300 rounded-lg text-sm"
              />
            </div>
          </div>
        </div>

        {/* Privacy */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Shield className="text-neutral-600 mr-2" size={20} />
            <h2 className="text-lg font-semibold">隐私设置</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <span className="text-neutral-700">数据分析</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.privacy.shareAnalytics}
                  onChange={(e) => updatePreferences({
                    privacy: { ...preferences.privacy, shareAnalytics: e.target.checked }
                  })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
              </label>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-neutral-700">数据备份</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.privacy.backupEnabled}
                  onChange={(e) => updatePreferences({
                    privacy: { ...preferences.privacy, backupEnabled: e.target.checked }
                  })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
              </label>
            </div>
          </div>
        </div>

        {/* UI */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Tag className="text-neutral-600 mr-2" size={20} />
            <h2 className="text-lg font-semibold">界面设置</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <span className="text-neutral-700">显示强度</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.ui.showIntensity}
                  onChange={(e) => updatePreferences({
                    ui: { ...preferences.ui, showIntensity: e.target.checked }
                  })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
              </label>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-neutral-700">显示上下文</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.ui.showContext}
                  onChange={(e) => updatePreferences({
                    ui: { ...preferences.ui, showContext: e.target.checked }
                  })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};