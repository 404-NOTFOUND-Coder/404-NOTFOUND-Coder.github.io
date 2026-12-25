---
name: reply-intent-preserver
description: 只调整回复语气，保留原话里尚未确定的安排、条件和已有承诺。 Use when the user asks to handle 回复润色、语气、承诺边界, or requests the workflow described by this skill.
---

# 让AI改句话，差点替我答应饭局

## Inputs

Collect the following before execution:

- 原话
- 双方关系与希望的语气
- 不能改动的事实和限制

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 标出时间、条件、已答应事项和尚未决定的部分.
2. 保留可能、还没定、晚点确认等表达的确定程度.
3. 改成一条自然可用的短回复.
4. 对照原话检查是否新增出席、期限或其他承诺，有则撤回改动.

## Output

Return the result in concise Chinese with these sections:

- 一条回复草稿
- 原话｜改后表达｜确定程度是否变化

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 不把未定改成答应或拒绝.
- 不虚构理由或另约时间，不代发消息.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
