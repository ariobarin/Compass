---
name: why
description: "Use for 'why does X work this way', 'why we picked Y', design rationale, regressions, postmortems, or data-backed thresholds. Returns a cited read on decisions and tradeoffs. Use how for runtime behavior."
disable-model-invocation: true
user-invocable: false
disable-slash-command: true
metadata:
  source: https://github.com/cursor/plugins/blob/517abfc0311ccf5c1270b638da08229cf3bf140b/harness/pstack/claude-code/skills/why/SKILL.md
---

# Why

Answer from the record, not the code: read the commits and PR discussions that introduced the target and each later change, and other sources if the trail is thin. Cite what the authors wrote, mark your own inferences as inferences, and say what the record does not answer.
