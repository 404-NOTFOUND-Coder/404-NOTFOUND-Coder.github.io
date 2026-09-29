---
name: five-minute-recall
description: 关掉 AI 后用五分钟复述、画逻辑和举反例，再回原资料检验理解。 Use when the user asks to handle AI学习、闭卷回忆、学习方法, or requests the workflow described by this skill.
---

# AI解释得再清楚，我也会关掉它5分钟

## Inputs

Collect the following before execution:

- 原始教材或论文段落
- 刚学的概念
- 不看 AI 写下的复述、步骤或反例

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 先让学习者独立写下核心结论和逻辑链.
2. 标出记不清或只能复述措辞的位置.
3. 将复述逐项对照原始材料.
4. 区分事实遗漏、逻辑断点和未证实的推断.
5. 给出下一轮最小复习任务.

## Output

Return the result in concise Chinese with these sections:

- 闭卷回忆核对表
- 理解缺口
- 仍然不会的问题
- 回读位置与复习动作

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 不要在闭卷阶段替学习者补答案.
- 不能只凭 AI 回答判定原文含义.
- 原文没有支持的内容标为待核对.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
