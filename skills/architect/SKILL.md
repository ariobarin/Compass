---
name: architect
description: "Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in. Use for /architect, 'architect this', 'design this', or non-trivial work where jumping to code would lock in the wrong shape."
disable-model-invocation: true
user-invocable: false
disable-slash-command: true
metadata:
  source: https://github.com/cursor/plugins/blob/6e5454d3122958dd6a90e7299668a37cf2440ec3/harness/pstack/claude-code/skills/architect/SKILL.md
---

# Architect

Once per session before you follow this skill, read the adapter for the app you are in: [Claude Code](../../docs/harness/claude-code.md) or [Antigravity](../../docs/harness/antigravity.md). It maps the Cursor names in pstack skills to that app.

Before writing code, trace every system the change touches, then sketch two different shapes for it (types, signatures, module boundaries) and pick the one where each piece of state has one owner, each task has one way to do it, and callers need to know least. Redesign instead of patching if workarounds repeat.

For a large or contested design, run the **arena** skill instead of sketching alone.
