# pstack in Antigravity

pstack skills use Cursor names. In Antigravity, read this file once per session, then map each Cursor name with the table below. If a name has no row and no tool here matches it, drop it and say so.

| Cursor | Antigravity |
| --- | --- |
| `Task` and its fields | `invoke_subagent`, with only the fields its schema lists. Put everything else in the brief. |
| `AskQuestion` | `ask_question` |
| Run another skill (`/name` or "the **name** skill") | Read `skills/<name>/SKILL.md` in this plugin and follow it. |
| `poteto-agent`, `comment-sicko` | A subagent whose brief starts by reading `agents/<name>.md` in this plugin. |
| A model slug | Use it if the session offers that model, such as `gemini-4-neon-xhigh`. Otherwise omit the model and say so. |
| `.cursor/skills/`, `~/.cursor/skills/` | `.agents/skills/`, `~/.gemini/config/skills/` |
| `.cursor/rules/`, always-applied rules | `GEMINI.md` or `AGENTS.md` |
| Chat transcripts | Follow the built-in `conversations` skill to find them. |
| `cursor-team-kit` skills such as `/deslop`, `control-ui`, `control-cli` | Not installed. Skip them, and check UI work in the browser. |
| Cursor Automations, Bugbot, Cursor cloud agents | Skip the step and say so in one line. |
