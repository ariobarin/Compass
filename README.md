# Compass

My skills for Claude and Gemini, picked by hand. Most come from
[Matt Pocock's skills](https://github.com/mattpocock/skills) and Lauren Tan's
[pstack](https://github.com/cursor/plugins/tree/main/pstack), and one from Theo
Browne's [tstack](https://github.com/t3dotgg/tstack). Every skill links to the
exact version it came from.

## Install

In Claude:

```
/plugin install compass --marketplace ariobarin/Compass
```

In Gemini, through Antigravity:

```
agy plugin install https://github.com/ariobarin/Compass
```

In Claude, type a skill as `/compass:<name>`. In Antigravity, type `/<name>`. The
five marked **auto** can also start on their own when they fit. The rest run only
when typed.

## Skills

| Skill | Use it to | From |
|---|---|---|
| `grilling` **auto** | get questioned about a plan until nothing is assumed | Matt Pocock, merged from three |
| `handoff` | write a handoff so a fresh chat can continue | Matt Pocock |
| `improve-codebase-architecture` | find code that could be simpler, in a visual report | Matt Pocock |
| `prototype` **auto** | compare throwaway UI versions, or test some logic | Matt Pocock |
| `retro` | get suggestions for fixing the setup after a session | Matt Pocock |
| `teach` | learn a topic through short lessons over many sessions | Matt Pocock |
| `wait-what` | get a confusing reply explained again | Matt Pocock |
| `wizard` **auto** | be walked through setup only a person can do | Matt Pocock |
| `writing-for-agents` **auto** | keep instruction files and skills short | Matt Pocock |
| `automate-me` | draft a mode skill from how you work | pstack |
| `blast-radius` | find what a change could break elsewhere | pstack |
| `correct` | make a repeated mistake impossible | pstack |
| `create-verification-skill` | build a check that runs the real app | pstack |
| `figure-it-out` | plan work that no playbook fits | pstack |
| `in-your-own-words` | hear your goal played back before work starts | pstack |
| `ketchup` | see what changed in this chat and what waits on you | pstack |
| `no-prose` | delete instructions that change nothing | pstack |
| `poteto-mode` | run a task through one of 22 playbooks | pstack |
| `recall` | rebuild context from past chats | pstack |
| `reflect` | save what worked after a long task | pstack |
| `sharpen` | make a prompt deeper | pstack |
| `show-me-your-work` | keep a log of decisions and evidence | pstack |
| `statechart` | find the shortest path to a failure in a state model | pstack |
| `unslop` | remove AI-sounding writing | pstack |
| `file-pr` **auto** | get PRs that lead with the problem and name the model | Theo Browne |
| `learning-goals` | learn a course by proving one goal at a time | written here |

The other folders in `skills/` are helpers that these skills read when they need
them. They stay out of the menu.

## Update

`sources.json` pins the commit each source came from. Local changes to their
skills live in `patches/`.

```
node scripts/sync.mjs --latest
node scripts/check.mjs
```

The first command pulls the newest versions and reapplies the patches. It stops
if a patch no longer fits. Read `git diff` before keeping the result.

## Older version

Compass used to be a Codex setup with its own skills. The last version is at
[`e506510`](https://github.com/ariobarin/Compass/tree/e5065108c1536b95fafef74c60944b1b2cebab88).

## License

MIT. The vendored skills keep their own MIT licenses in `licenses/`.
