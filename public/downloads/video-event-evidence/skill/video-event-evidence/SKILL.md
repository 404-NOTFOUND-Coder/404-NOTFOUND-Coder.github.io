---
name: video-event-evidence
description: 围绕谁在何时做了什么，先找候选片段，再核对动作前后的状态。 Use when the user asks to handle 视频问答、动作定位、片段证据, or requests the workflow described by this skill.
---

# AI怎么看视频？我拿火锅讲明白

## Inputs

Collect the following before execution:

- 视频或按序编号的关键帧
- 一个具体动作问题
- 可选字幕与音频

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 把问题拆成目标对象、动作、动作完成的可见条件.
2. 先定位候选片段，再查看动作前、发生时、结束后的画面.
3. 分别指出画面、声音和字幕提供了什么证据.
4. 回答谁在何时做了什么；若只看到结果，写明缺少哪段过程.

## Output

Return the result in concise Chinese with these sections:

- 简短回答
- 候选时间段或帧号｜动作前后｜证据渠道
- 需要加密回看的片段

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 只有静帧不能声称看过全片.
- 不把画外音提到的人当成执行者.
- 无法定位时不杜撰时间或身份.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
