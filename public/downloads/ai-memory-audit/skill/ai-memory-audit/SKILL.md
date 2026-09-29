---
name: ai-memory-audit
description: 盘点 AI 长期记忆，区分继续保留、需要更正和应删除的信息。 Use when the user asks to handle AI记忆、隐私、信息清理, or requests the workflow described by this skill.
---

# AI越来越懂我，我反而开始删记忆

## Inputs

Collect the following before execution:

- 用户主动提供的记忆条目
- 当前项目和偏好
- 需要保留的长期信息
- 所在产品支持的记忆管理能力

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 按长期有用、已变化、未经确认和敏感信息分类.
2. 指出每条记忆的依据和最近核对时间.
3. 提出保留、更正或删除建议.
4. 列出需在具体产品设置中人工执行的操作.

## Output

Return the result in concise Chinese with these sections:

- 记忆审查表
- 更正建议
- 删除候选
- 用户手动核验清单

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 不得声称已经读取或删除无法访问的产品记忆.
- 不得要求粘贴密码或敏感聊天原文.
- 实际删除前由用户在产品内确认.
- 不同产品的能力需分别核对.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
