---
name: scene-state-persistence
description: 区分演示视频与可交互环境，用移动、离开和返回检查场景状态是否延续。 Use when the user asks to handle 交互环境、状态保持、测试记录, or requests the workflow described by this skill.
---

# AI造的房间，我连椅子都搬不动

## Inputs

Collect the following before execution:

- 测试对象及可操作能力
- 物体、起点与目标位置
- 实际操作记录或对应画面（没有则只设计测试）

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 判断是视频还是可交互环境，若只有视频则停止交互测试.
2. 记录初始参照物，如椅子在桌边，尝试移到门边.
3. 未移动成功就记为无法进行后续测试；否则不重置，离开视野后返回.
4. 对照三次画面，分类为仍在目标位置、回到原处、其他变化或看不清.

## Output

Return the result in concise Chinese with these sections:

- 测试前提
- 步骤｜操作｜画面依据｜状态｜是否实际执行
- 结论及未验证部分

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 无执行证据只输出方案，不虚报测试.
- 剪辑过的视频不能证明交互成功.
- 未控制重置或视角变化时说明干扰.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
