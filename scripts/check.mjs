// Fails when a skill is missing its source, points at a file that isn't here,
// or names a helper that wasn't brought along.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "sources.json"), "utf8"));
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const skills = fs.readdirSync(path.join(root, "skills"));
const problems = [];

const visible = [...Object.keys(manifest.own), ...Object.values(manifest.skills).flatMap(Object.keys)];
for (const name of visible) if (!skills.includes(name)) problems.push(`skills/${name} is listed in sources.json but missing`);

for (const name of skills) {
  const text = fs.readFileSync(path.join(root, "skills", name, "SKILL.md"), "utf8");
  const head = text.slice(0, text.indexOf("\n---", 4));
  if (!/^metadata:\n  source: \S/m.test(head)) problems.push(`skills/${name} has no source`);
  if (!head.includes(`\nname: ${name}\n`)) problems.push(`skills/${name} has a different name in its SKILL.md`);
  if (!visible.includes(name) && !(/^user-invocable: false$/m.test(head) && /^disable-slash-command: true$/m.test(head))) problems.push(`skills/${name} is a helper but shows in the menu`);
}

for (const file of [...walk(path.join(root, "skills")), ...walk(path.join(root, "agents"))].filter((f) => f.endsWith(".md"))) {
  const text = fs.readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  for (const [, link] of text.matchAll(/\]\((\.{0,2}\/?[\w.\-/]+\.(?:md|sh|tsv|ts|mjs|html))(?:#[^)]*)?\)/g))
    if (!fs.existsSync(path.resolve(path.dirname(file), link))) problems.push(`${path.relative(root, file)} links to missing ${link}`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${visible.length} skills and ${skills.length - visible.length} helpers check out.`);
