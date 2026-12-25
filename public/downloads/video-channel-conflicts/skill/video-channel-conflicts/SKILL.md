---
name: video-channel-conflicts
description: 将同一时间的画面、字幕和声音分开记录，找出互相矛盾的地方。 Use when the user asks to handle 视频理解、字幕校对、多模态, or requests the workflow described by this skill.
---

# 字幕说杯子被拿走了，画面却还在

## Inputs

Collect the following before execution:

- 视频或带时间的帧、字幕和声音记录
- 要核对的事件
- 已知偏移或剪辑说明

If a required input is missing, ask only for the blocking information. Do not invent it.

## Workflow

1. 先列实际可读取的通道，按时间对齐.
2. 独立记录画面中物体的前后状态、字幕原话及可听内容.
3. 比对人物、动作、时态与否定词，标出一致、冲突或缺证.
4. 对冲突点给出应回看的前后区间和要找的证据.

## Output

Return the result in concise Chinese with these sections:

- 时间｜画面｜字幕｜声音｜判断
- 待核验片段和回看问题

Prefer tables for comparison and checklists for actions. Preserve source locations whenever available.

## Quality Gates

- 听不到声音就写不可用，不拿字幕冒充音频.
- 两张静帧不能证明中间没发生动作.
- 示意图不当实测，不编时间点.

Before finishing, separate confirmed facts, inferred judgments, and unresolved items.
