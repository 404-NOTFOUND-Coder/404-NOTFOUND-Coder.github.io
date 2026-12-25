---
name: campus-notice-triage
description: 从班级、课程和实验室通知中筛出截止、提交、回复三类事项。 Use when the user asks to handle 开学、群通知、待办, or requests the workflow described by this skill.
---

# 开学群消息太多，我只让AI提取这3类

## Inputs

Collect the following before execution:

- 已打码的通知和发送日期
- 本人所属班级或适用范围
- 已完成记录（没有则留空）

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 只提取带截止时间、要提交材料或要求回复确认的通知.
2. 一件事有多种要求时合并为一行并保留多个标签.
3. 标注原消息与适用对象，检查后续有没有更正.
4. 按截止时间排序，时间不明的另列.

## Output

Return the result in concise Chinese with these sections:

- 类别｜原始消息｜要做什么｜截止时间｜当前状态
- 需回群核实的冲突与缺项

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 缺日期写待确认，不猜负责人.
- 未提供完成证据不标已完成.
- 不保留姓名、学号或电话，不代发回复或写入日历.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
