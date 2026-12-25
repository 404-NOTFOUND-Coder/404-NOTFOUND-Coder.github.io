---
name: photo-input-coverage
description: 按格式、来源和缺失字段安排兼容性检查，明确哪类照片实际试过。 Use when the user asks to handle 格式兼容、输入范围、批处理, or requests the workflow described by this skill.
---

# 刚才还好好的，换批照片就卡住了

## Inputs

Collect the following before execution:

- 工作流与成功条件
- 样本编号、格式、来源、字段情况
- 已有试跑结果和错误记录

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 按格式、来源和字段完整性分组，找出样本空白.
2. 针对失败样本与成功样本设计一次只换一个条件的对照.
3. 按证据区分已验证支持、未验证、当前不支持，原因未知的失败单列.
4. 记录每个失败编号、原始报错和下一步，缺结果则只给测试计划.

## Output

Return the result in concise Chinese with these sections:

- 输入类型｜样本｜证据｜支持状态
- 失败明细
- 最少补测组合与适用范围说明

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 不跳过失败文件，不改原件.
- 不把单次失败当成格式必然不兼容.
- 不从几张图推断全部输入或模型整体能力.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
