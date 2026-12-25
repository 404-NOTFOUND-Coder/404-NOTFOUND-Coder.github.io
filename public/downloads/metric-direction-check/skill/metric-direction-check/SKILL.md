---
name: metric-direction-check
description: 计算前先核对表头、单位和指标优劣方向，避免把下降误读成退步。 Use when the user asks to handle 读表、指标方向、数据比较, or requests the workflow described by this skill.
---

# AI夸我进步了，其实它把表头看反了

## Inputs

Collect the following before execution:

- 含完整表头与行标的表格
- 指标定义、单位和优劣方向
- 对比对象与基准期

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 复述表头、单位、分母和越高越好或越低越好，未知先问.
2. 抽两行带位置的原值给用户核对，区分空白、零和缺失.
3. 确认后再列出新值减基准值，必要时计算相对变化.
4. 按指标方向解释差异，将数值观察和原因猜测分开.

## Output

Return the result in concise Chinese with these sections:

- 口径核验与两行原值
- 指标｜原值｜新值｜公式｜变化｜是否改善
- 待核实的口径差异

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 分母为零不算相对变化.
- 百分比与百分点不能混用.
- 不可比的组别不排优劣，不从相关推断因果.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
