---
name: ride-highlight-timeline
description: 围绕一个舍不得删的骑行瞬间，编排能核对时长和原声的短片时间轴。 Use when the user asks to handle 骑行短片、时间轴、原声保留, or requests the workflow described by this skill.
---

# AI剪得很燃，我却加回了最喘的6秒

## Inputs

Collect the following before execution:

- 素材编号与可用区间
- 必留片段、起止点和理由
- 目标总时长与原声要求

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 先锁定必留片段和原声，算剩余秒数，例如三十秒减六秒还剩二十四秒.
2. 选择交代来由、瞬间和反应的镜头，不只挑最快的片段.
3. 把原片入出点与成片起止点分列，注明是否变速.
4. 逐段核算成片时长，检查空档、重叠和对白被遮盖的风险.

## Output

Return the result in concise Chinese with these sections:

- 素材｜原片区间｜成片区间｜时长｜声音｜选取理由
- 总时长校验与待补素材

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 缺素材或时间码时只做占位草案，不冒充看过原片.
- 必留段超时先询问，不擅剪.
- 不覆盖、导出或发布原素材.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
