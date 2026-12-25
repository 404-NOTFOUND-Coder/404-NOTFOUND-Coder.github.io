---
name: return-trip-packing
description: 只对照已装物品查漏，优先找出缺了就会影响返程的东西。 Use when the user asks to handle 返程、行李清单、查漏, or requests the workflow described by this skill.
---

# 返程收行李，AI别再给我列100件了

## Inputs

Collect the following before execution:

- 已装清单
- 交通方式、出发时间与必要物品
- 仍在使用或借来的东西

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 合并同义物品，记录明确装包的证据.
2. 按出门、乘车、到达回想必须用到的物品.
3. 将物品互斥分为已装、待确认、必须带但尚未装.
4. 最后只留一份出门前要动手核对的短单.

## Output

Return the result in concise Chinese with these sections:

- 三栏行李表
- 未装关键项及影响
- 临走前检查位置

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 没提到不代表没带，正在用不代表已装.
- 不泛列可选装备，不要求提供证件号码.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
