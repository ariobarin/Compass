---
name: principle-encode-lessons-in-structure
description: "Apply when you catch yourself writing the same instruction a second time, or notice a recurring correction. Encode the rule as a lint, metadata flag, runtime check, or script instead of more text."
disable-model-invocation: true
user-invocable: false
disable-slash-command: true
metadata:
  source: https://github.com/cursor/plugins/blob/517abfc0311ccf5c1270b638da08229cf3bf140b/harness/pstack/claude-code/skills/principle-encode-lessons-in-structure/SKILL.md
---

# Encode Lessons in Structure

If the lesson needs judgment and cannot be encoded, make the instruction more prominent and add an example of the failure mode.

**Corollary:** If the fix is structural, only use the structural fix. The instruction is the symptom.
