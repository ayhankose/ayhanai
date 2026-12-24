import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { demoReply, examples } from "./demo.ts";

test("English starts by default and supports follow-up prompts", () => {
  const output = execFileSync(process.execPath, ["cli.mjs"], {
    cwd: new URL(".", import.meta.url),
    input: "2\nMake it shorter\n/new\n3\n/exit\n",
    encoding: "utf8",
  });
  assert.match(output, /Kamondo Steps/);
  assert.match(output, /sunset in Moda/);
  assert.match(output, /time\.sleep/);
});

test("Menüdeki her öneri kendi örneğini açar", () => {
  const expected = { write: /kurabiye/, plan: /Karaköy/, code: /time\.sleep/ };
  assert.equal(examples.length, Object.keys(expected).length);
  for (const { key, prompt } of examples) {
    assert.match(demoReply(prompt), expected[key]);
  }
});

test("Türkçe büyük harfleri ve kısa takip mesajlarını anlar", () => {
  const reply = demoReply("İSTANBUL GEZİSİ");
  const summary = demoReply("KISALT", reply);
  assert.match(summary, /Kadıköy/);
  assert.ok(summary.length < reply.length);
});

test("Desteklenmeyen konularda demo sınırını belirtir", () => {
  assert.match(demoReply("Bugün hava kaç derece?"), /örnek yanıtlarla/);
});

test("Yeni sohbet önceki yanıtı unutur, çıkış komutu oturumu kapatır", () => {
  const output = execFileSync(process.execPath, ["cli.mjs", "--tr"], {
    cwd: new URL(".", import.meta.url),
    input: "1\nkısalt\n/yeni\nkısalt\n/çık\n3\n",
    encoding: "utf8",
  });
  assert.match(output, /Cumartesi saat 10.00/);
  assert.match(output, /örnek yanıtlarla/);
  assert.doesNotMatch(output, /time\.sleep/);
});
