# 小鱼情绪记录器 🐠

一个温暖陪伴型的情绪管理工具，通过极简设计和情感化交互，帮助用户建立自我认知，实现持续成长。

## ✨ 特性

- **温柔陪伴**: 像朋友一样理解你，不评判，只倾听
- **简单记录**: 3秒完成记录，零学习成本
- **深度洞察**: 从数据中看懂自己，发现成长方向
- **隐私优先**: 所有数据本地存储，不上传服务器

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 运行测试

```bash
npm run test
```

## 🏗️ 技术栈

- **前端框架**: React 18 + TypeScript
- **状态管理**: Zustand
- **样式框架**: Tailwind CSS
- **数据存储**: IndexedDB (Dexie.js)
- **路由**: React Router
- **构建工具**: Vite

## 📁 项目结构

```
src/
├── components/          # 通用组件
├── pages/              # 页面组件
├── services/           # 业务逻辑服务
├── stores/             # 状态管理
├── types/              # TypeScript 类型定义
├── App.tsx             # 主应用组件
└── main.tsx            # 应用入口
```

## 🎯 核心功能

### 1. 情绪记录
- 6种基础情绪类型
- 1-5级强度评级
- 可选文字描述
- 快速3步完成

### 2. 数据分析
- 每日/每周情绪统计
- 情绪分布可视化
- 连续记录天数追踪
- 智能洞察生成

### 3. 个性化设置
- 主题模式切换
- 通知提醒设置
- 隐私控制选项
- 界面显示偏好

### 4. 情感化交互
- 温暖回应文案
- 情境化提示
- 成长鼓励话语
- 错误友好处理

## 🔒 隐私保护

- **本地存储**: 所有数据存储在用户设备上
- **无网络传输**: 不发送到任何服务器
- **用户控制**: 完全的数据导出和删除权限
- **透明政策**: 清晰的隐私说明

## 📱 响应式设计

- 移动优先设计
- 适配各种屏幕尺寸
- 触摸友好的交互
- PWA支持

## 🎨 设计原则

### 情感化设计
- **温暖**: 柔和的配色和圆润的边角
- **理解**: 非评判性的语言和态度
- **鼓励**: 积极的反馈和成长导向
- **陪伴**: 持续的支持和关怀

### 用户体验
- **简单**: 最小化操作步骤
- **直观**: 清晰的视觉引导
- **快速**: 高效的核心流程
- **愉悦**: 令人愉快的交互细节

## 🛠️ 开发指南

### 代码规范
- ESLint + Prettier 配置
- TypeScript 严格模式
- 组件化开发
- 统一的错误处理

### 状态管理
- Zustand 轻量级状态管理
- 持久化存储用户偏好
- 响应式数据更新
- 模块化状态设计

### 数据模型
```typescript
interface EmotionRecord {
  id: string;
  timestamp: Date;
  emotion: {
    primary: EmotionType;
    intensity: number;
    description?: string;
  };
  context?: {
    trigger?: string;
    location?: string;
    activity?: string;
    people?: string[];
  };
  tags: string[];
  metadata: {
    weather?: string;
    sleep?: number;
    createdAt: Date;
    updatedAt: Date;
  };
}
```

## 🔮 未来计划

- [ ] 更多情绪类型支持
- [ ] 数据导出功能
- [ ] 高级分析图表
- [ ] 情绪日记模板
- [ ] 健康数据集成
- [ ] 多语言支持

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License - 详见 LICENSE 文件

## 🙏 致谢

感谢所有为心理健康和情感支持工具做出贡献的人们。