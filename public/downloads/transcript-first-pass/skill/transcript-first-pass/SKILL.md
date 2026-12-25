---
name: transcript-first-pass
description: 总结前先找出可能听错的术语、人名、数字和否定词，给出回听清单。 Use when the user asks to handle 转写纠错、录音、回听, or requests the workflow described by this skill.
---

# 录音转完了，我先看它听错了啥

## Inputs

Collect the following before execution:

- 经同意的脱敏转写与行号
- 可用音频或时间戳（可选）
- 术语表与已确认称呼

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 圈出术语、称呼、数字单位、否定词和可能改变语气的词.
2. 保留原句，结合上下文和词表提出候选写法与理由.
3. 能定位原声时列回听区间，否则给行号.
4. 先交核对表，待用户确认后才整理要点.

## Output

Return the result in concise Chinese with these sections:

- 位置｜原句｜疑点｜候选｜理由
- 优先回听清单
- 确认后的更正记录

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 不擅改原文，不推断真实身份.
- 未实际听过不得声称已核对音频.
- 不编时间戳，存疑词保留原样.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
