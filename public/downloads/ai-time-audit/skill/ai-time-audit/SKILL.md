---
name: ai-time-audit
description: 把准备、生成调整、核对返工和交付时间算全，评估 AI 是否真的省时。 Use when the user asks to handle 时间账本、AI效率、任务复盘, or requests the workflow described by this skill.
---

# AI说能省2小时，我掐表记了一周

## Inputs

Collect the following before execution:

- 同类任务的开始与结束时间
- 准备材料耗时
- AI 生成与调整耗时
- 人工核对返工耗时
- 最终交付标准

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 按任务记录四段耗时.
2. 核对是否达到相同交付标准.
3. 合计 AI 参与后的实际总时间.
4. 与可比的非 AI 流程对照.
5. 找出返工最多的环节.

## Output

Return the result in concise Chinese with these sections:

- 任务时间账本
- 总耗时与可比性说明
- 返工来源
- 下一次流程调整

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 缺少可比基线时不计算节省百分比.
- 不能只比较第一版生成速度.
- 记录真实耗时，不预设 AI 一定更快.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
