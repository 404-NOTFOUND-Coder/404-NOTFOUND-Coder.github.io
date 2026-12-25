---
name: dinner-consensus
description: 用每人三项的小表找出聚餐共同条件，把没回复和明确不限制分开。 Use when the user asks to handle 聚餐、多人协商、偏好收集, or requests the workflow described by this skill.
---

# 群里都说随便，AI也猜不出吃啥

## Inputs

Collect the following before execution:

- 参与者代号与人数
- 各自确认过的口味或忌口、可到时间、可接受距离
- 已有候选地点（可选）

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 生成每人一行的三项填写表，不替未回复的人填.
2. 标记明确限制、可协商偏好与未知项.
3. 求可到时间的交集，逐人核对距离和忌口.
4. 若没有共同方案只追问冲突项，有可行方案则提出一个草案和需核实的条件.

## Output

Return the result in concise Chinese with these sections:

- 代号｜口味或忌口｜时间｜距离｜本人确认
- 共同条件和冲突
- 候选方案或最少追问

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 随便不等于没有忌口.
- 不臆测营业状态、实际距离或菜品成分.
- 不代订或代付.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
