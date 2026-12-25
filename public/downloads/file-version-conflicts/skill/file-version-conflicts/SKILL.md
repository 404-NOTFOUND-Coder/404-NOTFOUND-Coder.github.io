---
name: file-version-conflicts
description: 把冲突版本按原句和位置逐项对齐，在有确认依据后才整理定稿。 Use when the user asks to handle 版本比对、文档冲突、定稿, or requests the workflow described by this skill.
---

# 文件名叫最终版，AI就真信了

## Inputs

Collect the following before execution:

- 候选文件及可读内容
- 要比对的条款或字段
- 已确认的版本依据（如有）

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 给每个文件稳定编号，记录来源与可核实日期.
2. 按同一事项对齐原句，注明页码或段落.
3. 区分新增、删除、数值变化和互相矛盾的说法.
4. 列出每个冲突要向谁核实什么，确认后才整理选定内容.

## Output

Return the result in concise Chinese with these sections:

- 文件编号表
- 事项｜各版原句与位置｜差异｜采用依据
- 待决问题与确认记录

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 文件名和修改时间不能单独决定权威版本.
- 不自行合并互斥条款，不删除或覆盖文件.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
