---
name: notice-context-check
description: 出发前核对通知截图的上下文，把地点、入口和后续变更按证据拼完整。 Use when the user asks to handle 集合通知、截图核对、地点变更, or requests the workflow described by this skill.
---

# AI没带错路，是我少截了一条消息

## Inputs

Collect the following before execution:

- 已打码的消息截图与发送时间
- 要参加的活动、场次和日期
- 需要确认的地点或入口

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 按图号摘录原句，分别记录发消息时间和实际活动时间.
2. 区分场馆地址、进门位置和最终集合点.
3. 留意截断的上下文、引用、补充和更正，检查是否针对同一场次.
4. 只有依据明确才给出候选地点，否则写一条向组织者求证的短消息.

## Output

Return the result in concise Chinese with these sections:

- 图号｜时间｜位置原话｜适用对象｜是否有变更
- 可确认的信息
- 还需补截的内容和核对问句

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 不靠常识补出入口，不只凭最后一条消息覆盖前文.
- 不公开私密位置或联系人，不发起导航.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
