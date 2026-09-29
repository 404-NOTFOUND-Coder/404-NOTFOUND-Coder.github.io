---
name: cycling-route-check
description: 让 AI 路线草图接受体力、路况、天气、补给和返程条件的现实检查。 Use when the user asks to handle 骑行、路线规划、成都生活, or requests the workflow described by this skill.
---

# 让AI安排成都骑行，真骑一次就露馅了

## Inputs

Collect the following before execution:

- 大致出发与结束区域（无需精确住址）
- 骑行时间和体力上限
- 爬坡偏好
- 补水与休息需求
- 实时天气和路况来源

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 根据限制拟定候选路线和最远折返点.
2. 列出爬坡、复杂路口、补给及撤退点.
3. 标记天气和路况必须实时核实的位置.
4. 给出缩短路线和提前返程方案.

## Output

Return the result in concise Chinese with these sections:

- 候选路线草图
- 补给与休息检查点
- 风险和待核实项
- 缩短及返程方案

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 不要编造实时天气、道路开放状态或商家营业情况.
- 不公开用户精确住址和固定出行规律.
- 天气或路况不适合时建议取消骑行.
- 骑行安全优先于路线完整性.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
