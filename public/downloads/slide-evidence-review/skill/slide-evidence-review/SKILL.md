---
name: slide-evidence-review
description: 逐页检查判断和证据能否对上，找出最容易被追问的那一页。 Use when the user asks to handle 组会、PPT自查、证据, or requests the workflow described by this skill.
---

# 组会PPT写得很满，我让AI找最虚的那一页

## Inputs

Collect the following before execution:

- 带页码的幻灯片或逐页文字
- 可引用的图表、数据与原文
- 汇报目标

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 逐页摘出关键判断，定位支撑它的图表或原句.
2. 只列无支撑、证据不足或结论超出实验范围的判断.
3. 每页给一个最可能的追问.
4. 按对核心结论的影响选出最需要补证据的页面，并建议降调或补充什么.

## Output

Return the result in concise Chinese with these sections:

- 页码｜判断｜证据位置｜缺口
- 逐页追问
- 优先修改页和修改建议

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 不编实验、引用或数据.
- 不可读的图表标未核验.
- 若没有明显问题不强行挑错.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
