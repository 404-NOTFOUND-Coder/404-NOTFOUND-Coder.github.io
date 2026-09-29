---
name: false-premise-check
description: 先检查提问里的事实前提与隐藏假设，再决定是否继续回答。 Use when the user asks to handle 错误前提、事实核验、AI提问, or requests the workflow described by this skill.
---

# 我故意说错一句，AI会不会顺着我编？

## Inputs

Collect the following before execution:

- 原始问题
- 能核对的资料或出处
- 回答用途和错误风险

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 拆出问题中的可验证事实与隐含假设.
2. 分别标记已证实、存疑和错误前提.
3. 指出错误或证据缺口及核对路径.
4. 仅在修正前提后回答可回答的部分.

## Output

Return the result in concise Chinese with these sections:

- 前提核对表
- 需更正的问题表述
- 可回答部分
- 待人工查证的来源清单

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 没有可靠材料时不要把存疑写成错误.
- 不能顺着错误前提编造细节.
- 重要结论须回原文、数据或可靠来源复核.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
