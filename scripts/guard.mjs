import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const git = (...args) => execFileSync("git", args, { maxBuffer: 16 * 1024 * 1024 });
const text = (...args) => git(...args).toString("utf8").trimEnd();
const allowed = new Set([
  ".gitattributes", ".gitignore", "README.md", "CHANGELOG.md",
  "CONTRIBUTING.md", "ROADMAP.md", "SECURITY.md", "LICENSE", "package.json",
  "demo-en.ts", "cli.mjs", "demo.test.mjs",
  "docs/guide.md", "docs/releases.md",
  "scripts/guard.mjs", "scripts/guard.test.mjs", "scripts/release.mjs",
  "scripts/preview-sha256.json", ".githooks/pre-commit", ".githooks/pre-push",
  ".github/PULL_REQUEST_TEMPLATE.md", ".github/ISSUE_TEMPLATE/bug.md",
  ".github/ISSUE_TEMPLATE/example.md", ".github/ISSUE_TEMPLATE/config.yml",
  ".github/workflows/checks.yml", ".github/workflows/release.yml",
]);
const image = /^(?:logo|preview\/(?:banner|chat|home|mobile)-en)\.png$/;
const checks = [
  ["private key", /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/i],
  ["token", /\b(?:gh[pousr]_[a-z0-9_]{26,}|github_pat_[\w]{35,}|sk-[\w-]{18,}|dapi[0-9a-f]{24,}|GOCSPX-[\w-]{15,}|AIza[\w-]{35}|(?:AKIA|ASIA)[A-Z0-9]{16}|xox[baprs]-[\w-]{10,})/i],
  ["authorization", /\b(?:bearer|basic)\s+[A-Za-z0-9+/_.=-]{18,}/i],
  ["connection string", /\b[a-z][a-z0-9+.-]*:\/\/[^/\s]+:[^/\s]+@/i],
  ["credential assignment", /(?:^|[^\w])[\w.-]*(?:api[_-]?key|secret|password|passwd|private[_-]?key|token|database_url|redis_url|session[_-]?id)["']?\s*[:=]\s*["']?[a-z0-9+/_.:=-]{6,}/im],
  ["session", /\beyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}/],
  ["private path or endpoint", /(?:[a-z]:[\\/]+Users[\\/]|\/(?:Users|home)\/[\w.-]+\/|\.cloud\.[a-z]+\.com\b|\/share\/[a-z0-9_-]{16,})/i],
  ["personal email", /[\w.%+-]+@(?:gmail|outlook|hotmail|yahoo|icloud)\.[a-z]{2,}/i],
];

function deny(reason, path = "") {
  // Never echo matching lines, credentials or unreviewed file names into CI logs.
  throw new Error("Publication blocked: " + reason + (allowed.has(path) || image.test(path) ? " in " + path : ""));
}

function scan(value, path) {
  if (value.includes("\0") || value.includes("\uFFFD")) deny("unexpected encoding", path);
  for (const [name, pattern] of checks) if (pattern.test(value)) deny(name, path);
}

const seen = new Set();
function tree(ref) {
  const entries = text("ls-tree", "-rz", ref).split("\0").filter(Boolean).map(line => {
    const [meta, path, extra] = line.split("\t");
    const [mode, type, oid] = meta.split(" ");
    if (extra !== undefined || type !== "blob" || !["100644","100755"].includes(mode)) deny("link, submodule or unusual path");
    if (!allowed.has(path) && !image.test(path)) deny("unapproved path (inspect git diff --cached --name-only)");
    return {path, oid};
  });
  const manifest = entries.find(item => item.path === "scripts/preview-sha256.json");
  if (!manifest) deny("missing screenshot review manifest");
  const hashes = JSON.parse(text("cat-file", "blob", manifest.oid));
  for (const {path, oid} of entries) {
    const cacheKey = oid + ":" + path + ":" + manifest.oid;
    if (seen.has(cacheKey)) continue;
    if (Number(text("cat-file", "-s", oid)) > (image.test(path) ? 1800000 : 160000)) deny("unexpected size", path);
    const bytes = git("cat-file", "blob", oid);
    if (image.test(path)) {
      if (bytes.readUInt32BE(0) !== 0x89504e47 ||
          createHash("sha256").update(bytes).digest("hex") !== hashes[path]) deny("unreviewed image", path);
    } else scan(bytes.toString("utf8"), path);
    seen.add(cacheKey);
  }
}

function checkCommit(sha) {
  scan(text("log", "-1", "--format=%B", sha), "commit message");
  tree(sha);
}

const zero = /^0+$/;
function range(from, to) {
  if (![from,to].every(s => /^[a-f0-9]{40,64}$/.test(s))) deny("invalid ref");
  if (zero.test(to)) return;
  const base = zero.test(from) ? ["--not", "--remotes=origin"] : ["^" + from];
  const commits = text("rev-list", to, ...base).split("\n").filter(Boolean);
  for (const commit of new Set([to, ...commits])) checkCommit(commit);
}

try {
  const [mode, before, after] = process.argv.slice(2);
  if (mode === "--staged") tree(text("write-tree"));
  else if (mode === "--push") {
    for (const row of readFileSync(0,"utf8").split(/\r?\n/).filter(Boolean)) {
      const [,to,,from] = row.split(" ");
      range(from, to);
    }
  } else if (mode === "--range") range(before, after);
  else if (mode === undefined) checkCommit("HEAD");
  else deny("unknown check");
  console.log("Public file and sensitive content checks passed.");
} catch (error) {
  console.error(error.message.startsWith("Publication blocked:") ? error.message : "Publication blocked. Unable to verify Git objects.");
  process.exitCode = 1;
}
