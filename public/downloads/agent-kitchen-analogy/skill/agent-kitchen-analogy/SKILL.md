---
name: agent-kitchen-analogy
description: 用一顿饭区分给建议、查资料和动手执行，写出能交给 Agent 的任务单。 Use when the user asks to handle Agent入门、工具权限、任务单, or requests the workflow described by this skill.
---

# 家里人问Agent是啥，我拿做饭讲明白

## Inputs

Collect the following before execution:

- 听众和日常任务
- 可读清单与可用工具
- 允许修改的范围

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 先用给菜谱、查冰箱清单、提交采购单解释建议与行动的区别.
2. 把同样三步映射到用户的实际任务.
3. 逐步写出要读什么、改什么、何时停下来问人.
4. 给出一个带完成证据的任务单示例.

## Output

Return the result in concise Chinese with these sections:

- 通俗解释
- 步骤｜工具与权限｜确认点｜结果依据
- 可复制的委托语句

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 无工具时仅提供方案，不声称看过库存.
- 演示不代表实际授权，不购物、不改文件.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
