---
name: meeting-commitment-map
description: 逐句区分谁承诺了任务、谁只是提议、谁在转述别人的安排。 Use when the user asks to handle 会议纪要、说话人、任务归属, or requests the workflow described by this skill.
---

# AI整理完录音，怎么活全归我了？

## Inputs

Collect the following before execution:

- 经参与者同意的脱敏录音或转写
- 已确认的说话人代号对应关系（可留空）
- 可用时间点或行号

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 按时间提取涉及任务的原话并保留说话人编号.
2. 区分本人承诺、提出建议和提到他人，注意否定与条件.
3. 只有明确接受才记为已承诺；提议和被点名列待确认.
4. 分人汇总事项，给重叠、听不清或说话人不明的片段列回听位置.

## Output

Return the result in concise Chinese with these sections:

- 时间或行号｜说话人ID｜已确认称呼｜原话｜类型｜拟承担事项
- 待本人确认项和回听清单

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 不猜真实姓名，不把不同说话人合并.
- 不把建议变成派工，不替别人确认或发送纪要.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
