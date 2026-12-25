---
name: agent-handoff-index
description: 把零散文件整理成一页结果索引，让每个判断都能回到原始出处。 Use when the user asks to handle 交付索引、文件整理、Agent验收, or requests the workflow described by this skill.
---

# AI忙了一夜，我只收到一堆文件

## Inputs

Collect the following before execution:

- 下一步要做的决定
- 可读取的交付文件和来源
- 交付标准与停止条件

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 按决策需要筛选文件，区分原始材料、中间稿和可交付结果.
2. 先做三行样例，材料不足三条则按实际数量，等用户确认.
3. 按确认的格式补齐索引，每项定位到文件和页码或小节.
4. 汇总已完成和未解决的事项，达到标准即停止.

## Output

Return the result in concise Chinese with these sections:

- 样例或一页索引：发现｜文件入口｜证据位置｜待确认项
- 完成情况和材料缺口

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 打不开的文件不写成已读.
- 不凭文件数量判断完成，不补造链接.
- 不移动、覆盖或对外分享原件.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
