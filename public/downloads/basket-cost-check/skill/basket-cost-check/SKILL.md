---
name: basket-cost-check
description: 以只买必需品的实付金额为基线，算清凑单到底多花还是少花。 Use when the user asks to handle 凑单、实付比价、购物清单, or requests the workflow described by this skill.
---

# 让AI帮我省钱，它劝我再买两件

## Inputs

Collect the following before execution:

- 必需品、规格和数量
- 各方案价格、运费与附加费
- 优惠门槛、叠加条件及额外商品

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 锁定原始需求，先算只买必需品的可用优惠和实付.
2. 逐项核对各方案门槛和能否叠加.
3. 按商品小计减实际优惠再加运费和附加费列式.
4. 计算方案实付减基线实付，正数为多花；单独列额外买入的商品.

## Output

Return the result in concise Chinese with these sections:

- 方案｜商品小计｜优惠｜运费及其他｜实付｜相对基线差额
- 规则缺口和满足原需求的方案

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 不把券面额当节省额.
- 只有同款同规格同数量才直接比单价.
- 未知费用不按零计，不增加需求或代下单.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
