import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const git = (...args) => execFileSync("git", args);
const version = JSON.parse(git("show","HEAD:package.json")).version;
const tag = "v" + version;
if (!/^\d+\.\d+\.\d+$/.test(version) || process.argv[2] !== tag) throw new Error("Version mismatch");
const notes = git("show","HEAD:CHANGELOG.md").toString("utf8").split(/^## /m)
  .find(entry => entry.startsWith(tag + " "));
if (!notes) throw new Error("Missing release notes");
execFileSync(process.execPath, ["scripts/guard.mjs"], {stdio:"inherit"});
const files = ["cli.mjs","demo-en.ts","demo.test.mjs","docs/guide.md","LICENSE"];
const name = "ayhanai-demo-" + tag;
const archive = git("archive","--format=zip","--prefix="+name+"/","HEAD","--",...files);
const hash = createHash("sha256").update(archive).digest("hex");
const out = "dist";
mkdirSync(out,{recursive:true});
writeFileSync(join(out,name+".zip"),archive);
writeFileSync(join(out,"SHA256SUMS"),hash+"  "+name+".zip\n");
writeFileSync(join(out,"notes.md"),notes.slice(notes.indexOf("\n")).trim()+"\n");
console.log("Built " + name + ".zip from the approved files.");
