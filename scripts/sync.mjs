// Rebuilds the vendored skills from the commits pinned in sources.json, then
// applies patches/*.patch. Skills listed under "own" are never touched.
//
//   node scripts/sync.mjs            rebuild from the pinned commits
//   node scripts/sync.mjs --latest   move the pins to upstream's latest, then rebuild
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = path.join(root, "sources.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const git = (cwd, ...args) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
const textFile = /\.(md|mjs|js|ts|json|sh|tsv|yaml|yml|txt|html)$/;

function copy(from, to, transform) {
  const rel = path.relative(path.join(root, "skills"), to).replaceAll("\\", "/");
  if (manifest.skip.some((s) => rel === s || rel.endsWith(`/${s}`))) return;
  if (fs.statSync(from).isDirectory()) {
    for (const name of fs.readdirSync(from)) copy(path.join(from, name), path.join(to, name), transform);
    return;
  }
  fs.mkdirSync(path.dirname(to), { recursive: true });
  if (textFile.test(from)) fs.writeFileSync(to, transform(fs.readFileSync(from, "utf8").replaceAll("\r\n", "\n")));
  else fs.copyFileSync(from, to);
  fs.chmodSync(to, fs.statSync(from).mode);
}

// Plugin commands carry the plugin's name, so pstack:x becomes compass:x here.
// pstack's note about its Claude Code adapter also has to name the Antigravity one.
const adapterNote = /In Claude Code, read \[the Claude Code adapter\]\((.*?)claude-code\.md\) once per session before you follow this skill\. It maps the Cursor names in pstack skills to Claude Code\./g;
const rename = (text) =>
  text
    .replaceAll("pstack:", "compass:")
    .replace(adapterNote, "Once per session before you follow this skill, read the adapter for the app you are in: [Claude Code]($1claude-code.md) or [Antigravity]($1antigravity.md). It maps the Cursor names in pstack skills to that app.");

function frontmatter(text, lines) {
  const end = text.indexOf("\n---", 4);
  const head = text.slice(0, end).split("\n").filter((l) => !lines.some((n) => l.startsWith(n.split(":")[0] + ":")));
  return [...head, ...lines].join("\n") + text.slice(end);
}

const checkouts = {};
for (const [name, src] of Object.entries(manifest.sources)) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `compass-${name}-`));
  git(dir, "init", "-q");
  git(dir, "config", "core.autocrlf", "false");
  git(dir, "remote", "add", "origin", src.repo);
  git(dir, "fetch", "-q", "--depth", "1", "origin", process.argv.includes("--latest") ? "HEAD" : src.commit);
  git(dir, "checkout", "-q", "FETCH_HEAD");
  src.commit = git(dir, "rev-parse", "HEAD");
  checkouts[name] = dir;
}

for (const name of fs.existsSync(path.join(root, "skills")) ? fs.readdirSync(path.join(root, "skills")) : [])
  if (!(name in manifest.own)) fs.rmSync(path.join(root, "skills", name), { recursive: true });

for (const kind of ["skills", "helpers"]) {
  for (const [source, entries] of Object.entries(manifest[kind])) {
    const src = manifest.sources[source];
    const base = path.join(checkouts[source], src.root);
    const expanded = Object.entries(entries).flatMap(([name, rel]) => {
      if (!name.endsWith("*")) return [[name, rel]];
      return fs.readdirSync(path.join(base, "skills")).filter((n) => n.startsWith(name.slice(0, -1))).map((n) => [n, `skills/${n}`]);
    });
    for (const [name, rel] of expanded) {
      const target = path.join(root, "skills", name);
      copy(path.join(base, rel), target, rename);
      const file = path.join(target, "SKILL.md");
      const url = [src.repo, "blob", src.commit, path.posix.join(src.root, rel), "SKILL.md"].join("/");
      const extra = [`metadata:\n  source: ${url}`];
      // Helpers load only when another skill reads them. Claude hides them with
      // user-invocable, Antigravity with disable-slash-command.
      if (kind === "helpers") extra.unshift("disable-model-invocation: true", "user-invocable: false", "disable-slash-command: true");
      fs.writeFileSync(file, frontmatter(fs.readFileSync(file, "utf8"), extra));
    }
  }
}

for (const [source, entries] of Object.entries(manifest.files))
  for (const [to, rel] of Object.entries(entries))
    copy(path.join(checkouts[source], manifest.sources[source].root, rel), path.join(root, to), rename);

for (const [name, src] of Object.entries(manifest.sources)) {
  copy(path.join(checkouts[name], src.root, src.license), path.join(root, "licenses", `${name}.txt`), (t) => t);
  fs.rmSync(checkouts[name], { recursive: true, force: true });
}

if (!process.argv.includes("--no-patches"))
  for (const p of fs.readdirSync(path.join(root, "patches")).sort())
    git(root, "apply", "--whitespace=nowarn", path.join("patches", p));

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2).replace(/\[\s+([^\]]+?)\s+\]/g, (_, s) => `[${s.replace(/\s*\n\s*/g, " ")}]`) + "\n");
console.log("Skills rebuilt. Review with git diff, then run: node scripts/check.mjs");
