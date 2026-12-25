---
name: photo-story-selection
description: 先按故事给照片分组，从每组选一两张，保留能说明选择的原图编号。 Use when the user asks to handle 相册整理、照片筛选、旅行, or requests the workflow described by this skill.
---

# 假期照片一大堆，我让AI先别修图

## Inputs

Collect the following before execution:

- 可分享的照片或缩略图及编号
- 想讲的故事与已知顺序
- 不希望出现的内容

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 列出每张能直接看到的内容，无法读取的单列.
2. 把相似镜头放一起，按开场、过程、转折、收尾安排顺序.
3. 每组选一至两张，说明该图比相似图多交代了什么.
4. 检查重复、隐私和叙事缺口.

## Output

Return the result in concise Chinese with these sections:

- 组别｜原图编号｜保留理由｜备选
- 候选顺序和待本人检查项

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 不猜人物身份、时间和地点.
- 叙事顺序不冒充拍摄时间.
- 不修图、不补画面、不删原件或发布.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
