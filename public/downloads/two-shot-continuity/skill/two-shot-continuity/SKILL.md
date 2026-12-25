---
name: two-shot-continuity
description: 先做相邻两镜的分镜表，检查外形、道具和动作能不能接上。 Use when the user asks to handle 分镜、角色一致性、视频创作, or requests the workflow described by this skill.
---

# AI视频挺好看，主角咋换了个人

## Inputs

Collect the following before execution:

- 角色设定和场景
- 连续发生的两个动作
- 必须固定与允许变化的细节

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 写一张角色卡，锁定发型、服装和随身道具.
2. 第一镜写清起始位置、动作和结束状态.
3. 把结束状态带入第二镜，再描写变化.
4. 并排核对持物手、视线、运动方向和道具位置，指出要改的那一处.

## Output

Return the result in concise Chinese with these sections:

- 固定设定与可变项
- 镜号｜开始｜动作｜结束
- 衔接检查和两条分镜提示词

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 只做两镜草案，确认后再扩展.
- 有意跳时需标明，不用未交代的新道具补漏洞.
- 不宣称已经生成或验证成片.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
