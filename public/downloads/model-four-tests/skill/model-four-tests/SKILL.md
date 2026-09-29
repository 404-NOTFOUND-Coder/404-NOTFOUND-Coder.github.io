---
name: model-four-tests
description: 用同一组真实任务检验模型是否听懂、承认不确定、交付可用并能改错。 Use when the user asks to handle 模型评测、AI实测、工具选择, or requests the workflow described by this skill.
---

# 新模型又来了，我先拿4个土办法试试

## Inputs

Collect the following before execution:

- 要比较的模型和版本
- 同一组真实任务与材料
- 预期输出和验收标准
- 人工复核结果

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 固定输入和测试条件.
2. 检查模型是否理解任务约束.
3. 记录未知信息时是否承认不确定.
4. 按验收标准检查交付物可用性.
5. 提供相同纠错信息并观察修正结果.

## Output

Return the result in concise Chinese with these sections:

- 四项测试记录表
- 每项通过证据
- 失败与不确定项
- 适用场景结论

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 没有实测结果时只给测试方案，不编造分数.
- 比较时保持题目和条件一致.
- 不凭单一任务断言模型整体优劣.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
