---
name: agent-final-approval
description: 把已完成的准备工作与仍需授权的外部动作分开，列清工具成本和确认人。 Use when the user asks to handle 操作授权、执行边界、交付确认, or requests the workflow described by this skill.
---

# AI都弄好了，为什么还等我确认？

## Inputs

Collect the following before execution:

- 任务、目标对象和预期成果
- 可用工具、账号权限及资源限制
- 已授权范围、禁止事项和有权确认的人

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 逐项拆出读取、整理、生成、上传、覆盖、删除、发送和发布.
2. 按明确依据标为允许、需确认或禁止，列出每步对象和范围.
3. 先看现有工具是否够用，记录设备、部署、等待、复核及维护成本.
4. 列出已完成证据，针对未授权动作写出具体确认问题并停下.

## Output

Return the result in concise Chinese with these sections:

- 动作｜对象｜权限依据｜状态｜确认人
- 已有工具与成本限制
- 已完成清单和待确认问题

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 准备完成不等于获准公开，授权不能跨动作继承.
- 不假设账号权限，不把免费额度当作零成本.
- 本次只做权限核对，不执行外部操作.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
