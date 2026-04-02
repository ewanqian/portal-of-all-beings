# 众生之门系统说明

## 概念

"众生之门"不是一个入口集合，而是一个统一存在的空间系统。

玩家始终处于同一系统中，但会因行为与状态不同，看到不同的世界。

## 核心机制

系统由三部分构成：

- 状态（State）
- 节点（Nodes）
- 技能（Skills）

## 状态

```javascript
state = {
  awareness: 0,
  entropy: 0,
  alignment: null
}
```

### 觉知（Awareness）
表示玩家对世界的感知深度。数值越高，能看到的内容越丰富。

### 熵（Entropy）
表示系统的混沌程度。数值越高，世界越不可预测。

### 阵营（Alignment）
表示玩家的倾向。可为 null、"老君派"、"风息派"或"中立派"。

## 节点

节点不是"地点"，而是：

- 感知片段
- 空间片段
- 信息片段

### 节点结构

```javascript
{
  id: 'node_id',
  text: '默认文本',
  variants: [
    {
      condition: { awareness: { min: 5 } },
      text: '高觉知状态下的文本'
    }
  ],
  choices: [
    {
      text: '选择文本',
      next: 'next_node_id',
      effect: { awareness: 1, entropy: 1 }
    }
  ]
}
```

## 技能

技能不是能力，而是：**与世界交互的方式**

### 技能类型

**感知类**
- 观察（Observe）
- 倾听（Listen）
- 感受（Sense）

**行为类**
- 接触（Touch）
- 接近（Approach）
- 停留（Wait）

**认知类**
- 记录（Record）
- 理解（Interpret）
- 怀疑（Doubt）

### 系统逻辑

```
行为 → 状态变化 → 内容变化
```

### 示例

"触摸"
→ awareness +1
→ entropy +1

## 关键原则

- 同一系统，不同体验
- 不存在固定路径
- 玩家状态决定内容
