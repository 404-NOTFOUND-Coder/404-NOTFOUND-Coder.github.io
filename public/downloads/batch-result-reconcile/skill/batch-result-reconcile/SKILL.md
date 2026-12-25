---
name: batch-result-reconcile
description: 逐一核对原始编号和最终产物，找出被进度条掩盖的失败、漏项和重复计数。 Use when the user asks to handle 批处理对账、失败重试、交付检查, or requests the workflow described by this skill.
---

# 进度条100%，怎么还有3张没处理？

## Inputs

Collect the following before execution:

- 输入清单和唯一编号
- 运行日志、重试记录和产物证据
- 验收标准与明确排除的编号

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 先查输入编号是否重复，缺唯一键时暂停总数结论.
2. 按编号合并重试，只记最终有效状态，额外产物单列.
3. 区分成功、失败、主动排除；没有结果或证据冲突的暂列待核实.
4. 核对原始数等于前三类加待核实数，待核实清零后再做三类对账.
5. 分开报告运行结束与验收通过，给每个异常写明下一步.

## Output

Return the result in concise Chinese with these sections:

- 原始数与分类算式
- 编号｜证据｜状态｜原因｜负责人或待确认人｜下一步
- 验收结论与重试清单

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 无证据不计成功，不把漏项默认为排除.
- 分类互斥，重试不增加输入数.
- 总数相符不代表全部成功，不自动重跑或发送.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
