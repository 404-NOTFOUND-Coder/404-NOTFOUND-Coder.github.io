---
name: prompt-to-skill
description: 把反复使用的 Prompt 整理成有触发条件、输入、步骤和验收标准的 Skill。 Use when the user asks to handle Prompt、Skill、AI工作流, or requests the workflow described by this skill.
---

# 我不再只收藏Prompt，开始把方法做成Skill

## Inputs

Collect the following before execution:

- 已经用过的 Prompt
- 真实使用场景及失败案例
- 需要的输入材料
- 完成标准与不可执行动作

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 找出重复出现的任务和适用边界.
2. 写明何时触发以及必须提供的输入.
3. 把稳定做法整理成可执行步骤.
4. 定义输出格式、验收项和停止条件.
5. 用一个真实案例试跑并修订.

## Output

Return the result in concise Chinese with these sections:

- Skill 草稿
- 触发与输入清单
- 验收和停止条件
- 试跑时需核对的问题

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 不要把单次对话里的私人信息写进 Skill.
- 缺少必要输入时先询问.
- 文件修改、外部提交和删除须明确权限及停止条件.
- 未试跑前不得宣称可稳定复用.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
