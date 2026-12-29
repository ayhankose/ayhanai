import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { demoReply, examples } from "./demo-en.ts";

const run = input => execFileSync(process.execPath, ["cli.mjs"], {
  cwd: new URL(".", import.meta.url), input, encoding: "utf8", timeout: 5000,
});

test("Every menu choice opens the matching example", () => {
  const expected = { write: /cookie/, plan: /Kamondo Steps/, code: /time\.sleep/ };
  assert.equal(examples.length, Object.keys(expected).length);
  examples.forEach(({key, prompt}, i) => {
    assert.match(demoReply(prompt), expected[key]);
    assert.ok(run(`${i + 1}\n/exit\n`).includes(demoReply(prompt)));
  });
});

test("Shortening preserves the opening time and offer", () => {
  const full = demoReply("Write a café opening announcement");
  const short = demoReply("MAKE IT SHORTER", full);
  assert.match(short, /Saturday at 10 am/);
  assert.match(short, /free cookie/);
  assert.ok(short.length < full.length);
});

test("A follow-up uses the most recent reply", () => {
  assert.match(run("1\n2\nSummarize it\n/exit\n"), /sunset in Moda/);
});

test("Code is printed as text in both examples", () => {
  const result = run("3\nShow me JavaScript\n/exit\n");
  assert.match(result, /time\.sleep/);
  assert.match(result, /clearInterval/);
  assert.doesNotMatch(result, /^10$/m);
});

test("New clears context and exit ignores later lines", () => {
  const result = run("1\n/new\nMake it shorter\n/exit\n3\n");
  assert.match(result, /prepared answers/);
  assert.doesNotMatch(result, /time\.sleep/);
});

test("Unsupported requests explain the limits of the offline demo", () => {
  assert.match(demoReply("What is the weather today?"), /prepared answers/);
});
