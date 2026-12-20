---
name: principle-laziness-protocol
description: "Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading. Bias toward deletion and the smallest change that solves the problem."
disable-model-invocation: true
user-invocable: false
disable-slash-command: true
metadata:
  source: https://github.com/cursor/plugins/blob/6e5454d3122958dd6a90e7299668a37cf2440ec3/harness/pstack/claude-code/skills/principle-laziness-protocol/SKILL.md
---

# Laziness Protocol

- **Consolidate decisions.** Do not repeat the same choice in several places. Put it behind one source of truth and pass the result as a simple flag.
- **Minimize the diff.** Make the smallest change that solves the problem. Fewer lines beat "elegant" boilerplate.
