---
name: weekly-report-outline
description: 把一周散落的记录整理成有结果、有卡点、有下周动作的周报。 Use when the user asks to handle 周报、进度汇报、工作记录, or requests the workflow described by this skill.
---

# 周五周报别硬憋｜用AI先搭个框架

## Inputs

Collect the following before execution:

- 本周脱敏记录与交付物
- 汇报对象与篇幅
- 下周安排和困难

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 按项目合并重复记录，为每条标出来源.
2. 把活动改写为动作、可核实结果和当前状态，例如开会不等于方案通过.
3. 区分已完成、进行中、需协助；把卡点对应到下一步.
4. 先列框架，再按篇幅给出可修改的草稿.

## Output

Return the result in concise Chinese with these sections:

- 项目｜本周结果｜依据｜状态
- 卡点与需要的支持
- 下周安排及周报草稿

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 不编造数字或截止时间.
- 不把团队成果写成个人独立完成.
- 没有证据的进度标待确认.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
