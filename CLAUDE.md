# Compass

A plugin for Claude and Antigravity, built from one set of skill files. Read
`README.md` for the layout and `philosophy.md` before changing a skill.

- Edit only `grilling` and `learning-goals` in place. For every other skill,
  add the change to `patches/`, because `scripts/sync.mjs` rebuilds the files.
- Add a skill only when Ario picks it. Record its source in `sources.json`.
- Run `node scripts/check.mjs`, `claude plugin validate .` and
  `agy plugin validate .` before committing.
