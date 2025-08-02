# 小鱼情绪记录器 - MVP功能规划

## 🎯 核心目标
让用户从"记录情绪"升级到"看懂自己"，在保持极简的同时提供基础洞察价值。

## 📊 基础洞察功能设计

### 1. 统计卡片组件
**位置**：日历视图顶部，轻量展示
**设计原则**：一目了然，温暖文案，零学习成本

#### 情绪分布卡片
```html
<div class="insight-card">
  <div class="insight-title">本周心情画像</div>
  <div class="emotion-distribution">
    <div class="emotion-bar happy" style="width: 60%">😊 开心 3天</div>
    <div class="emotion-bar anxious" style="width: 40%">😰 焦虑 2天</div>
  </div>
  <div class="insight-tip">比上周多了1天开心，真棒！</div>
</div>
```

#### 时间规律卡片
```html
<div class="insight-card">
  <div class="insight-title">发现小规律</div>
  <div class="time-pattern">
    <div class="pattern-item">
      <span class="time">周五下午</span>
      <span class="trend">最开心 ✨</span>
    </div>
    <div class="pattern-item">
      <span class="time">工作日前</span>
      <span class="trend">容易焦虑</span>
    </div>
  </div>
</div>
```

### 2. 数据可视化方案
**技术实现**：纯CSS + 简单JavaScript计算
**保持零依赖原则**

#### 情绪分布条形图
```css
.insight-card {
  background: linear-gradient(135deg, #fff, #f8f9fa);
  border-radius: 16px;
  padding: 20px;
  margin: 16px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}

.emotion-distribution {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 12px 0;
}

.emotion-bar {
  height: 28px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  padding: 0 12px;
  font-size: 14px;
  color: white;
  font-weight: 500;
  transition: width 0.4s ease;
}

.happy { background: linear-gradient(90deg, #FFD93D, #FFB344); }
.anxious { background: linear-gradient(90deg, #FF6B6B, #FF8E53); }
.sad { background: linear-gradient(90deg, #A8E6CF, #7FD1AE); }
.angry { background: linear-gradient(90deg, #FF8E53, #FF6B6B); }
.peaceful { background: linear-gradient(90deg, #74B9FF, #0984E3); }
.tired { background: linear-gradient(90deg, #A29BFE, #6C5CE7); }
```

#### 计算逻辑（JavaScript）
```javascript
function generateInsights() {
  const records = JSON.parse(localStorage.getItem('moodRecords') || '[]');
  const thisWeek = getThisWeekRecords(records);
  
  if (thisWeek.length === 0) return null;
  
  // 情绪分布计算
  const emotionCount = {};
  thisWeek.forEach(record => {
    emotionCount[record.emotion] = (emotionCount[record.emotion] || 0) + 1;
  });
  
  // 生成洞察
  return {
    totalDays: thisWeek.length,
    distribution: emotionCount,
    primaryEmotion: getPrimaryEmotion(emotionCount),
    summary: generateWarmSummary(emotionCount, thisWeek.length)
  };
}

function generateWarmSummary(emotionCount, totalDays) {
  const happyDays = emotionCount['happy'] || 0;
  const anxiousDays = emotionCount['anxious'] || 0;
  
  if (happyDays > totalDays * 0.6) {
    return "这周心情真不错！你的快乐很有感染力～";
  } else if (anxiousDays > totalDays * 0.5) {
    return "有些小焦虑，但你在勇敢面对，这很了不起";
  } else {
    return "情绪起伏很正常，每一刻都是真实的自己";
  }
}
```

## 💝 情感化体验增强

### 1. 空状态文案升级
```javascript
const emptyStates = {
  noRecords