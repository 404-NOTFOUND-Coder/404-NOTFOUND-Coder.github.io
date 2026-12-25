---
name: product-material-evidence
description: 把商品图里的外观和标签写明的成分分开，整理下单前要问客服的问题。 Use when the user asks to handle 商品截图、材质核对、客服询问, or requests the workflow described by this skill.
---

# AI说这衣服像羊毛，我差点信了

## Inputs

Collect the following before execution:

- 商品图与详情文字
- 选中款式、颜色、尺码
- 关注的面料和其他要求

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 逐张标记看得见的外观，不推断成分.
2. 摘录标签明示的材料、比例和适用款号，区分面料、里料与填充.
3. 核对是否同款同色，分开列证据冲突与未提供项.
4. 拟一条客服提问，核实图片性质和对应款的成分标注.

## Output

Return the result in concise Chinese with these sections:

- 需求｜图片可见｜文字明示｜仍待确认
- 客服询问草稿

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 不从纹理猜羊毛含量、保暖性或是否为 AI 图片.
- 不把其他款信息套用到本款，不代下单.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
