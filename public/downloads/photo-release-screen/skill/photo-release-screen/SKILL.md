---
name: photo-release-screen
description: 把照片筛选经验变成逐张可查的排除规则，区分素材候选与公开授权。 Use when the user asks to handle 照片筛选、授权核对、隐私, or requests the workflow described by this skill.
---

# 这3张图，整理得再好也不能发

## Inputs

Collect the following before execution:

- 拟使用场景与受众
- 脱敏图片编号和必要描述
- 平时排除项、理由、授权范围与确认人

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 先问哪些图平时会排除、依据是什么、谁能确认.
2. 写成适用条件、判断依据、排除项、待确认项和允许的下一步.
3. 逐张核对可识别信息、私人内容及用途授权.
4. 分为排除、待确认、仅供候选，给每张保留一条理由.

## Output

Return the result in concise Chinese with these sections:

- 可复用筛选规则
- 编号｜触发规则｜依据｜分类｜需谁确认｜下一步

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 候选不等于准许公开.
- 缺少授权或用途不明一律待确认.
- 不索取敏感原件，不上传、删除或发布.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
