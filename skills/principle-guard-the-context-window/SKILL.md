---
name: principle-guard-the-context-window
description: "Apply when context is filling up: large outputs, long files, repeated reads, fan-out planning. Route bulk to subagents; keep summaries in the main thread, not raw payloads."
disable-model-invocation: true
user-invocable: false
disable-slash-command: true
metadata:
  source: https://github.com/cursor/plugins/blob/6e5454d3122958dd6a90e7299668a37cf2440ec3/harness/pstack/claude-code/skills/principle-guard-the-context-window/SKILL.md
---

# Guard the Context Window

**Why:** Context overflow degrades reasoning quality, creates compression artifacts, and halts progress.

**Pattern:**
- **Size phases and cap scope.** Limit files per phase, set turn budgets, account for mechanism costs.
