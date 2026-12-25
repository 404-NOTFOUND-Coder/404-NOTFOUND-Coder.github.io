---
name: file-rename-pilot
description: 先用几份代表性文件试排新名字，查出重名和缺字段，再决定是否扩批。 Use when the user asks to handle 批量命名、小样本试跑、任务定义, or requests the workflow described by this skill.
---

# AI都上峰会了，我还在改文件名

## Inputs

Collect the following before execution:

- 脱敏文件名和可用字段
- 目标命名格式及示例
- 验收要求和禁止动作

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 先定义输入、目标文件名、验收方法与禁止动作，不急着选工具.
2. 选取正常、重名和缺字段样例，说明没覆盖哪些情况.
3. 只在表里试排旧名到新名，检查后缀、重名和字段缺失.
4. 汇总通过、失败和需确认的样例，得到确认后才规划扩批.

## Output

Return the result in concise Chinese with these sections:

- 试跑范围和未覆盖情形
- 原名｜建议新名｜校验结果｜原因
- 扩批前的确认清单

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 仅做预演，不实际改名、覆盖、上传或删除.
- 不从文件内容猜隐私字段，不将小样本通过写成全量通过.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
